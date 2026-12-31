/**
 * Sends a contact enquiry through Cloudflare's Email Sending binding.
 * No API token is needed: the binding is declared in wrangler.toml under
 * [[send_email]] (name = "EMAIL") and exposed to the Worker as env.EMAIL.
 *
 * Used by worker/index.js on Cloudflare Workers; the from address must be
 * a verified domain in the Cloudflare account (MAIL_FROM, e.g.
 * "Mehedi Hasan <hello@mehedims.com>", MAIL_TO for the inbox).
 *
 * The visitor is set as Reply-To (Cloudflare's field is `replyTo`, an
 * EmailAddress object), so a single click on Reply answers them directly.
 */
import { buildEnquiryEmail } from "./email-template.mjs";

/**
 * Turn "Name <email>" or a plain address into what the binding expects:
 * a plain string when there is no display name, an EmailAddress object
 * ({ email, name }) when there is one.
 */
function address(value) {
  const s = String(value ?? "").trim();
  const m = s.match(/^(.*?)\s*<([^>\s]+)>$/);
  if (m && m[1].trim()) return { email: m[2].trim(), name: m[1].trim().replace(/^"|"$/g, "") };
  return s.replace(/^<|>$/g, "");
}

/**
 * @param {{ name: string, email: string, need?: string, message: string }} m
 * @param {{ send: (msg: Record<string, unknown>) => Promise<{ messageId?: string }> }} emailBinding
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
    from: address(env.MAIL_FROM || "no-reply@mehedims.com"),
    to: address(env.MAIL_TO || "hello@mehedims.com"),
    replyTo: { email: m.email, name: m.name },
    subject,
    html,
    text,
  });

  if (!response || !response.messageId) {
    throw new Error("Email sending failed - no messageId returned");
  }

  return response;
}
