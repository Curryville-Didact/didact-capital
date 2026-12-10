import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import {
  applicationId,
  fieldErrors,
  formatAddress,
  plainDashes,
  submitApplicationSchema,
} from "@/lib/application-schema";
import { buildApplicationPdf } from "@/lib/application-pdf";
import { notifyNewApplication } from "@/lib/application-email";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { sourceForApplicationRecord } from "@/lib/application-source";
import { encryptSsn } from "@/lib/ssn-crypto";
import { maskSsn } from "@/lib/ssn-mask";
import { applicationPdfDownloadUrl, statementDownloadList, statementUrlFields } from "@/lib/application-pdf-link";

export const runtime = "nodejs";

const friendlyError = "We couldn't submit that application. Try again in a moment.";

export async function POST(request: Request) {
  if (!rateLimit(`application:${clientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Submit the application as JSON." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, message: "The application was empty." }, { status: 400 });
  }

  const parsed = submitApplicationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Check the highlighted fields.", fieldErrors: fieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  const application = parsed.data;
  const id = applicationId();
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_APPLICATIONS_TABLE?.trim() || "Applications";

  if (!apiKey || !baseId || !process.env.SSN_ENCRYPTION_KEY) {
    console.error("Application submission is missing server configuration.");
    return NextResponse.json({ ok: false, message: friendlyError }, { status: 500 });
  }

  let ssnEncrypted: string;
  try {
    ssnEncrypted = encryptSsn(application.ssn);
  } catch {
    console.error("Application submission could not encrypt the SSN.");
    return NextResponse.json({ ok: false, message: friendlyError }, { status: 500 });
  }

  const notes = [
    application.dba.trim() ? `DBA: ${application.dba.trim()}` : "",
    `Home address: ${formatAddress(application.homeStreet, application.homeCity, application.homeState, application.homePostalCode)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const url = `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableName)}`;
  const carriedSource = await sourceForApplicationRecord(apiKey, baseId, tableName, application.email);
  const fields: Record<string, string | boolean> = {
    "Application ID": id,
    "Full Name": application.ownerName,
    "Business Name": application.legalBusinessName,
    Email: application.email,
    Phone: application.phone,
    "Entity Type": plainDashes(application.entityType),
    EIN: application.ein,
    "MC Number": application.mcNumber,
    "DOT Number": application.dotNumber,
    "Business Start Date": application.businessStartDate,
    Industry: plainDashes(application.industry),
    "Business Address": formatAddress(
      application.street,
      application.city,
      application.state,
      application.postalCode,
    ),
    "Owner Name": application.ownerName,
    "Owner DOB": application.dateOfBirth,
    // Temporary for debugging: omit Ownership Percentage from the Airtable payload.
    // "Ownership Percentage": String(application.ownershipPercentage),
    "SSN Encrypted": ssnEncrypted,
    "SSN Masked": maskSsn(application.ssn),
    "Credit Score Range": plainDashes(application.creditScoreRange),
    "Amount Needed": plainDashes(application.amountNeeded),
    "Use of Funds": plainDashes(application.useOfFunds),
    "How Soon": plainDashes(application.howSoon),
    ...(application.powerUnits ? { "Power Units": application.powerUnits } : {}),
    ...(application.truckingMcDot ? { "Trucking MC/DOT": application.truckingMcDot } : {}),
    ...(application.truckingUseOfFunds ? { "Trucking Use of Funds": application.truckingUseOfFunds } : {}),
    "Bank Statement URLs": statementDownloadList(id, application.statements.map((file) => file.name)),
    ...statementUrlFields(id, application.statements.map((file) => file.name)),
    Status: "New",
    Lender: "Unassigned",
    Notes: notes,
    "Created At": new Date().toISOString(),
    ...(carriedSource ? { Source: carriedSource } : {}),
    ...additionalOwnerFields("Owner Two", application.ownerTwoName, application.ownerTwoTitle, application.ownerTwoOwnershipPercentage, application.ownerTwoPhone, application.ownerTwoAuthorizedSigner),
    ...additionalOwnerFields("Owner Three", application.ownerThreeName, application.ownerThreeTitle, application.ownerThreeOwnershipPercentage, application.ownerThreePhone, application.ownerThreeAuthorizedSigner),
  };

  const payloadFields = fields as Record<string, unknown>;
  console.log(
    "Ownership Percentage value:",
    JSON.stringify(payloadFields["Ownership Percentage"]),
    "type:",
    typeof payloadFields["Ownership Percentage"],
  );

  try {
    const airtable = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [{ fields }],
      }),
    });

    if (!airtable.ok) {
      const airtableError = await readAirtableError(airtable, apiKey);
      console.error("Application submission failed", id, airtable.status);
      return NextResponse.json({ ok: false, message: friendlyError, airtableError }, { status: 502 });
    }

    const created = (await airtable.json()) as { records?: Array<{ id?: string }> };
    const recordId = created.records?.[0]?.id;

    await saveLeadCarrierNumbers(apiKey, baseId, application);

    try {
      const submittedAt = new Date();
      const pdf = await buildApplicationPdf(application, id, submittedAt);
      const token = process.env.BLOB_READ_WRITE_TOKEN;
      if (!token) {
        console.error("Application PDF storage is not configured.");
        return NextResponse.json({ ok: true, applicationId: id, message: "Your application was received, but the PDF could not be saved." });
      }

      await put(`applications/application-${id}.pdf`, Buffer.from(pdf), {
        access: "private",
        contentType: "application/pdf",
        token,
      });

      // Airtable stores the durable site link, not the private blob URL.
      // /api/download-pdf signs a 5-minute read URL on each open. See lib/application-pdf-link.ts.
      const pdfUrl = applicationPdfDownloadUrl(id);
      if (recordId) {
        const update = await fetch(`${url}/${encodeURIComponent(recordId)}`, {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fields: { "Application PDF URL": pdfUrl } }),
        });
        if (!update.ok) {
          console.error("Application PDF URL was not saved", id, update.status);
        }
      }

      console.log("Attempting to send application email");
      const emailResult = await notifyNewApplication({
        applicationId: id,
        businessName: application.legalBusinessName,
        ownerName: application.ownerName,
        amountNeeded: application.amountNeeded,
        useOfFunds: application.useOfFunds,
        howSoon: application.howSoon,
        creditScoreRange: application.creditScoreRange,
        statementCount: application.statements.length,
        recordId,
      });
      console.log("Resend response:", emailResult);

      return NextResponse.json({ ok: true, applicationId: id, pdfUrl });
    } catch (error) {
      console.error("Application PDF could not be generated", id, error instanceof Error ? error.name : "Error");
      return NextResponse.json({ ok: true, applicationId: id, message: "Your application was received, but the PDF could not be saved." });
    }
  } catch (error) {
    console.error("Application submission error", id, error instanceof Error ? error.name : "Error");
    return NextResponse.json({ ok: false, message: friendlyError }, { status: 502 });
  }
}

function additionalOwnerFields(
  label: "Owner Two" | "Owner Three",
  name: string,
  title: string,
  ownershipPercentage: string,
  phone: string,
  authorizedSigner: boolean,
) {
  if (!name.trim()) return {};
  return {
    [`${label} Name`]: name.trim(),
    [`${label} Title`]: title,
    [`${label} Ownership Percentage`]: ownershipPercentage,
    [`${label} Authorized Signer`]: authorizedSigner,
    ...(phone.trim() ? { [`${label} Phone`]: phone.trim() } : {}),
  };
}

async function saveLeadCarrierNumbers(
  apiKey: string,
  baseId: string,
  application: { email: string; ownerName: string; legalBusinessName: string; phone: string; industry: string; mcNumber: string; dotNumber: string },
) {
  const leadsTable = process.env.AIRTABLE_TABLE_NAME?.trim();
  if (!leadsTable) return;

  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
  const tableUrl = `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(leadsTable)}`;
  const carrierFields = {
    "MC Number": application.mcNumber,
    "DOT Number": application.dotNumber,
  };

  try {
    const params = new URLSearchParams();
    params.set("filterByFormula", `LOWER({Email})=LOWER("${application.email.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}")`);
    params.set("maxRecords", "1");
    params.set("sort[0][field]", "Submitted At");
    params.set("sort[0][direction]", "desc");
    const existing = await fetch(`${tableUrl}?${params}`, { headers });
    if (!existing.ok) {
      console.error("Lead carrier numbers were not saved", existing.status);
      return;
    }

    const data = (await existing.json()) as { records?: Array<{ id?: string }> };
    const recordId = data.records?.[0]?.id;
    const response = recordId
      ? await fetch(`${tableUrl}/${encodeURIComponent(recordId)}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify({ fields: carrierFields }),
        })
      : await fetch(tableUrl, {
          method: "POST",
          headers,
          body: JSON.stringify({
            records: [
              {
                fields: {
                  "Full Name": application.ownerName,
                  "Business Name": application.legalBusinessName,
                  Email: application.email,
                  Phone: application.phone,
                  Industry: plainDashes(application.industry),
                  Status: "New",
                  Source: "Apply form",
                  ...carrierFields,
                },
              },
            ],
          }),
        });

    if (!response.ok) {
      console.error("Lead carrier numbers were not saved", response.status);
    }
  } catch (error) {
    console.error("Lead carrier numbers were not saved", error instanceof Error ? error.name : "Error");
  }
}

async function readAirtableError(response: Response, apiKey: string) {
  const raw = await response.text();
  let message = raw.slice(0, 500);

  try {
    const data = JSON.parse(raw) as { error?: { message?: string; type?: string } | string };
    if (typeof data.error === "string") message = data.error;
    else if (data.error?.message) {
      message = data.error.type ? `${data.error.type}: ${data.error.message}` : data.error.message;
    }
  } catch {
    message = message || response.statusText;
  }

  return message.split(apiKey).join("[redacted]");
}
