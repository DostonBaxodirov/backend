"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

/** Yadro darajasi — 100 KB rasmni birinchi saqlashdagi haqiqiy `strace -T` yozuvi (Go 1.26, ext4, NVMe), qisqartirilgan. */
const LEVELS = [
  { name: "Do'kon", icon: "🛒", lines: ["Klaviaturaga rasm biriktir"], hides: "Rasm qayerda va qanday saqlanishi. Menejerga buni bilish shart emas." },
  { name: "HTTP handler", icon: "🌐", lines: ['store.Put("kb-1.jpg", r.Body)', "ErrName → 400, ErrTooBig → 413"], hides: "Papka, huquqlar, vaqtinchalik fayl. Handler faqat so'rov va javobni biladi." },
  { name: "images moduli", icon: "🖼️", lines: ["nomni tekshir", "vaqtinchalik faylga yoz, limitdan oshmasin", "Chmod, Sync, Close", "tayyor faylni o'z nomiga ko'chir"], hides: "Bufer hajmi va tizim chaqiruvlari. Modul tartibni biladi: avval to'liq yoz, keyin almashtir." },
  { name: "Go kutubxonasi", icon: "📦", lines: ["os.CreateTemp: tasodifiy nom, band bo'lsa qayta urinish", "io.Copy: 32 KB lik bo'laklar", "os.Rename"], hides: "Linux va Windows farqi. Bir xil kod ikkalasida ishlaydi." },
  { name: "Linux yadrosi", icon: "🐧", lines: ['openat(".tmp-4246911", O_CREAT|O_EXCL, 0600)', "write(32768) × 3, write(4096)", "fchmod(0644)", "fsync() — 1,24 ms", 'renameat(".tmp-4246911", "kb-1.jpg")', "… jami 20 ta chaqiruv"], hides: "Diskdagi bloklar, jurnal va SSD ichki ishi. Bundan pastda ham qavatlar bor." },
] as const;

const CHANGES = [
  { label: "Disk o'rniga S3", hit: [2, 3, 4], note: "Modulning yangi varianti yoziladi, pastidagi hamma narsa almashadi. Do'kon va handler buni sezmaydi, chunki Put faylni emas, rasmni va'da qilgan." },
  { label: "Limit 5 MB bo'lsin", hit: [2], note: "Bitta modul. Limitni har handler o'zi tekshirganda, hammasini qidirib chiqish kerak edi." },
  { label: "Fayl huquqi 0644", hit: [2], note: "Bu darsni yozishda haqiqatan topilgan xato. Bitta qator tuzatildi, chaqiruvchilar o'zgarmadi." },
  { label: "Xatolar JSON'da qaytsin", hit: [1], note: "Faqat HTTP tilida gapiradigan qavat o'zgaradi. Saqlash kodi HTTP borligini ham bilmaydi." },
] as const;

export function Zoom() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(1);
  const [change, setChange] = useState<number | null>(null);
  const hit: readonly number[] = change === null ? [] : CHANGES[change].hit;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: bitta ish, besh daraja</div>
      <div className="p-4 pb-3">
        <div className="mb-2 text-xs text-zinc-500">Talab o&apos;zgardi. Qaysi qavatlar o&apos;zgaradi?</div>
        <div className="flex flex-wrap gap-2">
          {CHANGES.map((c, i) => (
            <button key={c.label} type="button" aria-pressed={i === change} onClick={() => setChange(i === change ? null : i)} className={cn("rounded-lg border px-3 py-1.5 text-xs transition sm:text-sm", i === change ? "border-amber-400/70 bg-amber-400/15 text-amber-200" : "border-white/10 text-zinc-300 hover:border-white/30")}>{c.label}</button>
          ))}
        </div>
      </div>
      <div role="list" className="space-y-2 px-4 pb-4">
        {LEVELS.map((l, i) => {
          const changed = hit.includes(i);
          return (
            <div role="listitem" key={l.name} className={cn("overflow-hidden rounded-xl border transition-colors", changed ? "border-amber-400/60 bg-amber-400/10" : i === open ? "border-brand/50 bg-brand/5" : "border-white/10")}>
              <button type="button" aria-expanded={i === open} onClick={() => setOpen(i)} className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm">
                <span>{l.icon}</span>
                <b className="text-zinc-100">{l.name}</b>
                <span className={cn("ml-auto text-xs", changed ? "font-semibold text-amber-300" : "text-zinc-500")}>{change === null ? (i === open ? "" : "ochish") : changed ? "o'zgaradi" : "tegilmaydi"}</span>
              </button>
              <AnimatePresence initial={false}>
                {i === open && (
                  <motion.div initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? undefined : { height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="space-y-1 px-3 pb-2 font-mono text-xs leading-5 break-words text-zinc-300">{l.lines.map((x) => <div key={x}>{x}</div>)}</div>
                    <div className="px-3 pb-3 text-xs leading-5 text-zinc-500"><b className="text-zinc-400">Yashiradi:</b> {l.hides}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <div role="status" className="min-h-20 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
        {change === null ? "Qavatlarni ochib, pastga tushing: har birida o'sha ish boshqa so'zlar bilan aytilgan." : CHANGES[change].note}
      </div>
    </div>
  );
}
