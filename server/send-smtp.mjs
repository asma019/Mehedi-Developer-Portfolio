/**
 * Sends a contact enquiry over SMTP with nodemailer.
 * Config (env): SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS,
 *               MAIL_FROM, MAIL_TO   (see .env.example)
 *
 * Works on the Node server (`npm start`), Netlify Functions and Vercel.
 * Cloudflare Pages Functions cannot open raw SMTP sockets - use Resend there.
 */
import nodemailer from "nodemailer";
import { buildEnquiryEmail } from "./email-template.mjs";

/** @param {Record<string, string | undefined>} [env] */
export function smtpConfigured(env = process.env) {
  return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);
}

/**
 * @param {{ name: string, email: string, need?: string, message: string }} m
 * @param {Record<string, string | undefined>} [env]
 */
export async function sendViaSmtp(m, env = process.env) {
  const host = env.SMTP_HOST;
  const port = Number(env.SMTP_PORT) || 587;
  const user = env.SMTP_USER;
  const pass = env.SMTP_PASS;

  if (!host || !user || !pass) {
    const err = new Error("SMTP is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS.");
    err.code = "MAIL_NOT_CONFIGURED";
    throw err;
  }

  const secure = env.SMTP_SECURE === "true" || (env.SMTP_SECURE === undefined && port === 465);

  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const { subject, text, html } = buildEnquiryEmail(m);

  await transport.sendMail({
    from: env.MAIL_FROM || `Portfolio <${user}>`,
    to: env.MAIL_TO || "hello@mehedims.com",
    replyTo: `${m.name} <${m.email}>`,
    subject,
    text,
    html,
  });
}
