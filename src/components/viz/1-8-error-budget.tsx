"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const SLOS = [99, 99.9, 99.95, 99.99];
const MONTH_MIN = 30 * 24 * 60;

const span = (min: number) => {
  const s = Math.round(min * 60);
  if (s < 60) return `${s} soniya`;
  if (s < 3600) return `${Math.floor(s / 60)} daq${s % 60 ? ` ${s % 60} s` : ""}`;
  return `${Math.floor(s / 3600)} soat${Math.round((s % 3600) / 60) ? ` ${Math.round((s % 3600) / 60)} daq` : ""}`;
};

/** Mavjudlik foizini va nosozliklarni tanlab, oylik xato byudjeti yetishini ko'rish. */
export function ErrorBudget() {
  const reduce = useReducedMotion();
  const [slo, setSlo] = useState(99.9);
  const [count, setCount] = useState(2);
  const [fix, setFix] = useState(15);
  const budget = (MONTH_MIN * (100 - slo)) / 100;
  const used = count * fix;
  const pct = (used / budget) * 100;
  const over = used > budget;
  const real = 100 - (used / MONTH_MIN) * 100;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: xato byudjeti yetadimi?</div>
      <div className="space-y-5 p-4">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Va&apos;da qilingan mavjudlik (30 kunlik oy)</div>
          <div className="flex flex-wrap gap-2">
            {SLOS.map((v) => (
              <button key={v} type="button" aria-pressed={v === slo} onClick={() => setSlo(v)}
                className={cn("rounded-lg border px-3 py-1.5 text-sm transition", v === slo ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{v}%</button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm text-zinc-300">
            Oyiga nosozlik: <b className="text-white">{count} marta</b>
            <input type="range" min={0} max={10} value={count} onChange={(e) => setCount(+e.target.value)} className="mt-2 block w-full accent-[var(--color-brand)]" />
          </label>
          <label className="block text-sm text-zinc-300">
            Har birini tiklash: <b className="text-white">{fix} daqiqa</b>
            <input type="range" min={1} max={60} value={fix} onChange={(e) => setFix(+e.target.value)} className="mt-2 block w-full accent-[var(--color-brand)]" />
          </label>
        </div>
        <div>
          <div className="mb-1.5 flex justify-between gap-3 text-xs text-zinc-400">
            <span>Ishlatildi: {span(used)}</span>
            <span>Byudjet: {span(budget)}</span>
          </div>
          <div className="h-5 overflow-hidden rounded bg-white/[0.06]">
            <motion.div className={cn("h-full rounded", over ? "bg-red-400" : "bg-brand")} initial={false} animate={{ width: `${Math.min(pct, 100)}%` }} transition={{ duration: reduce ? 0 : 0.35 }} />
          </div>
        </div>
      </div>
      <div role="status" className={cn("min-h-16 border-t border-white/10 px-4 py-3 text-sm", over ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>
        <b className="text-white">Amalda {real.toFixed(3)}%.</b>{" "}
        {over ? `Va'da buzildi: byudjet ${span(used - budget)} ga oshib ketdi. Yangi funksiyadan oldin ishonchlilikka vaqt ajratiladi.` : `Byudjetning ${Math.round(pct)}% i ishlatildi. ${pct > 70 ? "Ehtiyot bo'ling: yana bitta nosozlikka joy qolmasligi mumkin." : "Yangi narsalarni sinashga joy bor."}`}
      </div>
    </div>
  );
}
