"use client";

import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Where = "none" | "start" | "end";
type PairStep = { i: number; j: number; hit: boolean };
type SeenStep = { i: number; hit: boolean };

const BASE = [1042, 1017, 1088, 1003, 1056, 1021, 1075, 1034];

function orders(where: Where): number[] {
  const ids = [...BASE];
  if (where === "start") ids[1] = ids[0];
  if (where === "end") ids[7] = ids[6];
  return ids;
}

function pairSteps(ids: number[]): PairStep[] {
  const out: PairStep[] = [];
  for (let i = 0; i < ids.length; i++)
    for (let j = i + 1; j < ids.length; j++) {
      out.push({ i, j, hit: ids[i] === ids[j] });
      if (ids[i] === ids[j]) return out;
    }
  return out;
}

function seenSteps(ids: number[]): SeenStep[] {
  const out: SeenStep[] = [];
  const was = new Set<number>();
  for (let i = 0; i < ids.length; i++) {
    out.push({ i, hit: was.has(ids[i]) });
    if (was.has(ids[i])) return out;
    was.add(ids[i]);
  }
  return out;
}
// sim:end

const CASES: { id: Where; label: string }[] = [
  { id: "none", label: "takror yo'q" },
  { id: "end", label: "takror oxirida" },
  { id: "start", label: "takror boshida" },
];

export function Duplicates() {
  const [where, setWhere] = useState<Where>("none");
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ids = orders(where);
  const pairs = pairSteps(ids);
  const seen = seenSteps(ids);
  const last = Math.max(pairs.length, seen.length);
  const pt = Math.min(t, pairs.length);
  const st = Math.min(t, seen.length);
  const p = pt > 0 ? pairs[pt - 1] : null;
  const s = st > 0 ? seen[st - 1] : null;
  const pDone = pt === pairs.length;
  const sDone = st === seen.length;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      setT((x) => Math.min(last, x + 1));
      if (t + 1 >= last) setPlaying(false);
    }, 550);
    return () => clearTimeout(id);
  }, [playing, t, last]);

  const pick = (w: Where) => { setWhere(w); setT(0); setPlaying(false); };
  const chip = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-xs transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const cell = "rounded-md border px-1 py-1.5 text-center font-mono text-xs transition-colors";

  let note = "Ikkala usul bir vaqtda, bir xil tezlikda yuradi. Ijro tugmasini bosing yoki qadamlab ko'ring.";
  if (t > 0 && !sDone && !pDone) note = `Juftlar: ${ids[p!.i]} va ${ids[p!.j]} solishtirildi. Eslab qolish: ${ids[s!.i]} ro'yxatda yo'q edi, yozib qo'yildi.`;
  if (sDone && !pDone) note = `Eslab qolish usuli ${seen.length} qadamda tugadi. Juftlar usuli hali ${ids[p!.i]} ni qolganlari bilan solishtiryapti.`;
  if (pDone && !sDone) note = "Juftlar usuli birinchi solishtirishdayoq topdi: bu uning eng yaxshi holati. Unga tayanib bo'lmaydi.";
  if (t >= last) {
    note = where === "none"
      ? "Takror yo'q — eng yomon holat: hamma juftni ko'rish shart. 8 ta buyurtmada 28 ga 8. 1000 tada 499 500 ga 1000 bo'ladi."
      : where === "end"
        ? "Takror bor, lekin eng oxirida. Juftlar usuli bitta ham qadam yutmadi: topish vaqti omadga bog'liq."
        : "Takror boshida bo'lsa, ikkalasi ham darrov topadi. Juftlar hatto bir qadam oldinda. Shuning uchun \"menda tez ishladi\" hech narsani isbotlamaydi.";
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Takror buyurtmani topish: ikki usul poygasi</div>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {CASES.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === where} onClick={() => pick(c.id)} className={chip(c.id === where)}>{c.label}</button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/30 p-3">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold text-zinc-100">Har juftni solishtirish</span>
              <span className="font-mono text-xs text-zinc-400">qadam: <strong className={pDone ? "text-emerald-300" : "text-zinc-100"}>{pt}</strong></span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {ids.map((id, k) => (
                <div key={k} className={cn(cell, p && (k === p.i || k === p.j) ? (p.hit ? "border-red-400 bg-red-400/20 text-red-100" : "border-amber-400 bg-amber-400/15 text-amber-100") : p && k < p.i ? "border-white/5 text-zinc-600" : "border-white/10 text-zinc-300")}>{id}</div>
              ))}
            </div>
            <div className="mt-3 text-xs text-zinc-500">Qo&apos;shimcha xotira: yo&apos;q</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/30 p-3">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold text-zinc-100">Eslab qolish</span>
              <span className="font-mono text-xs text-zinc-400">qadam: <strong className={sDone ? "text-emerald-300" : "text-zinc-100"}>{st}</strong></span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {ids.map((id, k) => (
                <div key={k} className={cn(cell, s && k === s.i ? (s.hit ? "border-red-400 bg-red-400/20 text-red-100" : "border-sky-400 bg-sky-400/15 text-sky-100") : s && k < s.i ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" : "border-white/10 text-zinc-300")}>{id}</div>
              ))}
            </div>
            <div className="mt-3 text-xs text-zinc-500">Qo&apos;shimcha xotira: {seen.slice(0, st).filter((x) => !x.hit).length} ta raqam</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => { if (t >= last) setT(0); setPlaying(!playing); }} className="flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-black hover:brightness-110">
            {playing ? <Pause size={14} /> : <Play size={14} />}{playing ? "To'xtatish" : "Ijro"}
          </button>
          <button type="button" disabled={t >= last} onClick={() => { setPlaying(false); setT(t + 1); }} className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-white/30 disabled:opacity-40"><SkipForward size={14} />Qadam</button>
          <button type="button" aria-label="Boshidan boshlash" onClick={() => { setT(0); setPlaying(false); }} className="rounded-lg border border-white/10 p-2 text-zinc-300 hover:border-white/30"><RotateCcw size={14} /></button>
        </div>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{note}</div>
    </div>
  );
}
