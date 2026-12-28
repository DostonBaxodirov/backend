"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const CORES = [1, 2, 4];
const TASKS = 8;
const SLICE = 2;
const KINDS = {
  io: { label: "🌐 Kutish ko'p", hint: "Har so'rov: ozgina hisob, bazani kutish, yana ozgina hisob.", cpu: [1, 1], wait: 10 },
  cpu: { label: "🧮 Hisob ko'p", hint: "Har so'rov protsessorni to'xtovsiz ishlatadi, masalan rasm kichraytiradi.", cpu: [6], wait: 0 },
} as const;
type Kind = keyof typeof KINDS;
type Seg = { at: number; len: number; type: "cpu" | "wait" | "ready" };

/** Go scheduler'ining soddalashtirilgan modeli: navbat, vaqt bo'lagi va kutishda yadroni bo'shatish. */
function simulate(kind: Kind, cores: number) {
  const k = KINDS[kind];
  const tasks = Array.from({ length: TASKS }, () => ({ phase: 0, left: k.cpu[0] as number, wake: -1, done: false, segs: [] as Seg[] }));
  const ready = tasks.map((_, i) => i);
  const running: { id: number; used: number }[] = [];
  let t = 0;
  const mark = (id: number, type: Seg["type"]) => {
    const last = tasks[id].segs.at(-1);
    if (last && last.type === type && last.at + last.len === t) last.len++;
    else tasks[id].segs.push({ at: t, len: 1, type });
  };
  while (tasks.some((x) => !x.done) && t < 200) {
    tasks.forEach((x, id) => { if (x.wake === t) { x.wake = -1; ready.push(id); } });
    while (running.length < cores && ready.length) running.push({ id: ready.shift()!, used: 0 });
    const on = new Set(running.map((r) => r.id));
    tasks.forEach((x, id) => { if (!x.done) mark(id, on.has(id) ? "cpu" : x.wake > t ? "wait" : "ready"); });
    t++;
    for (const r of [...running]) {
      const x = tasks[r.id];
      x.left--;
      r.used++;
      if (x.left === 0) {
        running.splice(running.indexOf(r), 1);
        x.phase++;
        if (x.phase < k.cpu.length) { x.left = k.cpu[x.phase]; x.wake = t + k.wait; } else x.done = true;
      } else if (r.used === SLICE) {
        running.splice(running.indexOf(r), 1);
        ready.push(r.id);
      }
    }
  }
  return { tasks, total: t };
}

/** 8 ta goroutine bir nechta yadroda qanday bo'lishib ishlashini ko'rsatadi. */
export function Goroutines() {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState<Kind>("io");
  const [cores, setCores] = useState(1);
  const { tasks, total } = simulate(kind, cores);
  const one = simulate(kind, 1).total;
  const alone = KINDS[kind].cpu.reduce((s: number, x) => s + x, 0) + KINDS[kind].wait;
  const btn = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");
  const color = { cpu: "bg-brand", wait: "bg-sky-500/50", ready: "bg-amber-500/40" };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: 8 ta goroutine, bir nechta yadro</div>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Ish turi</div>
          <div className="flex flex-wrap gap-2">{(Object.keys(KINDS) as Kind[]).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)} className={btn(k === kind)}>{KINDS[k].label}</button>)}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Yadrolar soni</div>
          <div className="flex flex-wrap gap-2">{CORES.map((c) => <button key={c} type="button" aria-pressed={c === cores} onClick={() => setCores(c)} className={btn(c === cores)}>{c}</button>)}</div>
        </div>
        <p className="text-xs text-zinc-500 sm:col-span-2">{KINDS[kind].hint}</p>
      </div>
      <div role="list" className="space-y-1.5 px-4 pb-3">
        {tasks.map((x, i) => (
          <div role="listitem" key={i} className="grid grid-cols-[2rem_1fr] items-center gap-2">
            <span className="font-mono text-xs text-zinc-500">G{i + 1}</span>
            <span className="relative h-4 overflow-hidden rounded bg-white/[0.04]">
              {x.segs.map((s) => (
                <motion.span key={`${kind}-${cores}-${s.at}`} className={cn("absolute inset-y-0", color[s.type])} style={{ left: `${(s.at / one) * 100}%`, width: `${(s.len / one) * 100}%` }}
                  initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce ? 0 : (s.at / one) * 1.2, duration: 0.15 }} />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 px-4 pb-3 text-xs text-zinc-500">
        <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-brand" />yadroda ishlayapti</span>
        <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-sky-500/50" />javob kutyapti, yadro bo&apos;sh</span>
        <span><i className="mr-1.5 inline-block size-2.5 rounded-sm bg-amber-500/40" />navbatda</span>
      </div>
      <div role="status" className="min-h-16 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
        <b className="text-white">Jami {total} birlik vaqt</b>, birma-bir bajarilsa {alone * TASKS} bo&apos;lardi.{" "}
        {kind === "io" ? "Bitta yadroda ham katta yutuq: biri kutayotganda boshqasi ishlaydi. Yadro qo'shish bunga nisbatan kam foyda beradi." : cores === 1 ? "Yutuq yo'q: bitta yadro bir paytda bitta hisobni qiladi, goroutine'lar faqat navbatlashadi." : `Vaqtni goroutine emas, yadrolar soni qisqartirdi: ${cores} barobar.`}
      </div>
    </div>
  );
}
