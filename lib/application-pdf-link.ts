/**
 * Application PDFs and bank statements are stored in a private Vercel Blob store.
 * The raw blob URL returns 403, so Airtable stores site links instead:
 *   https://www.didactcapital.fund/api/download-pdf?id=DC-...
 *   https://www.didactcapital.fund/api/download-pdf?id=DC-...&type=statement&filename=....pdf
 * Those links do not expire. Each request resolves the private object and
 * redirects through a Blob read URL signed for five minutes. The store stays private.
 * Statement links are saved one per line so every uploaded PDF stays visible.
 */
export const APPLICATION_PDF_SIGNED_URL_MS = 5 * 60 * 1000;

const SITE_ORIGIN = "https://www.didactcapital.fund";
const statementFilenamePattern = /^[A-Za-z0-9][A-Za-z0-9._-]{0,160}\.pdf$/;

export function applicationPdfDownloadUrl(applicationId: string) {
  return `${SITE_ORIGIN}/api/download-pdf?id=${encodeURIComponent(applicationId)}`;
}

export function applicationPdfPathname(applicationId: string, storedUrl: string) {
  const fromBlob = blobPathname(storedUrl);
  if (fromBlob.startsWith("applications/") && fromBlob.endsWith(".pdf")) return fromBlob;
  return `applications/application-${applicationId}.pdf`;
}

export function statementDownloadUrl(applicationId: string, filename: string) {
  const params = new URLSearchParams({
    id: applicationId,
    type: "statement",
    filename,
  });
  return `${SITE_ORIGIN}/api/download-pdf?${params.toString()}`;
}

export function statementDownloadList(applicationId: string, filenames: string[]) {
  return filenames.map((filename) => statementDownloadUrl(applicationId, filename)).join("\n");
}

/** Airtable only linkifies the first URL in a long-text field, so each statement also gets its own URL field. */
export function statementUrlFields(applicationId: string, filenames: string[]) {
  const fields: Record<string, string> = {};
  filenames.slice(0, 5).forEach((filename, index) => {
    fields[`Statement ${index + 1} URL`] = statementDownloadUrl(applicationId, filename);
  });
  return fields;
}

export function statementFilenames(stored: string) {
  const names: string[] = [];
  for (const entry of stored.split(/[\n,]+/)) {
    const filename = statementFilename(entry.trim());
    if (filename && !names.includes(filename)) names.push(filename);
  }
  return names;
}

export function statementBlobPath(filename: string) {
  return `statements/${filename}`;
}

function statementFilename(value: string) {
  if (!value || value.includes("..")) return "";
  if (statementFilenamePattern.test(value)) return value;
  try {
    const url = new URL(value);
    const fromQuery = url.searchParams.get("filename")?.trim() ?? "";
    if (statementFilenamePattern.test(fromQuery)) return fromQuery;
    const fromPath = decodeURIComponent(url.pathname).split("/").pop() ?? "";
    if (statementFilenamePattern.test(fromPath)) return fromPath;
  } catch {
    return "";
  }
  return "";
}

export function blobPathname(pdfUrl: string) {
  try {
    const url = new URL(pdfUrl);
    if (!url.hostname.endsWith(".blob.vercel-storage.com")) return "";
    const pathname = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    if (!pathname || pathname.includes("..")) return "";
    return pathname;
  } catch {
    return "";
  }
}
