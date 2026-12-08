import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation/enquiry";
import { rateLimit } from "@/lib/utils/rate-limit";
import { sendEmail, storeSupabase, notifyN8n, syncZoho } from "@/lib/integrations";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(ip)) return NextResponse.json({ ok: false, error: "Too many submissions. Please try again later." }, { status: 429 });

  if (!(req.headers.get("content-type") ?? "").includes("application/json") || Number(req.headers.get("content-length") ?? 0) > 20_000)
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0] ?? "form")] ??= i.message;
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fields }, { status: 422 });
  }
  const e = parsed.data;

  // Spam: honeypot filled, or submitted impossibly fast. Pretend success so bots learn nothing.
  if (e.website || (e.startedAt && Date.now() - e.startedAt < 2500)) return NextResponse.json({ ok: true });

  if (process.env.TURNSTILE_SECRET_KEY) {
    const token = (body as { turnstileToken?: string }).turnstileToken;
    const v = token ? await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }) }).then((r) => r.json()).catch(() => null) : null;
    if (!v?.success) return NextResponse.json({ ok: false, error: "Spam check failed." }, { status: 400 });
  }

  const results = await Promise.all([sendEmail(e), storeSupabase(e), notifyN8n(e), syncZoho()]);
  const delivered = results.some((r) => r.channel !== "zoho" && r.status === "sent");
  if (!delivered) {
    const configured = results.some((r) => r.status === "failed");
    console.error("Enquiry not delivered", results.map((r) => `${r.channel}:${r.status}`).join(","));
    return NextResponse.json({ ok: false, error: configured ? "We could not deliver your enquiry. Please try again or contact us directly." : "Enquiry delivery is not configured yet. Please contact us directly by email or WhatsApp." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
