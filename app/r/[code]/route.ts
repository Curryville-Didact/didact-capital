import { NextResponse } from "next/server";
import { sanitizeSource } from "@/lib/source";

export function GET(request: Request, { params }: { params: { code: string } }) {
  const source = sanitizeSource(params.code);
  const destination = new URL("/", request.url);
  destination.hash = "get-funding";
  destination.searchParams.set("source", source);
  return NextResponse.redirect(destination, 302);
}
