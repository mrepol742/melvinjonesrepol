import { NextResponse } from "next/server";

export async function POST(request: Request) {
  return NextResponse.json(
    { error: "Please update your app to latest version. Thank you." },
    { status: 410 },
  );
}
