/**
 * Enquiry email shared by every transport (SMTP, Resend, Cloudflare Email
 * binding). Styled like the website: navy hero with the blue logo tile,
 * dot grid and sky accent line, hairline rules with rivets, blue square
 * eyebrows, a blue-accented message block, a gradient Reply button and the
 * navy footer with the wordmark.
 *
 * Inline styles and table layout only, so it renders in Gmail, Apple Mail,
 * Outlook and mobile clients. The visitor is set as Reply-To by every
 * sender, so a single click on Reply answers them directly; the in-email
 * button does the same via mailto.
 */
const SITE = "https://mehedims.com";
const FONT = "Figtree,'Segoe UI',Helvetica,Arial,sans-serif";

const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Blue square + uppercase label, like the site's section eyebrows. */
const eyebrow = (label) => `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
    <tr>
      <td valign="middle" style="padding-right:8px;font-size:0;line-height:0;">
        <div style="width:7px;height:7px;border-radius:2px;background-color:#155cee;font-size:0;line-height:0;">&nbsp;</div>
      </td>
      <td valign="middle" style="font-family:${FONT};font-size:10.5px;font-weight:700;letter-spacing:.17em;text-transform:uppercase;line-height:1;color:#155cee;">${label}</td>
    </tr>
  </table>`;

/** Hairline rule with a rivet circle at each end, like the site's sections. */
const rivetRule = () => `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
    <tr>
      <td width="7" style="width:7px;font-size:0;line-height:0;">
        <div style="width:7px;height:7px;border-radius:50%;border:1px solid #c7d8f1;background-color:#ffffff;font-size:0;line-height:0;">&nbsp;</div>
      </td>
      <td style="padding:0 7px;font-size:0;line-height:0;">
        <div style="height:1px;line-height:1px;font-size:0;background-color:#e4e7ec;">&nbsp;</div>
      </td>
      <td width="7" style="width:7px;font-size:0;line-height:0;">
        <div style="width:7px;height:7px;border-radius:50%;border:1px solid #c7d8f1;background-color:#ffffff;font-size:0;line-height:0;">&nbsp;</div>
      </td>
    </tr>
  </table>`;

/** @param {{ name: string, email: string, need?: string, message: string }} m */
export function buildEnquiryEmail({ name, email, need, message }) {
  const subject = need ? `Project enquiry: ${need} - ${name}` : `Project enquiry from ${name}`;
  const firstName = String(name || "").trim().split(/\s+/)[0] || "them";
  const replySubject = `Re: ${subject}`;
  const replyHref = `mailto:${email}?subject=${encodeURIComponent(replySubject)}`;
  const excerpt = String(message || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 110);
  const preheader = `New enquiry from ${name}${need ? ` · ${need}` : ""}: ${excerpt}`;

  const text = [
    "New project enquiry from mehedims.com",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    need ? `Needs: ${need}` : null,
    "",
    "Message:",
    message,
    "",
    `Reply to this email (or write to ${email}) to answer ${name} directly.`,
    "Sent from the contact form at https://mehedims.com",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const row = (label, value, last = false) => `
    <tr>
      <td width="78" style="width:78px;padding:0 0 ${last ? "0" : "14px"};vertical-align:top;font-family:${FONT};font-size:10.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1.8;color:#7a86a0;">${label}</td>
      <td style="padding:0 0 ${last ? "0" : "14px"};vertical-align:top;font-family:${FONT};font-size:15.5px;font-weight:500;line-height:1.5;color:#15171c;">${value}</td>
    </tr>`;

  const detailRows = [
    row("Name", esc(name)),
    row(
      "Email",
      `<a href="mailto:${esc(email)}" style="font-family:${FONT};color:#155cee;text-decoration:none;font-weight:600;">${esc(email)}</a>`,
    ),
    need
      ? row(
          "Needs",
          `<span style="display:inline-block;padding:4px 11px;border-radius:7px;background-color:#eef4ff;border:1px solid #dbe8fd;font-family:${FONT};font-size:13px;font-weight:600;line-height:1.5;color:#0b46c9;">${esc(need)}</span>`,
          true,
        )
      : "",
  ]
    .join("")
    .replace(/<tr>\s*<\/tr>/, "");

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;width:100%;background-color:#e9f0fb;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:#e9f0fb;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#e9f0fb" style="width:100%;background-color:#e9f0fb;background-image:linear-gradient(180deg,#d9e9ff 0%,#eef4fc 46%,#f4f8fe 100%);border-collapse:collapse;">
    <tr>
      <td align="center" style="padding:34px 12px 40px;">

        <!-- Card -->
        <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;border-collapse:separate;">

          <tr>
            <td style="border-radius:18px;border:1px solid #cbdcf3;background-color:#ffffff;overflow:hidden;">

              <!-- HERO -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0d1b52" style="width:100%;border-collapse:collapse;border-radius:17px 17px 0 0;background-color:#0d1b52;background-image:url('${SITE}/email/dots.png'),radial-gradient(120% 130% at 92% 4%,rgba(75,139,255,.55) 0%,rgba(75,139,255,0) 46%),linear-gradient(128deg,#0a1438 0%,#0d1b55 48%,#143586 100%);">
                <tr>
                  <td style="padding:26px 30px 0;font-family:${FONT};">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
                      <tr>
                        <td width="40" valign="middle" style="width:40px;">
                          <img src="${SITE}/email/mark-blue.png" width="38" height="38" alt="" style="display:block;width:38px;height:38px;border:0;border-radius:10px;">
                        </td>
                        <td valign="middle" style="padding-left:12px;font-family:${FONT};font-size:21px;font-weight:500;letter-spacing:-.03em;line-height:1;color:#ffffff;white-space:nowrap;">
                          <span style="font-weight:700;">mehedi</span> <span style="color:#9aa7c7;">hasan</span><span style="color:#3fd0d9;">.</span>
                        </td>
                        <td valign="middle" align="right" style="padding-left:10px;">
                          <span style="display:inline-block;padding:6px 11px;border:1px solid #ffffff3d;border-radius:99px;background-color:#ffffff14;font-family:${FONT};font-size:9.5px;font-weight:700;letter-spacing:.14em;line-height:1.2;color:#c6dbff;white-space:nowrap;">CONTACT FORM</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:28px 30px 30px;font-family:${FONT};">
                    <div style="font-family:${FONT};font-size:30px;font-weight:650;letter-spacing:-.03em;line-height:1.12;color:#ffffff;">New project <span style="color:#7fb0ff;">enquiry</span></div>
                    <div style="margin-top:9px;font-family:${FONT};font-size:14px;font-weight:400;line-height:1.55;color:#a9c6ff;">Sent from the contact form on your website.</div>
                  </td>
                </tr>
                <tr>
                  <td height="4" style="height:4px;line-height:4px;font-size:0;background-color:#155cee;background-image:linear-gradient(90deg,#155cee 0%,#4b8bff 42%,#46cfd6 78%,#dcebff 100%);">&nbsp;</td>
                </tr>
              </table>

              <!-- DETAILS -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;background-color:#ffffff;">
                <tr>
                  <td style="padding:26px 30px 4px;font-family:${FONT};">
                    ${eyebrow("Details")}
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:16px;border-collapse:collapse;">
                      ${detailRows}
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 30px 0;font-size:0;line-height:0;">
                    ${rivetRule()}
                  </td>
                </tr>

                <!-- MESSAGE -->
                <tr>
                  <td style="padding:20px 30px 4px;font-family:${FONT};">
                    ${eyebrow("Message")}
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-top:14px;border-collapse:separate;">
                      <tr>
                        <td style="padding:18px 20px 18px 22px;border:1px solid #e1ebfa;border-left:3px solid #155cee;border-radius:10px;background-color:#f5f8fd;font-family:${FONT};">
                          <div style="font-family:${FONT};font-size:15.5px;font-weight:400;line-height:1.66;color:#2f3542;white-space:pre-wrap;">${esc(message)}</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:22px 30px 0;font-size:0;line-height:0;">
                    ${rivetRule()}
                  </td>
                </tr>

                <!-- REPLY -->
                <tr>
                  <td style="padding:22px 30px 28px;font-family:${FONT};">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef4ff" style="width:100%;border-collapse:separate;border:1px solid #cfe0fb;border-radius:14px;background-color:#eef4ff;background-image:linear-gradient(118deg,#e6f0ff 0%,#f4f9ff 62%,#e9f2ff 100%);">
                      <tr>
                        <td style="padding:20px 22px;font-family:${FONT};">
                          <div style="font-family:${FONT};font-size:18px;font-weight:650;letter-spacing:-.02em;line-height:1.3;color:#0d1b52;">Reply to ${esc(name)}</div>
                          <div style="margin-top:5px;font-family:${FONT};font-size:13.5px;font-weight:400;line-height:1.58;color:#4a5364;">Hit Reply in your email app, or press the button - both go straight to <a href="mailto:${esc(email)}" style="font-family:${FONT};color:#0b46c9;text-decoration:none;font-weight:600;">${esc(email)}</a>.</div>
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;margin-top:15px;">
                            <tr>
                              <td bgcolor="#155cee" style="border-radius:9px;background-color:#155cee;background-image:linear-gradient(#4b8bff,#155cee 55%,#0f4fd8);">
                                <a href="${esc(replyHref)}" style="display:inline-block;padding:12px 22px;font-family:${FONT};font-size:14px;font-weight:600;line-height:1.2;color:#ffffff;text-decoration:none;">Reply to ${esc(name)} &rarr;</a>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- FOOTER -->
                <tr>
                  <td bgcolor="#0a1438" style="padding:22px 30px 24px;border-radius:0 0 17px 17px;background-color:#0a1438;background-image:linear-gradient(125deg,#0a1438 0%,#0d1b52 100%);font-family:${FONT};">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
                      <tr>
                        <td valign="top" style="font-family:${FONT};">
                          <div style="font-family:${FONT};font-size:16px;font-weight:500;letter-spacing:-.03em;line-height:1.2;color:#ffffff;"><span style="font-weight:700;">mehedi</span> <span style="color:#9aa7c7;">hasan</span><span style="color:#3fd0d9;">.</span></div>
                          <div style="margin-top:6px;font-family:${FONT};font-size:12px;line-height:1.5;color:#8792b3;">Web developer &amp; support engineer · Khulna, Bangladesh</div>
                        </td>
                        <td valign="top" align="right" style="font-family:${FONT};">
                          <a href="${SITE}" style="font-family:${FONT};font-size:12px;font-weight:600;line-height:1.5;color:#bcd4ff;text-decoration:none;white-space:nowrap;">mehedims.com</a>
                        </td>
                      </tr>
                    </table>
                    <div style="margin-top:14px;padding-top:13px;border-top:1px solid #ffffff1f;font-family:${FONT};font-size:12px;line-height:1.6;color:#9aa7c7;">
                      Sent from the contact form. Replying goes straight to ${esc(name)} &lt;${esc(email)}&gt;.
                    </div>
                  </td>
                </tr>
              </table>

            </td>
          </tr>
        </table>
        <!-- /Card -->

      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html, replyHref, replyTo: { email, name } };
}
