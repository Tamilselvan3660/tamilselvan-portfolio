"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  GitBranch,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/animations/MotionPrimitives";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { GradientText } from "@/components/ui/GradientText";
import { SITE_CONFIG } from "@/config/site";
import { Section } from "@/layouts/Section";
import { submitContactForm } from "@/services/contactClient";
import { contactFormSchema } from "@/utils/contactSchema";
import { cn } from "@/utils/cn";

type FormFields = {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FIELDS: FormFields = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

/**
 * Full-stack Contact section with Zod client/server validation, spam traps,
 * real server-confirmed submission states, verified links, and resume download.
 */
export function ContactSection() {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formStartedAtRef = useRef<number>(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const handleFieldChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormFields;
    setFields((prev) => ({ ...prev, [key]: value }));

    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setFeedbackMessage("");
    }
  };

  const handleCopyEmail = async () => {
    if (!SITE_CONFIG.email) return;
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = contactFormSchema.safeParse({
      ...fields,
      formStartedAt: formStartedAtRef.current,
    });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setErrors({
        fullName: flattened.fullName?.[0],
        email: flattened.email?.[0],
        subject: flattened.subject?.[0],
        message: flattened.message?.[0],
      });
      setStatus("error");
      setFeedbackMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    setErrors({});
    setFeedbackMessage("");

    try {
      const result = await submitContactForm(parsed.data);

      if (!result.ok) {
        if (result.fieldErrors) {
          setErrors({
            fullName: result.fieldErrors.fullName?.[0],
            email: result.fieldErrors.email?.[0],
            subject: result.fieldErrors.subject?.[0],
            message: result.fieldErrors.message?.[0],
          });
        }
        setStatus("error");
        setFeedbackMessage(
          result.error || "Message delivery could not be confirmed by the server."
        );
        return;
      }

      // Only show success after the server explicitly confirms delivery
      setStatus("success");
      setFeedbackMessage(
        result.message || "Thank you! Your message has been delivered."
      );
      setFields(INITIAL_FIELDS);
      formStartedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while contacting the server. Please try again."
      );
    }
  };

  const handleResetSuccess = () => {
    setStatus("idle");
    setFeedbackMessage("");
    formStartedAtRef.current = Date.now();
  };

  const githubLink = SITE_CONFIG.socials.find((s) => s.id === "github")?.href ?? null;
  const linkedinLink = SITE_CONFIG.socials.find((s) => s.id === "linkedin")?.href ?? null;

  return (
    <Section
      id="contact"
      surface="secondary"
      eyebrow="06 / CONTACT & RESUME"
      title={
        <>
          Let&apos;s Connect.{" "}
          <span className="block sm:inline">
            Let&apos;s Build{" "}
            <GradientText variant="aurora">Something Intelligent.</GradientText>
          </span>
        </>
      }
      description="Reach out for software engineering internships, full-stack & AI projects, or technical collaborations."
    >
      <GlowEffect
        tone="violet"
        size="lg"
        className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 opacity-20"
      />

      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Reveal>
            <GlassCard padding="md" className="border-white/12">
              <Badge tone="cyan" pulse>
                {SITE_CONFIG.availability}
              </Badge>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0AA]">
                Connect via verified links or send a message directly using the secure
                contact form.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#08080C]/75 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B91C3B]/40 bg-[#B91C3B]/15 text-[#FF647C]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0AA]">
                        Professional Email
                      </p>
                      {SITE_CONFIG.email ? (
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="block truncate text-sm font-medium text-white hover:text-[#FF647C]"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      ) : (
                        <p className="text-xs text-[#6E6A75]">
                          Set verified email in src/config/site.ts
                        </p>
                      )}
                    </div>
                  </div>

                  {SITE_CONFIG.email && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#A0A0AA] transition-colors hover:border-[#FF1744]/50 hover:text-white cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5 text-[#FF647C]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#08080C]/75 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF1744]/35 bg-[#FF1744]/12 text-[#FF647C]">
                      <GitBranch className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0AA]">
                        GitHub
                      </p>
                      {githubLink ? (
                        <a
                          href={githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-white hover:text-[#FF647C]"
                        >
                          View Profile
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <p className="text-xs text-[#6E6A75]">
                          Set verified URL in src/config/site.ts
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#08080C]/75 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B91C3B]/40 bg-[#B91C3B]/15 text-[#FF647C]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A0A0AA]">
                        LinkedIn
                      </p>
                      {linkedinLink ? (
                        <a
                          href={linkedinLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-white hover:text-[#FF647C]"
                        >
                          Connect on LinkedIn
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <p className="text-xs text-[#6E6A75]">
                          Set verified URL in src/config/site.ts
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassCard padding="md" className="border-[#B91C3B]/35">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF647C]">
                    Curriculum Vitae
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                    Download Resume
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A0A0AA]">
                    Includes verified education, skills, projects, and coding achievements in
                    PDF format.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                {SITE_CONFIG.resumePath ? (
                  <Button
                    variant="primary"
                    size="md"
                    href={SITE_CONFIG.resumePath}
                    download={SITE_CONFIG.resumeFileName}
                    leftIcon={<Download className="h-4 w-4" />}
                    className="w-full"
                  >
                    Download PDF Resume
                  </Button>
                ) : (
                  <Badge tone="neutral">Resume PDF not yet attached</Badge>
                )}
              </div>
            </GlassCard>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <GlassCard padding="lg" interactive={false} className="border-[#B91C3B]/28">
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center py-10 text-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FF1744]/45 bg-[#B91C3B]/20 text-[#FF647C] shadow-[0_0_28px_-6px_rgba(255,23,68,0.6)]">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    Message Delivered
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#DFDFE6] sm:text-base">
                    {feedbackMessage}
                  </p>
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={handleResetSuccess}
                    className="mt-7"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        Send a Message
                      </h3>
                      <p className="mt-0.5 text-xs text-[#A0A0AA]">
                        All fields are validated both client-side and server-side.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#FF647C]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Rate-Limited &amp; Protected
                    </span>
                  </div>

                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.website}
                      onChange={handleFieldChange}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#DFDFE6]"
                      >
                        Full Name <span className="text-[#FF1744]">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Tamilselvan"
                        value={fields.fullName}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "error-fullName" : undefined}
                        className={cn(
                          "w-full rounded-xl border bg-[#08080C]/85 px-4 py-3 text-sm text-white placeholder-[#6E6A75] transition-colors focus:outline-none focus:ring-2",
                          errors.fullName
                            ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/25"
                            : "border-white/14 focus:border-[#FF1744] focus:ring-[#FF1744]/25"
                        )}
                      />
                      {errors.fullName && (
                        <p id="error-fullName" className="mt-1.5 text-xs text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#DFDFE6]"
                      >
                        Email Address <span className="text-[#FF1744]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={fields.email}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "error-email" : undefined}
                        className={cn(
                          "w-full rounded-xl border bg-[#08080C]/85 px-4 py-3 text-sm text-white placeholder-[#6E6A75] transition-colors focus:outline-none focus:ring-2",
                          errors.email
                            ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/25"
                            : "border-white/14 focus:border-[#FF1744] focus:ring-[#FF1744]/25"
                        )}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#DFDFE6]"
                    >
                      Subject <span className="text-[#FF1744]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Internship Opportunity / AI Architecture Discussion"
                      value={fields.subject}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "error-subject" : undefined}
                      className={cn(
                        "w-full rounded-xl border bg-[#08080C]/85 px-4 py-3 text-sm text-white placeholder-[#6E6A75] transition-colors focus:outline-none focus:ring-2",
                        errors.subject
                          ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/25"
                          : "border-white/14 focus:border-[#FF1744] focus:ring-[#FF1744]/25"
                      )}
                    />
                    {errors.subject && (
                      <p id="error-subject" className="mt-1.5 text-xs text-red-400">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-xs uppercase tracking-wider text-[#DFDFE6]"
                      >
                        Message <span className="text-[#FF1744]">*</span>
                      </label>
                      <span className="font-mono text-[11px] text-[#6E6A75] tabular-nums">
                        {fields.message.length} / 3000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Share details about your role, project, or collaboration..."
                      value={fields.message}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "error-message" : undefined}
                      className={cn(
                        "w-full resize-y rounded-xl border bg-[#08080C]/85 px-4 py-3 text-sm text-white placeholder-[#6E6A75] transition-colors focus:outline-none focus:ring-2",
                        errors.message
                          ? "border-red-400/70 focus:border-red-400 focus:ring-red-400/25"
                          : "border-white/14 focus:border-[#FF1744] focus:ring-[#FF1744]/25"
                      )}
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && feedbackMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-500/10 p-3.5 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>{feedbackMessage}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === "submitting"}
                    leftIcon={
                      status === "submitting" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )
                    }
                    className="w-full"
                  >
                    {status === "submitting" ? "Sending Message..." : "Send Message"}
                  </Button>
                </form>
              )}
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
