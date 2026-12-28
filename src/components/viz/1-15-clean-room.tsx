"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const USERS = ["Ali", "Vali", "Guli"];
const MODES = [
  { id: "fpm", label: "PHP-FPM" },
  { id: "worker", label: "Worker rejimi" },
] as const;
type Mode = (typeof MODES)[number]["id"];

/** `static` o'zgaruvchi so'rovlar orasida: FPM'da tozalanadi, worker rejimida qoladi. Ikkala xulq PHP 8.5 da tekshirilgan. */
export function CleanRoom() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("fpm");
  const [n, setN] = useState(0);
  const worker = mode === "worker";
  const asked = n > 0 ? USERS[(n - 1) % USERS.length] : null;
  const got = n > 0 ? (worker ? USERS[0] : asked) : null;
  const wrong = got !== asked;
  const count = n === 0 ? 0 : worker ? n : 1;
  const items = Math.min(count, 12);
  const pick = (m: Mode) => { setMode(m); setN(0); };

  let note: string;
  if (n === 0) note = "So'rov yuboring va worker xotirasiga qarang. Keyin rejimni almashtirib, yana 3–4 marta bosing.";
  else if (!worker) note = `${asked} o'z sahifasini ko'rdi. So'rov tugadi, xotira tozalandi: hisoblagich keyingi safar ham 1 dan boshlanadi.`;
  else if (wrong) note = `Xavfli! ${asked} kirdi, sahifa esa Alining ma'lumotini ko'rsatdi: static $user birinchi so'rovdan qolgan.`;
  else note = n === 1 ? "Birinchi so'rov to'g'ri. Shuning uchun bu xato test paytida ko'rinmaydi." : "Aliga to'g'ri javob ketdi, lekin tasodifan: xotirada baribir faqat Ali turibdi.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: so&apos;rovdan keyin nima qoladi?</div>
      <div className="flex flex-wrap items-center gap-2 p-4">
        {MODES.map((m) => (
          <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => pick(m.id)} className={cn("rounded-lg border px-3 py-1.5 text-sm transition", m.id === mode ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{m.label}</button>
        ))}
        <button type="button" onClick={() => setN(n + 1)} className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-black transition hover:opacity-90 sm:ml-auto">So&apos;rov: {USERS[n % USERS.length]} kiradi</button>
      </div>
      <div className="grid gap-3 px-4 pb-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 p-3">
          <div className="mb-2 text-xs text-zinc-500">🐘 Worker xotirasi</div>
          <div className="space-y-1 font-mono text-sm text-zinc-200">
            <div>static $user = <b className={wrong ? "text-red-300" : "text-brand"}>{got ? `"${got}"` : "null"}</b></div>
            <div>static $n = <b className="text-white">{count}</b></div>
          </div>
          <div className="mt-3 flex min-h-5 flex-wrap items-center gap-1" aria-label={`Yig'ilgan ma'lumot: ${count} bo'lak`}>
            {Array.from({ length: items }, (_, i) => (
              <motion.span key={`${mode}-${worker ? i : n}`} className={cn("size-4 rounded-sm", worker ? "bg-amber-400" : "bg-brand")} initial={reduce ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} />
            ))}
            {count > items && <span className="text-xs text-amber-200">+{count - items}</span>}
          </div>
          <div className="mt-1 text-xs text-zinc-500">static $log dagi yozuvlar</div>
        </div>
        <div className={cn("rounded-xl border p-3 transition", wrong ? "border-red-400/60 bg-red-500/10" : "border-white/10")}>
          <div className="mb-2 text-xs text-zinc-500">📱 {asked ? `${asked}ning ekrani` : "Ekran"}</div>
          <div className="text-lg font-semibold text-white">{got ? `Salom, ${got}!` : "—"}</div>
          <div className="mt-1 text-xs text-zinc-400">{asked ? `${n}-so'rov` : "hali so'rov yo'q"}</div>
        </div>
      </div>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", wrong ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>{note}</div>
    </div>
  );
}
