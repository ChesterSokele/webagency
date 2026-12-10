"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

/** Global motion layer: scroll progress, section reveals, magnetic CTAs, cursor, floating actions.
 *  All pointer effects are skipped on touch devices; everything is skipped for reduced motion. */
export function Motion() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(false);

  // new pages open at the top; back/forward and #anchor links keep their position
  const popped = useRef(false);
  useEffect(() => {
    const pop = () => { popped.current = true; };
    addEventListener("popstate", pop);
    return () => removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    if (!popped.current && !location.hash) scrollTo({ top: 0, behavior: "instant" });
    popped.current = false;
  }, [path]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: "power3.out", delay: Number(el.dataset.delay ?? 0), scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
          const inner = el.querySelectorAll(".mask > span");
          gsap.from(inner, { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-tl-fill]").forEach((el) => {
          const host = el.closest("[data-tl]") as HTMLElement;
          gsap.to(el, { scaleY: 1, ease: "none", scrollTrigger: { trigger: host, start: "top 70%", end: "bottom 70%", scrub: true } });
        });
      }
    });
    ScrollTrigger.refresh();

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(scrollY / h, 1) : 0})`;
      setTop(scrollY > 700);
    };
    onScroll(); addEventListener("scroll", onScroll, { passive: true });

    const cleanups: (() => void)[] = [];
    if (fine && !reduce) {
      const c = cursor.current;
      const move = (e: MouseEvent) => { if (c) { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; c.classList.add("on"); } };
      addEventListener("mousemove", move);
      cleanups.push(() => removeEventListener("mousemove", move));
      // 3D tilt for cards: delegated, so it also covers filtered or newly rendered ones
      const TILT = ".card, .opt, .shot, .steps a";
      let tilted: HTMLElement | null = null;
      const reset = () => { if (tilted) { tilted.style.transform = ""; tilted = null; } };
      const tilt = (e: PointerEvent) => {
        const el = (e.target as Element).closest<HTMLElement>(TILT);
        if (el !== tilted) reset();
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        const max = r.width > 700 ? 4 : 9;
        el.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(8px)`;
        tilted = el;
      };
      addEventListener("pointermove", tilt);
      cleanups.push(() => { removeEventListener("pointermove", tilt); reset(); });
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const mv = (e: MouseEvent) => { const r = el.getBoundingClientRect(); gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4 }); cursor.current?.classList.add("big"); };
        const lv = () => { gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" }); cursor.current?.classList.remove("big"); };
        el.addEventListener("mousemove", mv); el.addEventListener("mouseleave", lv);
        cleanups.push(() => { el.removeEventListener("mousemove", mv); el.removeEventListener("mouseleave", lv); });
      });
    }
    return () => { ctx.revert(); removeEventListener("scroll", onScroll); cleanups.forEach((f) => f()); };
  }, [path]);

  const wa = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
  return (
    <>
      <div ref={bar} className="progress" aria-hidden />
      <div ref={cursor} className="cursor" aria-hidden />
      <div className="fab">
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">WA</a>}
        {top && <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>↑</button>}
      </div>
    </>
  );
}
