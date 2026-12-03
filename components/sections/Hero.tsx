"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { wedding as w } from "@/data/wedding";
import { longDate } from "@/lib/utils";
export function Hero() {
  return (
    <header id="home" className="relative grid min-h-screen place-items-center overflow-hidden text-center bg-bg">
      <motion.div className="relative px-6" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4 }}>
        <p className="font-display text-xl text-[#e9d29a]">We are getting married</p>
        <h1 className="my-4 font-script text-7xl md:text-9xl text-[#e9d29a]">{w.bride.name} <span>&amp;</span> {w.groom.name}</h1>
        <p className="font-display text-2xl text-[#e9d29a]">{longDate(w.events[0].start)}</p>
        <p className="mt-1 text-[#e9d29a]/80">{w.events[0].venue}</p>
      </motion.div>
      <a href="#couple" aria-label="Scroll to next section" className="absolute bottom-8 animate-bounce"><ChevronDown size={32} /></a>
    </header>
  );
}
