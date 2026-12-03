import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Pinyon_Script, Lora } from "next/font/google";
import "./globals.css";
import { wedding as w } from "@/data/wedding";
import { cld, longDate } from "@/lib/utils";
const ogImg = (id: string) => id.startsWith("http") ? id : cld(id, 1200);
import { ThemeProvider } from "@/providers/ThemeProvider";
import { MusicProvider } from "@/providers/MusicProvider";
import { MotionRoot } from "@/components/motion/MotionRoot";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-display" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script" });
const body = Lora({ subsets: ["latin"], variable: "--f-body" });
const title = `${w.bride.name} & ${w.groom.name} — Wedding Invitation`;
const desc = `Join us on ${longDate(w.events[0].start)} at ${w.events[0].venue} to celebrate the wedding of ${w.bride.full} and ${w.groom.full}.`;

export const metadata: Metadata = {
  metadataBase: new URL(w.siteUrl), title, description: desc,
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: { title, description: desc, type: "website", images: [{ url: ogImg(w.ogImage), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description: desc, images: [ogImg(w.ogImage)] },
};
export const viewport: Viewport = { themeColor: "#faf5eb" };

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${script.variable} ${body.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <ThemeProvider><MusicProvider><MotionRoot>{children}</MotionRoot></MusicProvider></ThemeProvider>
      </body>
    </html>
  );
}
