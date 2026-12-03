"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { wedding } from "@/data/wedding";
interface Ctx { playing: boolean; muted: boolean; volume: number; available: boolean; toggle: () => void; start: () => void; setMuted: (m: boolean) => void; setVolume: (v: number) => void }
const MusicCtx = createContext<Ctx | null>(null);
export const useMusic = () => { const c = useContext(MusicCtx); if (!c) throw new Error("MusicProvider missing"); return c; };

export function MusicProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMutedS] = useState(false);
  const [volume, setVolumeS] = useState(0.5);
  const [available, setAvailable] = useState(true);
  useEffect(() => { if (ref.current) { ref.current.volume = volume; ref.current.muted = muted; } }, [volume, muted]);
  const start = useCallback(() => { ref.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }, []);
  const toggle = useCallback(() => { const a = ref.current; if (!a) return; if (a.paused) start(); else { a.pause(); setPlaying(false); } }, [start]);
  return (
    <MusicCtx.Provider value={{ playing, muted, volume, available, toggle, start, setMuted: setMutedS, setVolume: setVolumeS }}>
      <audio ref={ref} src={wedding.music.src} loop preload="none" onError={() => { setAvailable(false); setPlaying(false); }} />
      {children}
    </MusicCtx.Provider>
  );
}
