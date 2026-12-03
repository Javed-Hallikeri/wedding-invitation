"use client";
import { useEffect, useState } from "react";
export function Particles({ count = 14 }: { count?: number }) {
  const [items, setItems] = useState<{ l: number; s: number; d: number; dl: number }[]>([]);
  useEffect(() => { setItems(Array.from({ length: count }, () => ({ l: Math.random() * 100, s: 6 + Math.random() * 8, d: 14 + Math.random() * 16, dl: -Math.random() * 20 }))); }, [count]);
  return <div aria-hidden="true">{items.map((p, i) => <span key={i} className="petal" style={{ left: `${p.l}%`, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.dl}s` }} />)}</div>;
}
