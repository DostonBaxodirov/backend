"use client";

import { AnimatePresence, motion } from "motion/react";
import { BookmarkCheck } from "lucide-react";
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { getState, savePos, setLast } from "@/lib/progress";

const LessonContext = createContext<string>("");
/** Joriy dars slug'i (Quiz javoblarini saqlash uchun). */
export const useLessonSlug = () => useContext(LessonContext);

const LINE = 100; // ekran tepasidan "o'qish chizig'i", px (header balandligidan sal past)

/** Dars o'rami: oxirgi darsni eslab qoladi, o'qish joyini saqlaydi va qayta kirganda tiklaydi. */
export function LessonShell({ slug, track, children }: { slug: string; track: boolean; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [resumed, setResumed] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!track || !root) return;
    setLast(slug);

    const sections = () => Array.from(root.querySelectorAll<HTMLElement>("section[id]"));
    let ready = false; // tiklash tugamaguncha saqlamaymiz, aks holda eski joy ustiga 0 yoziladi
    let timer: ReturnType<typeof setTimeout> | undefined;

    const save = () => {
      timer = undefined;
      if (!ready || getState().completed.includes(slug)) return;
      const box = root.getBoundingClientRect();
      if (!box.height) return; // sahifa yashirilgan
      const cur = sections().findLast((s) => s.getBoundingClientRect().top <= LINE);
      const pct = Math.min(100, Math.max(0, Math.round(((window.innerHeight - box.top) / box.height) * 100)));
      if (!cur) return savePos(slug, { section: "", frac: 0, pct: 0 });
      const r = cur.getBoundingClientRect();
      savePos(slug, { section: cur.id, frac: Math.min(1, (LINE - r.top) / r.height), pct });
    };
    const onScroll = () => { timer ??= setTimeout(save, 250); };
    const flush = () => { clearTimeout(timer); save(); };

    const pos = getState().pos[slug];
    const target = pos?.section && !location.hash ? sections().find((s) => s.id === pos.section) : undefined;
    const raf = requestAnimationFrame(() => {
      if (target && pos) {
        const r = target.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r.top + r.height * pos.frac - LINE, behavior: "instant" });
        setResumed(true);
      }
      ready = true;
    });
    const hide = setTimeout(() => setResumed(false), 7000);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", flush);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      clearTimeout(hide);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", flush);
    };
  }, [slug, track]);

  return (
    <LessonContext value={slug}>
      <article ref={ref} data-lesson={slug} className="min-w-0 max-w-3xl flex-1">{children}</article>
      <AnimatePresence>
        {resumed && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl border border-brand/40 bg-[#10160c] px-4 py-3 text-sm text-zinc-200 shadow-2xl shadow-black/60"
          >
            <BookmarkCheck size={17} className="shrink-0 text-brand" />
            Qolgan joyingizdan davom etyapsiz
            <button type="button" className="font-semibold text-brand hover:underline" onClick={() => { window.scrollTo({ top: 0 }); setResumed(false); }}>
              Boshidan
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </LessonContext>
  );
}
