"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Instr =
  | { op: "char"; name: string; test: (c: string) => boolean; at: [number, number]; next: number }
  | { op: "alt"; first: number; second: number }
  | { op: "begin" | "end"; at: [number, number]; next: number }
  | { op: "match" };
type Snap = { at: [number, number]; start: number; pos: number; ok: boolean; saved: number[]; tests: number; note: string; found?: [number, number] };

const lit = (c: string) => (x: string) => x === c;
const word = (x: string) => /[A-Za-z0-9_]/.test(x);

/** Buyruqlar Go'ning regexp/syntax paketi chiqargan dasturdan olingan (qavsni eslab qolish buyruqlarisiz). */
const PROGRAMS: Record<string, Instr[]> = {
  "<.+>": [
    { op: "char", name: "<", test: lit("<"), at: [0, 1], next: 1 },
    { op: "char", name: ".", test: () => true, at: [1, 3], next: 2 },
    { op: "alt", first: 1, second: 3 },
    { op: "char", name: ">", test: lit(">"), at: [3, 4], next: 4 },
    { op: "match" },
  ],
  "<.+?>": [
    { op: "char", name: "<", test: lit("<"), at: [0, 1], next: 1 },
    { op: "char", name: ".", test: () => true, at: [1, 4], next: 2 },
    { op: "alt", first: 3, second: 1 },
    { op: "char", name: ">", test: lit(">"), at: [4, 5], next: 4 },
    { op: "match" },
  ],
  "<[^>]+>": [
    { op: "char", name: "<", test: lit("<"), at: [0, 1], next: 1 },
    { op: "char", name: "[^>]", test: (x) => x !== ">", at: [1, 6], next: 2 },
    { op: "alt", first: 1, second: 3 },
    { op: "char", name: ">", test: lit(">"), at: [6, 7], next: 4 },
    { op: "match" },
  ],
  "^(\\w+\\s?)*$": [
    { op: "begin", at: [0, 1], next: 1 },
    { op: "alt", first: 2, second: 6 },
    { op: "char", name: "\\w", test: word, at: [2, 5], next: 3 },
    { op: "alt", first: 2, second: 5 },
    { op: "char", name: "\\s", test: lit(" "), at: [5, 8], next: 1 },
    { op: "alt", first: 4, second: 1 },
    { op: "end", at: [10, 11], next: 7 },
    { op: "match" },
  ],
};

/** Orqaga qaytadigan dvigatel. saved — saqlangan ayrilishlar steki. */
function backtrack(prog: Instr[], text: string): Snap[] {
  const out: Snap[] = [];
  let tests = 0;
  for (let start = 0; start <= text.length; start++) {
    const saved: [number, number][] = [];
    let pc = 0;
    let pos = start;
    for (;;) {
      const in_ = prog[pc];
      if (in_.op === "alt") {
        saved.push([in_.second, pos]);
        pc = in_.first;
        continue;
      }
      if (in_.op === "match") {
        const last = out[out.length - 1];
        last.found = [start, pos];
        last.note += ` Naqsh tugadi: topildi «${text.slice(start, pos)}».`;
        return out;
      }
      const here = pos < text.length ? `«${text[pos]}»` : "matn oxiri";
      const isChar = in_.op === "char";
      const ok = in_.op === "char" ? pos < text.length && in_.test(text[pos]) : in_.op === "begin" ? pos === 0 : pos === text.length;
      if (isChar) tests++;
      const name = in_.op === "char" ? in_.name : in_.op === "begin" ? "^" : "$";
      const snap: Snap = { at: in_.at, start, pos, ok, saved: [], tests, note: `${name} va ${here}: ${ok ? "mos." : "mos emas."}` };
      out.push(snap);
      if (ok) {
        pc = in_.next;
        if (isChar) pos++;
        snap.saved = saved.map((x) => x[1]);
        continue;
      }
      snap.saved = saved.map((x) => x[1]);
      const back = saved.pop();
      if (!back) {
        if (in_.op === "begin") {
          snap.note += " Matn boshi faqat bitta. Topilmadi.";
          return out;
        }
        snap.note += prog[0].op === "begin" ? " Hamma yo'l sinab bo'lindi: topilmadi." : start < text.length ? " Bu joydan bo'lmadi, boshlanish bir belgi suriladi." : " Topilmadi.";
        break;
      }
      snap.note += ` Orqaga: ${back[1]}-belgidan keyingi ayrilishga, ikkinchi yo'l bilan.`;
      [pc, pos] = back;
    }
    if (prog[0].op === "begin") break;
  }
  return out;
}

/** Hamma yo'lni birga yuritadigan dvigatel: faqat belgi tekshiruvlari sonini qaytaradi. */
function parallel(prog: Instr[], text: string): number {
  let tests = 0;
  let matched = false;
  const add = (list: number[], pc: number, i: number) => {
    if (list.includes(pc)) return;
    list.push(pc);
    const in_ = prog[pc];
    if (in_.op === "alt") {
      add(list, in_.first, i);
      add(list, in_.second, i);
    } else if ((in_.op === "begin" && i === 0) || (in_.op === "end" && i === text.length)) add(list, in_.next, i);
  };
  let now: number[] = [];
  for (let i = 0; i <= text.length; i++) {
    if (!matched) add(now, 0, i);
    const next: number[] = [];
    for (const pc of now) {
      const in_ = prog[pc];
      if (in_.op === "match") {
        matched = true;
        break;
      }
      if (in_.op !== "char") continue;
      tests++;
      if (i < text.length && in_.test(text[i])) add(next, in_.next, i + 1);
    }
    now = next;
    if (matched && now.length === 0) break;
  }
  return tests;
}
// sim:end

const TAGS = ["<b>Qora</b>", "narx <b>5</b>"];
const TEXTS: Record<string, string[]> = { "<.+>": TAGS, "<.+?>": TAGS, "<[^>]+>": TAGS, "^(\\w+\\s?)*$": ["Ali", "Ali!", "Ali Vali!"] };
const PATTERNS = Object.keys(PROGRAMS);

export function Backtrack() {
  const [pattern, setPattern] = useState(PATTERNS[0]);
  const [which, setWhich] = useState(0);
  const [step, setStep] = useState(0);
  const texts = TEXTS[pattern];
  const text = texts[Math.min(which, texts.length - 1)];
  const snaps = backtrack(PROGRAMS[pattern], text);
  const last = snaps.length - 1;
  const now = snaps[Math.min(step, last)];
  const done = step >= last;
  const chip = (on: boolean) => cn("rounded-lg border px-2.5 py-1.5 font-mono text-xs whitespace-pre transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const button = "rounded-lg border border-white/15 px-3 py-1.5 text-zinc-200 transition hover:border-white/40 disabled:opacity-40";
  const label = "mb-1.5 text-[11px] uppercase tracking-wider text-zinc-500";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: dvigatel qayerga qaraydi?</div>
      <div className="space-y-4 p-4">
        <div>
          <div className={label}>Naqsh</div>
          <div className="flex flex-wrap gap-2">
            {PATTERNS.map((p) => (
              <button key={p} type="button" aria-pressed={p === pattern} onClick={() => { setPattern(p); setWhich(0); setStep(0); }} className={chip(p === pattern)}>{p}</button>
            ))}
          </div>
        </div>
        <div>
          <div className={label}>Matn</div>
          <div className="flex flex-wrap gap-2">
            {texts.map((t, i) => (
              <button key={t} type="button" aria-pressed={t === text} onClick={() => { setWhich(i); setStep(0); }} className={chip(t === text)}>{t}</button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/30 p-3">
          <div className="mb-3 text-center font-mono text-lg tracking-wide" aria-label={`Naqsh: ${pattern}`}>
            {[...pattern].map((c, i) => (
              <span key={i} className={cn("transition-colors", i >= now.at[0] && i < now.at[1] ? (now.ok ? "bg-brand text-black" : "bg-rose-400 text-black") : "text-zinc-400")}>{c}</span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-y-2">
            {[...text, ""].map((c, i) => {
              const current = i === now.pos;
              const inside = now.found ? i >= now.found[0] && i < now.found[1] : i >= now.start && i < now.pos;
              return (
                <div key={i} className="w-[22px] text-center sm:w-7">
                  <div className={cn("mx-px flex h-8 items-center justify-center rounded border font-mono text-sm transition-colors", now.found && inside ? "border-emerald-400 bg-emerald-400/25 text-emerald-100" : current ? (now.ok ? "border-brand bg-brand/30 text-white" : "border-rose-400 bg-rose-400/25 text-rose-100") : inside ? "border-sky-400/50 bg-sky-400/10 text-sky-100" : "border-white/10 text-zinc-400", c === "" && "border-dashed")}>{c === " " ? "␣" : c === "" ? "⏹" : c}</div>
                  <div className="h-3 text-[10px] leading-3 text-amber-300" aria-hidden>{now.saved.includes(i) && !now.found ? "●" : ""}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-1 text-center text-[11px] text-zinc-500"><span className="text-amber-300">●</span> qaytish mumkin bo&apos;lgan ayrilishlar</div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 pb-3 text-sm">
        <button type="button" onClick={() => setStep(done ? 0 : step + 1)} className="rounded-lg bg-brand px-3 py-1.5 font-semibold text-black transition hover:opacity-90">{done ? "Boshidan" : "Keyingi qadam"}</button>
        <button type="button" disabled={done} onClick={() => setStep(Math.min(step + 10, last))} className={button}>+10</button>
        <button type="button" disabled={done} onClick={() => setStep(last)} className={button}>Oxiriga</button>
        <span className="text-xs text-zinc-400">Tekshirilgan belgi: <strong className="font-mono text-zinc-100">{now.tests}</strong></span>
      </div>
      <div role="status" className="min-h-32 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-24">
        {now.note}
        {done && <> Orqaga qaytadigan dvigatel jami <strong className="text-zinc-100">{now.tests}</strong> marta belgi tekshirdi, yo&apos;llarni birga yuritadigani (Go) — <strong className="text-zinc-100">{parallel(PROGRAMS[pattern], text)}</strong> marta.</>}
      </div>
    </div>
  );
}
