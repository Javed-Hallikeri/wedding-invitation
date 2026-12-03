"use client";
import { useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";
import { wedding as w } from "@/data/wedding";
import { cldLoader } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
export function Gift() {
  const [copied, setCopied] = useState(false);
  if (!w.gift.enabled) return null;
  const copy = async () => {
    try { await navigator.clipboard.writeText(w.gift.account); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };
  return (
    <Section id="gifts" title="Wedding Gifts">
      <div className="glass mx-auto max-w-md rounded-2xl p-8 text-center">
        <p className="text-muted">Your presence is our gift. If you wish to send a blessing, you may use:</p>
        <dl className="mt-6 space-y-2">
          <div><dt className="text-muted">Account holder</dt><dd className="font-display text-xl">{w.gift.holder}</dd></div>
          <div><dt className="text-muted">Bank</dt><dd className="font-display text-xl">{w.gift.bank}</dd></div>
          <div><dt className="text-muted">Account number</dt><dd className="font-display text-xl tracking-widest">{w.gift.account}</dd></div>
        </dl>
        <button onClick={copy} className="btn mt-6">{copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}{copied ? "Copied" : "Copy account number"}</button>
        <span className="sr-only" aria-live="polite">{copied ? "Account number copied" : ""}</span>
        {w.gift.qrImage && <div className="relative mx-auto mt-6 h-40 w-40"><Image loader={cldLoader} src={w.gift.qrImage} alt="Payment QR code" fill sizes="160px" /></div>}
      </div>
    </Section>
  );
}
