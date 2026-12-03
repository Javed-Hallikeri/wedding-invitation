"use client";
import { CalendarPlus, Download, MapPin, Clock } from "lucide-react";
import { wedding as w } from "@/data/wedding";
import { calendarUrl, icsFile, longDate, timeOf } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import type { WeddingEvent } from "@/types/wedding";

function download(e: WeddingEvent) {
  const url = URL.createObjectURL(new Blob([icsFile(e)], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${e.id}.ics` });
  a.click(); URL.revokeObjectURL(url);
}
export function Events() {
  return (
    <Section id="events" title="Wedding Events">
      <div className="grid gap-8 md:grid-cols-2">
        {w.events.map((e, i) => (
          <Reveal key={e.id} delay={i * 0.15}>
            <article className="glass h-full rounded-2xl p-8">
              <h3 className="font-display text-3xl">{e.title}</h3>
              <p className="mt-1 text-gold">{longDate(e.start)}</p>
              <p className="mt-4 flex items-center gap-2"><Clock size={16} aria-hidden="true" />{timeOf(e.start)} – {timeOf(e.end)}</p>
              <p className="mt-3 font-display text-xl">{e.venue}</p>
              <p className="flex gap-2 text-muted"><MapPin size={16} className="mt-1 shrink-0" aria-hidden="true" />{e.address}</p>
              <div className="mt-4 overflow-hidden rounded-xl">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(e.address)}&output=embed`}
                  width="100%" height="200" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  className="w-full border-0" title={`Map for ${e.venue}`}
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className="btn" href={e.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" />Get directions</a>
                <a className="btn" href={calendarUrl(e)} target="_blank" rel="noopener noreferrer"><CalendarPlus size={16} aria-hidden="true" />Google Calendar</a>
                <button className="btn" onClick={() => download(e)}><Download size={16} aria-hidden="true" />Download .ics</button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
