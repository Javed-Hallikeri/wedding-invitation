"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { wedding as w } from "@/data/wedding";
import { cldLoader } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
const imgs = w.gallery;
const isUrl = (s: string) => s.startsWith("http");
export function Gallery() {
  const [i, setI] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => { setI(null); opener.current?.focus(); }, []);
  const step = useCallback((d: number) => setI((c) => (c === null ? c : (c + d + imgs.length) % imgs.length)), []);
  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1); };
    document.addEventListener("keydown", key);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [i, close, step]);
  return (
    <Section id="gallery" title="Gallery">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {imgs.map((g, n) => (
          <li key={g.id}>
            <button aria-label={`Open photo ${n + 1} of ${imgs.length}`} onClick={(e) => { opener.current = e.currentTarget; setI(n); }}
              className="relative block w-full overflow-hidden rounded-lg aspect-square">
              <Image loader={isUrl(g.id) ? undefined : cldLoader} src={g.id} alt={g.alt} fill loading="lazy" sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-105" unoptimized={isUrl(g.id)} />
            </button>
          </li>
        ))}
      </ul>
      {i !== null && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-[70] grid place-items-center bg-black/90" onClick={close}>
          <button aria-label="Close" onClick={close} autoFocus className="absolute right-4 top-4 text-white"><X size={32} /></button>
          <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 text-white"><ChevronLeft size={40} /></button>
          <div className="relative h-[80vh] w-[90vw] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image loader={isUrl(imgs[i].id) ? undefined : cldLoader} src={imgs[i].id} alt={imgs[i].alt} fill sizes="90vw" className="object-contain" unoptimized={isUrl(imgs[i].id)} />
          </div>
          <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 text-white"><ChevronRight size={40} /></button>
          <p className="absolute bottom-4 text-white/80" aria-live="polite">{i + 1} / {imgs.length}</p>
        </div>
      )}
    </Section>
  );
}
