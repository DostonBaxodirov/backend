"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// `right` — haqiqiy tartib: Node 24 da, I/O callback ichida 100 marta ishga tushirib tekshirilgan.
const LINES = [
  { code: "setTimeout(…, 0)", right: 5, queue: "Taymerlar", why: "0 yozilsa ham, navbat taymerlar bosqichiga kelguncha kutadi. U esa keyingi aylanishda." },
  { code: "setImmediate(…)", right: 4, queue: "Immediate", why: "I/O callback'laridan keyingi bosqich. Shu yerdan chaqirilganda u doim setTimeout'dan oldin ishlaydi." },
  { code: "promise.then(…)", right: 3, queue: "Microtask", why: "Joriy kod tugashi bilan, event loop keyingi bosqichga o'tmasdan bajariladi. await davomi ham shu yerda." },
  { code: "process.nextTick(…)", right: 2, queue: "nextTick", why: "Node'ning o'z navbati: shu yerda promise'lardan ham oldin bo'shatiladi." },
  { code: "console.log(…)", right: 1, queue: "Oddiy kod", why: "Boshlangan funksiya oxirigacha to'xtovsiz bajariladi. Hech qanday callback uni bo'lmaydi." },
];

/** O'quvchi event loop tartibini o'zi topadi: noto'g'ri tanlasa, sababi aytiladi. */
export function EventLoopOrder() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(0);
  const [miss, setMiss] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const finished = done === LINES.length;
  const last = LINES.find((l) => l.right === done);

  const pick = (i: number) => {
    if (LINES[i].right === done + 1) {
      setDone(done + 1);
      setMiss(null);
    } else {
      setMiss(i);
      setErrors(errors + 1);
    }
  };
  const reset = () => { setDone(0); setMiss(null); setErrors(0); };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-sm font-semibold text-zinc-200">O&apos;yin: qaysi biri oldin ishlaydi?</span>
        <button type="button" onClick={reset} className="text-xs text-zinc-400 transition hover:text-white">Qaytadan</button>
      </div>
      <p className="px-4 pt-3 text-xs text-zinc-500">So&apos;rov keldi, handler ichida besh qator shu tartibda yozilgan. Ularni bajarilish tartibida bosing.</p>
      <div className="space-y-2 p-4">
        {LINES.map((l, i) => {
          const ok = l.right <= done;
          return (
            <button key={l.code} type="button" disabled={ok || finished} onClick={() => pick(i)} className={cn("flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition", ok ? "border-brand/50 bg-brand/10" : miss === i ? "border-red-400/60 bg-red-500/10" : "border-white/10 hover:border-white/30")}>
              <span className={cn("grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs", ok ? "bg-brand text-black" : "bg-white/10 text-zinc-500")}>
                {ok ? <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }}>{l.right}</motion.span> : "?"}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-sm text-zinc-200">{l.code}</span>
              {ok && <span className="shrink-0 text-xs text-zinc-400">{l.queue}</span>}
            </button>
          );
        })}
      </div>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", miss !== null ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>
        {miss !== null ? `Hali emas. ${LINES[miss].code} dan oldin ishlaydigani bor.` : last ? last.why : "Birinchi bo'lib nima chiqadi?"}
        {finished && <b className="mt-1 block text-white">{errors === 0 ? "Xatosiz! Intervyudagi eng mashhur savolga tayyorsiz." : `Topdingiz, ${errors} ta xato bilan. Yana bir marta urinib ko'ring.`}</b>}
      </div>
    </div>
  );
}
