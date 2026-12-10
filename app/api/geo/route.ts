import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const countryHeader =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    req.headers.get("x-country-code") ||
    null;

  if (!countryHeader) {
    return NextResponse.json({ country: null });
  }

  const normalized = countryHeader.trim().toUpperCase();
  return NextResponse.json({
    country: normalized === "IN" ? "IN" : "US",
    rawCountry: normalized,
  });
}
