/**
 * Cloudflare Worker entry: serves the static site from dist/ (Assets
 * binding) and handles POST /api/contact.
 *
 * Mail delivery:
 *   1. Cloudflare Email Sending binding (env.EMAIL, a [[send_email]] binding
 *      in wrangler.toml) - the default, no API token needed.
 *   2. Resend HTTP API (env.RESEND_API_KEY) - automatic fallback if the
 *      binding is not configured.
 *
 * Static assets are served by Cloudflare for matching files; this Worker
 * only handles /api/contact and any unmatched paths (404-page handling is
 * configured in wrangler.toml).
 */
import { handleContact } from "../server/contact-core.mjs";
import { sendViaEmailBinding } from "../server/send-email-binding.mjs";
import { sendViaResend } from "../server/send-resend.mjs";

/** @param {Record<string, unknown>} env */
function resolveSender(env) {
  const config = {
    MAIL_TO: env.MAIL_TO,
    MAIL_FROM: env.MAIL_FROM,
    RESEND_API_KEY: env.RESEND_API_KEY,
  };

  if (env.EMAIL) return (m) => sendViaEmailBinding(m, env.EMAIL, config);
  if (env.RESEND_API_KEY) return (m) => sendViaResend(m, config);

  return async () => {
    const err = new Error(
      "Email is not configured. Bind EMAIL (send_email in wrangler.toml) or set RESEND_API_KEY.",
    );
    err.code = "MAIL_NOT_CONFIGURED";
    throw err;
  };
}

export default {
  /**
   * @param {Request} request
   * @param {Record<string, any>} env
   */
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      const ip =
        request.headers.get("cf-connecting-ip") ||
        (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
        "unknown";
      return handleContact(request, resolveSender(env), { ip });
    }

    return env.ASSETS.fetch(request);
  },
};
