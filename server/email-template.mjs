/**
 * Enquiry email copy shared by the SMTP and Resend senders.
 * Inline styles only, so it renders in Gmail, Outlook and Apple Mail.
 */
const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** @param {{ name: string, email: string, need?: string, message: string }} m */
export function buildEnquiryEmail({ name, email, need, message }) {
  const subject = need ? `Project enquiry: ${need} - ${name}` : `Project enquiry from ${name}`;

  const text = [
    "New project enquiry from mehedims.com",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    need ? `Needs: ${need}` : null,
    "",
    message,
    "",
    `Reply to this email to answer ${name} directly.`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const row = (label, value) => `
    <tr>
      <td style="padding:0 0 10px;vertical-align:top;width:74px;color:#5a606b;font-size:13px;font-weight:600;letter-spacing:.02em;">${label}</td>
      <td style="padding:0 0 10px;vertical-align:top;color:#15171c;font-size:15px;">${value}</td>
    </tr>`;

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#f1f5fc;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f1f5fc;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;border-collapse:separate;border-radius:14px;overflow:hidden;background:#ffffff;box-shadow:0 12px 34px -18px rgba(11,42,107,.35);">
          <tr>
            <td style="padding:22px 26px;background:#0d1b52;background-image:linear-gradient(120deg,#0a1438 0%,#0d1b55 52%,#12388f 100%);">
              <div style="font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;font-size:20px;font-weight:600;letter-spacing:-.02em;color:#ffffff;line-height:1;">
                mehedi hasan<span style="color:#3fd0d9;">.</span>
              </div>
              <div style="margin-top:7px;font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#a9c6ff;">
                New project enquiry
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 26px 6px;font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
                ${row("Name", esc(name))}
                ${row("Email", `<a href="mailto:${esc(email)}" style="color:#155cee;text-decoration:none;font-weight:500;">${esc(email)}</a>`)}
                ${need ? row("Needs", `<span style="display:inline-block;padding:3px 10px;border-radius:6px;background:#eef4ff;border:1px solid #dbe8fd;color:#0b46c9;font-size:13px;font-weight:500;">${esc(need)}</span>`) : ""}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:6px 26px 24px;font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;">
              <div style="padding:16px 18px;border-radius:10px;background:#f7faff;border:1px solid #e4ecfa;border-left:3px solid #155cee;">
                <div style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#155cee;">Message</div>
                <div style="margin:0;font-size:15px;line-height:1.62;color:#2f3542;white-space:pre-wrap;">${esc(message)}</div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 26px 18px;border-top:1px solid #e4e7ec;font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.5;color:#5a606b;">
              Sent from the contact form at <a href="https://mehedims.com" style="color:#0b46c9;text-decoration:none;font-weight:500;">mehedims.com</a>.
              Reply directly to this email to answer ${esc(name)}.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
