"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Node = { op: string; val: number; l?: Node; r?: Node };
type Instr = { op: string; arg?: number };
type Snap = { pc: number; stack: number[]; note: string };

const PREC: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2 };
const NAME: Record<string, string> = { num: "PUSH", var: "LOAD", "+": "ADD", "-": "SUB", "*": "MUL", "/": "DIV", max: "MAX" };

const tokens = (src: string) => src.match(/\d+|[a-z]+|[-+*/(),]/g) ?? [];

function parse(src: string): Node {
  const toks = tokens(src);
  const expr = (least: number): Node => {
    let left = atom();
    while ((PREC[toks[0] ?? ""] ?? 0) > least) {
      const op = toks.shift()!;
      left = { op, val: 0, l: left, r: expr(PREC[op]) };
    }
    return left;
  };
  const atom = (): Node => {
    const t = toks.shift()!;
    if (t === "(" || t === "max") {
      if (t === "max") toks.shift();
      const l = expr(0);
      const close = toks.shift();
      if (close === ")") return l;
      const r = expr(0);
      toks.shift();
      return { op: t, val: 0, l, r };
    }
    return t === "km" ? { op: "var", val: 0 } : { op: "num", val: Number(t) };
  };
  return expr(0);
}

/** Chap, o'ng, keyin o'zi: buyruqlar tartibi ham, daraxt tugunlarining raqami ham shu. */
const postorder = (n: Node): Node[] => [...(n.l ? postorder(n.l) : []), ...(n.r ? postorder(n.r) : []), n];

const compile = (n: Node): Instr[] => postorder(n).map((x) => ({ op: NAME[x.op], arg: x.l ? undefined : x.val }));

const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");

function run(code: Instr[], km: number): Snap[] {
  const out: Snap[] = [{ pc: -1, stack: [], note: "Stek bo'sh. Virtual mashina birinchi buyruqdan boshlaydi." }];
  const stack: number[] = [];
  code.forEach(({ op, arg }, pc) => {
    let note: string;
    if (op === "PUSH") {
      stack.push(arg!);
      note = `${fmt(arg!)} stekka qo'yildi.`;
    } else if (op === "LOAD") {
      stack.push(km);
      note = `0-o'zgaruvchi (km) o'qildi: ${km} stekka qo'yildi.`;
    } else {
      const r = stack.pop()!;
      const l = stack.pop()!;
      const v = op === "ADD" ? l + r : op === "SUB" ? l - r : op === "MUL" ? l * r : op === "DIV" ? Math.trunc(l / r) : Math.max(l, r);
      stack.push(v);
      note = `Stekdan ikkitasi olindi (${fmt(l)} va ${fmt(r)}), natija ${fmt(v)} qaytarib qo'yildi.`;
    }
    out.push({ pc, stack: [...stack], note });
  });
  return out;
}
// sim:end

/** native — Go kompilyatori shu formuladan chiqargan mashina buyruqlari soni (RET'siz). */
const FORMULAS = [
  { src: "25000 + km * 3000", native: 2 },
  { src: "25000 + max(km - 5, 0) * 3000", native: 6 },
  { src: "(25000 + km * 3000) * 9 / 10", native: 11 },
];

type Spot = { x: number; y: number; id: number; text: string; to: [number, number][] };

/** x — chapdan o'ngga tartib (inorder), y — chuqurlik. */
function layout(root: Node): Spot[] {
  const spots: Spot[] = [];
  let col = 0;
  let id = 0;
  const walk = (n: Node, depth: number): Spot => {
    const l = n.l && walk(n.l, depth + 1);
    const x = 24 + col++ * 37;
    const r = n.r && walk(n.r, depth + 1);
    const spot: Spot = { x, y: 20 + depth * 40, id: 0, text: n.op === "num" ? String(n.val) : n.op === "var" ? "km" : n.op, to: [l, r].flatMap((s) => (s ? [[s.x, s.y] as [number, number]] : [])) };
    spots.push(spot);
    return spot;
  };
  walk(root, 0);
  for (const s of spots) s.id = id++;
  return spots;
}

export function Vm() {
  const reduce = useReducedMotion();
  const [pick, setPick] = useState(0);
  const [km, setKm] = useState(8);
  const [step, setStep] = useState(0);
  const { src, native } = FORMULAS[pick];
  const tree = parse(src);
  const code = compile(tree);
  const snaps = run(code, km);
  const now = snaps[step];
  const done = step === snaps.length - 1;
  const spots = layout(tree);
  const width = Math.max(...spots.map((s) => s.x)) + 24;
  const height = Math.max(...spots.map((s) => s.y)) + 20;
  const chip = (on: boolean) => cn("rounded-lg border px-2.5 py-1.5 font-mono text-xs transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const label = "mb-1.5 text-[11px] uppercase tracking-wider text-zinc-500";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: matndan natijagacha</div>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap gap-2">
          {FORMULAS.map((f, i) => (
            <button key={f.src} type="button" aria-pressed={i === pick} onClick={() => { setPick(i); setStep(0); }} className={chip(i === pick)}>{f.src}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500">km:</span>
          {[3, 8, 20].map((v) => (
            <button key={v} type="button" aria-pressed={v === km} onClick={() => { setKm(v); setStep(0); }} className={chip(v === km)}>{v}</button>
          ))}
        </div>
        <div>
          <div className={label}>1. Leksemalar</div>
          <div className="flex flex-wrap gap-1.5">
            {tokens(src).map((t, i) => (
              <span key={i} className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-xs text-zinc-200">{t}</span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[3fr_2fr]">
          <div>
            <div className={label}>2. Daraxt (AST)</div>
            <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto block w-full" style={{ maxWidth: width * 1.15 }} role="img" aria-label={`${src} formulasining daraxti`}>
              {spots.flatMap((s) => s.to.map(([x, y]) => <line key={`${s.id}-${x}`} x1={s.x} y1={s.y} x2={x} y2={y} className="stroke-zinc-600" strokeWidth={1.2} />))}
              {spots.map((s) => {
                const active = s.id === now.pc;
                const seen = s.id < now.pc;
                return (
                  <g key={s.id}>
                    <rect x={s.x - 20} y={s.y - 12} width={40} height={24} rx={7} strokeWidth={1.4} className={cn("transition-colors", active ? "fill-brand stroke-brand" : seen ? "fill-emerald-950 stroke-emerald-500/70" : "fill-zinc-900 stroke-zinc-500")} />
                    <text x={s.x} y={s.y + 4} textAnchor="middle" className={cn("font-mono text-[11px]", active ? "fill-black font-bold" : "fill-zinc-100")}>{s.text}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className={label}>3. Bytecode</div>
              <div role="list" className="font-mono text-xs leading-6">
                {code.map((c, i) => (
                  <div key={i} role="listitem" aria-current={i === now.pc ? "step" : undefined} className={cn("rounded px-1.5 whitespace-nowrap transition-colors", i === now.pc ? "bg-brand font-bold text-black" : i < now.pc ? "text-emerald-300/80" : "text-zinc-300")}>
                    <span className="mr-2 opacity-50">{i}</span>{c.op}{c.arg !== undefined && ` ${c.arg}`}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col">
              <div className={label}>Stek</div>
              <div role="list" aria-label="Stekdagi qiymatlar, tepasi yuqorida" className="flex min-h-36 flex-1 flex-col justify-end gap-1 border-b-2 border-zinc-600 pb-1">
                {now.stack.map((v, i) => ({ v, i })).reverse().map(({ v, i }) => (
                  <motion.div key={`${i}-${v}`} role="listitem" initial={reduce ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="rounded border border-sky-400/50 bg-sky-400/10 py-1 text-center font-mono text-xs text-sky-100">{fmt(v)}</motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 px-4 pb-3 text-sm">
        <button type="button" onClick={() => setStep(done ? 0 : step + 1)} className="rounded-lg bg-brand px-3 py-1.5 font-semibold text-black transition hover:opacity-90">{done ? "Boshidan" : "Keyingi qadam"}</button>
        <span className="text-xs text-zinc-500">{step} / {code.length} buyruq</span>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">
        {now.note}
        {done && <> Stekda bitta son qoldi: <strong className="text-zinc-100">{fmt(now.stack[0])} so&apos;m</strong>. VM {code.length} ta buyruqni birma-bir o&apos;qidi va tanladi. Go kompilyatori shu formuladan {native} ta mashina buyrug&apos;i chiqaradi.</>}
      </div>
    </div>
  );
}
