"use client";
import { useEffect, useState } from "react";
import { timeLeft } from "@/lib/utils";
/** Returns null until mounted (prevents hydration mismatch), then ticks every second. */
export function useCountdown(targetIso: string) {
  const [t, setT] = useState<ReturnType<typeof timeLeft> | null>(null);
  useEffect(() => {
    const target = new Date(targetIso).getTime();
    const tick = () => setT(timeLeft(target, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetIso]);
  return t;
}
