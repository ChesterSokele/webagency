"use client";
import { useEffect, useRef, useState } from "react";
import { budgets, categories, contactMethods } from "@/lib/validation/enquiry";

type State = { status: "idle" | "loading" | "ok" | "error"; message?: string; fields?: Record<string, string> };

export function EnquiryForm({ initialCategory }: { initialCategory?: string }) {
  const [s, setS] = useState<State>({ status: "idle" });
  const [budget, setBudget] = useState("");
  const started = useRef(0);
  useEffect(() => { started.current = Date.now(); }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "");
    const body = {
      name: v("name"), company: v("company"), email: v("email"), whatsapp: v("whatsapp"), country: v("country"), category: v("category"),
      budget: v("budget"), customBudget: v("customBudget"), launchDate: v("launchDate"), description: v("description"),
      contactMethod: v("contactMethod"), consent: fd.get("consent") === "on", website: v("website"), startedAt: started.current,
    };
    // client-side validation (mirrors the server rules)
    const f: Record<string, string> = {};
    if (body.name.trim().length < 2) f.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(body.email)) f.email = "Please enter a valid email address.";
    if (body.country.trim().length < 2) f.country = "Please enter your country.";
    if (!body.category) f.category = "Please choose a project category.";
    if (!body.budget) f.budget = "Please choose a budget option.";
    if (body.budget === "Custom" && !body.customBudget.trim()) f.customBudget = "Please enter your budget.";
    if (body.description.trim().length < 20) f.description = "Please describe your project in at least 20 characters.";
    if (!body.contactMethod) f.contactMethod = "Please choose a contact method.";
    if (!body.consent) f.consent = "Please accept the privacy consent.";
    if (Object.keys(f).length) { setS({ status: "error", message: "Please check the highlighted fields.", fields: f }); return; }

    setS({ status: "loading" });
    try {
      const r = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setS({ status: "ok" }); (e.target as HTMLFormElement).reset(); return; }
      setS({ status: "error", message: j.error ?? "Something went wrong. Please try again.", fields: j.fields });
    } catch { setS({ status: "error", message: "Network error. Please check your connection and try again." }); }
  }

  const err = (k: string) => s.fields?.[k];
  const inv = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${k}-e` : undefined });
  const E = (k: string) => err(k) ? <span className="err" id={`${k}-e`} role="alert">{err(k)}</span> : null;

  if (s.status === "ok") return <div className="notice ok" role="status"><h3>Enquiry received.</h3><p style={{ marginTop: 12 }}>Thank you. Your project details have been delivered and you will be contacted using your preferred method.</p></div>;

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" autoComplete="name" required {...inv("name")} />{E("name")}</div>
      <div className="field"><label htmlFor="company">Company name</label><input id="company" name="company" autoComplete="organization" /></div>
      <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" autoComplete="email" required {...inv("email")} />{E("email")}</div>
      <div className="field"><label htmlFor="whatsapp">WhatsApp number</label><input id="whatsapp" name="whatsapp" type="tel" placeholder="+264…" autoComplete="tel" {...inv("whatsapp")} />{E("whatsapp")}</div>
      <div className="field"><label htmlFor="country">Country *</label><input id="country" name="country" defaultValue="Namibia" autoComplete="country-name" required {...inv("country")} />{E("country")}</div>
      <div className="field"><label htmlFor="category">Project category *</label>
        <select id="category" name="category" defaultValue={initialCategory ?? ""} required {...inv("category")}><option value="" disabled>Select…</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>{E("category")}</div>
      <div className="field"><label htmlFor="budget">Approximate budget *</label>
        <select id="budget" name="budget" value={budget} onChange={(e) => setBudget(e.target.value)} required {...inv("budget")}><option value="" disabled>Select…</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>{E("budget")}</div>
      {budget === "Custom" ? <div className="field"><label htmlFor="customBudget">Your budget (NAD or ZAR) *</label><input id="customBudget" name="customBudget" {...inv("customBudget")} />{E("customBudget")}</div>
        : <div className="field"><label htmlFor="launchDate">Desired launch date</label><input id="launchDate" name="launchDate" type="date" /></div>}
      {budget === "Custom" && <div className="field"><label htmlFor="launchDate">Desired launch date</label><input id="launchDate" name="launchDate" type="date" /></div>}
      <div className="field full"><label htmlFor="description">Project description *</label><textarea id="description" name="description" required {...inv("description")} />{E("description")}</div>
      <div className="field full"><label htmlFor="contactMethod">Preferred contact method *</label>
        <select id="contactMethod" name="contactMethod" defaultValue="" required {...inv("contactMethod")}><option value="" disabled>Select…</option>{contactMethods.map((c) => <option key={c}>{c}</option>)}</select>{E("contactMethod")}</div>
      <div className="hp" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="field full"><label className="check" style={{ textTransform: "none", letterSpacing: 0, fontFamily: "var(--font-body)", fontSize: 14.5 }}><input type="checkbox" name="consent" {...inv("consent")} /><span>I consent to my details being used to respond to this enquiry. They are not sold or shared for marketing.</span></label>{E("consent")}</div>
      <div className="full">
        {s.status === "error" && <div className="notice bad" role="alert" style={{ marginBottom: 20 }}>{s.message}</div>}
        <button className="btn primary" type="submit" disabled={s.status === "loading"}>{s.status === "loading" ? "Transmitting…" : "Submit enquiry"} <span className="arr">→</span></button>
      </div>
    </form>
  );
}
