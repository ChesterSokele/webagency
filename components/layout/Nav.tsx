"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";

export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { const t = setTimeout(() => setOpen(false), 0); return () => clearTimeout(t); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc);
  }, [open]);
  const cur = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined;
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="container nav-in">
        <Link href="/" className="brand" aria-label="David Nepando home"><i aria-hidden /> DAVID NEPANDO</Link>
        <nav aria-label="Primary" className="nav-links">
          {nav.filter((n) => n.href !== "/contact").map((n) => <Link key={n.href} href={n.href} aria-current={cur(n.href)}>{n.label}</Link>)}
          <Link href="/contact" aria-current={cur("/contact")}>Contact</Link>
        </nav>
        <Link href="/contact" className="btn primary nav-cta nav-cta-d" data-magnetic>Initiate a project <span className="arr">→</span></Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "CLOSE" : "MENU"}</button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" className={`mobile-nav${open ? " open" : ""}`}>
        {nav.map((n) => <Link key={n.href} href={n.href} aria-current={cur(n.href)}>{n.label}</Link>)}
        <Link href="/contact" className="btn primary">Initiate a project →</Link>
      </nav>
    </header>
  );
}
