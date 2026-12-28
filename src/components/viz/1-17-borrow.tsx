"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const FIRST = [
  { id: "move", code: "let b = cart;" },
  { id: "ref", code: "let b = &cart;" },
  { id: "mut", code: "let b = &mut cart;" },
  { id: "clone", code: "let b = cart.clone();" },
] as const;
const THEN = [
  { id: "read", code: 'println!("{}", cart.len());' },
  { id: "push", code: 'cart.push("ms-2");' },
] as const;
type First = (typeof FIRST)[number]["id"];
type Then = (typeof THEN)[number]["id"];

const btn = (on: boolean) =>
  cn("rounded-lg border px-2.5 py-1.5 text-left font-mono text-xs transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

/** Hukmlar 16 ta holatning hammasida rustc 1.94 bilan solishtirilgan. */
function judge(first: First, then: Then, used: boolean): { code: string | null; note: string } {
  if (first === "move") return { code: "E0382", note: "Savat b ga ko'chdi, cart endi bo'sh nom. b keyin ishlatilmasa ham egalik qaytmaydi." };
  if (first === "clone") return { code: null, note: "Ikki alohida savat: biri o'zgarsa, ikkinchisi bilmaydi. Narxi — nusxa olish vaqti va xotirasi." };
  if (!used) return { code: null, note: "b boshqa ishlatilmaydi, demak qarz o'sha qatordayoq tugagan. Kompilyator buni o'zi ko'radi." };
  if (first === "ref") {
    return then === "read"
      ? { code: null, note: "Ikki o'quvchi bir-biriga xalaqit bermaydi. O'quvchilar soni cheklanmagan." }
      : { code: "E0502", note: "b hali o'qiyapti, siz esa savatni o'zgartiryapsiz. push xotirani ko'chirsa, b yo'q joyga qarab qolardi." };
  }
  return then === "read"
    ? { code: "E0502", note: "b savatni o'zgartirish huquqini olgan. U tugatmaguncha boshqa hech kim, hatto egasi ham o'qiy olmaydi." }
    : { code: "E0499", note: "Bir vaqtda ikkita yozuvchi. Boshqa tillarda aynan shu holat data race'ga olib keladi." };
}

export function BorrowChecker() {
  const reduce = useReducedMotion();
  const [first, setFirst] = useState<First>("ref");
  const [then, setThen] = useState<Then>("push");
  const [used, setUsed] = useState(true);
  const { code, note } = judge(first, then, used);
  const lines = [
    { text: 'let mut cart = vec!["kb-1"];', bad: false },
    { text: FIRST.find((f) => f.id === first)!.code, bad: false },
    { text: THEN.find((t) => t.id === then)!.code, bad: code !== null },
    ...(used ? [{ text: 'println!("{}", b.len());', bad: false }] : []),
  ];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: kompilyator ruxsat beradimi?</div>
      <div className="space-y-3 p-4">
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">1. b savatni qanday oladi?</div>
          <div className="flex flex-wrap gap-2">
            {FIRST.map((f) => <button key={f.id} type="button" aria-pressed={f.id === first} onClick={() => setFirst(f.id)} className={btn(f.id === first)}>{f.code}</button>)}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">2. Keyin cart bilan nima qilamiz?</div>
          <div className="flex flex-wrap gap-2">
            {THEN.map((t) => <button key={t.id} type="button" aria-pressed={t.id === then} onClick={() => setThen(t.id)} className={btn(t.id === then)}>{t.code}</button>)}
          </div>
        </div>
        <button type="button" aria-pressed={used} onClick={() => setUsed(!used)} className={btn(used)}>{used ? "✓" : "○"} oxirida b yana ishlatiladi</button>
      </div>
      <div className="mx-4 mb-4 min-h-32 overflow-x-auto rounded-xl border border-white/10 p-3 font-mono text-xs leading-6 text-zinc-200 sm:text-sm">
        {lines.map((l, i) => (
          <div key={i} className={cn("w-max min-w-full rounded px-2 whitespace-pre", l.bad && "bg-red-500/15 text-red-200")}>{l.text}</div>
        ))}
      </div>
      <div role="status" className={cn("min-h-28 border-t border-white/10 px-4 py-3 text-sm", code ? "bg-red-500/10 text-red-200" : "bg-brand/5 text-zinc-300")}>
        <motion.div key={`${first}-${then}-${used}`} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <div className="mb-1 font-semibold">{code ? `✗ error[${code}]` : "✓ Kompilyatsiya bo'ldi"}</div>
          {note}
        </motion.div>
      </div>
    </div>
  );
}
