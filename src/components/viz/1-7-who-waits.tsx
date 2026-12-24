"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const MODES = [
  { id: "seq", label: "Ketma-ket" },
  { id: "par", label: "Birga (parallel)" },
  { id: "queue", label: "Navbat orqali" },
] as const;
const MAIL = [
  { id: "ok", label: "🟢 Tez", ms: 300 },
  { id: "slow", label: "🟡 Sekin", ms: 2000 },
  { id: "down", label: "🔴 O'chiq", ms: 1000 },
] as const;
type Mode = (typeof MODES)[number]["id"];
type Mail = (typeof MAIL)[number]["id"];

const SAVE = 20;
const PAY = 150;
const STATS = 100;

function plan(mode: Mode, mail: Mail) {
  const m = MAIL.find((x) => x.id === mail)!.ms;
  const base = SAVE + PAY;
  const statsAt = mode === "seq" ? base + m : base;
  const failed = mail === "down";
  // Ketma-ket rejimda xat yiqilsa, kod statistikaga yetib bormaydi.
  const statsRuns = !(mode === "seq" && failed);
  const rows = [
    { name: "Saqlash", at: 0, ms: SAVE, bg: false, bad: false },
    { name: "To'lov", at: SAVE, ms: PAY, bg: false, bad: false },
    { name: "Xat", at: base, ms: m, bg: mode === "queue", bad: failed },
    { name: "Statistika", at: statsAt, ms: statsRuns ? STATS : 0, bg: mode === "queue", bad: false },
  ];
  const reply = mode === "queue" ? base : Math.max(...rows.map((r) => r.at + r.ms));
  const end = Math.max(...rows.map((r) => r.at + r.ms));
  let note: string;
  if (mode === "queue") note = failed ? "Buyurtma qabul qilindi. Xat navbatda qoldi, keyinroq qayta uriniladi." : "Xaridor xatni kutmaydi. Xat sekinlashsa ham, javob vaqti o'zgarmaydi.";
  else if (failed) note = "Pul yechilgan, lekin xaridor xato ko'rdi. Qayta bossa, ikkinchi marta to'lashi mumkin!";
  else if (mode === "par") note = "Xat va statistika birga ketdi: eng uzuni qancha bo'lsa, shuncha kutiladi.";
  else note = "Hamma vaqtlar qo'shildi. Xaridor o'ziga kerak bo'lmagan ishni ham kutdi.";
  return { rows, reply, end, note, bad: failed && mode !== "queue" };
}

/** Buyurtmadagi to'rt ish: kim kimni kutadi va pochta buzilsa nima bo'ladi. */
export function WhoWaits() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("seq");
  const [mail, setMail] = useState<Mail>("ok");
  const p = plan(mode, mail);
  const pct = (n: number) => `${(n / p.end) * 100}%`;
  const t = { duration: reduce ? 0 : 0.4 };
  const btn = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: xaridor nimani kutyapti?</div>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Ish tartibi</div>
          <div className="flex flex-wrap gap-2">{MODES.map((m) => <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => setMode(m.id)} className={btn(m.id === mode)}>{m.label}</button>)}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Pochta xizmati</div>
          <div className="flex flex-wrap gap-2">{MAIL.map((m) => <button key={m.id} type="button" aria-pressed={m.id === mail} onClick={() => setMail(m.id)} className={btn(m.id === mail)}>{m.label}</button>)}</div>
        </div>
      </div>
      <div role="list" className="space-y-2 px-4 pb-4">
        {p.rows.map((r) => (
          <div role="listitem" key={r.name} className="grid grid-cols-[4.8rem_1fr_4rem] items-center gap-2 text-sm">
            <span className="text-zinc-300">{r.name}</span>
            <span className="relative h-5 overflow-hidden rounded bg-white/[0.04]">
              <motion.span className={cn("absolute inset-y-0 min-w-1 rounded", r.ms === 0 ? "bg-transparent" : r.bad ? "bg-red-400" : r.bg ? "bg-sky-500/60" : "bg-brand")} initial={false} animate={{ left: pct(r.at), width: pct(r.ms) }} transition={t} />
            </span>
            <span className="text-right font-mono text-xs text-zinc-400">{r.ms ? `${r.ms} ms` : "—"}</span>
          </div>
        ))}
        <div className="grid grid-cols-[4.8rem_1fr_4rem] items-center gap-2 text-sm">
          <span className="font-semibold text-white">Kutish</span>
          <span className="relative h-2 rounded bg-white/[0.04]"><motion.span className="absolute inset-y-0 left-0 rounded bg-white" initial={false} animate={{ width: pct(p.reply) }} transition={t} /></span>
          <span className="text-right font-mono text-xs font-semibold text-white">{p.reply} ms</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 pb-3 text-xs text-zinc-500">
        <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-brand" />xaridor kutadi</span>
        <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-sky-500/60" />fonda</span>
        <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-red-400" />xato</span>
      </div>
      <div role="status" className={cn("min-h-16 border-t border-white/10 px-4 py-3 text-sm", p.bad ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>{p.note}</div>
    </div>
  );
}
