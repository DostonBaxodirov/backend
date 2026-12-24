"use client";

import { useSyncExternalStore } from "react";

/**
 * O'quvchi holati — bitta localStorage kalitida saqlanadi:
 * tugatilgan mavzular, oxirgi ochilgan dars, har darsdagi o'qish joyi va test javoblari.
 * DIQQAT: localStorage origin'ga (host + port) bog'liq, shuning uchun port doim 3001.
 */
const KEY = "backend-academy:v1";

/** Piksel emas, "qaysi bo'limning qancha qismi" saqlanadi — ekran kengligi o'zgarsa ham to'g'ri joy topiladi. */
export type ReadingPos = { section: string; frac: number; pct: number };

export type LearnerState = {
  completed: string[];
  last: string | null;
  pos: Record<string, ReadingPos>;
  quiz: Record<string, (number | null)[]>;
};

const EMPTY: LearnerState = { completed: [], last: null, pos: {}, quiz: {} };

let cache: LearnerState | null = null;
const listeners = new Set<() => void>();

export function getState(): LearnerState {
  if (cache) return cache;
  try {
    cache = { ...EMPTY, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<LearnerState>) };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function update(patch: (s: LearnerState) => Partial<LearnerState>) {
  // Boshqa tab yozgan o'zgarishlarni yo'qotmaslik uchun avval qayta o'qiymiz.
  cache = null;
  const cur = getState();
  cache = { ...cur, ...patch(cur) };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Xotira to'la yoki yopiq rejim: holat shu tab yopilguncha ishlaydi.
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLearner(): LearnerState {
  return useSyncExternalStore(subscribe, getState, () => EMPTY);
}

export function toggleCompleted(slug: string) {
  update((s) => {
    if (s.completed.includes(slug)) return { completed: s.completed.filter((x) => x !== slug) };
    // Tugatilgan dars qayta ochilsa boshidan boshlansin.
    const pos = { ...s.pos };
    delete pos[slug];
    return { completed: [...s.completed, slug], pos };
  });
}

export const setLast = (slug: string) => {
  if (getState().last !== slug) update(() => ({ last: slug }));
};
export const savePos = (slug: string, p: ReadingPos) => update((s) => ({ pos: { ...s.pos, [slug]: p } }));
export const saveQuiz = (key: string, picked: (number | null)[]) => update((s) => ({ quiz: { ...s.quiz, [key]: picked } }));

/**
 * O'quvchi qaysi darsdan davom etishi kerak. `written` — tayyor darslar, tartib bo'yicha.
 * Oxirgi dars tugatilmagan bo'lsa — o'sha; tugatilgan bo'lsa — undan keyingi tugatilmagani.
 */
export function resumeSlug(s: LearnerState, written: string[]): string | null {
  if (!s.last) return null;
  const i = written.indexOf(s.last);
  if (i >= 0 && !s.completed.includes(s.last)) return s.last;
  const todo = (x: string) => !s.completed.includes(x);
  return written.slice(i + 1).find(todo) ?? written.find(todo) ?? null;
}
