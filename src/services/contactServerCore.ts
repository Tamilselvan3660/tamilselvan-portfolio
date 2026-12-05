import nodemailer from "nodemailer";
import { contactFormSchema, sanitizeHeaderText } from "@/utils/contactSchema";

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_HUMAN_SUBMIT_MS = 1500;
const MAX_URLS_IN_MESSAGE = 4;

const rateLimitStore = new Map<string, RateLimitBucket>();

export interface ContactApiResult {
  status: number;
  body: {
    ok: boolean;
    message?: string;
    error?: string;
    code?: string;
    fieldErrors?: Record<string, string[] | undefined>;
  };
  headers?: Record<string, string>;
}

/**
 * Resolves strict CORS headers against ALLOWED_ORIGINS env var or localhost fallback.
 */
export function buildCorsHeaders(requestOrigin: string | null): Record<string, string> {
  const configured = (process.env.ALLOWED_ORIGINS ?? "http://localhost:3000")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  const allowOrigin =
    requestOrigin && configured.includes(requestOrigin)
      ? requestOrigin
      : configured[0] ?? "http://localhost:3000";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

/**
 * Enforces in-memory per-IP rate limiting (5 submissions per 15 minutes).
 */
export function checkContactRateLimit(clientIp: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();

  // Opportunistic stale bucket cleanup
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }

  const current = rateLimitStore.get(clientIp);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(clientIp, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

interface SmtpSettings {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
}

function loadSmtpSettings(): SmtpSettings | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();

  if (!host || !user || !pass || !to) {
    return null;
  }

  const port = Number.parseInt(process.env.SMTP_PORT ?? "587", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const from = process.env.SMTP_FROM?.trim() || user;

  return {
    host,
    port: Number.isFinite(port) ? port : 587,
    secure,
    user,
    pass,
    from,
    to,
  };
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Validates, rate-limits, spam-checks, and delivers a contact message via SMTP.
 */
export async function processContactSubmission(
  rawBody: unknown,
  clientIp: string
): Promise<ContactApiResult> {
  const rate = checkContactRateLimit(clientIp);
  if (!rate.allowed) {
    return {
      status: 429,
      headers: { "Retry-After": String(rate.retryAfterSeconds) },
      body: {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many messages sent recently. Please wait a few minutes before trying again.",
      },
    };
  }

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
    };
  }

  const data = parsed.data;

  // Spam protection: honeypot filled, impossibly fast submit, or link flood
  const urlMatches = data.message.match(/https?:\/\//gi) ?? [];
  const submittedTooFast =
    typeof data.formStartedAt === "number" &&
    data.formStartedAt > 0 &&
    Date.now() - data.formStartedAt < MIN_HUMAN_SUBMIT_MS;

  if (data.website.trim().length > 0 || submittedTooFast || urlMatches.length > MAX_URLS_IN_MESSAGE) {
    return {
      status: 400,
      body: {
        ok: false,
        code: "SPAM_REJECTED",
        error: "Your submission could not be verified. Please wait a moment and submit again.",
      },
    };
  }

  const smtp = loadSmtpSettings();
  if (!smtp) {
    return {
      status: 503,
      body: {
        ok: false,
        code: "SMTP_NOT_CONFIGURED",
        error:
          "Email delivery is not configured on the server yet. Configure SMTP environment variables to enable live delivery.",
      },
    };
  }

  const safeName = sanitizeHeaderText(data.fullName);
  const safeEmail = sanitizeHeaderText(data.email);
  const safeSubject = sanitizeHeaderText(data.subject);
  const cleanMessage = data.message.trim();

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
      tls: {
        rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== "false",
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtp.from}>`,
      to: smtp.to,
      replyTo: `"${safeName}" <${safeEmail}>`,
      subject: `[Portfolio] ${safeSubject}`,
      text: `New Portfolio Inquiry\n\nName: ${safeName}\nEmail: ${safeEmail}\nSubject: ${safeSubject}\n\nMessage:\n${cleanMessage}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;background:#08080C;color:#FFFFFF;padding:24px;border-radius:12px;">
          <h2 style="margin:0 0 12px;color:#FF647C;">New Portfolio Inquiry</h2>
          <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(safeEmail)}</p>
          <p style="margin:4px 0 16px;"><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
          <div style="background:#110D12;padding:16px;border-radius:8px;border:1px solid #B91C3B;white-space:pre-wrap;color:#DFDFE6;">${escapeHtml(cleanMessage)}</div>
        </div>
      `,
    });

    return {
      status: 200,
      body: {
        ok: true,
        message: "Thank you! Your message has been delivered successfully.",
      },
    };
  } catch (err) {
    // Log sanitized diagnostic server-side only; never expose credentials or raw SMTP errors
    console.error("[contact-api] SMTP delivery failed:", err instanceof Error ? err.name : "Error");
    return {
      status: 502,
      body: {
        ok: false,
        code: "DELIVERY_FAILED",
        error: "Unable to deliver your message right now. Please try again shortly.",
      },
    };
  }
}

