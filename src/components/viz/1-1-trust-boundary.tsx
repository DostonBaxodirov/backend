"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const REAL = 350_000;
const PRICES = [REAL, 1_000, 0];
const som = (n: number) => `${n.toLocaleString("en-US").replace(/,/g, " ")} so'm`;

/** O'quvchi so'rovdagi narxni "buzadi" va ikki xil backend nima qilishini ko'radi. */
export function TrustBoundary() {
  const [price, setPrice] = useState(1_000);
  const [safe, setSafe] = useState(false);
  const charged = safe ? REAL : price;
  const loss = REAL - charged;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko'ring: narxni brauzerda o'zgartiramiz</div>
      <div className="grid gap-4 p-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-4">
          <div className="mb-1 text-sm font-semibold text-white">1. Foydalanuvchi yuboradi</div>
          <div className="mb-3 text-xs text-zinc-500">Klaviaturaning asl narxi: {som(REAL)}</div>
          <div className="flex flex-wrap gap-2">
            {PRICES.map((p) => (
              <button key={p} type="button" aria-pressed={p === price} onClick={() => setPrice(p)}
                className={cn("rounded-lg border px-3 py-1.5 text-sm", p === price ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-400 hover:border-white/30")}>
                {som(p)}
              </button>
            ))}
          </div>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[13px] text-zinc-300">{`POST /orders\n{ "product_id": "kb-1",\n  "price": ${price} }`}</pre>
        </div>
        <div className="rounded-xl border border-white/10 p-4">
          <div className="mb-3 text-sm font-semibold text-white">2. Backend qaysi qoidada ishlaydi?</div>
          <div className="flex flex-col gap-2">
            {[false, true].map((v) => (
              <button key={String(v)} type="button" aria-pressed={v === safe} onClick={() => setSafe(v)}
                className={cn("rounded-lg border px-3 py-2 text-left text-sm", v === safe ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-400 hover:border-white/30")}>
                {v ? "Narxni o'z bazasidan oladi" : "So'rovda kelgan narxga ishonadi"}
              </button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={`${price}-${safe}`} role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          className={cn("border-t border-white/10 px-4 py-3 text-sm", loss > 0 ? "bg-red-500/10 text-red-200" : "bg-emerald-500/10 text-emerald-200")}>
          {loss > 0 ? "❌" : "✅"} Hisobdan yechiladi: <b>{som(charged)}</b>.{" "}
          {loss > 0
            ? `Do'kon ${som(loss)} yo'qotdi.`
            : safe && price !== REAL
              ? "Soxta narx e'tiborsiz qoldirildi."
              : safe ? "Hammasi joyida." : "Hozircha to'g'ri, lekin faqat foydalanuvchi halol bo'lgani uchun."}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
