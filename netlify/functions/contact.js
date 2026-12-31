/**
 * Netlify Function (v2, web-standard), exposed at /api/contact by the
 * redirect in netlify.toml. Sends over SMTP (nodemailer) when SMTP_* is set,
 * otherwise through Resend if RESEND_API_KEY is present.
 *
 * Set SMTP_* / RESEND_API_KEY / MAIL_FROM / MAIL_TO in
 * Netlify -> Site configuration -> Environment variables (see .env.example).
 */
import { handleContact } from "../../server/contact-core.mjs";
import { resolveSender } from "../../server/mailer.mjs";

export default async function handler(request) {
  const ip =
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    request.headers.get("client-ip") ||
    "unknown";
  return handleContact(request, resolveSender(process.env), { ip });
}
