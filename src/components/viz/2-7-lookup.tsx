"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start — tartib Node 24 dagi haqiqiy klasslar bilan 12 ta holatda solishtirilgan
type Cls = "Object" | "Order" | "DeliveryOrder" | "ExpressOrder";
type Call = { via: "this" | "super"; method: string };
type Step = { cls: Cls; method: string; found: boolean; via: "o" | "this" | "super"; first: boolean };

const PARENT: Record<Cls, Cls | null> = { ExpressOrder: "DeliveryOrder", DeliveryOrder: "Order", Order: "Object", Object: null };
const METHODS: Record<Cls, Record<string, Call[]>> = {
  ExpressOrder: { total: [{ via: "super", method: "total" }] },
  DeliveryOrder: { total: [{ via: "super", method: "total" }] },
  Order: { total: [], receipt: [{ via: "this", method: "total" }] },
  Object: { toString: [] },
};

function trace(type: Cls, method: string): Step[] {
  const steps: Step[] = [];
  const search = (start: Cls | null, name: string, via: Step["via"]) => {
    for (let c = start; c; c = PARENT[c]) {
      const calls = Object.hasOwn(METHODS[c], name) ? METHODS[c][name] : null;
      steps.push({ cls: c, method: name, found: calls !== null, via, first: c === start });
      if (!calls) continue;
      for (const next of calls) search(next.via === "this" ? type : PARENT[c], next.method, next.via);
      return;
    }
  };
  search(type, method, "o");
  return steps;
}
// sim:end

const CHAIN: Cls[] = ["Object", "Order", "DeliveryOrder", "ExpressOrder"];
const TYPES: Cls[] = ["Order", "DeliveryOrder", "ExpressOrder"];
const CALLS = ["receipt", "total", "toString", "cancel"];
const TOTAL: Record<Cls, string> = { Object: "", Order: "420000", DeliveryOrder: "445000", ExpressOrder: "460000" };
const SHOW: Record<Cls, string[]> = {
  Object: ["toString()"],
  Order: ["total() → 420 000", "receipt() → this.total()"],
  DeliveryOrder: ["total() → super.total() + 25 000"],
  ExpressOrder: ["total() → super.total() + 15 000"],
};

const btn = (on: boolean) =>
  cn("rounded-lg border px-3 py-1.5 font-mono text-xs transition sm:text-sm", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

export function Lookup() {
  const reduce = useReducedMotion();
  const [type, setType] = useState<Cls>("DeliveryOrder");
  const [method, setMethod] = useState("receipt");
  const [at, setAt] = useState(0);
  const steps = trace(type, method);
  const step = steps[at];
  const last = at === steps.length - 1;
  const missing = !steps[steps.length - 1].found;
  const result = missing
    ? `TypeError: o.${method} is not a function`
    : method === "receipt" ? `"#8: ${TOTAL[type]} so'm"` : method === "total" ? TOTAL[type] : `"[object Object]"`;

  const why = !step.first
    ? ""
    : step.via === "this"
      ? `this — boshidagi obyekt, shuning uchun qidiruv yana ${type} dan boshlanadi. `
      : step.via === "super"
        ? "super — shu metod yozilgan klassning otasidan qidiradi. "
        : `Qidiruv obyektning o'z klassidan boshlanadi. `;
  const outcome = step.found
    ? `${step.cls} da ${step.method} bor, u ishlaydi.`
    : PARENT[step.cls] ? `${step.cls} da ${step.method} yo'q, otasiga chiqamiz.` : `Zanjir tugadi, ${step.method} hech kimda yo'q.`;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: metod qayerdan topiladi?</div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => <button key={t} type="button" aria-pressed={t === type} onClick={() => { setType(t); setAt(0); }} className={btn(t === type)}>{t}</button>)}
        </div>
        <div className="flex flex-wrap gap-2">
          {CALLS.map((m) => <button key={m} type="button" aria-pressed={m === method} onClick={() => { setMethod(m); setAt(0); }} className={btn(m === method)}>o.{m}()</button>)}
        </div>
      </div>
      <div role="list" className="space-y-2 px-4">
        {CHAIN.map((c) => {
          const outside = CHAIN.indexOf(c) > CHAIN.indexOf(type);
          const here = c === step.cls;
          return (
            <div role="listitem" key={c} className={cn("relative rounded-xl border px-3 py-2 transition-colors", here ? (step.found ? "border-brand bg-brand/10" : "border-amber-400/60 bg-amber-400/10") : "border-white/10", outside && "opacity-30")}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <b className="text-zinc-100">{c}</b>
                {here && <motion.span key={at} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={cn("text-xs font-semibold", step.found ? "text-brand" : "text-amber-300")}>{step.found ? "topildi" : "yo'q ↑"}</motion.span>}
              </div>
              <div className="font-mono text-xs leading-5 text-zinc-500">{SHOW[c].map((l) => <div key={l}>{l}</div>)}</div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
        <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)} className="rounded-lg border border-white/10 px-3 py-1.5 text-zinc-300 disabled:opacity-30">Orqaga</button>
        <span className="tabular-nums text-zinc-500">{at + 1} / {steps.length}</span>
        <button type="button" disabled={last} onClick={() => setAt(at + 1)} className="rounded-lg bg-brand px-3 py-1.5 font-semibold text-black transition hover:opacity-90 disabled:opacity-30">Keyingi qadam</button>
      </div>
      <div role="status" className={cn("min-h-24 border-t border-white/10 px-4 py-3 text-sm", last && missing ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>
        {why}{outcome}
        {last && <div className="mt-1.5 font-mono text-xs text-white sm:text-sm">{result}</div>}
      </div>
    </div>
  );
}
