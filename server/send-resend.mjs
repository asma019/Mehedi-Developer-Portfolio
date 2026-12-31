/**
 * Sends a contact enquiry through the Resend HTTP API.
 * Config (env): RESEND_API_KEY, MAIL_FROM, MAIL_TO   (see .env.example)
 *
 * Used by the Cloudflare Pages Function (Workers cannot open raw SMTP
 * sockets), and as an automatic fallback elsewhere when no SMTP is set.
 * https://resend.com - verify the sending domain before going live.
 */
import { buildEnquiryEmail } from "./email-template.mjs";

/**
 * @param {{ name: string, email: string, need?: string, message: string }} m
 * @param {Record<string, string | undefined>} [env]
 */
export async function sendViaResend(m, env = process.env) {
  const key = env.RESEND_API_KEY;
  if (!key) {
    const err = new Error("Resend is not configured. Set RESEND_API_KEY.");
    err.code = "MAIL_NOT_CONFIGURED";
    throw err;
  }

  const { subject, text, html } = buildEnquiryEmail(m);

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: env.MAIL_FROM || "Portfolio <onboarding@resend.dev>",
      to: [env.MAIL_TO || "hello@mehedims.com"],
      reply_to: `${m.name} <${m.email}>`,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Resend API error ${res.status}: ${detail.slice(0, 300)}`);
  }
}
