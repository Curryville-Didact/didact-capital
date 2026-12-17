import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { referralDestination } from "@/lib/referral-destination";

const APEX_ORIGIN = "https://didactcapital.fund";

export function middleware(request: NextRequest) {
  const host = request.nextUrl.hostname.toLowerCase();
  const referral = request.nextUrl.pathname.match(/^\/r\/([^/]+)\/?$/);

  if (referral) {
    const code = safeDecode(referral[1]);
    return NextResponse.redirect(referralDestination(request.url, code), 302);
  }

  if (request.nextUrl.pathname.length > 1 && request.nextUrl.pathname.endsWith("/")) {
    const destination = new URL(request.url);
    destination.pathname = destination.pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(destination, 308);
  }

  if (host === "www.didactcapital.fund") {
    const destination = new URL(request.nextUrl.pathname + request.nextUrl.search, APEX_ORIGIN);
    return NextResponse.redirect(destination, 301);
  }

  return NextResponse.next();
}

function safeDecode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
