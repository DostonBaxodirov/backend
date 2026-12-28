"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// O'lchov: CPython 3.14.4, i5-12400 (6 yadro, 12 oqim), 3 marta o'lchov medianasi, ms. Tartib: [1, 4, 12] ishchi.
const WORKERS = [1, 4, 12];
const KINDS = {
  py: {
    label: "🧮 Python hisobi", hint: "8 ta ish, har biri oddiy for sikli.",
    ms: { thread: [1156, 1414, 1372], process: [1173, 318, 260], free: [1157, 314, 262] },
    note: ["Bitta ishchi: uchala usul bir xil.", "Oddiy Python'da 4 oqim foyda bermadi, hatto sekinlashtirdi: GIL bir paytda bittasini qo'yadi. Alohida process va GIL'siz build esa yadrolarni ishlatdi.", "12 ishchida ham rasm o'sha: GIL ostidagi oqimlar bitta yadro uchun talashyapti."],
  },
  wait: {
    label: "🌐 Kutish", hint: "8 ta ish, har biri 100 ms javob kutadi.",
    ms: { thread: [801, 200, 100], process: [802, 201, 101], free: [801, 200, 100] },
    note: ["Bitta ishchi navbat bilan kutadi: 8 × 100 ms.", "Kutayotgan oqim GIL'ni qo'yib yuboradi, shuning uchun oddiy oqimlar ham yetadi.", "8 ish, 12 ishchi: hammasi birga kutdi. Backend ishining ko'pi shunday."],
  },
  sha: {
    label: "🔐 C kutubxona", hint: "24 ta ish: katta ma'lumotning SHA-256 xeshi, hisob C kodida.",
    ms: { thread: [521, 132, 81], process: [527, 131, 84], free: [521, 135, 80] },
    note: ["Bitta ishchi: uchala usul bir xil.", "Bu ham hisob, lekin oqimlar yordam berdi! hashlib katta ma'lumotda GIL'ni qo'yib yuboradi.", "Og'ir ish C kutubxonada bo'lsa, GIL ko'pincha muammo emas."],
  },
} as const;
type Kind = keyof typeof KINDS;
const MODES = [
  { id: "thread", label: "Oqimlar", color: "bg-amber-400" },
  { id: "process", label: "Process'lar", color: "bg-sky-400" },
  { id: "free", label: "GIL'siz oqim", color: "bg-brand" },
] as const;

/** Uch xil ish va uch xil parallel usul: GIL qachon xalaqit beradi, qachon yo'q. */
export function Gil() {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState<Kind>("py");
  const [w, setW] = useState(1);
  const k = KINDS[kind];
  const max = Math.max(...MODES.flatMap((m) => k.ms[m.id]));
  const btn = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: GIL qachon xalaqit beradi?</div>
      <div className="grid gap-4 p-4 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Ish turi</div>
          <div className="flex flex-wrap gap-2">{(Object.keys(KINDS) as Kind[]).map((x) => <button key={x} type="button" aria-pressed={x === kind} onClick={() => setKind(x)} className={btn(x === kind)}>{KINDS[x].label}</button>)}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Ishchilar soni</div>
          <div className="flex flex-wrap gap-2">{WORKERS.map((n, i) => <button key={n} type="button" aria-pressed={i === w} onClick={() => setW(i)} className={btn(i === w)}>{n}</button>)}</div>
        </div>
        <p className="text-xs text-zinc-500 sm:col-span-2">{k.hint}</p>
      </div>
      <div role="list" className="space-y-2 px-4 pb-3">
        {MODES.map((m) => (
          <div role="listitem" key={m.id} className="grid grid-cols-[5.6rem_1fr_4.2rem] items-center gap-2 text-sm">
            <span className="text-zinc-300">{m.label}</span>
            <span className="relative h-5 overflow-hidden rounded bg-white/[0.04]">
              <motion.span className={cn("absolute inset-y-0 left-0 rounded", m.color)} initial={false} animate={{ width: `${(k.ms[m.id][w] / max) * 100}%` }} transition={{ duration: reduce ? 0 : 0.4 }} />
            </span>
            <span className="text-right font-mono text-xs text-zinc-200">{k.ms[m.id][w]} ms</span>
          </div>
        ))}
        <p className="pt-1 text-xs text-zinc-500">O&apos;z o&apos;lchovimiz: Python 3.14, 6 yadroli protsessor, 3 marta o&apos;lchov medianasi. Process&apos;larni ochish vaqti kirmagan.</p>
      </div>
      <div role="status" className="min-h-20 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">{k.note[w]}</div>
    </div>
  );
}
