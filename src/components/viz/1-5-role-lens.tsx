"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const STAGES = ["Talab", "Dizayn", "Kod", "Tekshiruv", "Chiqarish", "Kuzatuv"];
/** level: har bosqichdagi ishtirok, 0 — yo'q, 1 — yordam beradi, 2 — asosiy ishi */
const ROLES = [
  { name: "Product backend", icon: "🛒", level: [1, 2, 2, 2, 1, 2], asks: "Muddati tugagan kod kiritilsa nima bo'ladi? Chegirma summadan katta bo'lsa-chi?", gives: "API, biznes-qoida, testlar, migratsiya" },
  { name: "Platforma", icon: "🧰", level: [0, 1, 1, 1, 2, 1], asks: "Jamoa buni o'zi, bizni kutmasdan chiqara oladimi?", gives: "CI/CD, servis shabloni, umumiy kutubxonalar" },
  { name: "SRE", icon: "📟", level: [0, 1, 0, 1, 2, 2], asks: "Buzilganini kim, qancha vaqtda biladi? Qanday orqaga qaytaramiz?", gives: "Alert, yuklama rejasi, hodisa tartibi" },
  { name: "Ma'lumot muhandisi", icon: "📊", level: [1, 1, 1, 0, 0, 1], asks: "Aksiya foyda berganini qaysi ma'lumotdan bilamiz?", gives: "Hodisalar oqimi, hisobot uchun jadvallar" },
  { name: "Xavfsizlik", icon: "🔐", level: [1, 2, 0, 2, 0, 1], asks: "Kodlarni ketma-ket taxmin qilib topsa bo'ladimi? Bitta kod ming marta ishlatilsa-chi?", gives: "Tahdidlar ro'yxati, limitlar, kod tekshiruvi" },
];

/** Bitta vazifaga (promokod) turli rollar ko'zi bilan qarash. */
export function RoleLens() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const r = ROLES[i];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Rolni tanlang: promokod vazifasiga u qanday qaraydi?</div>
      <div className="flex flex-wrap gap-2 p-4">
        {ROLES.map((x, k) => (
          <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)}
            className={cn("rounded-lg border px-3 py-1.5 text-sm transition", k === i ? "border-brand bg-brand/15 text-brand" : "border-white/10 text-zinc-300 hover:border-white/30")}>
            {x.icon} {x.name}
          </button>
        ))}
      </div>
      <div role="list" className="grid grid-cols-3 gap-2 px-4 pb-4 sm:grid-cols-6">
        {STAGES.map((s, k) => (
          <div role="listitem" key={s} className="text-center text-xs">
            <div className="flex h-16 items-end overflow-hidden rounded-lg bg-white/[0.04]">
              <motion.div className={cn("w-full", r.level[k] === 2 ? "bg-brand" : "bg-brand/35")} initial={false} animate={{ height: `${r.level[k] * 50}%` }} transition={{ duration: reduce ? 0 : 0.35 }} />
            </div>
            <div className="mt-1.5 text-zinc-300">{s}</div>
            <div className="text-zinc-500">{["—", "yordam", "asosiy"][r.level[k]]}</div>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={r.name} role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="space-y-1.5 border-t border-white/10 px-4 py-3 text-sm text-zinc-300">
          <p><b className="text-white">Savoli:</b> {r.asks}</p>
          <p><b className="text-white">Natijasi:</b> {r.gives}</p>
          <p className="text-xs text-zinc-500">Tipik taqsimot. Kompaniyada boshqacha bo&apos;lishi mumkin.</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
