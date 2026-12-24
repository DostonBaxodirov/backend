"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const RTTS = [
  { v: 5, hint: "bir shahar" },
  { v: 50, hint: "qo'shni mintaqa" },
  { v: 200, hint: "boshqa qit'a" },
];
const WORK = [
  { v: 20, hint: "tez so'rov" },
  { v: 300, hint: "og'ir so'rov" },
];

/** Tarmoq uzoqligi va ulanish holatini o'zgartirib, vaqt qaysi bosqichga ketishini ko'rish. */
export function RequestTimeline() {
  const reduce = useReducedMotion();
  const [rtt, setRtt] = useState(50);
  const [work, setWork] = useState(20);
  const [reused, setReused] = useState(false);
  const [https, setHttps] = useState(true);
  const phases = [
    { name: "DNS", ms: reused ? 0 : rtt, color: "#d28e05" },
    { name: "TCP", ms: reused ? 0 : rtt, color: "#e76624" },
    { name: "TLS", ms: reused || !https ? 0 : rtt, color: "#8b7cf6" },
    { name: "Yo'l", ms: rtt, color: "#338ced" },
    { name: "Server ishi", ms: work, color: "#00a888" },
  ];
  const total = phases.reduce((s, p) => s + p.ms, 0);
  const rows = phases.map((p, i) => ({ ...p, start: phases.slice(0, i).reduce((s, q) => s + q.ms, 0) }));
  const share = Math.round((work / total) * 100);
  const btn = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-left text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko'ring: vaqt qayerga ketdi?</div>
      <div className="grid gap-4 p-4 sm:grid-cols-3">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Borib-kelish vaqti (RTT)</div>
          <div className="flex flex-wrap gap-2">{RTTS.map((r) => <button key={r.v} type="button" aria-pressed={r.v === rtt} title={r.hint} onClick={() => setRtt(r.v)} className={btn(r.v === rtt)}>{r.v} ms</button>)}</div>
          <div className="mt-1.5 text-xs text-zinc-500">{RTTS.find((r) => r.v === rtt)!.hint}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Server ishi</div>
          <div className="flex flex-wrap gap-2">{WORK.map((w) => <button key={w.v} type="button" aria-pressed={w.v === work} onClick={() => setWork(w.v)} className={btn(w.v === work)}>{w.v} ms</button>)}</div>
          <div className="mt-1.5 text-xs text-zinc-500">{WORK.find((w) => w.v === work)!.hint}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Ulanish</div>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={reused} onClick={() => setReused(!reused)} className={btn(reused)}>{reused ? "♻️ Tayyor" : "🆕 Yangi"}</button>
            <button type="button" aria-pressed={https} disabled={reused} onClick={() => setHttps(!https)} className={cn(btn(https), "disabled:opacity-40")}>{https ? "🔒 HTTPS" : "HTTP"}</button>
          </div>
        </div>
      </div>
      <ul className="space-y-2 px-4 pb-4">
        {rows.map((p) => (
          <li key={p.name} className="grid grid-cols-[5.5rem_1fr_3.8rem] items-center gap-2 text-sm">
            <span className={p.ms ? "text-zinc-300" : "text-zinc-600"}>{p.name}</span>
            <span className="relative h-5 overflow-hidden rounded bg-white/[0.04]">
              <motion.span className="absolute inset-y-0 rounded" style={{ background: p.color }} initial={false}
                animate={{ left: `${(p.start / total) * 100}%`, width: `${(p.ms / total) * 100}%` }} transition={{ duration: reduce ? 0 : 0.4 }} />
            </span>
            <span className={cn("text-right font-mono text-xs", p.ms ? "text-zinc-200" : "text-zinc-600")}>{p.ms} ms</span>
          </li>
        ))}
      </ul>
      <div role="status" className="border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
        <b className="text-white">Jami: {total} ms.</b> Server ishi — {share}%.{" "}
        {share >= 60 ? "Bu yerda serverdagi kodni tezlashtirish foyda beradi." : reused ? "Ulanish tayyor, faqat bitta borib-kelish qoldi." : "Vaqtning ko'pi yo'lda ketdi: kodni tezlashtirish kam yordam beradi, ulanishni qayta ishlatish ko'proq."}
        <div className="mt-1 text-xs text-zinc-500">Soddalashtirilgan model: DNS, TCP, TLS 1.3 va so'rovning o'zi bittadan RTT oladi.</div>
      </div>
    </div>
  );
}
