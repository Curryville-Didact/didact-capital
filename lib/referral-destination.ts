import { sanitizeSource } from "@/lib/source";

const APEX_ORIGIN = "https://didactcapital.fund";

export function referralDestination(requestUrl: string, code: string) {
  const current = new URL(requestUrl);
  const host = current.hostname.toLowerCase();
  const local = host === "localhost" || host === "127.0.0.1";
  const destination = new URL("/", local ? current.origin : APEX_ORIGIN);
  destination.searchParams.set("source", sanitizeSource(code));
  destination.hash = "get-funding";
  return destination;
}
