"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const HOSTS = [
  { v: "localhost", hint: "shu kompyuter" },
  { v: "yoq.invalid", hint: "bunday nom yo'q" },
  { v: "192.0.2.1", hint: "javob bermaydigan manzil" },
];
const PORTS = [
  { v: "9000", hint: "server shu yerda" },
  { v: "9001", hint: "hech kim yo'q" },
];

type Result = { ok: boolean; reached: number; err: string; meaning: string; fix: string };

function connect(host: string, port: string, up: boolean): Result {
  if (host === "yoq.invalid") return { ok: false, reached: 0, err: "no such host", meaning: "Nom IP manzilga aylanmadi. Hech kimga ulanib ko'rilmadi ham.", fix: "Nomdagi xatoni va DNS sozlamasini tekshiring." };
  if (host === "192.0.2.1") return { ok: false, reached: 1, err: "i/o timeout", meaning: "Paket ketdi, lekin hech qanday javob kelmadi.", fix: "IP, firewall va tarmoq yo'lini tekshiring. Shuning uchun timeout doim kerak." };
  if (port !== "9000" || !up) return { ok: false, reached: 2, err: "connection refused", meaning: "Kompyuter topildi, lekin bu portda hech bir dastur kutmayapti.", fix: up ? "Port raqamini tekshiring." : "Server ishlayaptimi? Uning logini ko'ring." };
  return { ok: true, reached: 3, err: "ulandi", meaning: "Kompyuter ham, port ham to'g'ri, server javob berishga tayyor.", fix: "Endi so'rov yuborsa bo'ladi." };
}

const STAGES = ["Nom topildi", "Kompyuter javob berdi", "Port ochiq"];

/** Host + port tanlab, ulanish qaysi bosqichda to'xtashini ko'rish. */
export function AddressFinder() {
  const [host, setHost] = useState("localhost");
  const [port, setPort] = useState("9001");
  const [up, setUp] = useState(true);
  const r = connect(host, port, up);
  const btn = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-left text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko'ring: serverga yetib bora olasizmi?</div>
      <div className="grid gap-5 p-4 sm:grid-cols-3">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Host — qaysi kompyuter?</div>
          <div className="flex flex-col gap-2">{HOSTS.map((h) => <button key={h.v} type="button" aria-pressed={h.v === host} onClick={() => setHost(h.v)} className={btn(h.v === host)}><span className="font-mono">{h.v}</span><span className="block text-xs text-zinc-500">{h.hint}</span></button>)}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Port — qaysi dastur?</div>
          <div className="flex flex-col gap-2">{PORTS.map((p) => <button key={p.v} type="button" aria-pressed={p.v === port} onClick={() => setPort(p.v)} className={btn(p.v === port)}><span className="font-mono">{p.v}</span><span className="block text-xs text-zinc-500">{p.hint}</span></button>)}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Ombor serveri</div>
          <div className="flex flex-col gap-2">{[true, false].map((v) => <button key={String(v)} type="button" aria-pressed={v === up} onClick={() => setUp(v)} className={btn(v === up)}>{v ? "🟢 Ishlayapti" : "🔴 O'chiq"}</button>)}</div>
        </div>
      </div>
      <div className="grid gap-2 px-4 pb-4 sm:grid-cols-3">
        {STAGES.map((s, i) => {
          const st = i < r.reached ? "ok" : i === r.reached ? "fail" : "skip";
          return (
            <motion.div key={`${s}-${host}-${port}-${up}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.25 }}
              className={cn("rounded-lg border px-3 py-2 text-sm", st === "ok" && "border-emerald-500/40 text-emerald-300", st === "fail" && "border-red-500/40 text-red-300", st === "skip" && "border-white/5 text-zinc-600")}>
              {st === "ok" ? "✅" : st === "fail" ? "❌" : "·"} {s}
            </motion.div>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={`${r.err}${up}`} role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
          className={cn("border-t border-white/10 px-4 py-3 text-sm text-zinc-300", r.ok ? "bg-emerald-500/10" : "bg-red-500/10")}>
          <code className={cn("font-mono font-semibold", r.ok ? "text-emerald-300" : "text-red-300")}>{host}:{port} → {r.err}</code>
          <p className="mt-1">{r.meaning} <span className="text-zinc-400">{r.fix}</span></p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
