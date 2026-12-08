/**
 * Application PDFs are stored in a private Vercel Blob store. The raw blob URL
 * returns 403, so Airtable stores this site link instead:
 *   https://www.didactcapital.fund/api/download-pdf?id=DC-...
 * That link does not expire. Each request resolves the private object and
 * redirects through a Blob read URL signed for five minutes. The store stays private.
 */
export const APPLICATION_PDF_SIGNED_URL_MS = 5 * 60 * 1000;

const SITE_ORIGIN = "https://www.didactcapital.fund";

export function applicationPdfDownloadUrl(applicationId: string) {
  return `${SITE_ORIGIN}/api/download-pdf?id=${encodeURIComponent(applicationId)}`;
}

export function applicationPdfPathname(applicationId: string, storedUrl: string) {
  const fromBlob = blobPathname(storedUrl);
  if (fromBlob.startsWith("applications/") && fromBlob.endsWith(".pdf")) return fromBlob;
  return `applications/application-${applicationId}.pdf`;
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
