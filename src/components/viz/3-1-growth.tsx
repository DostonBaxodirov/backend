"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Growth = { id: string; name: string; example: string; steps: (n: number) => number };

const GROWTHS: Growth[] = [
  { id: "1", name: "O(1)", example: "massivning 5-elementi", steps: () => 1 },
  { id: "log", name: "O(log n)", example: "tartibli ro'yxatda ikkiga bo'lib qidirish", steps: (n) => Math.floor(Math.log2(n)) + 1 },
  { id: "n", name: "O(n)", example: "hammasini bir marta ko'rib chiqish", steps: (n) => n },
  { id: "nlog", name: "O(n log n)", example: "tartiblash", steps: (n) => n * Math.ceil(Math.log2(n)) },
  { id: "n2", name: "O(n²)", example: "har juftni solishtirish", steps: (n) => (n * (n - 1)) / 2 },
  { id: "2n", name: "O(2ⁿ)", example: "hamma to'plamni sinash", steps: (n) => 2 ** n },
];
// sim:end

const SIZES = [10, 20, 40, 100, 1_000, 10_000, 1_000_000];
const YEAR = 365.25 * 86400;
const AGE = 13.8e9 * YEAR;

const spaced = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
const power = (n: number) => String(Math.floor(n)).replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]);

function count(g: Growth, n: number) {
  const s = g.steps(n);
  if (s < 1e10) return spaced(s);
  const log = g.id === "2n" ? n * Math.log10(2) : Math.log10(s); // 2ⁿ songa sig'masligi mumkin
  return `${short(10 ** (log % 1))}·10${power(log)}`;
}

// 0,42 → "0,4"; 8.3 → "8,3"; 42 → "42"
const short = (v: number) => (v < 10 ? String(Math.round(v * 10) / 10).replace(".", ",") : spaced(v));

function duration(sec: number) {
  if (sec < 1e-9) return "1 ns dan kam";
  if (sec < 1e-6) return `${short(sec * 1e9)} ns`;
  if (sec < 1e-3) return `${short(sec * 1e6)} µs`;
  if (sec < 1) return `${short(sec * 1e3)} ms`;
  if (sec < 60) return `${short(sec)} s`;
  if (sec < 3600) return `${short(sec / 60)} daqiqa`;
  if (sec < 86400) return `${short(sec / 3600)} soat`;
  if (sec < YEAR) return `${short(sec / 86400)} kun`;
  if (sec < YEAR * 1e6) return `${short(sec / YEAR)} yil`;
  return sec < AGE ? "millionlab yil" : "koinot yoshidan uzoq";
}

function zone(sec: number) {
  if (sec < 0.1) return { bar: "bg-emerald-400", text: "text-emerald-300" };
  if (sec < 10) return { bar: "bg-amber-400", text: "text-amber-300" };
  return { bar: "bg-red-400", text: "text-red-300" };
}

export function GrowthTable() {
  const [n, setN] = useState(1_000);
  const [fast, setFast] = useState(false);
  const perStep = fast ? 1e-11 : 1e-9;
  const chip = (on: boolean) => cn("rounded-lg border px-2.5 py-1.5 font-mono text-xs transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const rows = GROWTHS.map((g) => {
    const sec = g.steps(n) * perStep;
    // 1 ns dan 1 yilgacha logarifmik chiziq
    const width = Math.min(100, Math.max(2, (Math.log10(sec * 1e9) / Math.log10(YEAR * 1e9)) * 100));
    return { g, sec, width };
  });
  const over = rows.filter((r) => r.sec >= 10);

  let note = "Hammasi ko'z ochib yumguncha tugaydi. Shuning uchun sekin algoritm dasturchi kompyuterida, o'nta test yozuvi bilan sezilmaydi.";
  if (over.length === 1) note = fast ? "100 barobar tez kompyuter ham O(2ⁿ) ni qutqarmadi: u atigi 6–7 ta ko'proq elementga yetadi, chunki har yangi element ishni ikki barobar oshiradi." : "O(2ⁿ) yo'qoldi, qolganlari hali tez. Endi n ni yana oshiring va O(n²) ni kuzating.";
  if (over.length === 2) note = "O(n²) ham qizardi, O(n log n) esa millisoniyalarda. Farq kodning tezligida emas, shaklida.";
  if (n === 1_000_000 && fast) note = "Kompyuter 100 barobar tezlashdi, O(n²) shunda ham soniyalab ishlaydi. O(n log n) esa sekin kompyuterda ham undan tez edi: algoritm temirdan kuchliroq.";
  if (n === 40 && !fast) note = "Atigi 40 ta element, O(2ⁿ) esa 18 daqiqa. 20 tada u 1 ms edi: yigirmata element ishni million barobar oshirdi.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: n oshsa, kim qancha kutadi?</div>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-zinc-500">n:</span>
          {SIZES.map((v) => (
            <button key={v} type="button" aria-pressed={v === n} onClick={() => setN(v)} className={chip(v === n)}>{spaced(v)}</button>
          ))}
        </div>
        <button type="button" aria-pressed={fast} onClick={() => setFast(!fast)} className={cn(chip(fast), "font-sans")}>100 barobar tez kompyuter: {fast ? "ha" : "yo'q"}</button>
        <div role="list" className="space-y-3">
          {rows.map(({ g, sec, width }) => (
            <div key={g.id} role="listitem">
              <div className="flex items-baseline gap-2 text-sm">
                <span className="w-24 shrink-0 whitespace-nowrap font-mono font-semibold text-zinc-100">{g.name}</span>
                <span className="hidden min-w-0 flex-1 truncate text-xs text-zinc-500 sm:block">{g.example}</span>
                <span className="ml-auto hidden whitespace-nowrap font-mono text-xs text-zinc-400 sm:block">{count(g, n)} qadam</span>
                <span className={cn("ml-auto shrink-0 whitespace-nowrap text-right text-xs font-semibold sm:ml-0 sm:w-36", zone(sec).text)}>{duration(sec)}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
                <div className={cn("h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none", zone(sec).bar)} style={{ width: `${width}%` }} />
              </div>
              <div className="mt-1 font-mono text-xs text-zinc-500 sm:hidden">{count(g, n)} qadam</div>
            </div>
          ))}
        </div>
        <p className="text-xs leading-5 text-zinc-500">Hisob: bir qadam 1 ns deb olingan (taxminiy). Chiziq logarifmik: har teng bo&apos;lak vaqtni bir xil marta oshiradi.</p>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{note}</div>
    </div>
  );
}
