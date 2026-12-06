import { Resend } from "resend";

interface SendEmailParams {
  name: string;
  email?: string;
  phone?: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function buildContactEmailHtml({
  name,
  email,
  phone,
  message,
  submittedAt,
}: {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  submittedAt: string;
}): string {
  const safeName = escapeHtml(name);
  const safeEmail = email ? escapeHtml(email) : "";
  const safePhone = phone ? escapeHtml(phone) : "";
  const safeMessage = escapeHtml(message);
  const replySubject = encodeURIComponent(`Re: Your inquiry on Ramji Chudasma's Portfolio`);
  const mailtoHref = safeEmail ? `mailto:${safeEmail}?subject=${replySubject}` : "";
  const telHref = safePhone ? `tel:${safePhone.replace(/[^\d+]/g, "")}` : "";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry from ${safeName}</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f1f5f9; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#0f172a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5f9; padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px; background-color:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0; box-shadow:0 10px 30px rgba(15,23,42,0.06);">
            
            <!-- Header Banner -->
            <tr>
              <td style="background:linear-gradient(135deg, #07090e 0%, #131926 100%); background-color:#0b0f19; padding:28px 32px; border-bottom:3px solid #6366f1;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="vertical-align:middle;">
                      <span style="display:inline-block; padding:5px 10px; border-radius:8px; background-color:rgba(99,102,241,0.18); border:1px solid rgba(99,102,241,0.4); color:#a5b4fc; font-size:11px; font-weight:700; letter-spacing:1.4px; text-transform:uppercase; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
                        RC &bull; Portfolio Inquiry
                      </span>
                    </td>
                    <td align="right" style="vertical-align:middle; color:#94a3b8; font-size:11px; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
                      ${escapeHtml(submittedAt)}
                    </td>
                  </tr>
                  <tr>
                    <td colspan="2" style="padding-top:16px;">
                      <h1 style="margin:0; font-size:22px; line-height:1.3; font-weight:700; color:#f8fafc; letter-spacing:-0.3px;">
                        New message from ${safeName}
                      </h1>
                      <p style="margin:6px 0 0 0; font-size:13px; color:#94a3b8; line-height:1.5;">
                        Someone reached out through your portfolio contact form.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Sender Contact Cards -->
            <tr>
              <td style="padding:28px 32px 8px 32px;">
                <p style="margin:0 0 12px 0; font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; color:#64748b; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
                  Sender Details
                </p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:12px;">
                  <tr>
                    <td style="padding:14px 18px; border-bottom:1px solid #e2e8f0;">
                      <span style="display:block; font-size:11px; color:#64748b; text-transform:uppercase; letter-spacing:0.8px; font-weight:600;">Name</span>
                      <span style="display:block; font-size:15px; color:#0f172a; font-weight:600; margin-top:2px;">${safeName}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 18px; border-bottom:1px solid #e2e8f0;">
                      <span style="display:block; font-size:11px; color:#64748b; text-transform:uppercase; letter-spacing:0.8px; font-weight:600;">Email</span>
                      ${
                        safeEmail
                          ? `<a href="mailto:${safeEmail}" style="display:inline-block; font-size:14px; color:#4f46e5; font-weight:600; text-decoration:none; margin-top:2px;">${safeEmail}</a>`
                          : `<span style="display:block; font-size:14px; color:#94a3b8; margin-top:2px;">Not provided</span>`
                      }
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 18px;">
                      <span style="display:block; font-size:11px; color:#64748b; text-transform:uppercase; letter-spacing:0.8px; font-weight:600;">Phone</span>
                      ${
                        safePhone
                          ? `<a href="${telHref}" style="display:inline-block; font-size:14px; color:#0f172a; font-weight:600; text-decoration:none; margin-top:2px;">${safePhone}</a>`
                          : `<span style="display:block; font-size:14px; color:#94a3b8; margin-top:2px;">Not provided</span>`
                      }
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Body -->
            <tr>
              <td style="padding:20px 32px 8px 32px;">
                <p style="margin:0 0 12px 0; font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; color:#64748b; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
                  Message
                </p>
                <div style="background-color:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #6366f1; border-radius:10px; padding:18px 20px; font-size:14.5px; line-height:1.7; color:#1e293b; white-space:pre-wrap; word-break:break-word;">${safeMessage}</div>
              </td>
            </tr>

            <!-- Action Buttons -->
            ${
              mailtoHref || telHref
                ? `<tr>
              <td style="padding:22px 32px 8px 32px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    ${
                      mailtoHref
                        ? `<td style="padding-right:10px;">
                      <a href="${mailtoHref}" style="display:inline-block; background-color:#4f46e5; color:#ffffff; font-size:13px; font-weight:600; text-decoration:none; padding:11px 20px; border-radius:10px;">
                        Reply via Email &rarr;
                      </a>
                    </td>`
                        : ""
                    }
                    ${
                      telHref
                        ? `<td>
                      <a href="${telHref}" style="display:inline-block; background-color:#f1f5f9; border:1px solid #cbd5e1; color:#0f172a; font-size:13px; font-weight:600; text-decoration:none; padding:10px 18px; border-radius:10px;">
                        Call ${safeName}
                      </a>
                    </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>`
                : ""
            }

            <!-- Footer -->
            <tr>
              <td style="padding:24px 32px; border-top:1px solid #e2e8f0; margin-top:20px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="font-size:12px; color:#64748b;">
                      Sent from <strong style="color:#0f172a;">Ramji Chudasma</strong> Portfolio
                    </td>
                    <td align="right" style="font-size:11px; color:#94a3b8; font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">
                      Powered by Resend
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export const sendEmail = async ({
  name,
  email,
  phone,
  message,
}: SendEmailParams) => {
  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress =
    process.env.RESEND_FROM || "Ramji Portfolio <onboarding@resend.dev>";
  const toAddress =
    process.env.CONTACT_RECEIVER || "ramjichudasma456@gmail.com";

  if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY in environment variables");
  }

  const resend = new Resend(apiKey);
  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const cleanName = sanitizeHeaderValue(name);
  const html = buildContactEmailHtml({
    name,
    email,
    phone,
    message,
    submittedAt: `${submittedAt} IST`,
  });

  const text = [
    `New Portfolio Inquiry from ${cleanName}`,
    `Submitted: ${submittedAt} IST`,
    "",
    `Name: ${name}`,
    `Email: ${email || "Not provided"}`,
    `Phone: ${phone || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const { data, error } = await resend.emails.send({
    from: fromAddress,
    to: toAddress,
    replyTo: email || undefined,
    subject: `Portfolio Inquiry from ${cleanName}`,
    text,
    html,
  });

  if (error) {
    console.error("[sendEmail] Resend API error:", error);
    throw new Error(error.message || "Failed to send email via Resend");
  }

  return { success: true, id: data?.id };
};
