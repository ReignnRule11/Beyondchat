import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(
    { status: "ok", service: "beyondchat-web" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
