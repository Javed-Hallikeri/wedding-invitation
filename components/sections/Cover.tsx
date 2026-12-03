"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";
import { wedding as w } from "@/data/wedding";
import { longDate } from "@/lib/utils";
import { Floral } from "@/components/ui/Floral";

export function Cover({ guest, onOpen }: { guest: string; onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  const open = () => { setOpening(true); onOpen(); setTimeout(() => setGone(true), 1900); };
  return (
    <AnimatePresence>
      {!gone && (
        <motion.div role="dialog" aria-modal="true" aria-label="Wedding invitation cover" className="fixed inset-0 z-[60] grid place-items-center overflow-hidden bg-bg px-6"
          exit={{ y: "-100%", transition: { duration: 0.9, ease: "easeInOut" } }}>
          <div className="relative w-full max-w-md text-center">
            <motion.div className="glass relative z-10 rounded-sm p-8 shadow-2xl" animate={opening ? { y: -30, scale: 1.04 } : { y: 0 }} transition={{ delay: 0.5, duration: 1 }}>
              <Floral />
              <p className="mt-4 text-sm text-muted">Dear {guest},</p>
              <p className="mt-1 text-sm text-muted">you are cordially invited to celebrate our special day.</p>
              <h1 className="my-5 font-script text-5xl gold-text">{w.bride.name} &amp; {w.groom.name}</h1>
              <p className="font-display text-xl">{longDate(w.events[0].start)}</p>
              <p className="font-display text-lg text-muted">{w.events[0].venue}</p>
            </motion.div>
            <div className="relative -mt-10 h-28" aria-hidden="true">
              <div className="absolute inset-0 rounded-b-md bg-gold/30" />
              <motion.div className="absolute left-0 right-0 top-0 h-24 origin-top bg-gold/50" style={{ clipPath: "polygon(0 0,100% 0,50% 100%)" }} animate={{ rotateX: opening ? 180 : 0 }} transition={{ duration: 0.7 }} />
            </div>
            <button onClick={open} disabled={opening} className="btn mx-auto mt-8 bg-surface/60"><Mail size={18} aria-hidden="true" />Open invitation</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
