"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// data:start — har xabar haqiqiy: Python 3.14, mypy 2.5 --strict, Node 24, tsc 5.9 --strict, Go 1.26. Fayl nomi va qator raqami olib tashlangan.
const LANGS = ["Python", "Python + mypy", "JavaScript", "TypeScript", "Go"];

/** Bosqich: 0 — ishga tushirmasdan, 1 — ishlaganda to'xtadi, 2 — jim, noto'g'ri natija. */
const BUGS: { key: string; label: string; code: string; note: string; res: [0 | 1 | 2, string][] }[] = [
  {
    key: "imlo",
    label: "Maydon nomida xato",
    code: "order.totl + 25000",
    note: "Statik tekshiruv bor joyda bu xato muharrirdan nariga o'tmaydi. Python o'sha qatorga yetganda to'xtadi. JavaScript yo'q maydonni undefined deb oldi va NaN bilan davom etdi.",
    res: [
      [1, "'O' object has no attribute 'totl'. Did you mean: 'total'?"],
      [0, '"O" has no attribute "totl"; maybe "total"?'],
      [2, "NaN"],
      [0, "Property 'totl' does not exist on type '{ total: number; }'. Did you mean 'total'?"],
      [0, "o.totl undefined (type O has no field or method totl)"],
    ],
  },
  {
    key: "matn",
    label: "Songa matn berildi",
    code: 'total(420000, "25000")',
    note: "Python ham, JavaScript ham dinamik, lekin biri to'xtadi, biri raqamlarni matndek ulab yubordi. Bu boshqa o'lchov: kuchli va zaif tiplash, keyingi dars mavzusi.",
    res: [
      [1, "unsupported operand type(s) for +: 'int' and 'str'"],
      [0, 'Argument 2 to "total" has incompatible type "str"; expected "int"'],
      [2, "42000025000"],
      [0, "Argument of type 'string' is not assignable to parameter of type 'number'."],
      [0, 'cannot use "25000" (untyped string constant) as int value in argument to total'],
    ],
  },
  {
    key: "yoq",
    label: "Yo'q mahsulot",
    code: 'shop.get("yoq").price',
    note: "Go statik til, lekin bu yerda xato ish vaqtida chiqdi: *P turi \"bo'sh bo'lishi mumkin\" deb aytmaydi. TypeScript va mypy esa buni turning o'zida ko'rsatadi. Statik tillar ham bir xil emas.",
    res: [
      [1, "'NoneType' object is not subscriptable"],
      [0, 'Value of type "dict[str, int] | None" is not indexable'],
      [1, "Cannot read properties of undefined (reading 'price')"],
      [0, "Object is possibly 'undefined'."],
      [1, "invalid memory address or nil pointer dereference"],
    ],
  },
  {
    key: "json",
    label: "JSON'da narx matn",
    code: '{"price": "350000"}',
    note: "Hech bir kompilyator buni oldindan bilmaydi: ma'lumot dastur ishlaganda keladi. Go kutubxonasi turga qarab tekshirdi. TypeScript'da esa \"as O\" deyilgan edi, u hech narsani tekshirmaydi.",
    res: [
      [1, 'can only concatenate str (not "int") to str'],
      [1, 'can only concatenate str (not "int") to str'],
      [2, "35000025000"],
      [2, "35000025000"],
      [1, "json: cannot unmarshal string into Go struct field O.price of type int"],
    ],
  },
  {
    key: "orin",
    label: "O'rni almashgan",
    code: "refund(60000, 7)",
    note: "Buyurtma raqami ham, summa ham butun son. Kompilyator uchun ular bir xil. Pastdagi 4-misolda ikkalasiga alohida tur beramiz va bu xato chap ustunga ko'chadi.",
    res: [
      [2, "#60000: 7"],
      [2, "#60000: 7"],
      [2, "#60000: 7"],
      [2, "#60000: 7"],
      [2, "#60000: 7"],
    ],
  },
  {
    key: "mantiq",
    label: "Ayirish o'rniga qo'shish",
    code: "pay(470000, 50000)",
    note: "Turlar joyida, mantiq noto'g'ri: 420 000 o'rniga 520 000. Buni hech bir tur topmaydi, faqat test.",
    res: [
      [2, "520000"],
      [2, "520000"],
      [2, "520000"],
      [2, "520000"],
      [2, "520000"],
    ],
  },
];
// data:end

const STAGES = [
  { name: "Ishga tushirmasdan", short: "oldindan topildi", text: "text-emerald-300", dot: "bg-emerald-400", bar: "bg-emerald-400/25" },
  { name: "Ishlaganda", short: "ishlaganda to'xtadi", text: "text-amber-300", dot: "bg-amber-400", bar: "bg-amber-400/25" },
  { name: "Jim xato", short: "jim, noto'g'ri natija", text: "text-rose-300", dot: "bg-rose-400", bar: "bg-rose-400/25" },
] as const;

export function When() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const bug = BUGS[at];
  const early = bug.res.filter(([s]) => s === 0).length;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: xato qachon ko&apos;rinadi?</div>
      <div className="flex flex-wrap gap-2 p-4 pb-3">
        {BUGS.map((b, i) => (
          <button key={b.key} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", i === at ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30")}>{b.label}</button>
        ))}
      </div>
      <div className="mx-4 mb-3 rounded-lg bg-white/5 px-3 py-2 font-mono text-xs break-words text-zinc-200 sm:text-sm">{bug.code}</div>
      <div className="mx-4 mb-1 grid grid-cols-3 text-center text-[11px] text-zinc-500" aria-hidden>
        {STAGES.map((s) => <span key={s.name}>{s.name}</span>)}
      </div>
      <div role="list" className="space-y-3 px-4 pb-4">
        {LANGS.map((lang, i) => {
          const [stage, message] = bug.res[i];
          const s = STAGES[stage];
          return (
            <div role="listitem" key={lang}>
              <div className="relative grid h-2 grid-cols-3 gap-1" aria-hidden>
                {STAGES.map((x, n) => <span key={x.name} className={cn("rounded-full transition-colors", n === stage ? x.bar : "bg-white/5")} />)}
                <motion.span
                  className={cn("absolute top-1/2 size-3.5 rounded-full ring-2 ring-[#0d1117]", s.dot)}
                  style={{ x: "-50%", y: "-50%" }}
                  initial={false}
                  animate={{ left: `${(100 / 3) * (stage + 0.5)}%` }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 18, delay: i * 0.06 }}
                />
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-3 text-sm">
                <b className="text-zinc-100">{lang}</b>
                <span className={cn("text-xs", s.text)}>{s.short}</span>
              </div>
              <div className="font-mono text-xs leading-5 break-words text-zinc-400">{message}</div>
            </div>
          );
        })}
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-24">
        <b className="text-zinc-100">Oldindan topganlar: {early} / {LANGS.length}.</b> {bug.note}
      </div>
    </div>
  );
}
