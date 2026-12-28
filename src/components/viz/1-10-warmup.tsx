"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// O'lchov: Spring Boot 4.2, JDK 25, bitta ulanish, guruh medianasi (ms). JIT — 3 marta ishga tushirish medianasi, JIT'siz (-Xint) — 1 marta.
const STEPS = [
  { range: "1", jit: 71.6, int: 186.2, stage: 0 },
  { range: "2–10", jit: 0.75, int: 1.16, stage: 1 },
  { range: "11–100", jit: 0.57, int: 0.88, stage: 1 },
  { range: "101–1 000", jit: 0.38, int: 0.86, stage: 2 },
  { range: "1 001–5 000", jit: 0.11, int: 0.87, stage: 2 },
  { range: "5 001–10 000", jit: 0.07, int: null, stage: 3 },
  { range: "10 001–20 000", jit: 0.04, int: null, stage: 3 },
  { range: "20 001–30 000", jit: 0.03, int: null, stage: 3 },
];
const STAGES = [
  { name: "Yuklash", icon: "📦", note: "Birinchi so'rov: klasslar yuklanadi, Spring ichki qismlarini tayyorlaydi. Shu bitta so'rov keyingilaridan o'nlab barobar sekin." },
  { name: "Interpretator", icon: "🐢", note: "JVM bytecode'ni buyruqma-buyruq bajaradi va har metod necha marta chaqirilganini sanaydi." },
  { name: "C1", icon: "🏃", note: "Taxminan 200 chaqiruvdan keyin metod mashina kodiga tez, sodda usulda o'giriladi va statistika yig'ish davom etadi." },
  { name: "C2", icon: "🚀", note: "Eng qaynoq metodlar yig'ilgan statistika asosida qayta, chuqur optimallashtirib yig'iladi." },
];
const fmt = (n: number) => `${n.toLocaleString("en-US")} ms`;
// Farq ming barobardan ortiq, shuning uchun ustunlar logarifmik.
const width = (ms: number) => `${((Math.log10(ms) + 2) / (Math.log10(200) + 2)) * 100}%`;

/** So'rovlar ko'paygani sari JVM kodni qanday tezlashtirishini o'lchangan raqamlarda ko'rsatadi. */
export function Warmup() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const s = STEPS[i];
  const t = { duration: reduce ? 0 : 0.4 };
  const rows = [
    { name: "JIT bor", ms: s.jit, color: "bg-brand" },
    { name: "JIT yo'q", ms: s.int, color: "bg-zinc-500" },
  ];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: server qizib boryapti</div>
      <div className="p-4">
        <label className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-zinc-300">
          <span>Ishga tushgandan beri nechanchi so&apos;rov?</span>
          <b className="font-mono text-white">{s.range}</b>
          <input type="range" min={0} max={STEPS.length - 1} value={i} onChange={(e) => setI(Number(e.target.value))} aria-valuetext={`${s.range}-so'rov`} className="w-full accent-brand" />
        </label>
      </div>
      <div role="list" className="grid grid-cols-2 gap-2 px-4 pb-4 sm:grid-cols-4">
        {STAGES.map((x, k) => (
          <div role="listitem" key={x.name} aria-current={k === s.stage ? "step" : undefined} className={cn("rounded-lg border px-3 py-2 text-center text-sm transition", k === s.stage ? "border-brand bg-brand/15 text-white" : "border-white/10 text-zinc-500")}>
            <span className="mr-1.5">{x.icon}</span>{x.name}
          </div>
        ))}
      </div>
      <div className="space-y-2 px-4 pb-3">
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-[4.2rem_1fr_5rem] items-center gap-2 text-sm">
            <span className="text-zinc-300">{r.name}</span>
            <span className="relative h-5 overflow-hidden rounded bg-white/[0.04]">
              <motion.span className={cn("absolute inset-y-0 left-0 rounded", r.color)} initial={false} animate={{ width: r.ms === null ? "0%" : width(r.ms) }} transition={t} />
            </span>
            <span className="text-right font-mono text-xs text-zinc-200">{r.ms === null ? "o'lchanmadi" : fmt(r.ms)}</span>
          </div>
        ))}
        <p className="text-xs text-zinc-500">Bitta so&apos;rov vaqti, guruh medianasi. Ustunlar logarifmik: qisqa farq ham aslida katta. O&apos;z o&apos;lchovimiz: Spring Boot 4.2, JDK 25, lokal, bitta ulanish.</p>
      </div>
      <div role="status" className="min-h-20 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">{STAGES[s.stage].note}</div>
    </div>
  );
}
