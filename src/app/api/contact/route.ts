import { NextResponse, type NextRequest } from "next/server";
import {
  buildCorsHeaders,
  processContactSubmission,
} from "@/services/contactServerCore";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "local";
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: buildCorsHeaders(request.headers.get("origin")),
  });
}

export async function POST(request: NextRequest) {
  const corsHeaders = buildCorsHeaders(request.headers.get("origin"));

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Invalid JSON request body." },
      { status: 400, headers: corsHeaders }
    );
  }

  const result = await processContactSubmission(body, getClientIp(request));

  return NextResponse.json(result.body, {
    status: result.status,
    headers: {
      ...corsHeaders,
      ...(result.headers ?? {}),
    },
  });
}

