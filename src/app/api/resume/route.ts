import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

/**
 * Streams the supplied PDF resume file as a downloadable attachment.
 */
export async function GET() {
  const resumeFilePath = path.join(
    process.cwd(),
    "public",
    "resume",
    "Tamilselvan-Resume.pdf"
  );

  try {
    const fileBuffer = await fs.readFile(resumeFilePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Tamilselvan-Resume.pdf"',
        "Content-Length": String(fileBuffer.byteLength),
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Resume file is currently unavailable." },
      { status: 404 }
    );
  }
}

