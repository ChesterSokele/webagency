"use client";
import { useEffect, useRef } from "react";

/** Living architectural grid + sparse particles on a 2D canvas. Pauses off-screen and when the tab is hidden. */
export function HeroGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d"); if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = innerWidth < 760;
    let w = 0, h = 0, raf = 0, visible = true; const mouse = { x: -999, y: -999, sx: -999, sy: -999 };
    const cell = mobile ? 56 : 64;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const pts = Array.from({ length: mobile ? 18 : 40 }, () => ({ x: Math.random(), y: Math.random(), v: 0.00004 + Math.random() * 0.00008, r: 0.6 + Math.random() }));
    const resize = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      mouse.sx += (mouse.x - mouse.sx) * 0.08; mouse.sy += (mouse.y - mouse.sy) * 0.08;
      const R = 220;
      ctx.lineWidth = 1;
      for (let x = 0; x <= w + cell; x += cell) {
        for (let y = 0; y <= h + cell; y += cell) {
          const dx = x - mouse.sx, dy = y - mouse.sy, d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / R);
          const ox = (dx / (d || 1)) * k * 10, oy = (dy / (d || 1)) * k * 10;
          const px = x + ox, py = y + oy;
          ctx.strokeStyle = `rgba(197,206,216,${0.07 + k * 0.1})`;
          ctx.beginPath(); ctx.moveTo(px - 6, py); ctx.lineTo(px + 6, py); ctx.moveTo(px, py - 6); ctx.lineTo(px, py + 6); ctx.stroke();
          if (k > 0.02) { ctx.fillStyle = `rgba(53,221,244,${k * 0.9})`; ctx.fillRect(px - 1, py - 1, 2, 2); }
        }
      }
      // long architectural lines
      ctx.strokeStyle = "rgba(197,206,216,0.05)";
      for (let x = 0; x <= w; x += cell * 4) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y <= h; y += cell * 4) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for (const p of pts) {
        if (!reduce) { p.y -= p.v * 16; if (p.y < 0) p.y = 1; }
        ctx.fillStyle = `rgba(197,206,216,${0.25 + 0.2 * Math.sin(t / 1800 + p.x * 9)})`;
        ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283); ctx.fill();
      }
    };
    const loop = (t: number) => { if (visible && !document.hidden) draw(t); raf = requestAnimationFrame(loop); };
    resize(); draw(0);
    const onMove = (e: MouseEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv); addEventListener("resize", resize);
    if (!reduce) { if (!mobile) addEventListener("mousemove", onMove); raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); removeEventListener("mousemove", onMove); };
  }, []);
  return <canvas ref={ref} aria-hidden />;
}
