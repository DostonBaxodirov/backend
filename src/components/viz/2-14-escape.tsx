"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Place = "stack" | "heap";

// data:start — Go 1.26, `go build -gcflags=-m` javoblari haqiqiy (qator raqamlari olib tashlangan). varBuf joyi ajratishlarni sanab aniqlangan.
const CASES: { fn: string; code: string; item: string; place: Place; says: string; why: string }[] = [
  { fn: "byValue", code: "func byValue() Order {\n  o := Order{7, 420_000}\n  return o\n}", item: "o", place: "stack", says: "", why: "Tashqariga nusxa chiqdi. o ning o'zi freym bilan birga yo'qolaveradi, unga hech kim ko'rsatib turgani yo'q." },
  { fn: "byPointer", code: "func byPointer() *Order {\n  o := Order{7, 420_000}\n  return &o\n}", item: "o", place: "heap", says: "moved to heap: o", why: "Manzil tashqariga chiqdi. Freym yopilgach ham o kerak bo'ladi, shuning uchun kompilyator uni boshidan heap'ga joylaydi." },
  { fn: "passDown", code: "func passDown() int {\n  o := Order{7, 420_000}\n  return read(&o)\n}", item: "o", place: "stack", says: "read: o does not escape", why: "Manzil bor, lekin u pastga berildi. read tugaguncha passDown freymi ochiq turadi. Demak gap & belgisida emas, kim uzoqroq yashashida." },
  { fn: "counter", code: "func counter() func() int {\n  n := 0\n  return func() int { n++; return n }\n}", item: "n", place: "heap", says: "moved to heap: n", why: "Qaytgan funksiya n ni eslab qoldi va keyin ham o'zgartiradi. Closure ushlagan o'zgaruvchi freymdan uzoq yashaydi." },
  { fn: "constBuf", code: "func constBuf() int {\n  b := make([]byte, 1024)\n  return len(b) + int(b[3])\n}", item: "b", place: "stack", says: "make([]byte, 1024) does not escape", why: "make so'zi heap degani emas. Hajmi oldindan ma'lum, kichik va tashqariga chiqmaydi: freymning o'zida turadi." },
  { fn: "bigBuf", code: "func bigBuf() int {\n  b := make([]byte, 10<<20)\n  return len(b) + int(b[3])\n}", item: "b", place: "heap", says: "make([]byte, 10485760) escapes to heap", why: "Hech qayerga chiqmaydi, lekin 10 MB stek uchun juda katta. Bunday bo'lak doim heap'da." },
  { fn: "varBuf", code: "func varBuf(n int) int { // n = 1024\n  b := make([]byte, n)\n  return len(b) + int(b[0])\n}", item: "b", place: "heap", says: "make([]byte, n) does not escape", why: "Tuzoq! Kompilyator \"chiqmaydi\" dedi, lekin hajmni bilmaydi. Shuning uchun stekda 32 bayt joy ajratib qo'yadi, sig'masa, ish vaqtida heap'dan oladi. O'lchov: n = 32 da 0 ta ajratish, 33 da 1 ta." },
  { fn: "show", code: "func show(total int) {\n  fmt.Println(total)\n}", item: "total", place: "heap", says: "total escapes to heap", why: "Println istalgan turni oladi, buning uchun son any ichiga o'raladi. Kompilyator bu qiymat qayerga borishini kuzata olmadi va ehtiyot bo'ldi." },
];
// data:end

export function Escape() {
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [guesses, setGuesses] = useState<Record<number, Place>>({});
  const [ended, setEnded] = useState(false);
  const c = CASES[at];
  const guess = guesses[at];
  const right = Object.entries(guesses).filter(([i, g]) => CASES[Number(i)].place === g).length;

  const box = (
    <motion.div
      layoutId="value-box"
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 20 }}
      className={cn("inline-block rounded-lg border px-3 py-1.5 font-mono text-xs", c.place === "heap" ? "border-amber-400/60 bg-amber-400/15 text-amber-200" : "border-sky-400/60 bg-sky-400/15 text-sky-200")}
    >
      {c.item}
    </motion.div>
  );

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="flex items-baseline justify-between gap-3 border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">
        <span>Taxmin qiling: stack yoki heap?</span>
        <span className="text-xs font-normal text-zinc-400">{right} / {CASES.length} to&apos;g&apos;ri</span>
      </div>
      <div className="flex flex-wrap gap-2 p-4 pb-3">
        {CASES.map((x, i) => (
          <button key={x.fn} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setEnded(false); }} className={cn("rounded-lg border px-2.5 py-1 font-mono text-xs transition", i === at ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-400 hover:border-white/30")}>
            {x.fn}{guesses[i] && (guesses[i] === x.place ? " ✓" : " ✕")}
          </button>
        ))}
      </div>
      <pre className="mx-4 overflow-x-auto rounded-lg bg-white/5 px-3 py-2.5 font-mono text-xs leading-5 text-zinc-200 sm:text-sm sm:leading-6">{c.code}</pre>

      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <div className="min-h-28 rounded-xl border border-sky-400/25 p-3">
          <div className="mb-2 text-xs text-sky-300">Stack</div>
          <div className="mb-1.5 rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">main</div>
          {ended ? (
            <div className="rounded-md border border-dashed border-white/15 px-2 py-1 text-xs text-zinc-500">{c.fn} freymi yopildi{c.place === "stack" && `, ${c.item} ham yo'q`}</div>
          ) : (
            <div className="rounded-md bg-white/10 px-2 py-1.5 font-mono text-xs text-zinc-300">
              <div className="mb-1">{c.fn}</div>
              {guess && c.place === "stack" && box}
            </div>
          )}
        </div>
        <div className="min-h-28 rounded-xl border border-amber-400/25 p-3">
          <div className="mb-2 text-xs text-amber-300">Heap</div>
          {guess && c.place === "heap" && box}
          {guess && c.place === "heap" && ended && <div className="mt-2 text-xs leading-5 text-zinc-400">Freym yopildi, u esa shu yerda. Uni keyin GC tozalaydi.</div>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-4 pb-4">
        {!guess ? (
          <>
            <span className="text-sm text-zinc-400"><b className="font-mono text-zinc-200">{c.item}</b> qayerda yashaydi?</span>
            {(["stack", "heap"] as const).map((p) => (
              <button key={p} type="button" onClick={() => setGuesses({ ...guesses, [at]: p })} className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-zinc-200 capitalize transition hover:border-brand/60">{p}</button>
            ))}
          </>
        ) : ended ? (
          <button type="button" onClick={() => { setAt((at + 1) % CASES.length); setEnded(false); }} className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-black transition hover:opacity-90">Keyingisi</button>
        ) : (
          <button type="button" onClick={() => setEnded(true)} className="rounded-lg bg-brand px-3 py-1.5 text-sm font-semibold text-black transition hover:opacity-90">Funksiya tugadi</button>
        )}
      </div>
      <div role="status" className="min-h-32 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-28">
        {guess ? (
          <>
            <b className={guess === c.place ? "text-emerald-300" : "text-rose-300"}>{guess === c.place ? "To'g'ri." : `Yo'q, ${c.place}.`}</b> {c.why}
            <div className="mt-1 font-mono text-xs break-words text-zinc-500">{c.says ? `kompilyator: ${c.says}` : "kompilyator jim: aytadigan gap yo'q"}</div>
          </>
        ) : "Avval taxmin qiling, keyin kompilyatorning javobini ko'ring."}
      </div>
    </div>
  );
}
