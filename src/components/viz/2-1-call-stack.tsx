"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const CODE = [
  "func main() {",
  '    total := checkout(470_000, "CODE")',
  "    fmt.Println(total)",
  "}",
  "",
  "func checkout(sum int, code string) int {",
  "    off := discount(sum, code)",
  "    return sum - off",
  "}",
  "",
  "func discount(sum int, code string) int {",
  '    if code != "SALE50" || sum < 100_000 {',
  "        return 0",
  "    }",
  "    return 50_000",
  "}",
];

type Frame = { fn: string; vars: [string, string][] };
type Step = { line: number; frames: Frame[]; note: string };

function build(code: string): Step[] {
  const ok = code === "SALE50";
  const off = ok ? "50 000" : "0";
  const total = ok ? "420 000" : "470 000";
  const main = (v: string): Frame => ({ fn: "main", vars: [["total", v]] });
  const checkout = (v: string): Frame => ({ fn: "checkout", vars: [["sum", "470 000"], ["code", `"${code}"`], ["off", v]] });
  const discount: Frame = { fn: "discount", vars: [["sum", "470 000"], ["code", `"${code}"`]] };
  return [
    { line: 2, frames: [main("?")], note: "Dastur main'dan boshlanadi. total hali noma'lum: avval checkout tugashi kerak." },
    { line: 7, frames: [main("?"), checkout("?")], note: "checkout chaqirildi: stek ustiga yangi freym qo'yildi. main kutib turibdi, qayerda to'xtagani eslab qolingan." },
    { line: 12, frames: [main("?"), checkout("?"), discount], note: "discount o'z sum va code nusxasi bilan ishlaydi. checkout'ning o'zgaruvchilariga tega olmaydi." },
    { line: ok ? 15 : 13, frames: [main("?"), checkout("?"), discount], note: ok ? "Shart bajarilmadi, demak kod to'g'ri: 50 000 qaytadi." : "Kod noto'g'ri: darrov 0 qaytadi, pastdagi qatorga yetib bormaydi." },
    { line: 8, frames: [main("?"), checkout(off)], note: "discount freymi o'chdi, undan faqat javob qoldi. Boshqaruv aynan chaqirilgan joyga qaytdi." },
    { line: 3, frames: [main(total)], note: "checkout ham tugadi. Oraliq off endi yo'q: tashqariga faqat natija chiqdi." },
    { line: 4, frames: [], note: `Ekranda ${total.replace(" ", "")}. Stek bo'shadi, dastur tugadi.` },
  ];
}

const btn = "rounded-lg border border-white/10 px-3 py-1.5 text-sm text-zinc-300 transition hover:border-white/30 disabled:opacity-40";

/** Chaqiruv steki qadamma-qadam. Natijalar Go 1.26 da tekshirilgan. */
export function CallStack() {
  const reduce = useReducedMotion();
  const [code, setCode] = useState("SALE50");
  const [i, setI] = useState(0);
  const steps = build(code);
  const step = steps[i];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="mr-auto text-sm font-semibold text-zinc-200">Qadam-baqadam: chaqiruv steki</span>
        {["SALE50", "SALE99"].map((c) => (
          <button key={c} type="button" aria-pressed={c === code} onClick={() => { setCode(c); setI(0); }} className={cn("rounded-lg border px-2.5 py-1 font-mono text-xs transition", c === code ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300")}>{c}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0 overflow-x-auto border-b border-white/10 py-3 font-mono text-[11px] leading-5 sm:border-r sm:border-b-0 sm:text-xs sm:leading-6">
          {CODE.map((l, n) => (
            <div key={n} className={cn("w-max min-w-full px-3 whitespace-pre", n + 1 === step.line ? "bg-brand/15 text-white" : "text-zinc-400")}>
              <span className="mr-3 inline-block w-4 text-right text-zinc-600">{n + 1}</span>{l.replace("CODE", code)}
            </div>
          ))}
        </div>
        <div className="flex min-h-72 flex-col justify-end gap-2 p-4" aria-label="Chaqiruv steki">
          <AnimatePresence initial={false}>
            {[...step.frames].reverse().map((f, k) => (
              <motion.div key={f.fn} layout={!reduce} initial={reduce ? false : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -16 }} transition={{ duration: 0.25 }} className={cn("rounded-lg border px-3 py-2", k === 0 ? "border-brand/60 bg-brand/10" : "border-white/10")}>
                <div className="font-mono text-xs font-semibold text-white">{f.fn}() {k === 0 ? "" : <span className="font-normal text-zinc-500">kutmoqda</span>}</div>
                <div className="mt-0.5 font-mono text-xs text-zinc-300">
                  {f.vars.map(([a, b]) => <div key={a}>{a} = <span className={b === "?" ? "text-zinc-500" : "text-amber-200"}>{b}</span></div>)}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="border-t-2 border-white/20 pt-1 text-center text-xs text-zinc-500">stek tubi</div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-3">
        <div role="status" className="min-h-16 text-sm text-zinc-300">{step.note}</div>
        <div className="flex items-center gap-2">
          <button type="button" disabled={i === 0} onClick={() => setI(i - 1)} className={btn}>Orqaga</button>
          <button type="button" onClick={() => setI(i === steps.length - 1 ? 0 : i + 1)} className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-black transition hover:opacity-90">{i === steps.length - 1 ? "Boshidan" : "Keyingi qadam"}</button>
          <span className="ml-auto text-xs text-zinc-500">{i + 1} / {steps.length}</span>
        </div>
      </div>
    </div>
  );
}
