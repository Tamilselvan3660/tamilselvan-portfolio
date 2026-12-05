import { z } from "zod";

/**
 * Shared client + server validation schema for contact form submissions.
 */
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(150, "Subject must be under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message must be under 3000 characters."),
  // Honeypot anti-spam trap (must remain empty for human users)
  website: z.string().max(200).optional().default(""),
  // Client mount timestamp for fast-bot detection
  formStartedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/**
 * Strips CR/LF and control characters to prevent email header injection.
 */
export function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n\t\0\x1f\x7f]/g, " ").trim();
}

