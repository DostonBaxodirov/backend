"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Algo = "trace" | "count";
type Tone = "white" | "gray" | "black" | "freed" | "leak" | "plain";
type Snap = { tone: Record<string, Tone>; count: Record<string, number>; note: string };

const ROOTS: Record<string, string> = { session: "savat", cache: "klaviatura", last: "buyurtma" };
const REFS: Record<string, string[]> = {
  savat: ["gilamcha", "klaviatura"],
  gilamcha: [],
  klaviatura: [],
  buyurtma: ["xaridor", "chek"],
  xaridor: ["buyurtma"],
  chek: [],
};

/** Qadamlar ro'yxati. Oxirgi qadamdagi "freed" — bo'shaganlar, "leak" — keraksiz, lekin qolib ketganlar. */
function simulate(live: string[], algo: Algo): Snap[] {
  const names = Object.keys(REFS);
  const count: Record<string, number> = Object.fromEntries(names.map((n) => [n, 0]));
  for (const n of names) for (const r of REFS[n]) count[r]++;
  for (const r of live) count[ROOTS[r]]++;
  const tone: Record<string, Tone> = Object.fromEntries(names.map((n) => [n, algo === "trace" ? "white" : "plain"]));
  const out: Snap[] = [];
  const snap = (note: string) => out.push({ tone: { ...tone }, count: { ...count }, note });

  const reach = new Set<string>();
  const queue = live.map((r) => ROOTS[r]);
  while (queue.length) {
    const n = queue.pop()!;
    if (!reach.has(n)) {
      reach.add(n);
      queue.push(...REFS[n]);
    }
  }

  if (algo === "count") {
    snap("Har obyekt o'ziga qaragan havolalar sonini biladi. Son nolga tushgan zahoti obyekt bo'shaydi.");
    let dead = names.find((n) => tone[n] === "plain" && count[n] === 0);
    while (dead) {
      tone[dead] = "freed";
      for (const r of REFS[dead]) count[r]--;
      snap(`${dead}: sanoq 0, darrov bo'shadi. U qaragan obyektlarning sanog'i ham bittaga kamaydi.`);
      dead = names.find((n) => tone[n] === "plain" && count[n] === 0);
    }
    const leak = names.filter((n) => tone[n] === "plain" && !reach.has(n));
    for (const n of leak) tone[n] = "leak";
    snap(leak.length ? `Qolib ketdi: ${leak.join(", ")}. Dasturdan ularga yo'l yo'q, lekin buyurtma va xaridor bir-birini ushlab turibdi: sanoq hech qachon nol bo'lmaydi.` : "Keraksiz narsa qolmadi. Halqa bo'lmasa yoki u hali kerak bo'lsa, sanoq usuli yetarli.");
    return out;
  }

  snap("Boshida hamma oq: \"balki keraksizdir\". GC keraksizni qidirmaydi, keraklisini topadi.");
  const gray: string[] = [];
  for (const r of live) if (tone[ROOTS[r]] === "white") {
    tone[ROOTS[r]] = "gray";
    gray.push(ROOTS[r]);
  }
  snap(gray.length ? "Ildizlar ko'rsatgan obyektlar kulrang: topildi, lekin ichi hali ko'rilmagan." : "Bironta ildiz yo'q, demak topiladigan narsa ham yo'q.");
  while (gray.length) {
    const n = gray.shift()!;
    tone[n] = "black";
    for (const r of REFS[n]) if (tone[r] === "white") {
      tone[r] = "gray";
      gray.push(r);
    }
    snap(`${n} qora: ichi ko'rildi, u qaraganlar ham navbatga tushdi.`);
  }
  const dead = names.filter((n) => tone[n] === "white");
  for (const n of dead) tone[n] = "freed";
  snap(dead.length ? `Kulrang qolmadi. Oq qolganlar bo'shatildi: ${dead.join(", ")}. Halqa ham xalaqit bermadi: GC sanoqqa emas, yo'lga qaraydi.` : "Kulrang ham, oq ham qolmadi: hammasi kerak ekan.");
  return out;
}
// sim:end

const POS: Record<string, [number, number]> = { session: [48, 48], cache: [48, 128], last: [48, 232], savat: [168, 48], gilamcha: [288, 28], klaviatura: [288, 108], buyurtma: [168, 232], xaridor: [288, 192], chek: [288, 268] };
const LABEL: Record<string, string> = { session: "session", cache: "cache", last: "lastOrder" };
const BOX: Record<Tone, string> = {
  plain: "fill-zinc-800 stroke-zinc-500",
  white: "fill-zinc-900 stroke-zinc-400",
  gray: "fill-amber-400/30 stroke-amber-400",
  black: "fill-emerald-400/25 stroke-emerald-400",
  freed: "fill-transparent stroke-zinc-700",
  leak: "fill-rose-400/25 stroke-rose-400",
};

export function Mark() {
  const reduce = useReducedMotion();
  const [live, setLive] = useState(["session", "cache", "last"]);
  const [algo, setAlgo] = useState<Algo>("trace");
  const [step, setStep] = useState(0);
  const snaps = simulate(live, algo);
  const now = snaps[step];
  const done = step === snaps.length - 1;
  const chip = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const edges = [...Object.entries(ROOTS).filter(([r]) => live.includes(r)), ...Object.entries(REFS).flatMap(([a, bs]) => bs.map((b) => [a, b] as [string, string]))];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: nima keraksiz?</div>
      <div className="space-y-3 p-4 pb-2">
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={algo === "trace"} onClick={() => { setAlgo("trace"); setStep(0); }} className={chip(algo === "trace")}>Belgilash (GC)</button>
          <button type="button" aria-pressed={algo === "count"} onClick={() => { setAlgo("count"); setStep(0); }} className={chip(algo === "count")}>Havola sanog&apos;i</button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500">O&apos;zgaruvchini unutish:</span>
          {Object.keys(ROOTS).map((r) => (
            <button key={r} type="button" aria-pressed={!live.includes(r)} onClick={() => { setLive(Object.keys(ROOTS).filter((x) => (x === r ? !live.includes(x) : live.includes(x)))); setStep(0); }} className={cn("rounded-lg border px-2.5 py-1 font-mono text-xs transition", live.includes(r) ? "border-white/10 text-zinc-300 hover:border-white/30" : "border-rose-400/50 bg-rose-400/10 text-rose-200 line-through")}>{LABEL[r]}</button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 340 296" className="mx-auto block w-full max-w-lg px-2" role="img" aria-label="Ildizlar va obyektlar orasidagi havolalar">
        <defs>
          <marker id="mark-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" className="fill-zinc-500" /></marker>
        </defs>
        {edges.map(([a, b]) => {
          const [x1, y1] = POS[a];
          const [x2, y2] = POS[b];
          const back = x2 < x1;
          const faded = now.tone[a] === "freed";
          return <path key={a + b} d={back ? `M${x1 - 20} ${y1 + 13} Q${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2 + 18} ${x2 + 40} ${y2 + 6}` : `M${x1 + 36} ${y1} L${x2 - 40} ${y2}`} fill="none" markerEnd="url(#mark-arrow)" className={cn("stroke-zinc-500 transition-opacity", faded && "opacity-15")} strokeWidth={1.2} />;
        })}
        {Object.keys(ROOTS).map((r) => (
          <g key={r} className={cn("transition-opacity", !live.includes(r) && "opacity-30")}>
            <rect x={POS[r][0] - 36} y={POS[r][1] - 13} width={72} height={26} rx={13} className="fill-sky-400/15 stroke-sky-400/70" />
            <text x={POS[r][0]} y={POS[r][1] + 4} textAnchor="middle" className="fill-sky-200 font-mono text-[11px]">{LABEL[r]}</text>
          </g>
        ))}
        {Object.keys(REFS).map((n) => {
          const [x, y] = POS[n];
          const t = now.tone[n];
          return (
            <motion.g key={n} initial={false} animate={{ opacity: t === "freed" ? 0.35 : 1 }} transition={{ duration: reduce ? 0 : 0.3 }}>
              <rect x={x - 40} y={y - 14} width={80} height={28} rx={7} strokeDasharray={t === "freed" ? "4 3" : undefined} className={cn("transition-colors", BOX[t])} strokeWidth={1.4} />
              <text x={x} y={y + 4} textAnchor="middle" className="fill-zinc-100 text-[12px]">{n}</text>
              {algo === "count" && t !== "freed" && (
                <g>
                  <circle cx={x + 38} cy={y - 13} r={8.5} className="fill-zinc-950 stroke-zinc-500" />
                  <text x={x + 38} y={y - 9} textAnchor="middle" className="fill-zinc-100 text-[11px] font-bold">{now.count[n]}</text>
                </g>
              )}
            </motion.g>
          );
        })}
      </svg>
      <div className="flex items-center gap-3 px-4 py-3 text-sm">
        <button type="button" onClick={() => setStep(done ? 0 : step + 1)} className="rounded-lg bg-brand px-3 py-1.5 font-semibold text-black transition hover:opacity-90">{done ? "Boshidan" : "Keyingi qadam"}</button>
        <span className="text-xs text-zinc-500">{step + 1} / {snaps.length}</span>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{now.note}</div>
    </div>
  );
}
