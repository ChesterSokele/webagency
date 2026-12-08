"use client";
import { useEffect, useRef, useState } from "react";

/** Metallic engineered lattice built with three.js. Loaded lazily; falls back to a static SVG if WebGL is unavailable. */
function Fallback() {
  return (
    <svg viewBox="0 0 400 400" className="hero-fallback" aria-hidden fill="none" stroke="#6e6e73" strokeOpacity=".55" strokeWidth="1">
      <g transform="translate(200 200)">
        <polygon points="0,-150 130,-75 130,75 0,150 -130,75 -130,-75" />
        <polygon points="0,-95 82,-47 82,47 0,95 -82,47 -82,-47" stroke="#0071e3" strokeOpacity=".8" />
        <path d="M0,-150 V150 M-130,-75 L130,75 M130,-75 L-130,75" strokeOpacity=".3" />
        <circle r="20" stroke="#0071e3" />
      </g>
    </svg>
  );
}

export default function HeroObject() {
  const host = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState(true);
  useEffect(() => {
    const el = host.current!; let disposed = false; let cleanup = () => {};
    (async () => {
      const probe = document.createElement("canvas");
      if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) { setOk(false); return; }
      const THREE = await import("three");
      if (disposed) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mobile = innerWidth < 760;
      const renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100); cam.position.set(0, 0, 9);
      // procedural environment for reflections (no external assets)
      const pm = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ color: 0xe9eef6, side: THREE.BackSide })));
      const strip = (c: number, x: number, y: number, z: number, sx: number, sy: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sy), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m); };
      strip(0xffffff, -6, 4, 4, 8, 3); strip(0xcfd9e8, 6, -2, 3, 2, 8); strip(0x8ec5ff, 0, -6, -3, 8, 1.2); strip(0xffffff, 0, 7, 0, 8, 8);
      scene.environment = pm.fromScene(envScene).texture;

      const group = new THREE.Group(); scene.add(group);
      const metal = new THREE.MeshStandardMaterial({ color: 0xe4e9f0, metalness: 1, roughness: 0.16 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x9aa6b6, metalness: 0.9, roughness: 0.3 });
      const edge = new THREE.LineBasicMaterial({ color: 0x0071e3, transparent: true, opacity: 0.8 });
      // core: stacked rotated octahedral frames
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), metal); group.add(core);
      core.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.17, 0)), edge));
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2 + i * 0.55, 0.035, 12, 6 + i * 2), i === 1 ? metal : dark);
        ring.rotation.set(i * 1.05, i * 0.6, i * 0.3); ring.userData.s = 0.15 + i * 0.08; group.add(ring);
      }
      // radial struts
      const strutG = new THREE.CylinderGeometry(0.018, 0.018, 1.9, 6);
      for (let i = 0; i < 12; i++) {
        const s = new THREE.Mesh(strutG, metal);
        const a = (i / 12) * Math.PI * 2, b = (i % 3) * 0.9;
        s.position.set(Math.cos(a) * 1.9, Math.sin(b) * 1.1, Math.sin(a) * 1.9);
        s.lookAt(0, 0, 0); s.rotateX(Math.PI / 2); group.add(s);
        const node = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), i % 4 === 0 ? new THREE.MeshBasicMaterial({ color: 0x0071e3 }) : metal);
        node.position.copy(s.position).multiplyScalar(1.5); group.add(node);
      }
      const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(4, 5, 6); scene.add(key);
      const rim = new THREE.PointLight(0x0a84ff, 18, 14); rim.position.set(-4, -2, 3); scene.add(rim);

      const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
      size();
      const mouse = { x: 0, y: 0 };
      const mm = (e: MouseEvent) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; };
      if (!mobile && !reduce) addEventListener("mousemove", mm);
      let raf = 0, visible = true; const clock = new THREE.Clock();
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting)); io.observe(el);
      const render = () => {
        raf = requestAnimationFrame(render);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        if (!reduce) {
          group.rotation.y = t * 0.12 + mouse.x * 0.35; group.rotation.x = Math.sin(t * 0.2) * 0.12 + mouse.y * 0.2;
          group.children.forEach((c) => { if (c.userData.s) c.rotation.z += c.userData.s * 0.004; });
          core.rotation.y = -t * 0.3;
        }
        renderer.render(scene, cam);
      };
      if (reduce) { renderer.render(scene, cam); } else render();
      addEventListener("resize", size);
      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); removeEventListener("mousemove", mm);
        scene.traverse((o) => { const m = o as import("three").Mesh; m.geometry?.dispose?.(); });
        pm.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })().catch(() => setOk(false));
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div ref={host} className="hero-obj" aria-hidden>{!ok && <Fallback />}</div>;
}
