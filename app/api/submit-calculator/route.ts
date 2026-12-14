import { NextResponse } from "next/server";
import { calculatorSchema, estimateGap, formatDollars, parseMoney } from "@/lib/calculator-schema";
import { notifyCalculatorLead } from "@/lib/application-email";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const friendlyError = "We couldn't save that estimate. Try again in a moment.";

export async function POST(request: Request) {
  if (!rateLimit(`calculator:${clientIp(request)}`, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, message: "Too many attempts. Wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Submit the estimate as JSON." }, { status: 400 });
  }

  const parsed = calculatorSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, message: "Check the highlighted fields.", fieldErrors }, { status: 400 });
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME?.trim() || "Didact Capital Leads";
  if (!apiKey || !baseId) {
    console.error("Calculator submission is missing server configuration.");
    return NextResponse.json({ ok: false, message: friendlyError }, { status: 500 });
  }

  const estimate = parsed.data;
  const monthlyCosts = parseMoney(estimate.monthlyCosts) ?? 0;
  const coveredAmount = parseMoney(estimate.coveredAmount) ?? 0;
  const gap = estimateGap({
    monthlyCosts,
    daysToGetPaid: estimate.daysToGetPaid,
    coveredAmount,
  });
  if (!gap) {
    return NextResponse.json({ ok: false, message: "Check the highlighted fields." }, { status: 400 });
  }
  const range = `${formatDollars(gap.low)} – ${formatDollars(gap.high)}`;
  const daysNote = estimate.daysToGetPaid === "60+" ? "60+ counted as 60 days" : `${gap.days} days`;
  const estimateDetail = [
    `Monthly deposits: ${formatDollars(parseMoney(estimate.monthlyDeposits) ?? 0)}`,
    `Days to get paid: ${daysNote}`,
    `Monthly costs due early: ${formatDollars(monthlyCosts)}`,
    `Covered by cash or credit: ${formatDollars(coveredAmount)}`,
    `Estimated gap: ${range}`,
  ].join("\n");
  const fields: Record<string, string> = {
    "Lead Source": "Calculator",
    Source: "Calculator",
    "Business Type": estimate.businessType,
    "Time in Business": estimate.timeInBusiness,
    "Main Cash Flow Pain": estimate.cashFlowGap,
    "Estimated Gap Amount": gap.bucket,
    Name: estimate.name,
    "Full Name": estimate.name,
    "Business Name": estimate.businessName,
    Phone: estimate.phone,
    Email: estimate.email,
    Status: "New",
    Notes: `Submitted via Cash Flow Gap Estimator\n${estimateDetail}`,
  };
  if (estimate.license) fields["MC/DOT or License"] = estimate.license;

  try {
    const airtable = await fetch(
      `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableName)}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ records: [{ fields }] }),
      },
    );

    if (!airtable.ok) {
      console.error("Calculator submission failed", airtable.status);
      return NextResponse.json({ ok: false, message: friendlyError }, { status: 502 });
    }

    let recordId = "";
    try {
      const created = (await airtable.json()) as { records?: Array<{ id?: string }> };
      recordId = created.records?.[0]?.id ?? "";
    } catch {
      recordId = "";
    }
    try {
      await notifyCalculatorLead({
        name: estimate.name,
        businessName: estimate.businessName,
        phone: estimate.phone,
        email: estimate.email,
        businessType: estimate.businessType,
        timeInBusiness: estimate.timeInBusiness,
        cashFlowGap: estimate.cashFlowGap,
        estimatedGapAmount: gap.bucket,
        license: estimate.license,
        estimateDetail,
        recordId,
      });
    } catch (error) {
      console.error("Calculator email was not sent", error instanceof Error ? error.name : "Error");
    }
  } catch (error) {
    console.error("Calculator submission error", error instanceof Error ? error.name : "Error");
    return NextResponse.json({ ok: false, message: friendlyError }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
