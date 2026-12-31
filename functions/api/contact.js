/**
 * Cloudflare Pages Function: POST /api/contact
 * File path functions/api/contact.js maps to /api/contact on Pages.
 *
 * Workers cannot open raw SMTP sockets, so this adapter sends through the
 * Resend HTTP API. Set RESEND_API_KEY, MAIL_FROM and MAIL_TO in
 * Cloudflare Pages -> Settings -> Environment variables (see .env.example).
 */
import { handleContact } from "../../server/contact-core.mjs";
import { sendViaResend } from "../../server/send-resend.mjs";

export async function onRequest(context) {
  const { request } = context;
  const env = context.env || {};
  const ip =
    request.headers.get("cf-connecting-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown";
  return handleContact(request, (m) => sendViaResend(m, env), { ip });
}
