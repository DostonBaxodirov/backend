"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Kind = "convert" | "plain" | "reject";

// data:start — natija va xabarlar haqiqiy: Node 24, PHP 8.5, Python 3.14, Go 1.26, PostgreSQL 17 (matn — text turida). Xabarlar qisqartirilgan.
const LANGS = ["JavaScript", "PHP", "Python", "Go", "PostgreSQL"];

/** [turi, til ko'rgan ifoda, natija yoki xato]. */
const EXPRS: { key: string; code: string; note: string; res: [Kind, string, string][] }[] = [
  {
    key: "plus",
    code: '420000 + "25000"',
    note: "Uch xil fe'l bitta amalda: JavaScript sonni matnga aylantirib uladi, PHP matnni songa aylantirib qo'shdi, qolganlari rad etdi. PHP natijasi shu safar to'g'ri, lekin buni siz emas, til hal qildi.",
    res: [
      ["convert", '"420000" + "25000"', "42000025000"],
      ["convert", "420000 + 25000", "445000"],
      ["reject", "", "unsupported operand type(s) for +: 'int' and 'str'"],
      ["reject", "", "mismatched types untyped int and untyped string"],
      ["reject", "", "operator does not exist: integer + text"],
    ],
  },
  {
    key: "minus",
    code: '"50000" - 25000',
    note: "Endi JavaScript ham to'g'ri hisobladi. Matnni ayirib bo'lmaydi, shuning uchun u songa aylandi. Xuddi shu qiymat + da ulanadi, - da hisoblanadi: xato shu sababli goh ko'rinadi, goh yo'q.",
    res: [
      ["convert", "50000 - 25000", "25000"],
      ["convert", "50000 - 25000", "25000"],
      ["reject", "", "unsupported operand type(s) for -: 'str' and 'int'"],
      ["reject", "", "mismatched types untyped string and untyped int"],
      ["reject", "", "operator does not exist: text - integer"],
    ],
  },
  {
    key: "eq",
    code: '"7" == 7',
    note: "Python aylantirmadi ham, to'xtamadi ham: turlari boshqa, demak teng emas. Bu ham jim xato manbai, chunki shart shunchaki hech qachon bajarilmaydi.",
    res: [
      ["convert", "7 == 7", "true"],
      ["convert", "7 == 7", "true"],
      ["plain", '"7" == 7', "False"],
      ["reject", "", "mismatched types untyped string and untyped int"],
      ["reject", "", "operator does not exist: text = integer"],
    ],
  },
  {
    key: "word",
    code: '0 == "kb-1"',
    note: "JavaScript \"kb-1\" ni songa aylantirib NaN oldi. PHP esa 8-versiyadan boshlab bu yerda sonni matnga aylantiradi. PHP 7 da javob true edi: 0 istalgan so'zga \"teng\" bo'lgan.",
    res: [
      ["convert", "0 == NaN", "false"],
      ["convert", '"0" == "kb-1"', "false"],
      ["plain", '0 == "kb-1"', "False"],
      ["reject", "", "mismatched types untyped int and untyped string"],
      ["reject", "", "operator does not exist: integer = text"],
    ],
  },
  {
    key: "zero",
    code: 'if ("0") …',
    note: "Shart ichida ham yashirin aylantirish bor: qiymat rost yoki yolg'onga aylanadi. \"0\" matni JavaScript va Python'da rost, PHP'da yolg'on. Go va PostgreSQL esa faqat tayyor mantiqiy qiymatni oladi.",
    res: [
      ["convert", "if (true)", "rost"],
      ["convert", "if (false)", "yolg'on"],
      ["convert", "if True", "rost"],
      ["reject", "", "non-boolean condition in if statement"],
      ["reject", "", "argument of CASE/WHEN must be type boolean, not type text"],
    ],
  },
  {
    key: "bool",
    code: "true + 1",
    note: "Qattiq deb sanaladigan Python ham aylantirdi: unda True aslida 1 ga teng butun son. Demak \"kuchli\" va \"zaif\" ikki quti emas, shkala.",
    res: [
      ["convert", "1 + 1", "2"],
      ["convert", "1 + 1", "2"],
      ["convert", "1 + 1", "2"],
      ["reject", "", "mismatched types untyped bool and untyped int"],
      ["reject", "", "operator does not exist: boolean + integer"],
    ],
  },
  {
    key: "null",
    code: "null + 1",
    note: "Eng xavfli yordam: \"qiymat yo'q\" degani jimgina nolga aylandi. PostgreSQL uchinchi yo'lni tanlaydi: noma'lumga bir qo'shilsa ham, javob noma'lum.",
    res: [
      ["convert", "0 + 1", "1"],
      ["convert", "0 + 1", "1"],
      ["reject", "", "unsupported operand type(s) for +: 'NoneType' and 'int'"],
      ["reject", "", "mismatched types untyped nil and untyped int"],
      ["plain", "null + 1", "NULL"],
    ],
  },
];
// data:end

const KIND: Record<Kind, { label: string; text: string; card: string }> = {
  convert: { label: "aylantirdi", text: "text-amber-300", card: "border-amber-400/40 bg-amber-400/5" },
  plain: { label: "aylantirmadi", text: "text-sky-300", card: "border-sky-400/40 bg-sky-400/5" },
  reject: { label: "rad etdi", text: "text-emerald-300", card: "border-emerald-400/40 bg-emerald-400/5" },
};

export function Mix() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const expr = EXPRS[at];
  const count = (k: Kind) => expr.res.filter(([x]) => x === k).length;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: bitta ifoda, beshta javob</div>
      <div className="flex flex-wrap gap-2 p-4">
        {EXPRS.map((e, i) => (
          <button key={e.key} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={cn("rounded-lg border px-3 py-1.5 font-mono text-xs transition sm:text-sm", i === at ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30")}>{e.code}</button>
        ))}
      </div>
      <div role="list" className="space-y-2 px-4 pb-4">
        {LANGS.map((lang, i) => {
          const [kind, seen, result] = expr.res[i];
          return (
            <div role="listitem" key={lang} className={cn("rounded-xl border px-3 py-2.5 transition-colors", KIND[kind].card)}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <b className="text-zinc-100">{lang}</b>
                <span className={cn("text-xs", KIND[kind].text)}>{KIND[kind].label}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={expr.key}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.05 }}
                  className="mt-1 flex flex-wrap items-center gap-x-2 font-mono text-xs leading-5 break-words sm:text-sm"
                >
                  {kind === "reject" ? (
                    <span className="min-w-0 text-zinc-400">✕ {result}</span>
                  ) : (
                    <>
                      <span className="text-zinc-400">{seen}</span>
                      <span className="text-zinc-600">→</span>
                      <b className={KIND[kind].text}>{result}</b>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <div role="status" className="min-h-32 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-24">
        <b className="text-zinc-100">Aylantirdi: {count("convert")}, rad etdi: {count("reject")}.</b> {expr.note}
      </div>
    </div>
  );
}
