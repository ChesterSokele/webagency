import type { Enquiry } from "@/lib/validation/enquiry";

export type Channel = "email" | "supabase" | "n8n" | "zoho";
export type Result = { channel: Channel; status: "sent" | "skipped" | "failed"; detail?: string };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendEmail(e: Enquiry): Promise<Result> {
  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO_EMAIL, from = process.env.RESEND_FROM_EMAIL;
  if (!key || !to || !from) return { channel: "email", status: "skipped", detail: "Resend not configured" };
  const rows: [string, string][] = [["Name", e.name], ["Company", e.company], ["Email", e.email], ["WhatsApp", e.whatsapp], ["Country", e.country], ["Project type", e.projectType], ["Budget", e.customBudget || e.budget], ["Timeline", e.timeline], ["Maintenance", e.maintenance]];
  const html = `<h2>New project enquiry</h2><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v || "-")}</td></tr>`).join("")}</table><p>${esc(e.description).replace(/\n/g, "<br>")}</p><p><b>Additional:</b> ${esc(e.additional || "-").replace(/\n/g, "<br>")}</p>`;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: e.email, subject: `New enquiry: ${e.projectType} — ${e.name}`, html }),
    });
    if (!r.ok) return { channel: "email", status: "failed", detail: `Resend ${r.status}` };
    return { channel: "email", status: "sent" };
  } catch { return { channel: "email", status: "failed", detail: "network" }; }
}

export async function storeSupabase(e: Enquiry): Promise<Result> {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { channel: "supabase", status: "skipped", detail: "Supabase not configured" };
  const { consent: _c, website: _w, startedAt: _s, ...row } = e; void _c; void _w; void _s;
  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/enquiries`, {
      method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ ...row, consent_given: true }),
    });
    return r.ok ? { channel: "supabase", status: "sent" } : { channel: "supabase", status: "failed", detail: `Supabase ${r.status}` };
  } catch { return { channel: "supabase", status: "failed", detail: "network" }; }
}

export async function notifyN8n(e: Enquiry): Promise<Result> {
  const url = process.env.N8N_WEBHOOK_URL;
  if (!url) return { channel: "n8n", status: "skipped", detail: "n8n not configured" };
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.N8N_WEBHOOK_SECRET) headers["X-Webhook-Secret"] = process.env.N8N_WEBHOOK_SECRET;
    const r = await fetch(url, { method: "POST", headers, body: JSON.stringify({ event: "enquiry.created", enquiry: { ...e, consent: true } }) });
    return r.ok ? { channel: "n8n", status: "sent" } : { channel: "n8n", status: "failed", detail: `n8n ${r.status}` };
  } catch { return { channel: "n8n", status: "failed", detail: "network" }; }
}

/** Zoho CRM: intentionally not implemented until OAuth credentials are authorised.
 *  Recommended path: n8n webhook → Zoho CRM node. See README. */
export async function syncZoho(): Promise<Result> {
  return { channel: "zoho", status: "skipped", detail: "Live sync requires authorised Zoho OAuth credentials" };
}
