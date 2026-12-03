"use client";
import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/providers/ThemeProvider";
import { wedding } from "@/data/wedding";
const links: [string, string][] = [["couple", "Couple"], ["countdown", "Countdown"], ["events", "Events"], ["story", "Story"], ["gallery", "Gallery"], ...(wedding.gift.enabled ? ([["gifts", "Gifts"]] as [string, string][]) : [])];
export function Nav() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const share = async () => {
    const data = { title: document.title, url: location.origin };
    try { if (navigator.share) await navigator.share(data); else await navigator.clipboard.writeText(data.url); } catch { /* cancelled */ }
  };
  return (
    <nav aria-label="Main" className="glass fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 rounded-full px-4 py-2">
      <div className="flex items-center justify-between">
        <a href="#home" className="font-script text-2xl gold-text">{wedding.bride.name[0]} &amp; {wedding.groom.name[0]}</a>
        <ul className="hidden gap-5 md:flex">{links.map(([id, l]) => <li key={id}><a href={`#${id}`} className="hover:text-gold">{l}</a></li>)}</ul>
        <div className="flex items-center gap-1">
          <button onClick={share} className="px-2">Share</button>
          <button onClick={toggle} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} className="p-2">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="p-2 md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {open && <ul id="mobile-menu" className="mt-2 grid gap-1 pb-2 md:hidden">{links.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-center">{l}</a></li>)}</ul>}
    </nav>
  );
}
