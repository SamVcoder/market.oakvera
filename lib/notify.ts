import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Team inbox (Zoho). The Worker's send_email binding only allows this address. */
export const TEAM_INBOX = "hello@oakveraai.com";
const FROM = { email: "website@mail.oakveraai.com", name: "OakVera website" };

type SendEmail = {
  send(msg: {
    to: string;
    from: { email: string; name: string };
    subject: string;
    text: string;
    html: string;
    replyTo?: string;
  }): Promise<{ messageId: string }>;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Email the team. Returns true when Cloudflare accepted the message. */
export async function notifyTeam(subject: string, fields: [string, string][], replyTo?: string): Promise<boolean> {
  let email: SendEmail | undefined;
  try {
    email = (getCloudflareContext().env as unknown as { EMAIL?: SendEmail }).EMAIL;
  } catch {
    email = undefined;
  }
  if (!email) {
    console.error("[notify] EMAIL binding not available");
    return false;
  }
  const rows = fields.filter(([, v]) => v);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top">${esc(k)}</td>` +
          `<td style="padding:4px 0;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;
  try {
    await email.send({ to: TEAM_INBOX, from: FROM, subject, text, html, replyTo });
    return true;
  } catch (e) {
    const err = e as { code?: string; message?: string };
    console.error("[notify] send failed", err.code, err.message);
    return false;
  }
}

/** Best-effort insert into the Workspace Supabase project. Returns true on success. */
export async function saveLead(lead: Record<string, string>): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return false;
  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/submit_demo_request`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!res.ok) console.error("[lead] insert failed", res.status, await res.text().catch(() => ""));
    return res.ok;
  } catch (e) {
    console.error("[lead] insert error", e);
    return false;
  }
}
