"use client";
import dynamic from "next/dynamic";
import { HeroGrid } from "./HeroGrid";

const HeroObject = dynamic(() => import("./HeroObject"), { ssr: false });

export function HeroVisual() {
  return (
    <>
      <div className="hero-bg"><HeroGrid /></div>
      <HeroObject />
    </>
  );
}
