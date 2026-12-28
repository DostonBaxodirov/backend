"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const MODES = [
  { id: "lazy", label: "Order.limit(n)" },
  { id: "eager", label: "+ includes(:customer)" },
] as const;
type Mode = (typeof MODES)[number]["id"];
const SIZES = [5, 20, 100];
const DELAYS = [0.5, 2, 10];

const btn = (on: boolean) =>
  cn("rounded-lg border px-3 py-1.5 text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

/** Ro'yxat sahifasi nechta SQL so'rov yuboradi: 1 + n yoki 2. Soni Rails'da sanab tekshirilgan, vaqt — hisob. */
export function NPlusOne() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("lazy");
  const [size, setSize] = useState(5);
  const [delay, setDelay] = useState(2);
  const lazy = mode === "lazy";
  const queries = lazy ? size + 1 : 2;
  const wait = queries * delay;
  const bad = lazy && size > 5;
  const log = lazy
    ? ["SELECT … FROM orders LIMIT " + size, "SELECT … FROM customers WHERE id = 1", "SELECT … FROM customers WHERE id = 2", `… yana ${size - 2} ta shunday`]
    : ["SELECT … FROM orders LIMIT " + size, "SELECT … FROM customers WHERE id IN (1, 2, …)"];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: bitta sahifa, nechta so&apos;rov?</div>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2 font-mono">
          {MODES.map((m) => (
            <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => setMode(m.id)} className={btn(m.id === mode)}>{m.label}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-xs text-zinc-500 sm:w-40">Sahifadagi buyurtmalar</span>
          {SIZES.map((v) => (
            <button key={v} type="button" aria-pressed={v === size} onClick={() => setSize(v)} className={btn(v === size)}>{v} ta</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full text-xs text-zinc-500 sm:w-40">Bazaga borib-kelish</span>
          {DELAYS.map((v) => (
            <button key={v} type="button" aria-pressed={v === delay} onClick={() => setDelay(v)} className={btn(v === delay)}>{v} ms</button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 px-4 pb-4 sm:grid-cols-[1fr_11rem]">
        <div className="min-h-32 min-w-0 rounded-xl border border-white/10 p-3">
          <div className="mb-2 text-xs text-zinc-500">🗄️ Baza jurnali</div>
          <div className="space-y-1 font-mono text-xs break-words text-zinc-300">
            {log.map((l, i) => (
              <motion.div key={`${mode}-${size}-${i}`} initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.1 }}>{l}</motion.div>
            ))}
          </div>
        </div>
        <div className={cn("rounded-xl border p-3 transition", bad ? "border-red-400/60 bg-red-500/10" : "border-white/10")}>
          <div className="text-xs text-zinc-500">So&apos;rovlar soni</div>
          <div className="text-2xl font-semibold text-white">{queries}</div>
          <div className="mt-2 text-xs text-zinc-500">Faqat yo&apos;lda kutish</div>
          <div className="text-2xl font-semibold text-white">{wait} ms</div>
        </div>
      </div>
      <div className="flex min-h-6 flex-wrap gap-1 px-4 pb-4" aria-label={`${queries} ta so'rov`}>
        {Array.from({ length: queries }, (_, i) => (
          <span key={i} className={cn("size-2 rounded-xs", i === 0 ? "bg-brand" : lazy ? "bg-red-400" : "bg-brand")} />
        ))}
      </div>
      <div role="status" className="min-h-20 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
        {lazy
          ? `1 ta ro'yxat + har buyurtma uchun yana bittadan: ${size} + 1 = ${queries}. ${size === 5 ? "Development'da 5 ta yozuv bilan sezilmaydi. 100 tani bosib ko'ring." : "Har biri tez, lekin ular navbat bilan ketadi."}`
          : "Buyurtmalar soni qancha bo'lmasin, 2 ta so'rov: ro'yxat va hamma mijozlar birdaniga."}
      </div>
    </div>
  );
}
