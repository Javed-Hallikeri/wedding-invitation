export interface Person { name: string; full: string; bio: string; photo: string }
export interface WeddingEvent { id: string; title: string; start: string; end: string; venue: string; address: string; mapsUrl: string }
export interface Milestone { date: string; title: string; text: string }
export interface WeddingConfig {
  bride: Person; groom: Person; timezone: string; siteUrl: string; cloudName: string;
  heroImage: string; ogImage: string; events: WeddingEvent[]; story: Milestone[]; gallery: { id: string; alt: string }[];
  music: { src: string; title: string };
  gift: { enabled: boolean; holder: string; bank: string; account: string; qrImage?: string };
  social: { label: string; url: string }[];
}
