import { NextResponse } from "next/server";
import { get, issueSignedToken, presignUrl } from "@vercel/blob";
import { buildApplicationRecordPdf } from "@/lib/application-pdf";
import { applicationPdfPathname, statementBlobPath, statementFilenames } from "@/lib/application-pdf-link";

export const runtime = "nodejs";

const friendlyError = "The PDF could not be downloaded. Try again in a moment.";
const applicationIdPattern = /^DC-\d{8}-[A-Z0-9]{4}$/;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const type = params.get("type")?.trim() || "pdf";
  if (type === "statement") return downloadStatement(params);
  if (type !== "pdf") {
    return NextResponse.json({ message: "Application not found." }, { status: 404 });
  }

  const id = params.get("id")?.trim() ?? "";
  if (!applicationIdPattern.test(id)) {
    return pdfResponse(await missingApplicationPdf(), "application.pdf", 404);
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const tableName = process.env.AIRTABLE_APPLICATIONS_TABLE?.trim() || "Applications";

  if (!apiKey || !baseId) {
    console.error("PDF download is missing server configuration.");
    return pdfResponse(await missingApplicationPdf(friendlyError), "application.pdf", 500);
  }

  try {
    const fields = await findApplication(apiKey, baseId, tableName, id);
    if (!fields) {
      return pdfResponse(await missingApplicationPdf(), `application-${id}.pdf`, 404);
    }

    const stored = await readStoredPdf(token, applicationPdfPathname(id, fields["Application PDF URL"] ?? ""));
    if (stored) return pdfResponse(stored, `application-${id}.pdf`);

    const copy = await buildApplicationRecordPdf(id, fields);
    return pdfResponse(copy, `application-${id}.pdf`);
  } catch (error) {
    console.error("PDF download failed", error instanceof Error ? error.name : "Error");
    return pdfResponse(await missingApplicationPdf(friendlyError), `application-${id}.pdf`, 500);
  }
}

async function downloadStatement(params: URLSearchParams) {
  const id = params.get("id")?.trim() ?? "";
  const filename = params.get("filename")?.trim() ?? "";
  if (!applicationIdPattern.test(id) || !statementFilenamePattern.test(filename)) {
    return NextResponse.json({ message: "Application not found." }, { status: 404 });
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const tableName = process.env.AIRTABLE_APPLICATIONS_TABLE?.trim() || "Applications";

  if (!apiKey || !baseId || !token) {
    console.error("Statement download is missing server configuration.");
    return NextResponse.json({ message: friendlyError }, { status: 500 });
  }

  const lookup = new URL(`https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableName)}`);
  lookup.searchParams.set("filterByFormula", `{Application ID}='${id}'`);
  lookup.searchParams.set("maxRecords", "1");
  lookup.searchParams.set("fields[]", "Bank Statement URLs");

  try {
    const airtable = await fetch(lookup, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    if (!airtable.ok) {
      console.error("Statement download lookup failed", airtable.status);
      return NextResponse.json({ message: friendlyError }, { status: 500 });
    }

    const data = (await airtable.json()) as {
      records?: { fields?: { "Bank Statement URLs"?: string } }[];
    };
    const stored = data.records?.[0]?.fields?.["Bank Statement URLs"] ?? "";
    const pathname = statementFilenames(stored).includes(filename) ? statementBlobPath(filename) : "";

    if (!pathname) {
      return NextResponse.json({ message: "Application not found." }, { status: 404 });
    }

    const validUntil = Date.now() + 5 * 60 * 1000;
    const signed = await issueSignedToken({
      token,
      pathname,
      operations: ["get"],
      validUntil,
    });
    const { presignedUrl } = await presignUrl(signed, {
      access: "private",
      operation: "get",
      pathname,
      validUntil,
    });

    return NextResponse.redirect(presignedUrl, 302);
  } catch (error) {
    console.error("Statement download failed", error instanceof Error ? error.name : "Error");
    return NextResponse.json({ message: friendlyError }, { status: 500 });
  }
}

const statementFilenamePattern = /^[A-Za-z0-9][A-Za-z0-9._-]{0,160}\.pdf$/;

const applicationFields = [
  "Application ID",
  "Application PDF URL",
  "Business Name",
  "Full Name",
  "Email",
  "Phone",
  "Entity Type",
  "EIN",
  "MC Number",
  "DOT Number",
  "Business Start Date",
  "Industry",
  "Business Address",
  "Owner Name",
  "Owner DOB",
  "Ownership Percentage",
  "SSN Masked",
  "Credit Score Range",
  "Amount Needed",
  "Use of Funds",
  "How Soon",
  "Power Units",
  "Trucking MC/DOT",
  "Trucking Use of Funds",
  "Bank Statement URLs",
  "Notes",
  "Created At",
  "Owner Two Name",
  "Owner Two Title",
  "Owner Two Ownership Percentage",
  "Owner Two Phone",
  "Owner Two Authorized Signer",
  "Owner Three Name",
  "Owner Three Title",
  "Owner Three Ownership Percentage",
  "Owner Three Phone",
  "Owner Three Authorized Signer",
];

async function findApplication(apiKey: string, baseId: string, tableName: string, id: string) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const lookup = new URL(`https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableName)}`);
    lookup.searchParams.set("filterByFormula", `{Application ID}='${id}'`);
    lookup.searchParams.set("maxRecords", "1");
    for (const field of applicationFields) lookup.searchParams.append("fields[]", field);

    const airtable = await fetch(lookup, { headers: { Authorization: `Bearer ${apiKey}` } });
    if (!airtable.ok) {
      console.error("PDF download lookup failed", airtable.status);
      return null;
    }
    const data = (await airtable.json()) as { records?: { fields?: Record<string, unknown> }[] };
    const fields = data.records?.[0]?.fields;
    if (fields) return stringifyFields(fields);
    if (attempt < 2) await delay(400);
  }
  return null;
}

function stringifyFields(fields: Record<string, unknown>) {
  const copy: Record<string, string> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value === "string") copy[key] = value;
    else if (typeof value === "number" || typeof value === "boolean") copy[key] = String(value);
  }
  return copy;
}

async function readStoredPdf(token: string | undefined, pathname: string) {
  if (!token || !pathname) return null;
  try {
    const stored = await get(pathname, { access: "private", token, useCache: false });
    if (!stored || stored.statusCode !== 200 || !stored.stream) return null;
    return new Uint8Array(await new Response(stored.stream).arrayBuffer());
  } catch (error) {
    console.error("Stored application PDF could not be read", error instanceof Error ? error.name : "Error");
    return null;
  }
}

async function missingApplicationPdf(message = "This application could not be found.") {
  return buildApplicationRecordPdf("unavailable", {
    "Business Name": message,
    "Use of Funds": "The download link did not match a completed application.",
  });
}

function pdfResponse(bytes: Uint8Array, filename: string, status = 200) {
  return new NextResponse(Buffer.from(bytes), {
    status,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

