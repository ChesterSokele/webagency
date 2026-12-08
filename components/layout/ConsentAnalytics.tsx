"use client";
import { useEffect, useState } from "react";

const GA = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
type W = Window & { dataLayer?: unknown[] };

function load() {
  if (!GA || !/^G-[A-Z0-9]+$/.test(GA) || document.getElementById("ga")) return;
  const s = document.createElement("script"); s.id = "ga"; s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`; document.head.appendChild(s);
  const w = window as W; w.dataLayer = w.dataLayer || [];
  const gtag = (...a: unknown[]) => w.dataLayer!.push(a);
  gtag("js", new Date()); gtag("config", GA, { anonymize_ip: true });
}

/** Analytics load only after explicit consent. Renders nothing when no GA ID is configured. */
export function ConsentAnalytics() {
  const [state, setState] = useState<"unknown" | "yes" | "no">("yes");
  useEffect(() => {
    if (!GA) return;
    let v: string | null = null; try { v = localStorage.getItem("consent"); } catch {}
    const t = setTimeout(() => { setState(v === "granted" ? "yes" : v === "denied" ? "no" : "unknown"); if (v === "granted") load(); }, 0);
    return () => clearTimeout(t);
  }, []);
  if (!GA || state !== "unknown") return null;
  const choose = (g: boolean) => { try { localStorage.setItem("consent", g ? "granted" : "denied"); } catch {} setState(g ? "yes" : "no"); if (g) load(); };
  return (
    <div className="consent" role="dialog" aria-label="Analytics consent">
      <p style={{ margin: 0 }}>We use privacy-conscious analytics (Google Analytics 4, IP anonymised) to understand how the site is used. Allow it?</p>
      <div className="btn-row"><button className="btn primary" onClick={() => choose(true)}>Allow</button><button className="btn" onClick={() => choose(false)}>Decline</button></div>
    </div>
  );
}
