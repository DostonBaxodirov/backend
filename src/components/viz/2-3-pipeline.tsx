"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const PRODUCTS = [
  { name: "Klaviatura", stock: 3 },
  { name: "Sichqoncha", stock: 0 },
  { name: "Quloqchin", stock: 5 },
  { name: "Gilamcha", stock: 9 },
  { name: "Monitor", stock: 1 },
  { name: "Kabel", stock: 0 },
];
const TAKES = [1, 2, 6];

type Row = { filter: boolean; map: boolean; out: boolean };
/** Eager: har bosqich ro'yxatni to'liq o'tadi. Lazy: elementlar bittadan oqadi. Lazy sonlari Go 1.26 da tekshirilgan. */
function trace(lazy: boolean, take: number): Row[] {
  let found = 0;
  return PRODUCTS.map((p) => {
    if (lazy && found >= take) return { filter: false, map: false, out: false };
    const pass = p.stock > 0;
    if (pass) found++;
    return { filter: true, map: pass, out: pass && found <= take };
  });
}

const btn = (on: boolean) =>
  cn("rounded-lg border px-3 py-1.5 text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

export function Pipeline() {
  const reduce = useReducedMotion();
  const [lazy, setLazy] = useState(false);
  const [take, setTake] = useState(2);
  const rows = trace(lazy, take);
  const calls = rows.reduce((s, r) => s + Number(r.filter) + Number(r.map), 0);
  const cell = (on: boolean, text: string, i: number, col: number) => (
    <motion.span
      key={`${lazy}-${take}-${i}-${col}`}
      initial={reduce || !on ? false : { opacity: 0.1 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, delay: reduce ? 0 : lazy ? i * 0.14 + col * 0.06 : col * 0.6 + i * 0.07 }}
      className={cn("rounded-md px-1 py-1 text-center text-xs", on ? "bg-blue-500/25 text-blue-100" : "bg-white/[0.03] text-zinc-600")}
    >
      {on ? text : "·"}
    </motion.span>
  );

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: quvur nechta chaqiruv qiladi?</div>
      <div className="flex flex-wrap items-center gap-2 p-4">
        <button type="button" aria-pressed={!lazy} onClick={() => setLazy(false)} className={btn(!lazy)}>Darhol (eager)</button>
        <button type="button" aria-pressed={lazy} onClick={() => setLazy(true)} className={btn(lazy)}>Kerak bo&apos;lganda (lazy)</button>
        <span className="flex w-full flex-wrap items-center gap-2 sm:ml-auto sm:w-auto">
          <span className="text-xs text-zinc-500">take</span>
          {TAKES.map((t) => <button key={t} type="button" aria-pressed={t === take} onClick={() => setTake(t)} className={btn(t === take)}>{t === 6 ? "hammasi" : t}</button>)}
        </span>
      </div>
      <div className="space-y-1.5 px-4 pb-4">
        <div className="grid grid-cols-[5.5rem_repeat(3,1fr)] gap-1.5 text-center font-mono text-xs text-zinc-500">
          <span className="text-left">kirish</span><span>filter</span><span>map</span><span>take</span>
        </div>
        {PRODUCTS.map((p, i) => (
          <div key={p.name} className="grid grid-cols-[5.5rem_repeat(3,1fr)] items-center gap-1.5">
            <span className="text-xs text-zinc-300 sm:text-sm">{p.name}</span>
            {cell(rows[i].filter, rows[i].map ? "bor" : "yo'q", i, 0)}
            {cell(rows[i].map, "nomi", i, 1)}
            <span className={cn("rounded-md px-1 py-1 text-center text-xs", rows[i].out ? "bg-brand/25 text-brand" : "bg-white/[0.03] text-zinc-600")}>{rows[i].out ? "natija" : "·"}</span>
          </div>
        ))}
      </div>
      <div role="status" className="min-h-24 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
        Funksiyalar <b className="text-white">{calls} marta</b> chaqirildi.{" "}
        {!lazy
          ? "Avval filter hamma mahsulotni ko'radi va yangi ro'yxat yasaydi, keyin map yana bittasini. take oxirida ortiqchasini tashlaydi."
          : take === 6
            ? "Hammasi kerak bo'lsa, chaqiruvlar tejalmaydi. Faqat oraliq ro'yxatlar yo'q."
            : "Har mahsulot quvurni boshidan oxirigacha o'zi o'tadi. Yetarli natija topilgach, qolganlariga umuman qaralmaydi."}
      </div>
    </div>
  );
}
