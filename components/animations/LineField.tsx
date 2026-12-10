"use client";
import { useEffect, useRef } from "react";

/** Living green line network: layered flowing waveforms, drifting nodes joined by faint links,
 *  gentle cursor attraction. Pauses off-screen; static frame for reduced motion; lighter on mobile. */
export function LineField({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d"); if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = innerWidth < 760;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999 };
    const scheme = matchMedia("(prefers-color-scheme: light)");
    let light = scheme.matches;
    const layers = [
      { c: "8,122,67", a: 0.32, amp: 0.1, f: 1.1, sp: 0.00006, y: 0.62 }, { c: "13,42,25", a: 0.9, amp: 0.14, f: 0.8, sp: 0.00004, y: 0.7 },
      { c: "22,199,106", a: 0.34, amp: 0.07, f: 1.7, sp: 0.00009, y: 0.55 }, { c: "101,240,160", a: 0.2, amp: 0.05, f: 2.4, sp: 0.00012, y: 0.48 },
      { c: "8,122,67", a: 0.25, amp: 0.12, f: 0.6, sp: 0.00005, y: 0.4 },
    ].slice(0, mobile ? 3 : 5);
    const nodes = Array.from({ length: Math.round((mobile ? 14 : 34) * density) }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00004, vy: (Math.random() - 0.5) * 0.00004, p: Math.random() * 6 }));
    const resize = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const wave = (l: (typeof layers)[number], x: number, t: number) => {
      const u = x / w;
      let y = h * l.y + Math.sin(u * Math.PI * 2 * l.f + t * l.sp * 1000) * h * l.amp + Math.sin(u * Math.PI * 5 * l.f - t * l.sp * 700) * h * l.amp * 0.25;
      const d = x - mouse.sx, g = Math.exp(-(d * d) / 26000);
      y += (mouse.sy - y) * g * 0.12;
      return y;
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      mouse.sx += (mouse.x - mouse.sx) * 0.06; mouse.sy += (mouse.y - mouse.sy) * 0.06;
      for (const l of layers) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) { const y = wave(l, x, t); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.strokeStyle = light ? `rgba(8,122,67,${Math.min(0.45, l.a)})` : `rgba(${l.c},${l.a})`; ctx.lineWidth = 1; ctx.stroke();
      }
      // nodes + links
      for (const n of nodes) { if (!reduce) { n.x += n.vx * 16; n.y += n.vy * 16; if (n.x < 0 || n.x > 1) n.vx *= -1; if (n.y < 0 || n.y > 1) n.vy *= -1; } }
      const R = mobile ? 120 : 170;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i], ax = a.x * w, ay = a.y * h;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(ax - b.x * w, ay - b.y * h);
          if (d < R) { ctx.strokeStyle = `rgba(22,199,106,${(1 - d / R) * (light ? 0.38 : 0.26)})`; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(b.x * w, b.y * h); ctx.stroke(); }
        }
        const near = Math.max(0, 1 - Math.hypot(ax - mouse.sx, ay - mouse.sy) / 200);
        const pulse = 0.35 + 0.25 * Math.sin(t / 1400 + a.p);
        const rgb = light ? "8,122,67" : "101,240,160";
        const r = (mobile ? 2.8 : 3.8) + near * 2.5;
        ctx.fillStyle = `rgba(${rgb},0.14)`; // soft halo
        ctx.beginPath(); ctx.arc(ax, ay, r * 2.6, 0, 6.283); ctx.fill();
        ctx.fillStyle = `rgba(${rgb},${Math.min(1, pulse + 0.3 + near * 0.6)})`;
        ctx.beginPath(); ctx.arc(ax, ay, r, 0, 6.283); ctx.fill();
      }
    };
    const loop = (t: number) => { if (visible && !document.hidden) draw(t); raf = requestAnimationFrame(loop); };
    resize(); draw(1000);
    const onScheme = () => { light = scheme.matches; draw(1000); };
    scheme.addEventListener("change", onScheme);
    const onMove = (e: MouseEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(cv);
    addEventListener("resize", resize);
    if (!reduce) { if (!mobile) addEventListener("mousemove", onMove); raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); removeEventListener("mousemove", onMove); scheme.removeEventListener("change", onScheme); };
  }, [density]);
  return <canvas ref={ref} aria-hidden />;
}
