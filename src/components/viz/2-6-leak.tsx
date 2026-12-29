"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const MODES = [
  { id: "open", label: "Ochiq maydon", code: "o.Refunds" },
  { id: "raw", label: "Getter: ro'yxatning o'zi", code: "return o.refunds" },
  { id: "copy", label: "Getter: nusxa", code: "return slices.Clone(o.refunds)" },
] as const;
type Mode = (typeof MODES)[number]["id"];
type Action = "refund" | "zero" | "nil";
type State = { list: number[]; paidOut: number };
type Result = { state: State; kind: "ok" | "denied" | "blocked" | "harmless" | "broken" };

const TOTAL = 420_000;
const PART = 210_000;
const START: State = { list: [], paidOut: 0 };

// sim:start — Go 1.26 dasturi bilan 5 amalgacha hamma ketma-ketlikda solishtirilgan
function step(mode: Mode, s: State, action: Action): Result {
  if (action === "refund") {
    const sum = s.list.reduce((a, b) => a + b, 0);
    if (sum + PART > TOTAL) return { state: s, kind: "denied" };
    return { state: { list: [...s.list, PART], paidOut: s.paidOut + PART }, kind: "ok" };
  }
  if (action === "zero") {
    if (mode === "copy" || s.list.length === 0) return { state: s, kind: "harmless" };
    return { state: { ...s, list: [0, ...s.list.slice(1)] }, kind: "broken" };
  }
  if (mode !== "open") return { state: s, kind: "blocked" };
  return { state: { ...s, list: [] }, kind: "broken" };
}
// sim:end

const money = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
const NOTES: Record<Result["kind"], string> = {
  ok: "Pul qaytarildi va ro'yxatga yozildi.",
  denied: "Refund rad etdi: ko'pi bilan to'langan summa qaytadi.",
  blocked: "Kompilyatsiya xatosi: o.refunds undefined. Bu kod ishga ham tushmaydi.",
  harmless: "Tashqaridagi kod o'z nusxasini o'zgartirdi. Buyurtma ichida hech narsa o'zgarmadi.",
  broken: "Refund chetlab o'tildi: xato ham, ogohlantirish ham yo'q. Endi buyurtma kamroq pul qaytargan deb o'ylaydi.",
};

export function Leak() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("raw");
  const [state, setState] = useState(START);
  const [kind, setKind] = useState<Result["kind"] | null>(null);
  const book = state.list.reduce((a, b) => a + b, 0);
  const lost = state.paidOut > TOTAL;
  const reset = (m: Mode) => { setMode(m); setState(START); setKind(null); };
  const act = (a: Action) => { const r = step(mode, state, a); setState(r.state); setKind(r.kind); };
  const action = "rounded-lg border border-white/10 px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-white/30 disabled:opacity-40 sm:text-sm";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: 420 000 so&apos;mlik buyurtmadan ko&apos;proq pul chiqaring</div>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => reset(m.id)} className={cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", m.id === mode ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{m.label}</button>
          ))}
        </div>
        <div className="font-mono text-xs text-zinc-500">{MODES.find((m) => m.id === mode)?.code}</div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => act("refund")} className="rounded-lg bg-brand px-3 py-1.5 font-mono text-xs font-semibold text-black transition hover:opacity-90 sm:text-sm">Refund(210 000)</button>
          <button type="button" disabled={state.list.length === 0} onClick={() => act("zero")} className={action}>list[0].Amount = 0</button>
          <button type="button" disabled={state.list.length === 0} onClick={() => act("nil")} className={action}>{mode === "open" ? "o.Refunds" : "o.refunds"} = nil</button>
          <button type="button" onClick={() => reset(mode)} className="px-2 py-1.5 text-xs text-zinc-500 hover:text-zinc-300 sm:text-sm">Boshidan</button>
        </div>
      </div>
      <div className="space-y-4 px-4 pb-4 text-sm">
        <div>
          <div className="mb-1.5 text-zinc-400">Buyurtma ichidagi ro&apos;yxat</div>
          <div role="list" className="flex min-h-9 flex-wrap gap-2">
            {state.list.length === 0 && <span className="py-1.5 text-zinc-600">bo&apos;sh</span>}
            {state.list.map((a, i) => <span role="listitem" key={i} className={cn("rounded-lg border px-2.5 py-1.5 tabular-nums", a === 0 ? "border-red-400/50 bg-red-500/10 text-red-200" : "border-white/10 text-zinc-200")}>{money(a)}</span>)}
          </div>
        </div>
        {[{ label: "Buyurtma o'ylaydi: qaytarilgan", v: book }, { label: "Kassadan haqiqatda chiqdi", v: state.paidOut }].map((r) => (
          <div key={r.label}>
            <div className="flex flex-wrap justify-between gap-x-3 text-zinc-400"><span>{r.label}</span><b className={cn("tabular-nums", r.v > TOTAL ? "text-red-300" : "text-white")}>{money(r.v)}</b></div>
            <div className="relative mt-1.5 h-3 overflow-hidden rounded bg-white/5">
              <motion.div initial={false} animate={{ width: `${Math.min(100, (r.v / (TOTAL * 2)) * 100)}%` }} transition={{ duration: reduce ? 0 : 0.4 }} className={cn("h-full rounded", r.v > TOTAL ? "bg-red-400" : "bg-blue-500")} />
              <span className="absolute inset-y-0 left-1/2 w-px bg-white/50" />
            </div>
          </div>
        ))}
        <div className="text-xs text-zinc-500">Oq chiziq — to&apos;langan summa, 420 000 so&apos;m</div>
      </div>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", lost ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>
        {kind === null ? "Ikki marta Refund bosing: buyurtma to'liq qaytadi. Keyin uchinchisini o'tkazishga urinib ko'ring." : NOTES[kind]}
        {lost && ` Do'kon ${money(state.paidOut - TOTAL)} so'm yo'qotdi.`}
      </div>
    </div>
  );
}
