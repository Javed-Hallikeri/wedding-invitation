import type { WeddingConfig } from "@/types/wedding";

/** SINGLE SOURCE OF TRUTH — edit everything about the wedding here. Image values are Cloudinary public IDs. */
export const wedding: WeddingConfig = {
  bride: { name: "Aanya", full: "Aanya Kulkarni", photo: "cld-sample-3", bio: "A bookbinder who collects handwritten recipes and cannot pass a bakery. She said yes before Rohan finished the question." },
  groom: { name: "Rohan", full: "Rohan Deshmukh", photo: "cld-sample-2", bio: "An architect who sketches every café he visits. He still keeps the napkin drawing from the day they met." },
  timezone: "Asia/Kolkata",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo",
  heroImage: "https://picsum.photos/seed/wedding1/1200/630",
  ogImage: "https://picsum.photos/seed/wedding1/1200/630",
  events: [
    { id: "ceremony", title: "Wedding Ceremony", start: "2027-02-14T11:00:00+05:30", end: "2027-02-14T13:30:00+05:30",
      venue: "Rosewood Garden Pavilion", address: "12 Lakeview Road, Bandra West, Mumbai 400050",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bandra+West+Mumbai" },
    { id: "reception", title: "Reception Dinner", start: "2027-02-14T19:00:00+05:30", end: "2027-02-14T23:00:00+05:30",
      venue: "The Gilded Hall", address: "48 Marine Drive, Mumbai 400020",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Marine+Drive+Mumbai" },
  ],
  story: [
    { date: "March 2021", title: "First meeting", text: "A rainy afternoon, one free table, two strangers sharing it." },
    { date: "April 2021", title: "First conversation", text: "A coffee turned into six hours and a napkin sketch." },
    { date: "2022", title: "Our first trip", text: "Hill roads, wrong turns and the first 'I love you'." },
    { date: "December 2025", title: "The engagement", text: "On the same café table, with the same napkin framed beside it." },
    { date: "January 2026", title: "We told everyone", text: "Two families, one very loud dinner, and a date to remember." },
  ],
  gallery: [
    { id: "https://picsum.photos/seed/wedding1/600/600", alt: "Wedding photograph 1" },
    { id: "https://picsum.photos/seed/wedding2/600/600", alt: "Wedding photograph 2" },
    { id: "https://picsum.photos/seed/wedding3/600/600", alt: "Wedding photograph 3" },
    { id: "https://picsum.photos/seed/wedding4/600/600", alt: "Wedding photograph 4" },
    { id: "https://picsum.photos/seed/wedding5/600/600", alt: "Wedding photograph 5" },
    { id: "https://picsum.photos/seed/wedding6/600/600", alt: "Wedding photograph 6" },
  ],
  music: { src: "/{images,audio}/audio.mp3", title: "Indian Wedding Music" },
  // Sample values only. Shown only when NEXT_PUBLIC_SHOW_GIFT=true.
  gift: { enabled: process.env.NEXT_PUBLIC_SHOW_GIFT === "true", holder: "Aanya Kulkarni", bank: "Sample Bank", account: "000011112222", qrImage: undefined },
  social: [{ label: "Instagram", url: "https://instagram.com/" }],
};
