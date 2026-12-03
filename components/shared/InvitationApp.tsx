"use client";
import { useEffect, useState } from "react";
import { useGuestName } from "@/hooks/useGuestName";
import { useMusic } from "@/providers/MusicProvider";
import { Cover } from "@/components/sections/Cover";
import { Hero } from "@/components/sections/Hero";
import { Couple } from "@/components/sections/Couple";
import { Countdown } from "@/components/sections/Countdown";
import { Events } from "@/components/sections/Events";
import { Story } from "@/components/sections/Story";
import { Gallery } from "@/components/sections/Gallery";
import { Guestbook } from "@/components/sections/Guestbook";
import { Gift } from "@/components/sections/Gift";
import { Nav } from "@/components/navigation/Nav";
import { MusicPlayer } from "./MusicPlayer";
import { Footer } from "./Footer";
import { Particles } from "@/components/ui/Particles";

export function InvitationApp() {
  const guest = useGuestName();
  const { start } = useMusic();
  const [opened, setOpened] = useState(false);
  useEffect(() => { document.body.style.overflow = opened ? "" : "hidden"; return () => { document.body.style.overflow = ""; }; }, [opened]);
  return (
    <>
      <Cover guest={guest} onOpen={() => { setOpened(true); start(); }} />
      <Particles />
      <Nav />
      <main><Hero /><Couple /><Countdown /><Events /><Story /><Gallery /><Guestbook /><Gift /></main>
      <Footer />
      <MusicPlayer />
    </>
  );
}
