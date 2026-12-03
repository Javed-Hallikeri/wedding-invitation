import { wedding as w } from "@/data/wedding";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
export function Story() {
  return (
    <Section id="story" title="Our Love Story">
      <ol className="relative mx-auto max-w-3xl border-l border-gold/50 md:border-l-0">
        <span aria-hidden="true" className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-gold/50 md:block" />
        {w.story.map((m, i) => (
          <li key={m.title} className={`relative mb-12 pl-8 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-10" : "md:pr-10 md:text-right"}`}>
            <span aria-hidden="true" className={`absolute -left-[6px] top-2 h-3 w-3 rounded-full bg-gold ${i % 2 ? "" : "md:-right-[6px] md:left-auto"}`} />
            <Reveal><p className="text-gold">{m.date}</p><h3 className="font-display text-2xl">{m.title}</h3><p className="text-muted">{m.text}</p></Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
