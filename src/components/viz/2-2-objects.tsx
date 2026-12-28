"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Cart = { kb: number; mat: number; code: string; paid: boolean };
const EMPTY: Cart = { kb: 0, mat: 0, code: "", paid: false };
const NAMES = ["ali", "vali", "kassir"] as const;
type Name = (typeof NAMES)[number];
/** kassir := ali — ikkita nom, bitta obyekt. */
const TARGET: Record<Name, 0 | 1> = { ali: 0, vali: 1, kassir: 0 };

const CALLS = [
  { id: "kb", label: "Add(Klaviatura)" },
  { id: "mat", label: "Add(Gilamcha)" },
  { id: "code", label: 'ApplyCode("SALE50")' },
  { id: "pay", label: "Pay()" },
] as const;
type Call = (typeof CALLS)[number]["id"];

function total(c: Cart) {
  const sum = c.kb * 350_000 + c.mat * 60_000;
  return c.code === "SALE50" && sum >= 100_000 ? sum - 50_000 : sum;
}
/** Go'dagi cart paketining aynan shu qoidalari. */
function send(c: Cart, call: Call): [Cart, string | null] {
  if (c.paid) return [c, "to'langan savat o'zgarmaydi"];
  if (call === "pay") return c.kb + c.mat === 0 ? [c, "savat bo'sh"] : [{ ...c, paid: true }, null];
  if (call === "code") return [{ ...c, code: "SALE50" }, null];
  return [{ ...c, [call]: c[call] + 1 }, null];
}
const money = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");

export function Objects() {
  const reduce = useReducedMotion();
  const [carts, setCarts] = useState<[Cart, Cart]>([EMPTY, EMPTY]);
  const [name, setName] = useState<Name>("ali");
  const [last, setLast] = useState<{ n: number; text: string; error: string | null } | null>(null);
  const target = TARGET[name];

  const run = (call: Call, label: string) => {
    const [next, error] = send(carts[target], call);
    setCarts(target === 0 ? [next, carts[1]] : [carts[0], next]);
    setLast({ n: (last?.n ?? 0) + 1, text: `${name}.${label}`, error });
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex items-center border-b border-white/10 px-4 py-2.5">
        <span className="text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: uch nom, ikki obyekt</span>
        <button type="button" onClick={() => { setCarts([EMPTY, EMPTY]); setLast(null); }} className="ml-auto text-xs text-zinc-400 underline">Tozalash</button>
      </div>
      <div className="space-y-3 p-4">
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">Kimga xabar yuboramiz?</div>
          <div className="flex flex-wrap gap-2 font-mono">
            {NAMES.map((n) => (
              <button key={n} type="button" aria-pressed={n === name} onClick={() => setName(n)} className={cn("rounded-lg border px-3 py-1.5 text-sm transition", n === name ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{n}{n === "kassir" && <span className="ml-1 text-xs opacity-70">:= ali</span>}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">Qaysi metod?</div>
          <div className="flex flex-wrap gap-2 font-mono">
            {CALLS.map((c) => (
              <button key={c.id} type="button" onClick={() => run(c.id, c.label)} className="rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-200 transition hover:border-brand sm:text-sm">.{c.label}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-3 px-4 pb-4 sm:grid-cols-2">
        {carts.map((c, i) => (
          <motion.div key={i} animate={reduce || !last || TARGET[name] !== i ? undefined : { scale: [1, last.error ? 0.98 : 1.02, 1] }} transition={{ duration: 0.25 }} className={cn("rounded-xl border p-3", c.paid ? "border-blue-400/50 bg-blue-500/5" : target === i ? "border-brand/50" : "border-white/10")}>
            <div className="mb-2 flex items-center justify-between text-xs text-zinc-500">
              <span>🛒 {i + 1}-obyekt</span>
              <span className="font-mono text-zinc-300">{i === 0 ? "ali, kassir" : "vali"}</span>
            </div>
            <div className="space-y-0.5 font-mono text-xs text-zinc-300 sm:text-sm">
              <div>items = <span className="text-amber-200">{c.kb + c.mat === 0 ? "[]" : `[${[c.kb && `Klaviatura ×${c.kb}`, c.mat && `Gilamcha ×${c.mat}`].filter(Boolean).join(", ")}]`}</span></div>
              <div>code = <span className="text-amber-200">&quot;{c.code}&quot;</span></div>
              <div>paid = <span className="text-amber-200">{String(c.paid)}</span></div>
            </div>
            <div className="mt-2 border-t border-white/10 pt-2 text-sm text-zinc-400">Total() → <b className="text-white">{money(total(c))}</b></div>
          </motion.div>
        ))}
      </div>
      <div role="status" className={cn("min-h-16 border-t border-white/10 px-4 py-3 text-sm", last?.error ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>
        {last ? <><code className="font-mono">{last.text}</code> → {last.error ? `rad etildi: ${last.error}` : "bajarildi"}</> : "ali ga tovar qo'shing, keyin kassir nomi bilan Pay() ni chaqirib, ali ga yana qo'shib ko'ring."}
      </div>
    </div>
  );
}
