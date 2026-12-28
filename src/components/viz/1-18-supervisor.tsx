"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const STRATEGIES = [
  { id: "one_for_one", note: "Faqat yiqilgani qayta ishga tushdi. Qolganlari hech narsani sezmadi." },
  { id: "rest_for_one", note: "Yiqilgani va undan keyin ishga tushganlari yangilandi: ular unga tayangan bo'lishi mumkin." },
  { id: "one_for_all", note: "Hammasi yangilandi. Bir-birisiz ma'nosi yo'q process'lar uchun." },
] as const;
type Strategy = (typeof STRATEGIES)[number]["id"];

const KIDS = [
  { name: "Connection", icon: "🔌", hint: "baza ulanishi" },
  { name: "Cache", icon: "⚡", hint: "narxlar keshi" },
  { name: "Orders", icon: "🧾", hint: "buyurtmalar" },
];
const FRESH = KIDS.map(() => ({ gen: 1, state: 7 }));
/** Supervisor'ning sukutdagi chegarasi: 5 soniyada 3 marta qayta ishga tushirish. */
const MAX = 3;
const WINDOW = 5000;

/** Qaysi process'lar almashishi Elixir 1.20 da 9 ta holatda tekshirilgan. */
function restarted(s: Strategy, victim: number) {
  return KIDS.map((_, i) => (s === "one_for_one" ? i === victim : s === "one_for_all" ? true : i >= victim));
}

export function SupervisorTree() {
  const reduce = useReducedMotion();
  const [strategy, setStrategy] = useState<Strategy>("one_for_one");
  const [kids, setKids] = useState(FRESH);
  const [last, setLast] = useState<boolean[] | null>(null);
  const [crashes, setCrashes] = useState<number[]>([]);
  const [dead, setDead] = useState(false);

  const reset = (s: Strategy) => {
    setStrategy(s);
    setKids(FRESH);
    setLast(null);
    setCrashes([]);
    setDead(false);
  };
  const kill = (victim: number, at: number) => {
    const recent = [...crashes.filter((t) => at - t < WINDOW), at];
    setCrashes(recent);
    if (recent.length > MAX) return setDead(true);
    const hit = restarted(strategy, victim);
    setLast(hit);
    setKids(kids.map((k, i) => (hit[i] ? { gen: k.gen + 1, state: 0 } : { ...k, state: k.state + 1 })));
  };

  const note = dead
    ? "5 soniyada 4-marta yiqildi. Supervisor taslim bo'ldi va o'zi ham to'xtadi: endi muammoni uning ustidagi supervisor hal qiladi."
    : last
      ? STRATEGIES.find((s) => s.id === strategy)!.note + " Yangi process holatni 0 dan boshlaydi."
      : "Bitta process'ni yiqiting. Keyin strategiyani almashtirib, o'sha process'ni yana yiqiting.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: process yiqilsa nima bo&apos;ladi?</div>
      <div className="flex flex-wrap gap-2 p-4 font-mono">
        {STRATEGIES.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === strategy} onClick={() => reset(s.id)} className={cn("rounded-lg border px-2.5 py-1.5 text-xs transition sm:text-sm", s.id === strategy ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{s.id}</button>
        ))}
      </div>
      <div className="px-4 pb-4">
        <div className={cn("mx-auto mb-3 w-max rounded-xl border px-4 py-2 text-center text-sm font-semibold transition", dead ? "border-red-400/60 bg-red-500/10 text-red-200" : "border-brand/50 text-white")}>
          {dead ? "💥 Supervisor to'xtadi" : "🛡️ Supervisor"}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {KIDS.map((k, i) => {
            const hit = !dead && last?.[i];
            return (
              <motion.div key={`${k.name}-${kids[i].gen}`} initial={reduce || !hit ? false : { opacity: 0.2, scale: 0.95 }} animate={{ opacity: dead ? 0.4 : 1, scale: 1 }} transition={{ duration: 0.35 }} className={cn("flex items-center gap-3 rounded-xl border p-3 sm:block", hit ? "border-amber-400/60 bg-amber-400/10" : "border-white/10")}>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-white">{i + 1}. {k.icon} {k.name}</div>
                  <div className="text-xs text-zinc-500">{k.hint}</div>
                  <div className="mt-1 font-mono text-xs text-zinc-300">holat: <b className={hit ? "text-amber-200" : "text-white"}>{kids[i].state}</b> · {kids[i].gen}-nusxa</div>
                </div>
                <button type="button" disabled={dead} onClick={(e) => kill(i, e.timeStamp)} className="shrink-0 rounded-lg border border-red-400/40 px-3 py-1 text-xs text-red-200 transition hover:bg-red-500/10 disabled:opacity-40 sm:mt-3">Yiqitish</button>
              </motion.div>
            );
          })}
        </div>
      </div>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", dead ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>
        {note}
        {dead && <button type="button" onClick={() => reset(strategy)} className="ml-2 underline">Qaytadan</button>}
      </div>
    </div>
  );
}
