"use client";

import { motion } from "motion/react";
import { type PointerEvent, type ReactNode, useState } from "react";

// dataviz palitrasi (dark), tartib o'zgartirilmaydi; 4 tadan ko'p seriya — grafikni bo'ling.
const SERIES = ["#338ced", "#e76624", "#00a888", "#d28e05"];
const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 }).replace(/,/g, " ");

/** `source` majburiy: o'lchov sharoiti yoki "taxminiy raqamlar" — o'quvchi raqam qayerdanligini bilsin. */
function Frame({ title, source, children }: { title: string; source: string; children: ReactNode }) {
  return (
    <figure className="my-6 rounded-2xl border border-white/10 bg-[#0d1117] p-5">
      <div className="mb-4 text-sm font-semibold text-zinc-200">{title}</div>
      {children}
      <figcaption className="mt-4 text-xs text-zinc-500">{source}</figcaption>
    </figure>
  );
}

/** Kattaliklarni solishtirish: bitta seriya, gorizontal ustunlar. */
export function BarChart({ title, source, unit = "", data }: { title: string; source: string; unit?: string; data: { label: string; value: number; hint?: string }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <Frame title={title} source={source}>
      <ul className="space-y-3">
        {data.map((d) => (
          <li key={d.label} title={d.hint} className="grid grid-cols-[7rem_1fr] items-center gap-3 sm:grid-cols-[minmax(6rem,11rem)_1fr] text-sm">
            <span className="text-right text-zinc-300">{d.label}</span>
            <span className="flex items-center gap-2">
              <span className="flex-1">
                <motion.span className="block h-4 min-w-0.5 rounded-r" style={{ background: SERIES[0] }} initial={{ width: 0 }} whileInView={{ width: `${(d.value / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.7, ease: "easeOut" }} />
              </span>
              <span className="w-16 shrink-0 tabular-nums sm:w-24 text-zinc-200">{fmt(d.value)} {unit}</span>
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const W = 640;
const H = 260;
const M = { l: 72, r: 42, t: 14, b: 32 };
// SVG telefonda ~2 barobar kichrayadi, shuning uchun u yerda yozuv kattaroq.
const TICK = "text-[21px] sm:text-[12px]";
const axis = (n: number) => (n >= 10_000 ? n.toLocaleString("en-US", { notation: "compact" }) : fmt(n));

/** Trend / o'sish: 1–4 seriya, bitta Y o'qi, kursor bilan qiymatlar. */
export function LineChart({ title, source, unit = "", x, xLabel, series }: { title: string; source: string; unit?: string; x: (string | number)[]; xLabel?: string; series: { name: string; values: number[] }[] }) {
  if (series.length > SERIES.length) throw new Error("LineChart: ko'pi bilan 4 ta seriya");
  const [hover, setHover] = useState<number | null>(null);
  const raw = Math.max(...series.flatMap((s) => s.values)) || 1;
  const mag = 10 ** Math.floor(Math.log10(raw / 4));
  const tick = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((k) => k * 5 >= raw)!;
  const rows = Math.ceil(raw / tick);
  const max = tick * rows;
  // Sonli X o'qi haqiqiy masofada chiziladi, aks holda chiziq shakli yolg'on bo'ladi. Matnli X — teng oraliqda.
  const nums = x.every((v) => typeof v === "number") ? (x as number[]) : x.map((_, i) => i);
  const x0 = nums[0];
  const span = nums[nums.length - 1] - x0 || 1;
  const px = (i: number) => M.l + ((nums[i] - x0) / span) * (W - M.l - M.r);
  const py = (v: number) => H - M.b - (v / max) * (H - M.t - M.b);
  const every = Math.ceil(x.length / 8);
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * W;
    setHover(nums.reduce((best, _, i) => (Math.abs(px(i) - vx) < Math.abs(px(best) - vx) ? i : best), 0));
  };

  return (
    <Frame title={title} source={source}>
      {series.length > 1 && (
        <div className="mb-3 flex flex-wrap gap-4 text-xs text-zinc-300">
          {series.map((s, k) => <span key={s.name} className="flex items-center gap-1.5"><i className="h-0.5 w-4 rounded" style={{ background: SERIES[k] }} />{s.name}</span>)}
        </div>
      )}
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full touch-pan-y" role="img" aria-label={title} onPointerMove={move} onPointerLeave={() => setHover(null)}>
          {Array.from({ length: rows + 1 }, (_, k) => (
            <g key={k}>
              <line x1={M.l} x2={W - M.r} y1={py(k * tick)} y2={py(k * tick)} stroke="rgb(255 255 255 / 0.08)" />
              <text x={M.l - 8} y={py(k * tick) + 4} textAnchor="end" className={TICK} fill="#a1a1aa">{axis(k * tick)}</text>
            </g>
          ))}
          {x.map((l, i) => i % every === 0 && <text key={i} x={px(i)} y={H - 8} textAnchor="middle" className={TICK} fill="#a1a1aa">{l}</text>)}
          {hover !== null && <line x1={px(hover)} x2={px(hover)} y1={M.t} y2={H - M.b} stroke="rgb(255 255 255 / 0.3)" />}
          {series.map((s, k) => (
            <g key={s.name}>
              <motion.path d={s.values.map((v, i) => `${i ? "L" : "M"}${px(i)} ${py(v)}`).join("")} fill="none" stroke={SERIES[k]} strokeWidth={2} strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.1 }} />
              {hover !== null && <circle cx={px(hover)} cy={py(s.values[hover])} r={4.5} fill={SERIES[k]} stroke="#0d1117" strokeWidth={2} />}
            </g>
          ))}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute top-0 rounded-lg border border-white/15 bg-[#161b22] px-3 py-2 text-xs shadow-xl" style={hover < x.length / 2 ? { right: 8 } : { left: `${(M.l / W) * 100 + 1}%` }}>
            <div className="mb-1 text-zinc-400">{xLabel ? `${xLabel}: ` : ""}{x[hover]}</div>
            {series.map((s, k) => <div key={s.name} className="flex items-center gap-2 text-zinc-200"><i className="size-2 rounded-full" style={{ background: SERIES[k] }} />{s.name}<b className="ml-auto pl-3 tabular-nums">{fmt(s.values[hover])} {unit}</b></div>)}
          </div>
        )}
      </div>
      {xLabel && <div className="mt-1 text-center text-xs text-zinc-500">{xLabel}{unit && ` · Y: ${unit}`}</div>}
      <details className="mt-3 text-xs text-zinc-400">
        <summary className="cursor-pointer hover:text-zinc-200">Jadval ko&apos;rinishi</summary>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-left tabular-nums">
            <thead><tr><th className="py-1 pr-4">{xLabel ?? ""}</th>{series.map((s) => <th key={s.name} className="py-1 pr-4">{s.name}</th>)}</tr></thead>
            <tbody>{x.map((l, i) => <tr key={i} className="border-t border-white/5"><td className="py-1 pr-4">{l}</td>{series.map((s) => <td key={s.name} className="py-1 pr-4">{fmt(s.values[i])}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </Frame>
  );
}
