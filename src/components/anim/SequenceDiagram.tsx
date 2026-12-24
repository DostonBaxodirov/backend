"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

export type SeqMessage = { from: string; to: string; label: string; /** javob — uzuq chiziq */ reply?: boolean; error?: boolean };

const COL = 190;
const ROW = 46;
const TOP = 62;

/** Sequence diagramma: vaqt yuqoridan pastga, xabarlar birma-bir chiziladi (TCP, OAuth, Saga…). */
export function SequenceDiagram({ actors, messages, title }: { actors: string[]; messages: SeqMessage[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [run, setRun] = useState(0);
  const w = actors.length * COL;
  const h = TOP + messages.length * ROW + 24;
  const x = (a: string) => {
    const k = actors.indexOf(a);
    if (k < 0) throw new Error(`SequenceDiagram: "${a}" ishtirokchisi topilmadi`);
    return k * COL + COL / 2;
  };

  return (
    <div ref={ref} className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-sm font-semibold text-zinc-200">{title}</span>
        <button type="button" aria-label="Qayta ko'rsatish" onClick={() => setRun((r) => r + 1)} className="rounded-md p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"><RotateCcw size={15} /></button>
      </div>
      <div className="overflow-x-auto">
        <svg key={run} viewBox={`0 0 ${w} ${h}`} style={{ minWidth: Math.min(w, 560), maxWidth: w * 1.2 }} className="mx-auto w-full" role="img" aria-label={title}>
          {actors.map((a) => (
            <g key={a}>
              <line x1={x(a)} x2={x(a)} y1={44} y2={h - 8} stroke="rgb(255 255 255 / 0.14)" />
              <rect x={x(a) - 72} y={12} width={144} height={32} rx={8} fill="#161b22" stroke="rgb(255 255 255 / 0.18)" />
              <text x={x(a)} y={33} textAnchor="middle" fontSize={13} fontWeight={600} fill="#e4e4e7">{a}</text>
            </g>
          ))}
          {messages.map((m, i) => {
            const y = TOP + i * ROW + 24;
            const x1 = x(m.from);
            const self = m.from === m.to;
            const x2 = self ? x1 + 34 : x(m.to);
            const d = x2 > x1 ? 1 : -1;
            const c = m.error ? "#f87171" : m.reply ? "#a1a1aa" : "var(--color-brand)";
            const show = reduce ? false : { opacity: 0, x: -14 * d };
            return (
              <motion.g key={i} initial={show} animate={inView ? { opacity: 1, x: 0 } : undefined} transition={{ delay: i * 0.6, duration: 0.4 }}>
                <text x={self ? x1 + 42 : (x1 + x2) / 2} y={self ? y + 3 : y - 8} textAnchor={self ? "start" : "middle"} fontSize={12} fill="#d4d4d8" stroke="#0d1117" strokeWidth={4} paintOrder="stroke">{m.label}</text>
                {self ? (
                  <path d={`M${x1} ${y - 10} h28 v18 h-20`} fill="none" stroke={c} strokeWidth={2} />
                ) : (
                  <line x1={x1} y1={y} x2={x2 - 8 * d} y2={y} stroke={c} strokeWidth={2} strokeDasharray={m.reply ? "6 5" : undefined} />
                )}
                {self ? <path d={`M${x1 + 1} ${y + 8} l9 -5 v10 z`} fill={c} /> : <path d={`M${x2} ${y} l${-10 * d} -5 v10 z`} fill={c} />}
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
