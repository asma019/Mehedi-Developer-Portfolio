/**
 * Picks the mail transport for Node-based runtimes: SMTP when configured,
 * otherwise Resend when RESEND_API_KEY is present. If neither is set the
 * returned sender throws MAIL_NOT_CONFIGURED, and the contact handler
 * answers 503 with a clear message instead of a generic failure.
 */
import { sendViaSmtp, smtpConfigured } from "./send-smtp.mjs";
import { sendViaResend } from "./send-resend.mjs";

/** @param {Record<string, string | undefined>} [env] */
export function resolveSender(env = process.env) {
  if (smtpConfigured(env)) return (m) => sendViaSmtp(m, env);
  if (env.RESEND_API_KEY) return (m) => sendViaResend(m, env);
  return async () => {
    const err = new Error(
      "Email is not configured. Set SMTP_HOST / SMTP_USER / SMTP_PASS or RESEND_API_KEY.",
    );
    err.code = "MAIL_NOT_CONFIGURED";
    throw err;
  };
}

/** Human-readable name of the active transport, for startup logs. */
export function mailerName(env = process.env) {
  if (smtpConfigured(env)) return "SMTP";
  if (env.RESEND_API_KEY) return "Resend";
  return "not configured";
}
