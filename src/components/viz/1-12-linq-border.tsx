"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// EF Core 10 + SQLite, 50 000 mahsulot, indekssiz: SQL — ToQueryString natijasi (ustunlar ro'yxati qisqartirilgan), vaqt — 9 marta o'lchov medianasi.
const STEPS = ["db.Products", ".Where(klaviatura)", ".OrderBy(narx)", ".Take(20)"];
const PLANS = [
  { sql: `SELECT … FROM "Products"`, rows: 50_000, ms: 73.2, kb: 17_206, note: "Butun jadval xotiraga keldi, 49 980 qator darrov tashlab yuborildi. Test bazasida 50 ta qator bo'lsa, buni hech kim sezmaydi." },
  { sql: `SELECT … FROM "Products"\nWHERE "Category" = 'klaviatura'`, rows: 10_000, ms: 14.8, kb: 3_696, note: "Filtr bazada, lekin 10 000 qatorni 20 tasi uchun olib keldik." },
  { sql: `SELECT … FROM "Products"\nWHERE "Category" = 'klaviatura'\nORDER BY "Price"`, rows: 10_000, ms: 14.6, kb: 3_536, note: "Saralash ham bazada, ammo cheklov yo'q: deyarli hech narsa yutmadik." },
  { sql: `SELECT … FROM "Products"\nWHERE "Category" = 'klaviatura'\nORDER BY "Price"\nLIMIT 20`, rows: 20, ms: 1.9, kb: 23, note: "Hamma ish bazada bajarildi, dasturga faqat kerakli 20 qator keldi." },
];
const fmt = (n: number) => n.toLocaleString("en-US").replace(/,/g, " ");

/** ToList() qayerda tursa, SQL shu yerda tugaydi: qolgan ish dastur xotirasida bajariladi. */
export function LinqBorder() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const p = PLANS[at];
  const good = at === PLANS.length - 1;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: ToList() ni suring</div>
      <div className="p-4">
        <div className="mb-3 text-xs text-zinc-500">Qatorni bosing: <code>.ToList()</code> o&apos;shandan keyin turadi</div>
        <div role="group" aria-label="ToList joyi" className="space-y-1.5">
          {STEPS.map((s, i) => (
            <div key={s}>
              <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={cn("flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left font-mono text-sm transition", i <= at ? "border-sky-500/40 bg-sky-500/10 text-sky-200" : "border-amber-500/40 bg-amber-500/10 text-amber-200")}>
                <span>{s}</span>
                <span className="font-sans text-xs opacity-70">{i <= at ? "🗄️ bazada" : "💻 dasturda"}</span>
              </button>
              {i === at && (
                <motion.div layoutId={reduce ? undefined : "tolist"} className="mt-1.5 rounded-lg border border-brand bg-brand/15 px-3 py-1.5 font-mono text-sm text-brand">.ToList()</motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
      <pre className="mx-4 mb-4 min-h-24 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-xs leading-5 text-zinc-300">{p.sql}</pre>
      <div className="grid grid-cols-3 gap-2 px-4 pb-3 text-center">
        {[["Kelgan qator", fmt(p.rows)], ["Vaqt", `${p.ms} ms`], ["Ajratilgan xotira", `${fmt(p.kb)} KB`]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white/[0.04] px-1 py-2">
            <div className="text-[11px] text-zinc-500">{k}</div>
            <div className="font-mono text-sm text-white">{v}</div>
          </div>
        ))}
      </div>
      <p className="px-4 pb-3 text-xs text-zinc-500">O&apos;z o&apos;lchovimiz: EF Core 10, SQLite, 50 000 qator, shu kompyuterdagi fayl. Baza tarmoq ortida bo&apos;lsa, farq yanada kattalashadi.</p>
      <div role="status" className={cn("min-h-20 border-t border-white/10 px-4 py-3 text-sm", good ? "text-zinc-300" : "bg-amber-500/10 text-amber-100")}>{p.note}</div>
    </div>
  );
}
