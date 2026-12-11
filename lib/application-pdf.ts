import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { ApplicationInput } from "@/lib/application-schema";
import { formatAddress, plainDashes } from "@/lib/application-schema";
import { maskSsn } from "@/lib/ssn-mask";

const navy = rgb(0.07, 0.16, 0.28);
const ink = rgb(0.12, 0.14, 0.16);
const mute = rgb(0.35, 0.38, 0.42);

export async function buildApplicationRecordPdf(applicationId: string, fields: Record<string, string>) {
  const value = (name: string) => fields[name]?.trim() || "—";
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([612, 792]);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  let y = 752;
  y = drawText(page, "DIDACT CAPITAL", 40, y, bold, 16, navy);
  y = drawText(page, "Financing application", 40, y - 4, regular, 10, mute);
  y = drawText(page, `Application ID  ${applicationId}`, 40, y - 2, bold, 11, ink);
  y -= 8;

  y = section(page, "Business", y, bold);
  y = rows(page, regular, y, [
    ["Legal name", value("Business Name")],
    ["Entity", value("Entity Type")],
    ["EIN", value("EIN")],
    ["MC number", value("MC Number")],
    ["DOT number", value("DOT Number")],
    ["Started", value("Business Start Date")],
    ["Industry", value("Industry")],
    ["Phone", value("Phone")],
    ["Email", value("Email")],
    ["Address", value("Business Address")],
  ]);

  y = section(page, "Owner", y - 6, bold);
  y = rows(page, regular, y, [
    ["Name", value("Owner Name") === "—" ? value("Full Name") : value("Owner Name")],
    ["SSN", value("SSN Masked")],
    ["Date of birth", value("Owner DOB")],
    ["Ownership", value("Ownership Percentage")],
    ["Credit score", value("Credit Score Range")],
    ["Second owner", ownerLine(fields, "Owner Two")],
    ["Third owner", ownerLine(fields, "Owner Three")],
  ]);

  y = section(page, "Funding", y - 6, bold);
  y = rows(page, regular, y, [
    ["Amount needed", value("Amount Needed")],
    ["Use of funds", value("Use of Funds")],
    ["How soon", value("How Soon")],
    ["Power units", value("Power Units")],
    ["MC/DOT number", value("Trucking MC/DOT")],
    ["Primary use of funds", value("Trucking Use of Funds")],
  ]);

  y = section(page, "Bank statements", y - 6, bold);
  y = rows(page, regular, y, [["Files", value("Bank Statement URLs")]]);
  y = drawText(page, `Submitted ${value("Created At")}`, 40, y - 8, regular, 9, mute);
  drawText(
    page,
    "Didact Capital is a matching service, not a lender. Financing is subject to lender approval.",
    40,
    36,
    regular,
    8,
    mute,
  );

  pdf.setTitle(`Didact Capital application ${applicationId}`);
  pdf.setAuthor("Didact Capital");
  return pdf.save();
}

function ownerLine(fields: Record<string, string>, label: "Owner Two" | "Owner Three") {
  const name = fields[`${label} Name`]?.trim() ?? "";
  if (!name) return "—";
  const title = fields[`${label} Title`]?.trim() || "—";
  const percentage = fields[`${label} Ownership Percentage`]?.trim() || "—";
  const phone = fields[`${label} Phone`]?.trim();
  const signer = fields[`${label} Authorized Signer`] === "true" ? "authorized signer" : "not an authorized signer";
  return [name, title, `${percentage}%`, phone, signer].filter(Boolean).join(", ");
}

export async function buildApplicationPdf(application: ApplicationInput, applicationId: string, submittedAt: Date) {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([612, 792]);
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const png = await pdf.embedPng(signatureBytes(application.signature));

  let y = 752;
  y = drawText(page, "DIDACT CAPITAL", 40, y, bold, 16, navy);
  y = drawText(page, "Financing application", 40, y - 4, regular, 10, mute);
  y = drawText(page, `Application ID  ${applicationId}`, 40, y - 2, bold, 11, ink);
  y -= 8;

  y = section(page, "Business", y, bold);
  y = rows(page, regular, y, [
    ["Legal name", application.legalBusinessName],
    ["DBA", application.dba.trim() || "—"],
    ["Entity", application.entityType],
    ["EIN", application.ein],
    ["MC number", application.mcNumber],
    ["DOT number", application.dotNumber],
    ["Started", application.businessStartDate],
    ["Industry", plainDashes(application.industry)],
    ["Phone", application.phone],
    ["Email", application.email],
    ["Address", formatAddress(application.street, application.city, application.state, application.postalCode)],
  ]);

  y = section(page, "Owner", y - 6, bold);
  y = rows(page, regular, y, [
    ["Name", application.ownerName],
    ["SSN", maskSsn(application.ssn)],
    ["Date of birth", application.dateOfBirth],
    ["Ownership", String(application.ownershipPercentage)],
    ["Credit score", plainDashes(application.creditScoreRange)],
    ["Home address", formatAddress(application.homeStreet, application.homeCity, application.homeState, application.homePostalCode)],
    ["Second owner", additionalOwnerLine(application.ownerTwoName, application.ownerTwoTitle, application.ownerTwoOwnershipPercentage, application.ownerTwoPhone, application.ownerTwoAuthorizedSigner)],
    ["Third owner", additionalOwnerLine(application.ownerThreeName, application.ownerThreeTitle, application.ownerThreeOwnershipPercentage, application.ownerThreePhone, application.ownerThreeAuthorizedSigner)],
  ]);

  y = section(page, "Funding", y - 6, bold);
  y = rows(page, regular, y, [
    ["Amount needed", plainDashes(application.amountNeeded)],
    ["Use of funds", plainDashes(application.useOfFunds)],
    ["How soon", plainDashes(application.howSoon)],
    ...truckingFundingRows(application),
  ]);

  y = section(page, "Bank statements", y - 6, bold);
  const names = application.statements.map((file) => file.name).join(", ");
  y = rows(page, regular, y, [["Files", names || "—"]]);

  y = section(page, "Signature", y - 6, bold);
  const imageWidth = 180;
  const imageHeight = Math.min(56, (png.height / png.width) * imageWidth);
  page.drawRectangle({ x: 40, y: y - imageHeight - 6, width: imageWidth + 12, height: imageHeight + 8, borderColor: rgb(0.8, 0.78, 0.72), borderWidth: 0.6 });
  page.drawImage(png, { x: 46, y: y - imageHeight - 2, width: imageWidth, height: imageHeight });
  y = y - imageHeight - 20;
  y = drawWrapped(
    page,
    "By submitting this application, you authorize Didact Capital to share your application and any supporting documents with capital providers you approve. You understand that those capital providers — not Didact Capital — may obtain credit reports, bank statements, or other information as part of their underwriting. You confirm you have read and agree to the Privacy Policy and Terms of Service.",
    40,
    y,
    regular,
    9,
    ink,
    532,
  );
  y -= 6;
  y = drawText(page, "I certify the information provided is true and correct.", 40, y, regular, 9, ink);
  y = drawText(page, `Submitted ${submittedAt.toISOString()}`, 40, y - 2, regular, 9, mute);

  drawText(
    page,
    "Didact Capital is a matching service, not a lender. Financing is subject to lender approval.",
    40,
    36,
    regular,
    8,
    mute,
  );

  pdf.setTitle(`Didact Capital application ${applicationId}`);
  pdf.setAuthor("Didact Capital");
  return pdf.save();
}

function truckingFundingRows(application: ApplicationInput): Array<[string, string]> {
  const trucking = /trucking|transportation/i.test(application.industry);
  if (!trucking && !application.powerUnits && !application.truckingMcDot && !application.truckingUseOfFunds) return [];
  return [
    ["Power units", application.powerUnits || "—"],
    ["MC/DOT number", application.truckingMcDot || "—"],
    ["Primary use of funds", application.truckingUseOfFunds || "—"],
  ];
}

function additionalOwnerLine(name: string, title: string, percentage: string, phone: string, authorizedSigner: boolean) {
  if (!name.trim()) return "—";
  const phoneText = phone.trim() ? `, ${phone.trim()}` : "";
  return `${name.trim()}, ${title}, ${percentage}%${phoneText}, ${authorizedSigner ? "authorized signer" : "not an authorized signer"}`;
}

function signatureBytes(dataUrl: string) {
  const encoded = dataUrl.slice(dataUrl.indexOf(",") + 1);
  return Buffer.from(encoded, "base64");
}

function section(page: PDFPage, title: string, y: number, font: PDFFont) {
  page.drawText(title.toUpperCase(), { x: 40, y, size: 9, font, color: navy });
  page.drawLine({ start: { x: 40, y: y - 4 }, end: { x: 572, y: y - 4 }, thickness: 0.4, color: rgb(0.75, 0.68, 0.45) });
  return y - 16;
}

function rows(page: PDFPage, font: PDFFont, y: number, pairs: Array<[string, string]>) {
  for (const [label, value] of pairs) {
    const lines = wrap(value, font, 9, 390);
    page.drawText(label, { x: 40, y, size: 9, font, color: mute });
    lines.forEach((line, index) => {
      page.drawText(line, { x: 150, y: y - index * 11, size: 9, font, color: ink });
    });
    y -= Math.max(14, lines.length * 11 + 3);
  }
  return y;
}

function drawText(page: PDFPage, text: string, x: number, y: number, font: PDFFont, size: number, color: ReturnType<typeof rgb>) {
  page.drawText(text, { x, y, size, font, color });
  return y - (size + 6);
}

function drawWrapped(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  font: PDFFont,
  size: number,
  color: ReturnType<typeof rgb>,
  maxWidth: number,
) {
  const lines = wrap(text, font, size, maxWidth);
  lines.forEach((line, index) => {
    page.drawText(line, { x, y: y - index * (size + 3), size, font, color });
  });
  return y - lines.length * (size + 3);
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : ["—"];
}
