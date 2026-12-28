"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const TASKS = [
  { name: "Narx", ms: 300 },
  { name: "Qoldiq", ms: 100 },
  { name: "Sharhlar", ms: 200 },
];
const SCOPES = [
  { id: "strict", label: "coroutineScope" },
  { id: "loose", label: "supervisorScope" },
  { id: "global", label: "GlobalScope" },
] as const;
const EVENTS = [
  { id: "ok", label: "Hammasi yaxshi", fail: -1 },
  { id: "stock", label: "Qoldiq yiqildi", fail: 1 },
  { id: "reviews", label: "Sharhlar yiqildi", fail: 2 },
  { id: "timeout", label: "Muddat 150 ms", fail: -1 },
] as const;
type Scope = (typeof SCOPES)[number]["id"];
type Event = (typeof EVENTS)[number]["id"];
type End = "ok" | "fail" | "cancel";
const LIMIT = 150;

/** Model kotlinx.coroutines 1.11 da 12 ta holatning hammasi ishga tushirilib tekshirilgan. */
function run(scope: Scope, event: Event) {
  const { fail } = EVENTS.find((e) => e.id === event)!;
  const stop = event === "timeout" ? LIMIT : scope === "strict" && fail >= 0 ? TASKS[fail].ms : Infinity;
  const rows = TASKS.map((t, i) => {
    const cut = scope !== "global" && t.ms > stop;
    return { name: t.name, len: cut ? stop : t.ms, end: (cut ? "cancel" : i === fail ? "fail" : "ok") as End };
  });
  // GlobalScope'da natijalar yozilgan tartibda kutiladi: xato navbati kelganda ko'rinadi.
  const answer = event === "timeout" ? LIMIT : scope === "global" && fail >= 0 ? Math.max(...TASKS.slice(0, fail + 1).map((t) => t.ms)) : Math.max(...rows.map((r) => r.len));
  const orphans = rows.filter((r) => r.len > answer).length;
  let note: string;
  if (event === "ok") note = "Uchalasi birga ketdi, eng uzuni kutildi. Farq faqat biror narsa buzilganda ko'rinadi.";
  else if (event === "timeout") note = orphans ? "Javob qaytdi, lekin ikkita ish egasiz davom etyapti. Ularni to'xtatadigan hech kim yo'q: bu coroutine leak." : "Muddat tugadi: tugamagan ishlar ham to'xtadi, ortidan hech narsa qolmadi.";
  else if (scope === "strict") note = "Bittasi yiqildi, qolganini kutish befoyda edi. Ular darrov bekor qilindi, xato yuqoriga chiqdi.";
  else if (scope === "loose") note = "Faqat bitta qism yo'q. Qolgani tugadi, sahifa ochiladi, yetishmagan joyiga \"noma'lum\" yoziladi.";
  else note = "Xato allaqachon bo'lgan edi, lekin biz Narxni kutib o'tirib, uni kech bildik.";
  return { rows, answer, note, bad: scope === "global" && event !== "ok" };
}

/** Uchta parallel ish: biri yiqilsa yoki muddat tugasa, qolganlarga nima bo'ladi. */
export function Scopes() {
  const reduce = useReducedMotion();
  const [scope, setScope] = useState<Scope>("strict");
  const [event, setEvent] = useState<Event>("stock");
  const r = run(scope, event);
  const t = { duration: reduce ? 0 : 0.4 };
  const btn = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-sm transition", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");
  const look = {
    ok: { bar: "bg-brand", text: "tugadi" },
    fail: { bar: "bg-red-400", text: "xato" },
    cancel: { bar: "bg-zinc-500", text: "bekor" },
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: bittasi yiqilsa, qolganlari-chi?</div>
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-xs text-zinc-500">Qayerda ochilgan</div>
          <div className="flex flex-wrap gap-2 font-mono">{SCOPES.map((s) => <button key={s.id} type="button" aria-pressed={s.id === scope} onClick={() => setScope(s.id)} className={btn(s.id === scope)}>{s.label}</button>)}</div>
        </div>
        <div>
          <div className="mb-2 text-xs text-zinc-500">Nima bo&apos;ldi</div>
          <div className="flex flex-wrap gap-2">{EVENTS.map((e) => <button key={e.id} type="button" aria-pressed={e.id === event} onClick={() => setEvent(e.id)} className={btn(e.id === event)}>{e.label}</button>)}</div>
        </div>
      </div>
      <div role="list" className="space-y-2 px-4 pb-4">
        {r.rows.map((x) => (
          <div role="listitem" key={x.name} className="grid grid-cols-[4.6rem_1fr_6.2rem] items-center gap-2 text-sm">
            <span className="text-zinc-300">{x.name}</span>
            <span className="relative h-5 overflow-hidden rounded bg-white/[0.04]">
              <motion.span className={cn("absolute inset-y-0 left-0 rounded", look[x.end].bar)} initial={false} animate={{ width: `${x.len / 3}%` }} transition={t} />
            </span>
            <span className="text-right font-mono text-xs text-zinc-400">{x.len} · {look[x.end].text}</span>
          </div>
        ))}
        <div className="grid grid-cols-[4.6rem_1fr_6.2rem] items-center gap-2 text-sm">
          <span className="font-semibold text-white">Javob</span>
          <span className="relative h-2 rounded bg-white/[0.04]"><motion.span className="absolute inset-y-0 left-0 rounded bg-white" initial={false} animate={{ width: `${r.answer / 3}%` }} transition={t} /></span>
          <span className="text-right font-mono text-xs font-semibold text-white">{r.answer} ms</span>
        </div>
      </div>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", r.bad ? "bg-red-500/10 text-red-200" : "text-zinc-300")}>{r.note}</div>
    </div>
  );
}
