"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Marks = { dev: number; conn: number; cpu: number; light: number; ml: number };
/** Darslardagi o'lchovlarga tayangan, lekin baribir muallif bahosi: 1 — zaif, 5 — kuchli. */
const LANGS: Record<string, Marks> = {
  Go: { dev: 4, conn: 5, cpu: 4, light: 5, ml: 1 },
  Java: { dev: 3, conn: 5, cpu: 4, light: 2, ml: 2 },
  Kotlin: { dev: 4, conn: 5, cpu: 4, light: 2, ml: 2 },
  "C#": { dev: 4, conn: 5, cpu: 4, light: 4, ml: 2 },
  Python: { dev: 5, conn: 3, cpu: 1, light: 3, ml: 5 },
  "Node.js": { dev: 5, conn: 4, cpu: 3, light: 3, ml: 2 },
  PHP: { dev: 5, conn: 1, cpu: 2, light: 4, ml: 1 },
  Ruby: { dev: 5, conn: 2, cpu: 1, light: 3, ml: 1 },
  Rust: { dev: 1, conn: 5, cpu: 5, light: 5, ml: 2 },
  Elixir: { dev: 4, conn: 5, cpu: 2, light: 2, ml: 1 },
};
const PROJECTS: { label: string; weights: Marks; why: string }[] = [
  { label: "🛒 Do'kon va admin", weights: { dev: 5, conn: 1, cpu: 0, light: 1, ml: 0 }, why: "Tez yozish muhim, vaqtning ko'pi bazada o'tadi." },
  { label: "💬 Chat", weights: { dev: 2, conn: 5, cpu: 0, light: 1, ml: 0 }, why: "Minglab ochiq ulanish hal qiladi." },
  { label: "🧠 Tavsiya, ML", weights: { dev: 2, conn: 0, cpu: 1, light: 0, ml: 6 }, why: "Kutubxona hammasidan muhim." },
  { label: "🛰️ Server agenti", weights: { dev: 1, conn: 1, cpu: 3, light: 5, ml: 0 }, why: "Har mashinada turadi, xotira nusxalar soniga ko'payadi." },
];
const TEAM = [
  { label: "Hisobga olmaymiz", weight: 0 },
  { label: "Muhim", weight: 4 },
  { label: "Hal qiluvchi", weight: 12 },
];
const KEYS = ["dev", "conn", "cpu", "light", "ml"] as const;

function rank(weights: Marks, team: string, teamWeight: number) {
  const total = KEYS.reduce((s, k) => s + weights[k], teamWeight);
  return Object.entries(LANGS)
    .map(([name, marks]) => ({
      name,
      score: (KEYS.reduce((s, k) => s + weights[k] * marks[k], 0) + teamWeight * (name === team ? 5 : 1)) / total,
    }))
    .sort((a, b) => b.score - a.score);
}

const btn = (on: boolean) =>
  cn("rounded-lg border px-2.5 py-1.5 text-xs transition sm:text-sm", on ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30");

export function LanguagePicker() {
  const reduce = useReducedMotion();
  const [project, setProject] = useState(0);
  const [team, setTeam] = useState("PHP");
  const [weight, setWeight] = useState(0);
  const { weights, why } = PROJECTS[project];
  const list = rank(weights, team, weight);
  const place = list.findIndex((l) => l.name === team) + 1;
  const top = list.filter((l) => list[0].score - l.score < 0.005).map((l) => l.name);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: loyiha, jamoa va natija</div>
      <div className="space-y-3 p-4">
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">Loyiha</div>
          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((p, i) => <button key={p.label} type="button" aria-pressed={i === project} onClick={() => setProject(i)} className={btn(i === project)}>{p.label}</button>)}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">Jamoa yaxshi biladigan til</div>
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(LANGS).map((l) => <button key={l} type="button" aria-pressed={l === team} onClick={() => setTeam(l)} className={btn(l === team)}>{l}</button>)}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-xs text-zinc-500">Jamoa tajribasi qanchalik muhim?</div>
          <div className="flex flex-wrap gap-2">
            {TEAM.map((t) => <button key={t.label} type="button" aria-pressed={t.weight === weight} onClick={() => setWeight(t.weight)} className={btn(t.weight === weight)}>{t.label}</button>)}
          </div>
        </div>
      </div>
      <div role="list" aria-label="Tillar bali" className="space-y-1.5 px-4 pb-4">
        {list.map((l) => (
          <motion.div role="listitem" layout={!reduce} key={l.name} transition={{ duration: 0.3 }} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-2 text-sm">
            <span className={cn(l.name === team ? "font-semibold text-amber-200" : "text-zinc-300")}>{l.name}</span>
            <span className="h-4 rounded bg-white/5">
              <span className={cn("block h-full rounded transition-[width] duration-300", top.includes(l.name) ? "bg-brand" : l.name === team ? "bg-amber-400" : "bg-blue-500/70")} style={{ width: `${(l.score / 5) * 100}%` }} />
            </span>
            <span className="text-right font-mono text-xs text-zinc-300">{l.score.toFixed(2)}</span>
          </motion.div>
        ))}
      </div>
      <div role="status" className="min-h-24 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
        {why} Birinchi: <b className="text-brand">{top.join(", ")}</b>. Jamoangiz tili {team} — {place}-o&apos;rinda.{" "}
        {weight === 0 ? "Endi jamoa tajribasini qo'shing." : place === 1 ? "Tanish til oldinga chiqdi." : "Tajriba ham yetmadi: bu ishga til mos emas."}
      </div>
    </div>
  );
}
