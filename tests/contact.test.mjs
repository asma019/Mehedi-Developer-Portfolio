/**
 * Contact endpoint tests - no network, no real mail.
 * Run: npm test
 */
import test from "node:test";
import assert from "node:assert/strict";

import { handleContact } from "../server/contact-core.mjs";
import { buildEnquiryEmail } from "../server/email-template.mjs";
import { sendViaEmailBinding } from "../server/send-email-binding.mjs";
import { sendViaResend } from "../server/send-resend.mjs";
import { sendViaSmtp, smtpConfigured, buildSmtpMail } from "../server/send-smtp.mjs";
import { resolveSender } from "../server/mailer.mjs";
import worker from "../worker/index.js";
import * as cloudflarePages from "../functions/api/contact.js";
import netlifyFunction from "../netlify/functions/contact.js";
import vercelFunction from "../api/contact.js";

const good = {
  name: "Test User",
  email: "test@example.com",
  need: "WordPress speed optimization",
  message: "Hello Mehedi, my WordPress site is slow and I would like an audit.",
};

const post = (body, headers = {}) =>
  new Request("http://example.test/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });

test("email template escapes user input, carries the need and a Reply-To + reply button", () => {
  const m = buildEnquiryEmail({ ...good, name: "A <script> B", message: "Hi & <b>there</b>" });
  assert.match(m.subject, /Project enquiry: WordPress speed optimization - A <script> B/);
  assert.ok(m.text.includes("Hi & <b>there</b>"));
  assert.ok(m.text.includes("Reply to this email"));
  assert.ok(m.html.includes("A &lt;script&gt; B"));
  assert.ok(m.html.includes("Hi &amp; &lt;b&gt;there&lt;/b&gt;"));
  assert.ok(!m.html.includes("<script>"));
  assert.deepEqual(m.replyTo, { email: "test@example.com", name: "A <script> B" });
  assert.ok(m.replyHref.startsWith("mailto:test@example.com?subject=Re%3A%20Project%20enquiry"));
  assert.ok(m.html.includes('href="mailto:test@example.com?subject=Re%3A%20Project%20enquiry'));
  assert.ok(m.html.includes("Reply to A &lt;script&gt; B &rarr;"));
});

test("core validates, blocks honeypot, rate limits and reports unconfigured mail", async () => {
  const sent = [];
  const send = async (m) => { sent.push(m); };

  let r = await handleContact(post({ ...good, message: "short" }), send, { ip: "10.1.0.1" });
  assert.equal(r.status, 400);

  r = await handleContact(new Request("http://example.test/api/contact"), send, { ip: "10.1.0.1" });
  assert.equal(r.status, 405);

  r = await handleContact(post({ ...good, website: "http://spam.example" }), send, { ip: "10.1.0.2" });
  assert.equal(r.status, 200);
  assert.equal(sent.length, 0);

  r = await handleContact(post(good), send, { ip: "10.1.0.3" });
  assert.equal(r.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].need, good.need);

  // header-injection attempt is flattened
  await handleContact(post({ ...good, name: "Bad\r\nBcc: victim@example.com" }), send, { ip: "10.1.0.4" });
  assert.ok(!/[\r\n]/.test(sent[1].name));

  // 5 per IP per hour, 6th is limited
  for (let i = 0; i < 5; i++) {
    r = await handleContact(post(good), send, { ip: "10.1.0.5" });
    assert.equal(r.status, 200);
  }
  r = await handleContact(post(good), send, { ip: "10.1.0.5" });
  assert.equal(r.status, 429);

  r = await handleContact(post(good), async () => {
    const err = new Error("no mail config");
    err.code = "MAIL_NOT_CONFIGURED";
    throw err;
  }, { ip: "10.1.0.6" });
  assert.equal(r.status, 503);
});

test("SMTP sender requires configuration and sets the visitor as Reply-To", async () => {
  assert.equal(smtpConfigured({}), false);
  assert.equal(smtpConfigured({ SMTP_HOST: "smtp.example.com", SMTP_USER: "u", SMTP_PASS: "p" }), true);
  await assert.rejects(() => sendViaSmtp(good, {}), (err) => err.code === "MAIL_NOT_CONFIGURED");

  const mail = buildSmtpMail(good, {
    SMTP_USER: "hello@mehedims.com",
    MAIL_FROM: "Mehedi Hasan <hello@mehedims.com>",
    MAIL_TO: "hello@mehedims.com",
  });
  assert.equal(mail.from, "Mehedi Hasan <hello@mehedims.com>");
  assert.equal(mail.to, "hello@mehedims.com");
  assert.equal(mail.replyTo, "Test User <test@example.com>");
  assert.match(mail.subject, /WordPress speed optimization/);
  assert.ok(mail.html.includes("Reply to Test User &rarr;"));
});

test("Resend sender builds the API payload", async () => {
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ id: "email_1" }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  try {
    await sendViaResend(good, {
      RESEND_API_KEY: "re_test",
      MAIL_FROM: "Mehedi Hasan <hello@mehedims.com>",
      MAIL_TO: "hello@mehedims.com",
    });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://api.resend.com/emails");
    assert.equal(calls[0].init.headers.Authorization, "Bearer re_test");
    const body = JSON.parse(calls[0].init.body);
    assert.deepEqual(body.to, ["hello@mehedims.com"]);
    assert.equal(body.from, "Mehedi Hasan <hello@mehedims.com>");
    assert.equal(body.reply_to, "Test User <test@example.com>");
    assert.match(body.subject, /Project enquiry: WordPress speed optimization - Test User/);
    assert.ok(body.html.includes("WordPress speed optimization"));
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("Cloudflare Email binding receives the branded message with replyTo", async () => {
  const sent = [];
  const binding = { send: async (msg) => { sent.push(msg); return { messageId: "msg_1" }; } };
  await sendViaEmailBinding(good, binding, { MAIL_FROM: "Mehedi <hello@mehedims.com>", MAIL_TO: "inbox@example.com" });
  assert.equal(sent.length, 1);
  // plain address stays a string; display names become EmailAddress objects
  assert.equal(sent[0].to, "inbox@example.com");
  assert.deepEqual(sent[0].from, { email: "hello@mehedims.com", name: "Mehedi" });
  // Cloudflare's field is replyTo (camelCase) with { email, name } - not reply_to
  assert.deepEqual(sent[0].replyTo, { email: "test@example.com", name: "Test User" });
  assert.equal(sent[0].reply_to, undefined);
  assert.match(sent[0].subject, /Project enquiry: WordPress speed optimization - Test User/);
  assert.ok(sent[0].html.includes("New project <span"));
  assert.ok(sent[0].html.includes("enquiry</span>"));
  assert.ok(sent[0].html.includes("Reply to Test User &rarr;"));

  // defaults without a display name
  await sendViaEmailBinding(good, binding, { MAIL_FROM: "no-reply@mehedims.com", MAIL_TO: "hello@mehedims.com" });
  assert.equal(sent[1].from, "no-reply@mehedims.com");
  assert.equal(sent[1].to, "hello@mehedims.com");

  await assert.rejects(() => sendViaEmailBinding(good, { send: async () => ({}) }, {}), /messageId/);
  await assert.rejects(() => sendViaEmailBinding(good, null, {}), (err) => err.code === "MAIL_NOT_CONFIGURED");
});

test("resolveSender prefers SMTP, then Resend, then reports unconfigured", async () => {
  assert.equal(typeof resolveSender({ SMTP_HOST: "h", SMTP_USER: "u", SMTP_PASS: "p" }), "function");
  assert.equal(typeof resolveSender({ RESEND_API_KEY: "re_x" }), "function");
  const none = resolveSender({});
  await assert.rejects(() => none(good), (err) => err.code === "MAIL_NOT_CONFIGURED");
});

test("Cloudflare Worker handles /api/contact with the EMAIL binding and assets otherwise", async () => {
  const sent = [];
  const assetCalls = [];
  const env = {
    EMAIL: { send: async (msg) => { sent.push(msg); return { messageId: "cf_1" }; } },
    ASSETS: { fetch: async (req) => { assetCalls.push(new URL(req.url).pathname); return new Response("asset"); } },
    MAIL_FROM: "Mehedi Hasan <hello@mehedims.com>",
    MAIL_TO: "hello@mehedims.com",
  };

  let res = await worker.fetch(
    new Request("https://mehedims.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "cf-connecting-ip": "10.2.0.1" },
      body: JSON.stringify(good),
    }),
    env,
  );
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "hello@mehedims.com");
  assert.deepEqual(sent[0].from, { email: "hello@mehedims.com", name: "Mehedi Hasan" });
  assert.deepEqual(sent[0].replyTo, { email: "test@example.com", name: "Test User" });

  res = await worker.fetch(new Request("https://mehedims.com/work/"), env);
  assert.equal(await res.text(), "asset");
  assert.deepEqual(assetCalls, ["/work/"]);

  res = await worker.fetch(
    new Request("https://mehedims.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", "cf-connecting-ip": "10.2.0.2" },
      body: JSON.stringify(good),
    }),
    { ASSETS: env.ASSETS },
  );
  assert.equal(res.status, 503);
});

test("Cloudflare Pages Function, Netlify and Vercel adapters share the handler", async () => {
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push(String(url));
    return new Response(JSON.stringify({ id: "email_2" }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  try {
    // Cloudflare Pages Function (Resend via context.env)
    let res = await cloudflarePages.onRequest({
      request: post(good, { "cf-connecting-ip": "10.3.0.1" }),
      env: { RESEND_API_KEY: "re_cf", MAIL_FROM: "Mehedi <hello@mehedims.com>", MAIL_TO: "hello@mehedims.com" },
    });
    assert.equal(res.status, 200);
    res = await cloudflarePages.onRequest({ request: post(good, { "cf-connecting-ip": "10.3.0.2" }), env: {} });
    assert.equal(res.status, 503);

    // Netlify + Vercel functions (process.env -> Resend when no SMTP)
    process.env.RESEND_API_KEY = "re_node";
    process.env.MAIL_FROM = "Mehedi <hello@mehedims.com>";
    process.env.MAIL_TO = "hello@mehedims.com";
    res = await netlifyFunction(post(good, { "x-forwarded-for": "10.3.0.3" }));
    assert.equal(res.status, 200);
    res = await vercelFunction(post(good, { "x-forwarded-for": "10.3.0.4" }));
    assert.equal(res.status, 200);
    assert.equal(calls.length, 3);
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.RESEND_API_KEY;
    delete process.env.MAIL_FROM;
    delete process.env.MAIL_TO;
  }
});
