"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start — Go 1.26 (synctest, soxta soat) bilan hamma tartib va holatda solishtirilgan
type Layer = "log" | "cache" | "retry" | "timeout";
type Scenario = "ok" | "hang" | "down";
type Out = { ok: boolean; t: number };

function simulate(layers: Layer[], scenario: Scenario) {
  let calls = 0;
  let logs = 0;
  let cached = false;
  const run = (i: number, t: number, deadline: number): Out => {
    const layer = layers[i];
    if (!layer) {
      calls++;
      const took = scenario === "down" ? 10 : scenario === "hang" && calls === 1 ? 2000 : 20;
      if (t + took > deadline) return { ok: false, t: Math.max(t, deadline) };
      return { ok: scenario !== "down", t: t + took };
    }
    if (layer === "timeout") return run(i + 1, t, Math.min(deadline, t + 100));
    if (layer === "log") {
      logs++;
      return run(i + 1, t, deadline);
    }
    if (layer === "cache") {
      if (cached) return { ok: true, t };
      const r = run(i + 1, t, deadline);
      cached = r.ok;
      return r;
    }
    let r: Out = { ok: false, t };
    for (let k = 0; k < 3; k++) {
      if (k > 0) {
        if (r.t + 50 > deadline) return { ok: false, t: Math.max(r.t, deadline) };
        r = { ok: false, t: r.t + 50 };
      }
      r = run(i + 1, r.t, deadline);
      if (r.ok) return r;
    }
    return r;
  };
  const requests = [0, 1].map(() => {
    const r = run(0, 0, Infinity);
    return { ok: r.ok, ms: r.t };
  });
  return { requests, calls, logs };
}
// sim:end

const INFO: Record<Layer, { label: string; what: string }> = {
  log: { label: "📝 Log", what: "o'tgan har so'rovni yozadi" },
  cache: { label: "⚡ Cache", what: "muvaffaqiyatli javobni eslab qoladi" },
  retry: { label: "🔁 Retry", what: "3 marta, orasida 50 ms" },
  timeout: { label: "⏱️ Timeout", what: "ichidagi hammasiga 100 ms" },
};
const ALL: Layer[] = ["log", "cache", "retry", "timeout"];
const SCENARIOS: { id: Scenario; label: string }[] = [
  { id: "hang", label: "1-chaqiruv 2 s qotadi" },
  { id: "ok", label: "Xizmat sog'lom" },
  { id: "down", label: "Doim 503" },
];

function explain(layers: Layer[], scenario: Scenario): string {
  const at = (l: Layer) => layers.indexOf(l);
  const has = (l: Layer) => at(l) >= 0;
  if (scenario === "hang") {
    if (!has("timeout")) return "Hech kim uzmadi: xaridor 2 soniya kutdi. Retry ham yordam bermaydi, chunki xato bo'lmadi, faqat sekin.";
    if (!has("retry")) return "Timeout uzdi va xaridor xato ko'rdi. Lekin 2 soniya emas, 100 ms kutdi.";
    return at("retry") < at("timeout")
      ? "Har urinishga alohida 100 ms. Birinchisi uzildi, 50 ms dan keyin ikkinchisi javob oldi."
      : "100 ms hamma urinishlarga umumiy. Birinchisi uni yeb qo'ydi, retry'ga vaqt qolmadi.";
  }
  if (scenario === "down") return has("retry") ? "Doimiy xatoda retry foyda bermaydi, faqat yiqilgan xizmatga yukni oshiradi." : "Xato darhol qaytdi. Xizmat yiqilgan bo'lsa, bu eng halol javob.";
  if (has("log") && has("cache")) return at("log") < at("cache") ? "Log cache'dan tashqarida: ikkala so'rovni ham ko'rdi." : "Log cache ichida: faqat xizmatga ketgan so'rovni ko'rdi.";
  return has("cache") ? "Ikkinchi so'rov xizmatgacha bormadi." : "Hammasi joyida. Endi xizmatni buzib ko'ring.";
}

export function Layers() {
  const reduce = useReducedMotion();
  const [layers, setLayers] = useState<Layer[]>(["log", "timeout", "retry"]);
  const [scenario, setScenario] = useState<Scenario>("hang");
  const { requests, calls, logs } = simulate(layers, scenario);
  const up = (i: number) => setLayers(layers.map((l, k) => (k === i - 1 ? layers[i] : k === i ? layers[i - 1] : l)));
  const free = ALL.filter((l) => !layers.includes(l));

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: o&apos;ramlarni yig&apos;ing va tartibini almashtiring</div>
      <div className="flex flex-wrap gap-2 p-4 pb-3">
        {SCENARIOS.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === scenario} onClick={() => setScenario(s.id)} className={cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", s.id === scenario ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>{s.label}</button>
        ))}
      </div>
      <div className="px-4 pb-4 text-sm">
        <div className="mb-2 text-xs text-zinc-500">🛒 Xaridor so&apos;rovi yuqoridan kiradi ↓</div>
        <div role="list" className="space-y-1.5">
          <AnimatePresence initial={false}>
            {layers.map((l, i) => (
              <motion.div role="listitem" key={l} layout={!reduce} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduce ? undefined : { opacity: 0 }} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <b className="shrink-0 text-zinc-100">{INFO[l].label}</b>
                <span className="min-w-0 flex-1 truncate text-xs text-zinc-500">{INFO[l].what}</span>
                <button type="button" aria-label={`${l}: yuqoriga`} disabled={i === 0} onClick={() => up(i)} className="rounded-md border border-white/10 px-2 py-0.5 text-zinc-300 hover:border-white/30 disabled:opacity-20">↑</button>
                <button type="button" aria-label={`${l}: olib tashlash`} onClick={() => setLayers(layers.filter((x) => x !== l))} className="rounded-md border border-white/10 px-2 py-0.5 text-zinc-300 hover:border-white/30">×</button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-1.5 rounded-xl border border-dashed border-white/20 px-3 py-2 text-zinc-300">💰 Narx xizmati</div>
        {free.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {free.map((l) => <button key={l} type="button" onClick={() => setLayers([l, ...layers])} className="rounded-lg border border-dashed border-white/20 px-3 py-1.5 text-xs text-zinc-400 hover:border-white/40 hover:text-zinc-200">+ {INFO[l].label}</button>)}
          </div>
        )}
        <div className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
          {requests.map((r, i) => (
            <div key={i} className={cn("rounded-xl border px-2 py-2", r.ok ? "border-white/10" : "border-red-400/50 bg-red-500/10")}>
              <div className={cn("text-lg font-semibold tabular-nums", r.ok ? "text-white" : "text-red-200")}>{r.ms} ms</div>
              <div className="text-xs text-zinc-500">{i + 1}-so&apos;rov: {r.ok ? "javob" : "xato"}</div>
            </div>
          ))}
          <div className="rounded-xl border border-white/10 px-2 py-2"><div className="text-lg font-semibold tabular-nums text-white">{calls}</div><div className="text-xs text-zinc-500">xizmatga murojaat</div></div>
          <div className="rounded-xl border border-white/10 px-2 py-2"><div className="text-lg font-semibold tabular-nums text-white">{logs}</div><div className="text-xs text-zinc-500">log yozuvi</div></div>
        </div>
      </div>
      <div role="status" className="min-h-20 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">{explain(layers, scenario)}</div>
    </div>
  );
}
