"use client";
import { wedding as w } from "@/data/wedding";
import { useCountdown } from "@/hooks/useCountdown";
import { Section } from "@/components/ui/Section";
export function Countdown() {
  const t = useCountdown(w.events[0].start);
  const units = [["Days", t?.days], ["Hours", t?.hours], ["Minutes", t?.minutes], ["Seconds", t?.seconds]] as const;
  return (
    <Section id="countdown" title="Counting the Days">
      {t?.expired ? (
        <p className="text-center font-display text-3xl">Today is the day. Thank you for celebrating with us.</p>
      ) : (
        <div role="timer" aria-label="Time until the wedding" className="mx-auto grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          {units.map(([label, v]) => (
            <div key={label} className="glass rounded-2xl py-8 text-center">
              <div className="font-display text-5xl tabular-nums gold-text">{v === undefined ? "––" : String(v).padStart(2, "0")}</div>
              <div className="mt-1 text-muted">{label}</div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
