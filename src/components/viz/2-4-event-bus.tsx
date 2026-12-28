"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const SUBS = [
  { name: "Chek", icon: "🧾", ms: 40 },
  { name: "SMS", icon: "💬", ms: 200 },
  { name: "Bonus", icon: "🎁", ms: 30 },
  { name: "Hisobot", icon: "📊", ms: 60 },
];
const MODES = [
  { id: "stop", label: "Ketma-ket, xatoda to'xtaydi" },
  { id: "isolated", label: "Ketma-ket, xato yakkalangan" },
  { id: "queue", label: "Navbat orqali" },
] as const;
type Mode = (typeof MODES)[number]["id"];
const SCALE = 340;

type Row = { start: number; end: number; state: "ok" | "fail" | "skipped" };
/** Vaqtlar Go 1.26 da o'lchangan natijaga ±1 ms bilan mos (6 ta holat). */
function simulate(mode: Mode, smsFails: boolean): { rows: Row[]; reply: number } {
  let t = 0;
  let stopped = false;
  const rows = SUBS.map((s): Row => {
    if (stopped) return { start: t, end: t, state: "skipped" };
    const start = mode === "queue" ? 0 : t;
    const end = start + s.ms;
    if (mode !== "queue") t = end;
    const fail = smsFails && s.name === "SMS";
    if (fail && mode === "stop") stopped = true;
    return { start, end, state: fail ? "fail" : "ok" };
  });
  return { rows, reply: t };
}

const btn = (on: boolean) =>
  cn("rounded-lg border px-3 py-1.5 text-left text-xs transition sm:text-sm", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

export function EventBus() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("stop");
  const [fails, setFails] = useState(false);
  const [run, setRun] = useState(0);
  const { rows, reply } = simulate(mode, fails);
  const skipped = rows.filter((r) => r.state === "skipped").length;

  const note =
    mode === "stop"
      ? fails
        ? `SMS yiqildi va ${skipped} ta obunachi umuman chaqirilmadi. Xato to'lov kodiga ham qaytdi, garchi pul allaqachon yechilgan bo'lsa ham.`
        : "Hammasi bajarildi, lekin xaridor eng sekin obunachini ham kutdi."
      : mode === "isolated"
        ? fails
          ? "SMS yiqildi, qolganlari o'z ishini qildi. Xato jurnalga tushdi. Xaridor baribir hammasini kutdi."
          : "Natija birinchisidek. Farqi xato chiqqanda bilinadi, SMS'ni yiqitib ko'ring."
        : fails
          ? "Javob darhol ketdi. SMS yiqildi va uni qayta urinish kerak: xaridor buni bilmaydi, jurnal va monitoring bilishi shart."
          : "Javob darhol ketdi, obunachilar orqada parallel ishlayapti. Narxi: process shu payt o'chsa, xotiradagi navbat yo'qoladi.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: bitta hodisa, to&apos;rt obunachi</div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => setMode(m.id)} className={btn(m.id === mode)}>{m.label}</button>)}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={fails} onClick={() => setFails(!fails)} className={cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", fails ? "border-red-400/60 bg-red-500/10 text-red-200" : "border-white/10 text-zinc-300")}>{fails ? "✗ SMS xizmati o'chiq" : "✓ SMS xizmati ishlayapti"}</button>
          <button type="button" onClick={() => setRun(run + 1)} className="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-black transition hover:opacity-90 sm:text-sm">OrderPaid yuborish</button>
        </div>
      </div>
      <div className="px-4 pb-4">
        <div className="space-y-2">
          {rows.map((r, i) => (
            <div key={SUBS[i].name} className="grid grid-cols-[5.5rem_1fr] items-center gap-2 text-sm">
              <span className={r.state === "skipped" ? "text-zinc-600" : "text-zinc-300"}>{SUBS[i].icon} {SUBS[i].name}</span>
              <div className="relative h-6 rounded bg-white/5">
                {r.state === "skipped" ? (
                  <span className="absolute inset-0 px-2 text-xs leading-6 text-zinc-500">chaqirilmadi</span>
                ) : (
                  <motion.span
                    key={`${mode}-${fails}-${run}`}
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: (r.end - r.start) / 200, delay: reduce ? 0 : r.start / 200, ease: "linear" }}
                    style={{ left: `${(r.start / SCALE) * 100}%`, width: `${((r.end - r.start) / SCALE) * 100}%`, transformOrigin: "left" }}
                    className={cn("absolute inset-y-0 rounded", r.state === "fail" ? "bg-red-400" : "bg-blue-500")}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3 text-sm text-zinc-400">
          <span>Xaridor kutdi: <b className={cn("text-lg", reply === 0 ? "text-brand" : "text-white")}>{reply === 0 ? "≈ 0 ms" : `${reply} ms`}</b></span>
          <span>Oxirgi ish tugadi: <b className="text-white">{Math.max(...rows.map((r) => r.end))} ms</b></span>
        </div>
      </div>
      <div role="status" className={cn("min-h-24 border-t border-white/10 px-4 py-3 text-sm", mode === "stop" && fails ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>{note}</div>
    </div>
  );
}
