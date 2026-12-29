"use client";

import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Row = { label: number; cells: number[] };
type Pattern = { id: string; name: string; code: string; rows: (n: number) => Row[]; formula: string; order: string; note: string };

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from) }, (_, k) => from + k);
const powers = (n: number) => range(0, Math.floor(Math.log2(n)) + 1).map((k) => 2 ** k);

// Voqealar vaqti: ular orasidagi farq takrorlanib turadi
const GAPS = [1, 2, 1, 3, 1, 2, 4, 1];
const times = (n: number) => range(0, n).reduce<number[]>((all, k) => [...all, (all.at(-1) ?? 0) + GAPS[k % GAPS.length]], []);

function windowRows(n: number): Row[] {
  const t = times(n);
  let left = 0;
  return range(0, n).map((right) => {
    const cells: number[] = [];
    while (t[right] - t[left] > 5) cells.push(left++);
    return { label: right, cells };
  });
}

const PATTERNS: Pattern[] = [
  { id: "square", name: "To'liq", code: "for i := 0; i < n; i++ {\n  for j := 0; j < n; j++ {", rows: (n) => range(0, n).map((i) => ({ label: i, cells: range(0, n) })), formula: "n × n", order: "O(n²)", note: "Har qatorda n ta katak, qatorlar ham n ta. Ko'paytiramiz." },
  { id: "triangle", name: "Uchburchak", code: "for i := 0; i < n; i++ {\n  for j := i + 1; j < n; j++ {", rows: (n) => range(0, n).map((i) => ({ label: i, cells: range(i + 1, n) })), formula: "n(n − 1) / 2", order: "O(n²)", note: "Kvadratning yarmi. Yarim — bu doimiy ko'paytuvchi, u tashlanadi. n ikki barobar oshsa, baribir to'rt barobar ish." },
  { id: "harmonic", name: "Sakrab yurish", code: "for i := 1; i <= n; i++ {\n  for j := i; j <= n; j += i {", rows: (n) => range(1, n + 1).map((i) => ({ label: i, cells: range(1, Math.floor(n / i) + 1).map((k) => k * i - 1) })), formula: "n + n/2 + n/3 + …", order: "O(n log n)", note: "Birinchi qator to'la, keyingilari tez siyraklashadi. Ikkita sikl bor, lekin kvadratdan juda uzoq." },
  { id: "logTimes", name: "Kam qator", code: "for i := 1; i <= n; i *= 2 {\n  for j := 0; j < n; j++ {", rows: (n) => powers(n).map((i) => ({ label: i, cells: range(0, n) })), formula: "n × (log₂n + 1)", order: "O(n log n)", note: "Qatorlar to'la, lekin ular n ta emas: i har safar ikki barobar o'sadi, shuning uchun atigi log n ta qator." },
  { id: "geometric", name: "Ikkilanib o'sish", code: "for i := 1; i <= n; i *= 2 {\n  for j := 0; j < i; j++ {", rows: (n) => powers(n).map((i) => ({ label: i, cells: range(0, i) })), formula: "1 + 2 + 4 + … + n = 2n − 1", order: "O(n)", note: "Oxirgi qator o'zidan oldingi hammasidan uzun. Yig'indi 2n dan oshmaydi. Bu yerda n log n deyish — eng ko'p uchraydigan xato." },
  { id: "window", name: "Ikki ko'rsatkich", code: "for right := range t {\n  for t[right]-t[left] > 5 { left++ ", rows: windowRows, formula: "left ko'pi bilan n marta suriladi", order: "O(n)", note: "Ustunlarga qarang: har ustunda ko'pi bilan bitta katak. left orqaga qaytmaydi, shuning uchun hamma qatorlarda jami n martadan ko'p surilmaydi." },
];

const total = (p: Pattern, n: number) => p.rows(n).reduce((s, r) => s + r.cells.length, 0);
// sim:end

export function Loops() {
  const [id, setId] = useState("square");
  const [n, setN] = useState(16);
  const [shown, setShown] = useState<number | null>(null); // null — hammasi ko'rinadi
  const p = PATTERNS.find((x) => x.id === id)!;
  const rows = p.rows(n);
  const visible = shown ?? rows.length;
  const a = total(p, n);
  const b = total(p, n * 2);

  useEffect(() => {
    if (shown === null) return;
    const t = setTimeout(() => setShown(shown + 1 >= rows.length ? null : shown + 1), 170);
    return () => clearTimeout(t);
  }, [shown, rows.length]);

  const chip = (on: boolean) => cn("rounded-lg border px-2.5 py-1.5 text-xs transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const done = rows.slice(0, visible).reduce((s, r) => s + r.cells.length, 0);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Ichma-ich sikl rasmi: har katak — ichki qatorning bitta bajarilishi</div>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {PATTERNS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => { setId(x.id); setShown(null); }} className={chip(x.id === id)}>{x.name}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-zinc-500">n:</span>
          {[8, 16].map((v) => (
            <button key={v} type="button" aria-pressed={v === n} onClick={() => { setN(v); setShown(null); }} className={cn(chip(v === n), "font-mono")}>{v}</button>
          ))}
          <button type="button" onClick={() => setShown(0)} className="ml-2 flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-black hover:brightness-110"><Play size={14} />Ijro</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_17.5rem]">
          <div className="min-w-0 max-w-md space-y-0.5" role="img" aria-label={`${p.name}: n = ${n} da ${a} qadam`}>
            {rows.map((r, k) => (
              <div key={r.label} className="flex items-center gap-1.5">
                <span className="w-5 shrink-0 text-right font-mono text-[10px] text-zinc-500">{r.label}</span>
                <div className="grid min-w-0 flex-1 gap-0.5" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
                  {range(0, n).map((c) => (
                    <span key={c} className={cn("h-3 rounded-[2px] transition-colors", k < visible && r.cells.includes(c) ? "bg-emerald-400" : "bg-white/[0.05]")} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="min-w-0 space-y-3">
            <pre className="overflow-x-auto rounded-lg border border-white/10 bg-black/30 p-2.5 font-mono text-[11px] leading-5 text-zinc-300">{p.code}</pre>
            <div className="text-sm text-zinc-300">Qadamlar: <strong className="font-mono text-zinc-100">{done}</strong></div>
            <div className="font-mono text-xs leading-6 text-zinc-400">
              <div>n = {n}: {a}</div>
              <div>n = {n * 2}: {b} <span className="text-amber-300">×{(b / a).toFixed(1).replace(".", ",")}</span></div>
              <div className="text-zinc-300">{p.formula}</div>
            </div>
            <div className="inline-block rounded-lg bg-brand/15 px-2.5 py-1 font-mono text-sm font-semibold text-brand">{p.order}</div>
          </div>
        </div>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{p.note}</div>
    </div>
  );
}
