"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const SIDES = ["Frontend", "Ikkalasi", "Backend"] as const;
type Side = (typeof SIDES)[number];

const TASKS: { task: string; side: Side; why: string }[] = [
  { task: "Tugma bosilganda aylanuvchi belgi ko'rsatish", side: "Frontend", why: "Faqat ko'rinish. Server bu haqda bilishi shart emas." },
  { task: "Telefon raqami shaklini tekshirish", side: "Ikkalasi", why: "Frontendda — darrov xabar berish uchun, backendda — noto'g'ri ma'lumot bazaga tushmasligi uchun." },
  { task: "Foydalanuvchi admin ekanini aniqlash", side: "Backend", why: "Frontend admin tugmasini yashirishi mumkin, lekin ruxsatni faqat backend beradi." },
  { task: "Narxni \"350 000 so'm\" ko'rinishida yozish", side: "Frontend", why: "Backend 350000 sonini beradi, til va mintaqaga qarab ko'rsatish — frontend ishi." },
  { task: "1 million tovar ichidan qidirish", side: "Backend", why: "Hammasini telefonga yuklab bo'lmaydi. Backend bazadan topib, bitta sahifasini beradi." },
  { task: "Savatdagi taxminiy jami summani darrov ko'rsatish", side: "Ikkalasi", why: "Frontend tezlik uchun hisoblab turadi, yakuniy summani esa backend hisoblaydi." },
];

/** O'yin: vazifa qaysi tomonga tegishli? */
export function WhoDoesIt() {
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<Side[]>([]);
  const t = TASKS[i];
  const pick = picks[i];
  const score = picks.filter((p, k) => p === TASKS[k].side).length;
  const last = i === TASKS.length - 1;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex justify-between border-b border-white/10 px-4 py-2.5 text-sm">
        <span className="font-semibold text-zinc-200">O'yin: bu kimning ishi?</span>
        <span className="font-mono text-xs text-zinc-500">{i + 1} / {TASKS.length} · to'g'ri: {score}</span>
      </div>
      <div className="p-5">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }}>
            <div className="grid min-h-20 place-items-center rounded-xl border border-dashed border-white/15 p-4 text-center font-medium text-white">{t.task}</div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {SIDES.map((s) => (
                <button key={s} type="button" disabled={!!pick} onClick={() => setPicks([...picks, s])}
                  className={cn("rounded-lg border px-2 py-2.5 text-sm font-medium transition",
                    !pick && "border-white/15 text-zinc-300 hover:border-brand/60 hover:bg-brand/10",
                    pick && s === t.side && "border-emerald-500/60 bg-emerald-500/15 text-emerald-200",
                    pick && s !== t.side && (s === pick ? "border-red-500/60 bg-red-500/15 text-red-200" : "border-white/5 text-zinc-600"))}>
                  {s}
                </button>
              ))}
            </div>
            <div role="status" className="mt-4 min-h-12 text-sm text-zinc-300">
              {pick && <><b className={pick === t.side ? "text-emerald-400" : "text-red-400"}>{pick === t.side ? "To'g'ri. " : `Aslida: ${t.side}. `}</b>{t.why}</>}
            </div>
          </motion.div>
        </AnimatePresence>
        {pick && (
          <button type="button" onClick={() => { if (last) { setPicks([]); setI(0); } else setI(i + 1); }} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-black">
            {last ? "Qaytadan" : "Keyingisi"}
          </button>
        )}
      </div>
    </div>
  );
}
