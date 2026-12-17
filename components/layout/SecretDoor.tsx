"use client";
import { useRouter } from "next/navigation";
import { useRef } from "react";

/** Five quick taps opens the door. */
export function SecretDoor({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const taps = useRef<number[]>([]);
  return (
    <span style={{ userSelect: "none" }} onClick={() => {
      const now = Date.now();
      taps.current = [...taps.current.filter((t) => now - t < 3000), now];
      if (taps.current.length >= 5) { taps.current = []; router.push("/door"); }
    }}>{children}</span>
  );
}
