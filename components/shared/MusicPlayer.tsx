"use client";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useMusic } from "@/providers/MusicProvider";
import { wedding } from "@/data/wedding";
export function MusicPlayer() {
  const m = useMusic();
  if (!m.available) return null;
  return (
    <div role="group" aria-label="Background music" className="glass fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full px-3 py-2">
      <button onClick={m.toggle} aria-label={m.playing ? "Pause music" : "Play music"} className="p-1">{m.playing ? <Pause size={18} /> : <Play size={18} />}</button>
      <button onClick={() => m.setMuted(!m.muted)} aria-label={m.muted ? "Unmute" : "Mute"} className="p-1">{m.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
      <input type="range" min={0} max={1} step={0.05} value={m.volume} onChange={(e) => m.setVolume(Number(e.target.value))} aria-label="Volume" className="hidden w-20 accent-[rgb(var(--gold))] sm:block" />
      <span className="hidden items-center gap-1 pr-1 text-sm md:flex" role="status"><Music size={14} aria-hidden="true" />{m.playing ? `Playing: ${wedding.music.title}` : "Paused"}</span>
    </div>
  );
}
