"use client";
import { Share2 } from "lucide-react";
import { ArrowUp } from "lucide-react";
import { wedding as w } from "@/data/wedding";
import { longDate } from "@/lib/utils";
export function Footer() {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: `${w.bride.name} & ${w.groom.name} Wedding`, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };
  return (
    <footer className="border-t border-gold/30 px-6 py-14 text-center">
      <p className="font-script text-5xl gold-text">{w.bride.name} &amp; {w.groom.name}</p>
      <p className="mt-2 font-display text-xl">{longDate(w.events[0].start)}</p>
      {w.social.length > 0 && <ul className="mt-4 flex justify-center gap-4">{w.social.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a></li>)}</ul>}
      <div className="mt-8 flex justify-center gap-4">
        <button onClick={handleShare} className="btn"><Share2 size={16} aria-hidden="true" />Share</button>
        <a href="#home" className="btn"><ArrowUp size={16} aria-hidden="true" />Back to top</a>
      </div>
      <p className="mt-8 text-sm text-muted">© {w.events[0].start.slice(0, 4)} {w.bride.name} &amp; {w.groom.name}. Made with love.</p>
    </footer>
  );
}
