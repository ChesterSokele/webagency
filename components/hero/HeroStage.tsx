"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const panels = [
  { img: "/work/triland.jpg", name: "Tri-land Tours", slug: "tri-land-tours" },
  { img: "/work/siall.jpg", name: "SI All Logistics", slug: "si-all-logistics" },
  { img: "/work/tsawises.jpg", name: "Tsawises Car Rental", slug: "tsawises-car-rental" },
];

/** 3D stack of real project screenshots (CSS 3D only) that turns with the cursor. */
export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: MouseEvent) => {
      el.style.setProperty("--mx", String((e.clientX / innerWidth - 0.5) * 2));
      el.style.setProperty("--my", String((e.clientY / innerHeight - 0.5) * 2));
    };
    addEventListener("mousemove", move);
    return () => removeEventListener("mousemove", move);
  }, []);
  return (
    <div className="stage" ref={ref}>
      <div className="stage-world">
        <div className="stage-ring" aria-hidden />
        {panels.map((p, i) => (
          <div key={p.slug} className={`panel p${i + 1}`}>
            <Link href={`/projects/${p.slug}`} aria-label={`View ${p.name} project`}>
              <span className="panel-bar">{p.name}</span>
              <Image src={p.img} alt={`${p.name} website`} width={1440} height={900} sizes="(max-width: 1000px) 80vw, 520px" priority={i === 2} loading="eager" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
