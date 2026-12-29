"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Manager = "npm" | "pip" | "go";
type Range = { npm: string; pip: string; go: string; low: string; high: string };
/** pay va sms — har biri oladigan money versiyasi; null — menejer rad etdi. */
type Result = { pay: string; sms: string } | null;

const RANGES: Range[] = [
  { npm: "^1.2.0", pip: ">=1.2.0,<2", go: "v1.2.0", low: "1.2.0", high: "2.0.0" },
  { npm: "~1.2.0", pip: ">=1.2.0,<1.3", go: "v1.2.0", low: "1.2.0", high: "1.3.0" },
  { npm: "^1.4.0", pip: ">=1.4.0,<2", go: "v1.4.0", low: "1.4.0", high: "2.0.0" },
  { npm: "^2.0.0", pip: ">=2.0.0,<3", go: "v2.0.0", low: "2.0.0", high: "3.0.0" },
];
const OLD = ["1.2.0", "1.2.5", "1.4.0", "1.5.1", "2.0.0", "2.1.0"];
const published = (fresh: boolean) => (fresh ? ["1.2.0", "1.2.5", "1.4.0", "1.5.1", "1.6.0", "2.0.0", "2.1.0"] : OLD);

/** Bu yerdagi versiyalarda hamma son bir xonali, shuning uchun matnni solishtirish yetadi. */
const fits = (v: string, r: Range) => v >= r.low && v < r.high;

function resolve(manager: Manager, a: Range, b: Range, fresh: boolean): Result {
  const all = published(fresh);
  if (manager === "npm") {
    const pay = all.findLast((v) => fits(v, a))!;
    return { pay, sms: fits(pay, b) ? pay : all.findLast((v) => fits(v, b))! };
  }
  if (manager === "pip") {
    const one = all.findLast((v) => fits(v, a) && fits(v, b));
    return one ? { pay: one, sms: one } : null;
  }
  if (a.low[0] !== b.low[0]) return { pay: a.low, sms: b.low };
  const one = a.low > b.low ? a.low : b.low;
  return { pay: one, sms: one };
}
// sim:end

const MANAGERS: { id: Manager; label: string; rule: string }[] = [
  { id: "npm", label: "npm", rule: "Eng yangi mos versiya. Kelisha olmasa, ikki nusxa." },
  { id: "pip", label: "pip / uv", rule: "Hammaga mos bitta versiya. Topilmasa, xato." },
  { id: "go", label: "Go", rule: "So'ralgan minimumlarning eng kattasi. Yuqori chegara yo'q." },
];

function explain(manager: Manager, a: Range, b: Range, r: Result, fresh: boolean): string {
  if (!r) return "O'rnatilmadi: ikkala shartga mos versiya yo'q. pip ResolutionImpossible deydi va to'xtaydi. Yo pay, yo sms ning boshqa versiyasini tanlash kerak.";
  const two = r.pay !== r.sms;
  if (manager === "npm") {
    if (two) return `Ikki nusxa o'rnatildi: pay ${r.pay} ni, sms ${r.sms} ni ishlatadi. Xato chiqmaydi, lekin bular ikki xil modul: bittasi yaratgan obyektni ikkinchisi tanimasligi mumkin.`;
    return `Bitta nusxa yetdi: ${r.pay}. ${fresh && r.pay === "1.6.0" ? "Diqqat: 1.6.0 bugun chiqdi, kodingizda esa hech narsa o'zgarmagan edi. Lock fayl shundan saqlaydi." : "Oraliqdagi eng yangisi olindi."}`;
  }
  if (manager === "pip") return `Bitta umumiy versiya topildi: ${r.pay}. ${fresh && r.pay === "1.6.0" ? "U bugun chiqqan: kecha o'rnatganda 1.5.1 bo'lardi." : "Ikkala shartga mos kelganlarning eng yangisi."}`;
  if (two) return "Ikkalasi ham bor, lekin bu ataylab: Go'da 2-major versiyaning yo'li boshqa (money/v2), ya'ni kod uchun bu ikki xil paket.";
  const loose = [a, b].some((x) => !fits(r.pay, x));
  return `${r.pay} tanlandi: kimdir kamida shuni so'ragan. ${loose ? "~1.2.0 dagi yuqori chegarani Go'da yozib bo'lmaydi, shuning uchun u hisobga olinmadi." : fresh ? "1.6.0 chiqqani natijani o'zgartirmadi: uni hech kim so'ramagan." : "Yangiroqlari bor, lekin ularni hech kim so'ramagan."}`;
}

export function Resolve() {
  const [manager, setManager] = useState<Manager>("npm");
  const [pay, setPay] = useState(3);
  const [sms, setSms] = useState(0);
  const [fresh, setFresh] = useState(false);
  const a = RANGES[pay];
  const b = RANGES[sms];
  const r = resolve(manager, a, b, fresh);
  const two = r !== null && r.pay !== r.sms;
  const chip = (on: boolean) => cn("rounded-lg border px-2.5 py-1.5 text-xs transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const label = "mb-1.5 text-[11px] uppercase tracking-wider text-zinc-500";
  const box = "rounded-lg border px-2 py-2 text-center";
  const picks = [
    { name: "pay", value: pay, set: setPay },
    { name: "sms", value: sms, set: setSms },
  ];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: qaysi money o&apos;rnatiladi?</div>
      <div className="space-y-4 p-4">
        <div>
          <div className="flex flex-wrap gap-2">
            {MANAGERS.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === manager} onClick={() => setManager(m.id)} className={chip(m.id === manager)}>{m.label}</button>
            ))}
          </div>
          <p className="mt-2 text-xs text-zinc-400">{MANAGERS.find((m) => m.id === manager)!.rule}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {picks.map((p) => (
            <div key={p.name}>
              <div className="mb-1.5 text-xs text-zinc-400"><code className="font-mono text-zinc-200">{p.name}</code> so&apos;raydi: money</div>
              <div className="flex flex-wrap gap-1.5">
                {RANGES.map((x, i) => (
                  <button key={x.npm} type="button" aria-pressed={i === p.value} aria-label={`${p.name}: ${x.npm}`} onClick={() => p.set(i)} className={cn(chip(i === p.value), "font-mono")}>{x.npm}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className={label}>Registry&apos;dagi money versiyalari</div>
          <div className="flex flex-wrap items-center gap-1.5">
            {published(fresh).map((v) => {
              const on = r !== null && (r.pay === v || r.sms === v);
              return <span key={v} className={cn("rounded border px-2 py-1 font-mono text-xs transition-colors", on ? "border-emerald-400 bg-emerald-400/20 text-emerald-100" : fits(v, a) || fits(v, b) ? "border-white/25 text-zinc-300" : "border-white/10 text-zinc-600")}>{v}</span>;
            })}
            <button type="button" aria-pressed={fresh} onClick={() => setFresh(!fresh)} className={cn(chip(fresh), "ml-1")}>bugun 1.6.0 chiqdi</button>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/30 p-3">
          <div className={cn(box, "mx-auto w-32 border-sky-400/50 bg-sky-400/10 font-mono text-xs text-sky-100")}>shop</div>
          <div className="mx-auto h-3 w-px bg-zinc-600" />
          <div className="grid grid-cols-2 gap-3">
            {[{ name: "pay", range: a }, { name: "sms", range: b }].map((x) => (
              <div key={x.name} className={cn(box, "border-white/15")}>
                <div className="font-mono text-xs text-zinc-100">{x.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">{manager === "go" ? `kamida ${x.range.go}` : x.range[manager]}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="mx-auto h-3 w-px bg-zinc-600" />
            <div className="mx-auto h-3 w-px bg-zinc-600" />
          </div>
          {r === null ? (
            <div className={cn(box, "border-rose-400/60 bg-rose-400/10 font-mono text-xs text-rose-200")}>mos versiya yo&apos;q</div>
          ) : two ? (
            <div className="grid grid-cols-2 gap-3">
              {[r.pay, r.sms].map((v, i) => (
                <div key={i} className={cn(box, "font-mono text-xs", manager === "npm" ? "border-amber-400/60 bg-amber-400/10 text-amber-100" : "border-emerald-400/60 bg-emerald-400/10 text-emerald-100")}>{manager === "go" && v[0] === "2" ? "money/v2" : "money"} {v}</div>
              ))}
            </div>
          ) : (
            <div className={cn(box, "border-emerald-400/60 bg-emerald-400/10 font-mono text-xs text-emerald-100")}>{manager === "go" && r.pay[0] === "2" ? "money/v2" : "money"} {r.pay}</div>
          )}
        </div>
      </div>
      <div role="status" className="min-h-32 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{explain(manager, a, b, r, fresh)}</div>
    </div>
  );
}
