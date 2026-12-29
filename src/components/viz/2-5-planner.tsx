"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const SIZES = [
  { label: "1 000 qator", pages: 9 },
  { label: "1 000 000 qator", pages: 8334 },
] as const;
const STATUSES = [
  { name: "yangi", share: "0,1%" },
  { name: "yo'lda", share: "5%" },
  { name: "yetkazilgan", share: "94,9%" },
] as const;

type Plan = { scan: string; ms: string; pages: number };
const seq = (ms: string, pages: number): Plan => ({ scan: pages > 9 ? "Parallel Seq Scan" : "Seq Scan", ms, pages });
/** O'lchangan: PostgreSQL 17.11, i5-12400, 7 marta EXPLAIN ANALYZE medianasi. [hajm][indeks][status] */
const PLANS: Plan[][][] = [
  [
    [seq("0,11", 9), seq("0,12", 9), seq("0,18", 9)],
    [{ scan: "Index Scan", ms: "0,08", pages: 1 }, { scan: "Bitmap Heap Scan", ms: "0,10", pages: 9 }, seq("0,17", 9)],
  ],
  [
    [seq("21", 8334), seq("34", 8334), seq("44", 8334)],
    [{ scan: "Index Scan", ms: "3,3", pages: 1000 }, { scan: "Index Scan", ms: "12", pages: 8334 }, seq("43", 8334)],
  ],
];

const btn = (on: boolean) =>
  cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");
const num = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");

export function Planner() {
  const reduce = useReducedMotion();
  const [size, setSize] = useState(1);
  const [index, setIndex] = useState(false);
  const [status, setStatus] = useState(0);
  const plan = PLANS[size][index ? 1 : 0][status];
  const total = SIZES[size].pages;
  const usesIndex = !plan.scan.includes("Seq");

  const note = !index
    ? "Indeks yo'q, demak bitta yo'l bor: jadvalni boshidan oxirigacha o'qish."
    : !usesIndex
      ? "Indeks bor, lekin ishlatilmadi. Deyarli hamma qator kerak: indeks orqali yurish foyda bermaydi."
      : size === 0
        ? "Indeks ishladi, lekin jadval kichik: yutuq millisekundning ulushi. Kichik bazada sinab, xulosa chiqarmang."
        : status === 0
          ? "Kerakli qatorlar kam: indeks to'g'ri o'shalarga olib bordi."
          : "Kerakli qatorlar jadval bo'ylab sochilgan, shuning uchun hamma sahifa ochildi. Lekin har sahifada faqat keraklilari tekshirildi.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: so&apos;rov o&apos;sha, yo&apos;l boshqa</div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s, i) => <button key={s.label} type="button" aria-pressed={i === size} onClick={() => setSize(i)} className={btn(i === size)}>{s.label}</button>)}
          <button type="button" aria-pressed={index} onClick={() => setIndex(!index)} className={btn(index)}>{index ? "✓ status indeksi bor" : "✗ status indeksi yo'q"}</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s, i) => <button key={s.name} type="button" aria-pressed={i === status} onClick={() => setStatus(i)} className={btn(i === status)}>{s.name} ({s.share})</button>)}
        </div>
      </div>
      <div className="px-4 pb-4 text-sm">
        <pre className="overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-xs leading-6 text-zinc-300 sm:text-sm">{"SELECT count(*), sum(total)\nFROM orders\nWHERE status = "}<b className="text-brand">&apos;{STATUSES[status].name.replace("'", "''")}&apos;</b>;</pre>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-zinc-400">
          <span>Tanlangan yo&apos;l: <b className={cn("text-base", usesIndex ? "text-brand" : "text-amber-300")}>{plan.scan}</b></span>
          <span>Vaqt: <b className="text-lg text-white">{plan.ms} ms</b></span>
        </div>
        <div className="mt-3 h-4 overflow-hidden rounded bg-white/5">
          <motion.div initial={false} animate={{ width: `${(plan.pages / total) * 100}%` }} transition={{ duration: reduce ? 0 : 0.5 }} className={cn("h-full rounded", usesIndex ? "bg-brand" : "bg-amber-400")} />
        </div>
        <div className="mt-1 text-xs text-zinc-500">Jadvalning {num(total)} sahifasidan {num(plan.pages)} tasi o&apos;qildi</div>
      </div>
      <div role="status" className="min-h-20 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">{note}</div>
    </div>
  );
}
