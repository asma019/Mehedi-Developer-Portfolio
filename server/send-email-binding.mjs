/**
 * Sends a contact enquiry through Cloudflare's Email Sending binding.
 * No API token is needed: the binding is declared in wrangler.toml under
 * [[send_email]] (name = "EMAIL") and exposed to the Worker as env.EMAIL.
 *
 * Used by worker/index.js on Cloudflare Workers; the from address must be
 * a verified domain in the Cloudflare account (MAIL_FROM, e.g.
 * "Mehedi Hasan <hello@mehedims.com>", MAIL_TO for the inbox).
 */
import { buildEnquiryEmail } from "./email-template.mjs";

/**
 * @param {{ name: string, email: string, need?: string, message: string }} m
 * @param {{ send: (msg: Record<string, string>) => Promise<{ messageId?: string }> }} emailBinding
 * @param {Record<string, string | undefined>} [env]
 */
export async function sendViaEmailBinding(m, emailBinding, env = {}) {
  if (!emailBinding || typeof emailBinding.send !== "function") {
    const err = new Error(
      "Cloudflare EMAIL binding is not configured - add [[send_email]] to wrangler.toml.",
    );
    err.code = "MAIL_NOT_CONFIGURED";
    throw err;
  }

  const { subject, text, html } = buildEnquiryEmail(m);

  const response = await emailBinding.send({
    to: env.MAIL_TO || "hello@mehedims.com",
    from: env.MAIL_FROM || "no-reply@mehedims.com",
    reply_to: m.email,
    subject,
    html,
    text,
  });

  if (!response || !response.messageId) {
    throw new Error("Email sending failed - no messageId returned");
  }

  return response;
}
