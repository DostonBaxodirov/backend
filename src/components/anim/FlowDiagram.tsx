"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type FlowNode = { id: string; label: string; icon?: string; /** markaz, 0–100 */ x: number; /** markaz, 0–100 */ y: number };
export type FlowStep = { from: string; to: string; /** paket ustidagi qisqa yozuv */ label?: string; /** pastdagi izoh */ note: string; kind?: "ok" | "error" };

const W = 720;
const NW = 124;
const NH = 58;

/**
 * GIF kabi aylanib turadigan sxema: komponentlar orasida so'rov/ma'lumot "paketi" yuradi.
 * Masalan: Client → Load balancer → API → Redis → PostgreSQL.
 */
export function FlowDiagram({ nodes, steps, title, height = 280, interval = 2200 }: { nodes: FlowNode[]; steps: FlowStep[]; title: string; height?: number; interval?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [i, setI] = useState(0);
  const running = inView && !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setI((x) => (x + 1) % steps.length), interval);
    return () => clearTimeout(t);
  }, [running, i, steps.length, interval]);

  const at = (id: string) => {
    const n = nodes.find((x) => x.id === id);
    if (!n) throw new Error(`FlowDiagram: "${id}" tuguni topilmadi`);
    return { x: (n.x / 100) * W, y: (n.y / 100) * height };
  };
  const edges = [...new Map(steps.map((s) => [[s.from, s.to].sort().join("|"), s])).values()];
  const step = steps[i];
  const a = at(step.from);
  const b = at(step.to);
  // Paket tugun ustini yopmasligi uchun yo'lning ikki uchini tugun chetigacha qisqartiramiz.
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const cut = Math.min(0.45, Math.min((NW / 2 + 12) / Math.abs(dx || 1e-6), (NH / 2 + 12) / Math.abs(dy || 1e-6)));
  const p0 = { x: a.x + dx * cut, y: a.y + dy * cut };
  const p1 = { x: b.x - dx * cut, y: b.y - dy * cut };
  // Telefonda sxema ekranga sig'maydi: ko'rinish joriy qadam ortidan suriladi.
  const mid = (a.x + b.x) / 2 / W;
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ left: mid * el.scrollWidth - el.clientWidth / 2, behavior: reduce ? "instant" : "smooth" });
  }, [mid, reduce]);
  const color = step.kind === "error" ? "#f87171" : "var(--color-brand)";

  return (
    <div ref={ref} className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-sm font-semibold text-zinc-200">{title}</span>
        {!reduce && (
          <button type="button" aria-label={paused ? "Ijro etish" : "To'xtatish"} onClick={() => setPaused((p) => !p)} className="rounded-md p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white">
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        )}
      </div>
      <div ref={scroller} className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${height}`} className="w-full min-w-[560px]" role="img" aria-label={title}>
          {edges.map((e) => {
            const p = at(e.from);
            const q = at(e.to);
            return <line key={`${e.from}-${e.to}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="rgb(255 255 255 / 0.16)" strokeWidth={2} strokeDasharray="5 6" />;
          })}
          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeOpacity={0.55} strokeWidth={2} />
          {nodes.map((n) => {
            const p = at(n.id);
            const on = n.id === step.from || n.id === step.to;
            return (
              <g key={n.id} transform={`translate(${p.x - NW / 2} ${p.y - NH / 2})`}>
                <rect width={NW} height={NH} rx={12} fill="#161b22" stroke={on ? color : "rgb(255 255 255 / 0.14)"} strokeWidth={on ? 2 : 1} />
                {n.icon && <text x={NW / 2} y={25} textAnchor="middle" fontSize={18}>{n.icon}</text>}
                <text x={NW / 2} y={n.icon ? 46 : 34} textAnchor="middle" fontSize={13} fontWeight={600} fill="#e4e4e7">{n.label}</text>
              </g>
            );
          })}
          <motion.g key={i} initial={reduce ? false : p0} animate={reduce ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : p1} transition={{ duration: (interval / 1000) * 0.65, ease: "easeInOut" }}>
            <circle r={8} fill={color} />
            {step.label && (
              <text y={-16} textAnchor="middle" fontSize={12} fontFamily="var(--font-mono)" fill="#fafafa" stroke="#0d1117" strokeWidth={4} paintOrder="stroke">{step.label}</text>
            )}
          </motion.g>
        </svg>
      </div>
      <div className="flex flex-col items-start gap-3 border-t sm:flex-row border-white/10 px-4 py-3">
        <div className="flex shrink-0 flex-wrap gap-1">
          {steps.map((s, k) => (
            <button key={k} type="button" aria-label={`Qadam ${k + 1}`} aria-current={k === i} onClick={() => { setI(k); setPaused(true); }}
              className={k === i ? "size-6 rounded-md bg-brand font-mono text-xs font-bold text-black" : "size-6 rounded-md bg-white/5 font-mono text-xs text-zinc-400 hover:bg-white/10"}>
              {k + 1}
            </button>
          ))}
        </div>
        <p className="min-h-12 text-sm leading-6 text-zinc-300">{step.kind === "error" && "❌ "}{step.note}</p>
      </div>
    </div>
  );
}
