"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const MODES = [
  { id: "memory", label: "Xotirada", hint: "Har server savatni o'zida saqlaydi, so'rovlar navbat bilan tarqaladi." },
  { id: "sticky", label: "Xotirada + sticky", hint: "Balancer sizni doim bitta serverga yuboradi." },
  { id: "redis", label: "Umumiy Redis", hint: "Serverlar hech narsa saqlamaydi, savat tashqarida turadi." },
] as const;
type Mode = (typeof MODES)[number]["id"];
type Srv = 0 | 1;
type State = { carts: [number, number]; shared: number; next: Srv; hit: Srv | null; added: number; msg: string; bad: boolean };

const START: State = { carts: [0, 0], shared: 0, next: 0, hit: null, added: 0, msg: "Savatga bir necha marta tovar qo'shing, keyin savatni oching.", bad: false };
const NAME = ["A", "B"];

/** Ikki nusxa server: savat qayerda tursa, nima bo'lishini sinash. */
export function TwoServers() {
  const [mode, setMode] = useState<Mode>("memory");
  const [s, setS] = useState<State>(START);

  const route = (): { srv: Srv; next: Srv } => (mode === "sticky" ? { srv: 0, next: 0 } : { srv: s.next, next: s.next === 0 ? 1 : 0 });
  const add = () => {
    const { srv, next } = route();
    const carts: [number, number] = [...s.carts];
    if (mode !== "redis") carts[srv]++;
    setS({ carts, shared: mode === "redis" ? s.shared + 1 : 0, next, hit: srv, added: s.added + 1, bad: false, msg: `Qo'shish so'rovi ${NAME[srv]} serverga tushdi${mode === "redis" ? ", u Redis'ga yozdi" : " va uning xotirasida qoldi"}.` });
  };
  const open = () => {
    const { srv, next } = route();
    const seen = mode === "redis" ? s.shared : s.carts[srv];
    const bad = seen !== s.added;
    setS({ ...s, next, hit: srv, bad, msg: `${NAME[srv]} server javob berdi: savatda ${seen} ta. Siz ${s.added} ta qo'shgansiz${bad ? " — qolgani ko'rinmayapti!" : ", hammasi joyida."}` });
  };
  const restart = () => {
    const lost = s.carts[0];
    setS({ ...s, carts: [0, s.carts[1]], hit: null, bad: lost > 0, msg: lost > 0 ? `A server yangilandi. Xotirasi tozalandi: ${lost} ta tovar yo'qoldi.` : "A server yangilandi. Unda saqlangan savat yo'q edi, hech narsa yo'qolmadi." });
  };

  const box = (on: boolean) => cn("rounded-xl border p-3 text-center transition", on ? "border-brand bg-brand/10" : "border-white/10 bg-white/[0.03]");
  const items = (n: number) => (
    <div className="mt-2 flex min-h-7 flex-wrap justify-center gap-1">
      {n === 0 ? <span className="text-xs text-zinc-600">bo&apos;sh</span> : n > 8 ? <span className="font-mono text-sm text-zinc-200">📦 × {n}</span> : Array.from({ length: n }, (_, i) => <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }}>📦</motion.span>)}
    </div>
  );
  const action = "rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-zinc-200 transition hover:border-brand/60 hover:bg-brand/10";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: savat qayerda?</div>
      <div className="space-y-4 p-4">
        <div>
          <div className="flex flex-wrap gap-2">
            {MODES.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === mode} onClick={() => { setMode(m.id); setS(START); }}
                className={cn("rounded-lg border px-3 py-1.5 text-sm transition", m.id === mode ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{m.label}</button>
            ))}
          </div>
          <div className="mt-1.5 text-xs text-zinc-500">{MODES.find((m) => m.id === mode)!.hint}</div>
        </div>
        <div className={cn("grid gap-3", mode === "redis" ? "grid-cols-3" : "grid-cols-2")}>
          {([0, 1] as const).map((k) => (
            <div key={k} className={box(s.hit === k)}>
              <div className="text-sm font-semibold text-zinc-200">⚙️ {NAME[k]} server</div>
              {items(s.carts[k])}
            </div>
          ))}
          {mode === "redis" && (
            <div className={box(s.hit !== null)}>
              <div className="text-sm font-semibold text-zinc-200">⚡ Redis</div>
              {items(s.shared)}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={add} className={action}>➕ Tovar qo&apos;shish</button>
          <button type="button" onClick={open} className={action}>🛒 Savatni ochish</button>
          <button type="button" onClick={restart} className={action}>🔄 A ni yangilash (deploy)</button>
        </div>
      </div>
      <div role="status" className={cn("min-h-16 border-t border-white/10 px-4 py-3 text-sm", s.bad ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>{s.msg}</div>
    </div>
  );
}
