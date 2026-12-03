import Image from "next/image";
import { wedding as w } from "@/data/wedding";
import { cldLoader } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
export function Couple() {
  return (
    <Section id="couple" title="The Couple">
      <div className="grid gap-16 md:grid-cols-2">
        {[w.bride, w.groom].map((p, i) => (
          <Reveal key={p.name} delay={i * 0.15} className="text-center">
            <div className="relative mx-auto h-80 w-64 overflow-hidden rounded-t-full border border-gold/60 p-2">
              <div className="relative h-full w-full overflow-hidden rounded-t-full"><Image loader={cldLoader} src={p.photo} alt={`Portrait of ${p.full}`} fill sizes="256px" className="object-cover" loading="lazy" /></div>
            </div>
            <h3 className="mt-6 font-script text-4xl gold-text">{p.full}</h3>
            <p className="mx-auto mt-3 max-w-sm text-muted">{p.bio}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
