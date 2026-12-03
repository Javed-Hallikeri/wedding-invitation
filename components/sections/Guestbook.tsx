"use client";
import { useState, useEffect } from "react";
import { Section } from "@/components/ui/Section";
import { Send } from "lucide-react";

interface Wish { name: string; message: string; date: string; }

export function Guestbook() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("guestbook");
    if (stored) setWishes(JSON.parse(stored));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    const wish: Wish = { name: name.trim(), message: message.trim(), date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) };
    const updated = [wish, ...wishes];
    setWishes(updated);
    localStorage.setItem("guestbook", JSON.stringify(updated));
    setName(""); setMessage(""); setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <Section id="guestbook" title="Prayers &amp; Wishes">
      <p className="mb-8 text-center text-muted">Leave your wishes and prayers for the happy couple.</p>
      <form onSubmit={handleSubmit} className="glass mx-auto mb-10 max-w-xl rounded-2xl p-8 flex flex-col gap-4">
        <input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name"
          className="w-full rounded-lg border border-gold/30 bg-transparent px-4 py-3 outline-none focus:border-gold" />
        <textarea required maxLength={300} rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your wishes & prayers..."
          className="w-full resize-none rounded-lg border border-gold/30 bg-transparent px-4 py-3 outline-none focus:border-gold" />
        <button type="submit" className="btn self-end">
          <Send size={16} aria-hidden="true" />{submitted ? "Sent! 🎉" : "Send Wishes"}
        </button>
      </form>
      {wishes.length > 0 && (
        <ul className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
          {wishes.map((w, i) => (
            <li key={i} className="glass rounded-2xl p-6">
              <p className="font-display text-lg gold-text">{w.name}</p>
              <p className="mt-2 text-sm">{w.message}</p>
              <p className="mt-3 text-xs text-muted">{w.date}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
