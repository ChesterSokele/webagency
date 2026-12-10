"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/site";

export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const tabs = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // keep the active tab visible on narrow screens (scrolls the tab strip only, never the page)
  useEffect(() => {
    const strip = tabs.current, active = strip?.querySelector<HTMLElement>('[aria-current="page"]');
    if (strip && active) strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }, [path]);
  const cur = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined;
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="container nav-in">
        <Link href="/" className="brand" aria-label="Local Web Agency home"><i aria-hidden /> LOCAL WEB AGENCY</Link>
        <nav aria-label="Primary" className="tabs" ref={tabs}>
          {nav.map((n) => <Link key={n.href} href={n.href} aria-current={cur(n.href)}>{n.label}</Link>)}
        </nav>
        <Link href="/contact" className="btn primary nav-cta" data-magnetic>Start a project <span className="arr">→</span></Link>
      </div>
    </header>
  );
}
