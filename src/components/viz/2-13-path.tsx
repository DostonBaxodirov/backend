"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Act = "return" | "raise" | "panic" | "wrap" | "swallow" | "cleanup" | "saved" | "recover" | "status";
type Event = [frame: number, act: Act, text: string];

// data:start — Go 1.26 va Python 3.14 dasturlari haqiqatda yozib chiqargan iz. Kalit: uslub-xato-yutildimi.
const TRACES: Record<string, Event[]> = {
  "value-declined-0": [[3, "return", "karta rad etildi, kod 51"], [2, "wrap", "bank: karta rad etildi, kod 51"], [1, "wrap", "to'lov: bank: karta rad etildi, kod 51"], [1, "cleanup", ""], [0, "status", "402"]],
  "throw-declined-0": [[3, "raise", "Declined: karta rad etildi, kod 51"], [1, "cleanup", ""], [0, "status", "402"]],
  "value-declined-1": [[3, "return", "karta rad etildi, kod 51"], [2, "swallow", ""], [1, "saved", ""], [0, "status", "201"]],
  "throw-declined-1": [[3, "raise", "Declined: karta rad etildi, kod 51"], [2, "swallow", ""], [1, "saved", ""], [0, "status", "201"]],
  "value-timeout-0": [[3, "return", "bank 3 soniyada javob bermadi"], [2, "wrap", "bank: bank 3 soniyada javob bermadi"], [1, "wrap", "to'lov: bank: bank 3 soniyada javob bermadi"], [1, "cleanup", ""], [0, "status", "504"]],
  "throw-timeout-0": [[3, "raise", "BankTimeout: bank 3 soniyada javob bermadi"], [1, "cleanup", ""], [0, "status", "504"]],
  "value-timeout-1": [[3, "return", "bank 3 soniyada javob bermadi"], [2, "swallow", ""], [1, "saved", ""], [0, "status", "201"]],
  "throw-timeout-1": [[3, "raise", "BankTimeout: bank 3 soniyada javob bermadi"], [2, "swallow", ""], [1, "saved", ""], [0, "status", "201"]],
  "value-bug-0": [[3, "panic", "runtime error: index out of range [1] with length 1"], [1, "cleanup", ""], [0, "recover", "500"]],
  "throw-bug-0": [[3, "raise", "IndexError: list index out of range"], [1, "cleanup", ""], [0, "status", "500"]],
  "value-bug-1": [[3, "panic", "runtime error: index out of range [1] with length 1"], [1, "cleanup", ""], [0, "recover", "500"]],
  "throw-bug-1": [[3, "raise", "IndexError: list index out of range"], [2, "swallow", ""], [1, "saved", ""], [0, "status", "201"]],
};
// data:end

const FRAMES = [
  { name: "HTTP handler", role: "javob beradi" },
  { name: "place", role: "tovarni band qildi, to'lovni kutyapti" },
  { name: "charge", role: "to'lov qavati" },
  { name: "bank", role: "tashqi xizmat mijozi" },
];

const STYLES = [
  { key: "value", label: "Qiymat (Go)" },
  { key: "throw", label: "Exception (Python)" },
] as const;

const FAILURES = [
  { key: "declined", label: "Karta rad etildi" },
  { key: "timeout", label: "Bank jim" },
  { key: "bug", label: "Koddagi xato" },
] as const;

const ACTS: Record<Act, { label: string; tone: string }> = {
  return: { label: "xato qaytardi", tone: "text-rose-300" },
  raise: { label: "xato ko'tardi", tone: "text-rose-300" },
  panic: { label: "panic", tone: "text-rose-300" },
  wrap: { label: "o'rab, uzatdi", tone: "text-amber-300" },
  swallow: { label: "yutib yubordi: davom etaver", tone: "text-fuchsia-300" },
  cleanup: { label: "band qilingan tovarni bo'shatdi", tone: "text-sky-300" },
  saved: { label: "buyurtmani saqladi", tone: "text-fuchsia-300" },
  recover: { label: "recover ushladi, javob", tone: "text-emerald-300" },
  status: { label: "javob", tone: "text-emerald-300" },
};

function noteFor(style: string, failure: string, swallow: boolean, status: string): string {
  if (status === "201") {
    if (failure === "bug") return "except Exception faqat bank xatosini emas, bizning xatomizni ham yutdi. Xaridor \"buyurtma qabul qilindi\" ko'rdi, log bo'sh.";
    if (failure === "timeout") return "Buyurtma saqlandi. Pul olinganmi, hech kim bilmaydi va buni bilish kerakligini ham hech kim bilmaydi.";
    return "Eng qimmat holat: karta rad etildi, buyurtma esa saqlandi. Tovar bepul ketadi, xato haqida iz yo'q.";
  }
  if (failure === "bug") {
    if (style === "throw") return "Dasturchi xatosi ham o'sha yo'ldan o'tdi. Handler uni tanimadi va 500 qaytardi. To'g'ri: bu xaridorning emas, bizning xatomiz.";
    return swallow ? "Go'da _ = send() faqat qaytarilgan xatoni yutadi. panic esa boshqa yo'ldan uchadi va uni to'xtatmaydi." : "Go'da ham ikkinchi yo'l bor: dasturchi xatosi panic bo'lib, exception kabi uchadi. defer ishladi, recover serverni saqlab qoldi.";
  }
  if (failure === "timeout") return "504 \"pul yechilmadi\" degani emas. Bank ishni bajargan, javobi yo'lda qolgan bo'lishi mumkin. Bu xato emas, noma'lumlik.";
  return style === "value" ? "Har qavat o'zi qaror qildi: uzatish yoki to'xtash. Shuning uchun xato matni bosib o'tgan yo'lini aytib turibdi." : "charge ichida xato haqida bitta ham qator yo'q. Xato uning ustidan o'tib ketdi: qisqa, lekin kodni o'qib buni ko'rib bo'lmaydi.";
}

export function ErrorPath() {
  const reduce = useReducedMotion();
  const [style, setStyle] = useState<(typeof STYLES)[number]["key"]>("value");
  const [failure, setFailure] = useState<(typeof FAILURES)[number]["key"]>("declined");
  const [swallow, setSwallow] = useState(false);
  const [step, setStep] = useState(0);

  const events = TRACES[`${style}-${failure}-${swallow ? 1 : 0}`];
  const shown = events.slice(0, step + 1);
  const at = events[step][0];
  const done = step === events.length - 1;
  const status = events[events.length - 1][2];
  const swallowed = shown.some(([, act]) => act === "swallow");
  const pick = (f: () => void) => () => {
    f();
    setStep(0);
  };
  const chip = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: xato yuqoriga qanday chiqadi?</div>
      <div className="space-y-2 p-4 pb-3">
        <div className="flex flex-wrap gap-2">
          {STYLES.map((s) => <button key={s.key} type="button" aria-pressed={s.key === style} onClick={pick(() => setStyle(s.key))} className={chip(s.key === style)}>{s.label}</button>)}
        </div>
        <div className="flex flex-wrap gap-2">
          {FAILURES.map((f) => <button key={f.key} type="button" aria-pressed={f.key === failure} onClick={pick(() => setFailure(f.key))} className={chip(f.key === failure)}>{f.label}</button>)}
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
          <input type="checkbox" checked={swallow} onChange={pick(() => setSwallow(!swallow))} className="accent-fuchsia-400" />
          charge xatoni yutsin
        </label>
      </div>
      <div role="list" className="space-y-2 px-4">
        {FRAMES.map((f, i) => {
          const mine = shown.filter(([frame]) => frame === i);
          const flown = !mine.length && i > at && !swallowed;
          return (
            <div role="listitem" key={f.name} className={cn("relative rounded-xl border py-2.5 pr-3 pl-9 transition-colors", i === at ? "border-white/30 bg-white/5" : "border-white/10")}>
              {i === at && <motion.span layoutId="error-dot" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 24 }} className={cn("absolute top-4 left-3.5 size-3 rounded-full", swallowed ? "bg-fuchsia-400" : "bg-rose-400")} />}
              <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                <b className="font-mono text-zinc-100">{f.name}</b>
                <span className="text-xs text-zinc-500">{f.role}</span>
              </div>
              {mine.map(([, act, text]) => (
                <div key={act} className="mt-1 text-xs leading-5 break-words">
                  <span className={act === "status" && text === "201" ? "text-fuchsia-300" : ACTS[act].tone}>{ACTS[act].label}</span>
                  {text && <span className="font-mono text-zinc-300"> {text}</span>}
                </div>
              ))}
              {flown && <div className="mt-1 text-xs leading-5 text-zinc-500">xato ustidan o&apos;tib ketdi, bu yerda kod ishlamadi</div>}
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3 p-4 text-sm">
        <button type="button" onClick={() => setStep(done ? 0 : step + 1)} className="rounded-lg bg-brand px-3 py-1.5 font-semibold text-black transition hover:opacity-90">{done ? "Boshidan" : "Keyingi qadam"}</button>
        <span className="text-xs text-zinc-500">{step + 1} / {events.length}</span>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">
        {done ? noteFor(style, failure, swallow, status) : "Xato eng pastda tug'ildi. Uni yuqoriga kuzatib boring."}
      </div>
    </div>
  );
}
