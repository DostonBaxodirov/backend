"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const MODES = [
  { id: "interface", label: "Interface" },
  { id: "union", label: "Union + to'liqlik tekshiruvi" },
  { id: "default", label: "switch + default: 0" },
] as const;
type Mode = (typeof MODES)[number]["id"];
type Change = "type" | "op";

const TYPES = ["kuryer", "pochta", "punkt", "dron", "taksi"];
const OPS = ["narx", "muddat", "kuzatuv", "bekor"];
const START = { types: 3, ops: 2 };

/** Sonlar tsc 5.9 bilan 2–4 tur va 1–3 amal uchun tekshirilgan (45 holat). `types` va `ops` — o'zgarishdan oldingi soni. */
function effect(mode: Mode, change: Change, types: number, ops: number) {
  if (mode === "interface") return change === "type" ? { created: 1, touched: 0, caught: 0 } : { created: 0, touched: types, caught: types };
  if (change === "op") return { created: 1, touched: 0, caught: 0 };
  return { created: 0, touched: ops, caught: mode === "union" ? ops : 0 };
}

const btn = (on: boolean) =>
  cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

export function ChangeCost() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("interface");
  const [size, setSize] = useState(START);
  const [last, setLast] = useState<Change | null>(null);
  const before = { types: size.types - (last === "type" ? 1 : 0), ops: size.ops - (last === "op" ? 1 : 0) };
  const e = last ? effect(mode, last, before.types, before.ops) : null;
  const byRow = mode === "interface";
  const add = (c: Change) => { setSize({ types: size.types + (c === "type" ? 1 : 0), ops: size.ops + (c === "op" ? 1 : 0) }); setLast(c); };
  const pick = (m: Mode) => { setMode(m); setSize(START); setLast(null); };

  const cell = (t: number, o: number) => {
    const fresh = (last === "type" && t === size.types - 1) || (last === "op" && o === size.ops - 1);
    if (!fresh || !e) return "border-white/10 bg-white/5 text-zinc-500";
    if (e.created) return "border-brand/60 bg-brand/20 text-brand";
    if (mode === "default") return "border-red-400/60 bg-red-500/15 text-red-200";
    return "border-amber-400/60 bg-amber-400/15 text-amber-200";
  };

  const note = !last
    ? byRow
      ? "Har qator — alohida fayl: bitta tur va uning hamma amallari."
      : "Har ustun — alohida fayl: bitta amal va undagi hamma turlar."
    : mode === "interface"
      ? last === "type"
        ? "Bitta yangi fayl. Eski kodga hech kim tegmadi, uni qayta sinash ham shart emas."
        : "Amal interface'ga qo'shildi va har bir tur uni yozishi kerak. Kompilyator hammasini sanab beradi."
      : last === "op"
        ? "Bitta yangi funksiya, eski fayllar joyida."
        : mode === "union"
          ? "Har bir amalga yangi tarmoq kerak. never tekshiruvi tufayli kompilyator birortasini ham o'tkazib yubormaydi."
          : "Har bir amalga yangi tarmoq kerak edi, lekin kompilyator jim. Yozilmagan joylar 0 qaytaradi: bepul yetkazish.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: talab o&apos;zgardi, nechta faylga tegasiz?</div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => pick(m.id)} className={btn(m.id === mode)}>{m.label}</button>)}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" disabled={size.types === TYPES.length} onClick={() => add("type")} className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-black transition hover:opacity-90 disabled:opacity-30 sm:text-sm">+ yangi tur</button>
          <button type="button" disabled={size.ops === OPS.length} onClick={() => add("op")} className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-black transition hover:opacity-90 disabled:opacity-30 sm:text-sm">+ yangi amal</button>
          <button type="button" onClick={() => pick(mode)} className="px-2 py-1.5 text-xs text-zinc-500 hover:text-zinc-300 sm:text-sm">Boshidan</button>
        </div>
      </div>
      <div className="px-4 pb-4">
        <div className="grid gap-1.5 text-xs" style={{ gridTemplateColumns: `4.5rem repeat(${size.ops}, minmax(0, 1fr))` }}>
          <span />
          {OPS.slice(0, size.ops).map((o) => <span key={o} className={cn("truncate text-center font-mono", byRow ? "text-zinc-500" : "text-zinc-200")}>{o}{byRow ? "()" : ".ts"}</span>)}
          {TYPES.slice(0, size.types).map((t, ti) => [
            <span key={t} className={cn("truncate self-center font-mono", byRow ? "text-zinc-200" : "text-zinc-500")}>{t}{byRow ? ".ts" : ""}</span>,
            ...OPS.slice(0, size.ops).map((o, oi) => (
              <motion.span key={`${t}-${o}`} initial={reduce ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className={cn("rounded-lg border py-2 text-center", cell(ti, oi))}>
                {mode === "default" && last === "type" && ti === size.types - 1 ? "0 ?" : "kod"}
              </motion.span>
            )),
          ])}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[["Yangi fayl", e?.created], ["Eski fayl o'zgaradi", e?.touched], ["Kompilyator topdi", e?.caught]].map(([label, v]) => (
            <div key={label} className="rounded-xl border border-white/10 px-1 py-2">
              <div className={cn("text-lg font-semibold tabular-nums", label === "Kompilyator topdi" && e && e.touched > e.caught ? "text-red-300" : "text-white")}>{v ?? "–"}</div>
              <div className="text-[11px] leading-4 text-zinc-500 sm:text-xs">{label}</div>
            </div>
          ))}
        </div>
      </div>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", mode === "default" && last === "type" ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>{note}</div>
    </div>
  );
}
