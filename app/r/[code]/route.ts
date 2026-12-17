import { NextResponse } from "next/server";
import { referralDestination } from "@/lib/referral-destination";

export function GET(request: Request, { params }: { params: { code: string } }) {
  return NextResponse.redirect(referralDestination(request.url, params.code), 302);
}
