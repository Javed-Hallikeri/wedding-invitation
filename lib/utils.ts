import { wedding } from "@/data/wedding";
export const cld = (id: string, w = 800) =>
  `https://res.cloudinary.com/${wedding.cloudName}/image/upload/f_auto,q_auto,w_${w}/${id}`;
export const cldLoader = ({ src, width }: { src: string; width: number }) => cld(src, width);

/** Safe guest name from a URL param: strips control chars/angle brackets, collapses spaces, caps length. */
export function sanitizeGuest(raw: string | null): string {
  if (!raw) return "Guest";
  let s = raw;
  try { s = decodeURIComponent(raw); } catch { /* keep raw on malformed escapes */ }
  s = s.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
  return s || "Guest";
}
export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: wedding.timezone, ...opts }).format(new Date(iso));
}
export const longDate = (iso: string) => formatDate(iso, { day: "numeric", month: "long", year: "numeric" });
export const timeOf = (iso: string) => formatDate(iso, { hour: "numeric", minute: "2-digit" });
export function timeLeft(target: number, now: number) {
  const d = Math.max(0, target - now), s = Math.floor(d / 1000);
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60, expired: d === 0 };
}
const ics = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
export function calendarUrl(e: { title: string; start: string; end: string; venue: string; address: string }) {
  const p = new URLSearchParams({ action: "TEMPLATE", text: `${e.title} — ${wedding.bride.name} & ${wedding.groom.name}`, dates: `${ics(e.start)}/${ics(e.end)}`, location: `${e.venue}, ${e.address}` });
  return `https://calendar.google.com/calendar/render?${p}`;
}
export function icsFile(e: { id: string; title: string; start: string; end: string; venue: string; address: string }) {
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding//EN", "BEGIN:VEVENT", `UID:${e.id}@wedding`, `DTSTAMP:${ics(new Date().toISOString())}`,
    `DTSTART:${ics(e.start)}`, `DTEND:${ics(e.end)}`, `SUMMARY:${e.title}`, `LOCATION:${e.venue}\\, ${e.address}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
