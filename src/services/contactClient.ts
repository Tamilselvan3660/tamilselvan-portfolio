import type { ContactFormValues } from "@/utils/contactSchema";

export interface ContactSubmitResponse {
  ok: boolean;
  message?: string;
  error?: string;
  code?: string;
  fieldErrors?: Record<string, string[] | undefined>;
}

/**
 * Submits validated contact form payloads to the configured API endpoint.
 */
export async function submitContactForm(
  payload: ContactFormValues
): Promise<ContactSubmitResponse> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_API_URL?.trim() || "/api/contact";

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as ContactSubmitResponse | null;

  if (!response.ok || !data?.ok) {
    return {
      ok: false,
      error:
        data?.error ||
        "Unable to send your message right now. Please verify your details and try again.",
      code: data?.code,
      fieldErrors: data?.fieldErrors,
    };
  }

  return data;
}

