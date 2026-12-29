"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
// T(n) = a · T(n/2) + n^d, n — ikkining darajasi, T(1) = 1
type Level = { nodes: number; size: number; work: number };

function levels(a: number, d: number, n: number): Level[] {
  const out: Level[] = [];
  for (let nodes = 1, size = n; size >= 1; nodes *= a, size /= 2) out.push({ nodes, size, work: nodes * size ** d });
  return out;
}

const sum = (ls: Level[]) => ls.reduce((s, l) => s + l.work, 0);
// sim:end

type Preset = { name: string; a: number; d: number; rule: string; order: string; note: string };

const PRESETS: Preset[] = [
  { name: "Ikkiga bo'lib qidirish", a: 1, d: 0, rule: "T(n) = T(n/2) + 1", order: "O(log n)", note: "Har qavatda bitta chaqiruv va bitta solishtirish. Ish — qavatlar soni, ya'ni log n." },
  { name: "Yarmini tashlash", a: 1, d: 1, rule: "T(n) = T(n/2) + n", order: "O(n)", note: "Ildiz og'ir: birinchi qavat n, qolgan hammasi birga ham n dan kam. O'rtadagi elementni topadigan quickselect o'rtacha shunday ishlaydi." },
  { name: "Merge sort", a: 2, d: 1, rule: "T(n) = 2T(n/2) + n", order: "O(n log n)", note: "Muvozanat: chaqiruvlar ko'payadi, lekin shuncha marta maydalashadi. Har qavatda aynan n ish, qavatlar log n ta." },
  { name: "Daraxtni aylanish", a: 2, d: 0, rule: "T(n) = 2T(n/2) + 1", order: "O(n)", note: "Barglar og'ir: oxirgi qavatda tugunlarning yarmidan ko'pi. Ichki ish kichik bo'lsa, barglar sonini sanash yetadi." },
  { name: "Uch shox", a: 3, d: 1, rule: "T(n) = 3T(n/2) + n", order: "O(n^1,58)", note: "Katta sonlarni ko'paytiradigan Karatsuba usuli. Shoxlar bo'linishdan tezroq ko'payadi, shuning uchun barglar yutadi: n^log₂3." },
  { name: "To'rt shox", a: 4, d: 1, rule: "T(n) = 4T(n/2) + n", order: "O(n²)", note: "Bitta shox qo'shildi va kvadratga qaytdik: n^log₂4 = n². Karatsuba aynan shu to'rtinchi ko'paytirishni yo'qotgani uchun mashhur." },
];

const spaced = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const N = 64;

export function RecursionTree() {
  const [i, setI] = useState(2);
  const p = PRESETS[i];
  const ls = levels(p.a, p.d, N);
  const max = Math.max(...ls.map((l) => l.work));
  const all = sum(ls);
  const ratio = sum(levels(p.a, p.d, N * 2)) / all;
  const heavy = p.a < 2 ** p.d ? "ildiz og'ir" : p.a === 2 ** p.d ? "qavatlar teng" : "barglar og'ir";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Rekursiya daraxti: ish qaysi qavatda to&apos;planadi? (n = {N})</div>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((x, k) => (
            <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={cn("rounded-lg border px-2.5 py-1.5 text-xs transition", k === i ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30")}>{x.name}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="font-mono text-zinc-100">{p.rule}</span>
          <span className="font-mono font-semibold text-brand">{p.order}</span>
          <span className="text-xs text-amber-300">{heavy}</span>
        </div>
        <div role="list" className="space-y-1.5">
          {ls.map((l, k) => (
            <div key={k} role="listitem" className="grid grid-cols-[5.5rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs">
              <span className="whitespace-nowrap font-mono text-zinc-400">{spaced(l.nodes)} × {l.size}</span>
              <div className="flex h-5 justify-center">
                <div
                  className="h-full rounded bg-sky-400/70 transition-[width] duration-500 motion-reduce:transition-none"
                  style={{
                    width: `${Math.max(0.8, (l.work / max) * 100)}%`,
                    // tugunlar orasidagi chiziqlar, ko'pi bilan 32 tagacha
                    backgroundImage: l.nodes > 1 && l.nodes <= 32 ? `repeating-linear-gradient(90deg, transparent 0 calc(${100 / l.nodes}% - 1px), #0d1117 calc(${100 / l.nodes}% - 1px) ${100 / l.nodes}%)` : undefined,
                  }}
                />
              </div>
              <span className="text-right font-mono text-zinc-200">{spaced(l.work)}</span>
            </div>
          ))}
        </div>
        <p className="text-xs leading-5 text-zinc-500">Chapda: chaqiruvlar soni × masala hajmi. O&apos;ngda: shu qavatdagi jami ish.</p>
        <div className="font-mono text-xs text-zinc-400">Jami: <strong className="text-zinc-100">{spaced(all)}</strong> · n ikki barobar oshsa: <span className="text-amber-300">×{ratio.toFixed(2).replace(".", ",")}</span></div>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{p.note}</div>
    </div>
  );
}
