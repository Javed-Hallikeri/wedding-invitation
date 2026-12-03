import { Reveal } from "@/components/motion/Reveal";
import { Floral } from "./Floral";
export function Section({ id, title, children, className = "" }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24 ${className}`}>
      <Reveal className="mb-14 text-center"><h2 id={`${id}-h`} className="font-script text-5xl gold-text md:text-6xl">{title}</h2><Floral className="mt-3" /></Reveal>
      {children}
    </section>
  );
}
