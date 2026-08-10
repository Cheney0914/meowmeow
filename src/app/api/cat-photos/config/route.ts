import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    blobConfigured: Boolean(process.env.MEWMEW_BLOB_READ_WRITE_TOKEN),
    expectedEnv: "MEWMEW_BLOB_READ_WRITE_TOKEN",
    hasLegacyBlobToken: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
  });
}
