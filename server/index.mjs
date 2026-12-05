import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import { z } from "zod";

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    // .env.local is optional
  }
  try {
    process.loadEnvFile(".env");
  } catch {
    // .env is optional
  }
}

const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional().default(""),
  formStartedAt: z.number().optional(),
});

function sanitizeHeaderText(value) {
  return String(value).replace(/[\r\n\t\0\x1f\x7f]/g, " ").trim();
}

function escapeHtml(input) {
  return String(input)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const app = express();
const port = Number.parseInt(process.env.CONTACT_API_PORT || "4000", 10);

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS_ORIGIN_DENIED"));
      }
    },
    methods: ["POST", "GET", "OPTIONS"],
  })
);

app.use((err, _req, res, next) => {
  if (err && err.message === "CORS_ORIGIN_DENIED") {
    return res.status(403).json({
      ok: false,
      code: "CORS_FORBIDDEN",
      error: "Origin is not permitted by CORS policy.",
    });
  }
  return next(err);
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    code: "RATE_LIMITED",
    error: "Too many requests. Please wait a few minutes and try again.",
  },
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "contact-api" });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      code: "VALIDATION_ERROR",
      error: "Please check your inputs and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }

  const data = parsed.data;
  const urlMatches = data.message.match(/https?:\/\//gi) || [];
  const tooFast =
    typeof data.formStartedAt === "number" &&
    data.formStartedAt > 0 &&
    Date.now() - data.formStartedAt < 1500;

  if (data.website.trim().length > 0 || tooFast || urlMatches.length > 4) {
    return res.status(400).json({
      ok: false,
      code: "SPAM_REJECTED",
      error: "Submission failed spam verification.",
    });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO_EMAIL } =
    process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    return res.status(503).json({
      ok: false,
      code: "SMTP_NOT_CONFIGURED",
      error: "Email delivery is not configured on the server yet.",
    });
  }

  const safeName = sanitizeHeaderText(data.fullName);
  const safeEmail = sanitizeHeaderText(data.email);
  const safeSubject = sanitizeHeaderText(data.subject);
  const cleanMessage = data.message.trim();

  try {
    const parsedPort = Number.parseInt(SMTP_PORT || "587", 10);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number.isFinite(parsedPort) ? parsedPort : 587,
      secure: SMTP_SECURE === "true" || parsedPort === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${SMTP_FROM || SMTP_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: `"${safeName}" <${safeEmail}>`,
      subject: `[Portfolio] ${safeSubject}`,
      text: `Name: ${safeName}\nEmail: ${safeEmail}\nSubject: ${safeSubject}\n\n${cleanMessage}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(safeName)}</p><p><strong>Email:</strong> ${escapeHtml(safeEmail)}</p><p><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p><pre>${escapeHtml(cleanMessage)}</pre>`,
    });

    return res.json({
      ok: true,
      message: "Thank you! Your message has been delivered successfully.",
    });
  } catch (err) {
    console.error("[express-contact-api] SMTP error:", err instanceof Error ? err.name : "Error");
    return res.status(502).json({
      ok: false,
      code: "DELIVERY_FAILED",
      error: "Unable to deliver your message right now.",
    });
  }
});

app.listen(port, () => {
  console.log(`Express Contact API listening on http://localhost:${port}`);
});

