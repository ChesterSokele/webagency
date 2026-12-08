"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/** Decorative SVG circuit path that draws itself as it scrolls into view. */
export function ScrollLine({ flip = false }: { flip?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current!; const glow = svg.querySelector<SVGPathElement>(".glow")!; const dot = svg.querySelector<SVGCircleElement>("circle")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set(glow, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.to(glow, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: svg, start: "top 85%", end: "bottom 40%", scrub: true } });
      gsap.fromTo(dot, { opacity: 0 }, { opacity: 1, scrollTrigger: { trigger: svg, start: "top 55%", toggleActions: "play none none reverse" } });
    });
    return () => ctx.revert();
  }, []);
  const d = "M0 45 H260 L300 20 H520 L560 70 H800 L840 45 H1200";
  return (
    <svg ref={ref} className="scroll-line" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d={d} /><path className="glow" d={d} pathLength={1} /><circle cx="840" cy="45" r="3" />
    </svg>
  );
}
