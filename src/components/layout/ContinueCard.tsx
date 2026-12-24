"use client";

import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { resumeSlug, useLearner } from "@/lib/progress";

export type LessonRef = { slug: string; id: string; title: string; section: string };

/** Bosh sahifadagi asosiy tugma: yangi o'quvchiga "boshlash", qaytganga "davom ettirish". */
export function ContinueCard({ lessons, first }: { lessons: LessonRef[]; first: string }) {
  const s = useLearner();
  const slug = resumeSlug(s, lessons.map((l) => l.slug));
  const l = lessons.find((x) => x.slug === slug);

  if (!l) {
    return (
      <Link href={`/learn/${first}`} className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 font-semibold text-black transition hover:brightness-110">
        {s.last ? "Birinchi darsga qaytish" : "O'rganishni boshlash"} <ArrowRight size={18} />
      </Link>
    );
  }
  const pct = s.pos[l.slug]?.pct ?? 0;
  return (
    <Link href={`/learn/${l.slug}`} className="group flex w-full max-w-xl items-center gap-4 rounded-2xl border border-brand/40 bg-brand/10 p-4 transition hover:bg-brand/15">
      <PlayCircle size={34} className="shrink-0 text-brand" />
      <div className="min-w-0 flex-1">
        <div className="text-xs text-brand">Davom ettirish · {l.section}</div>
        <div className="truncate font-semibold text-white">{l.id} {l.title}</div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <span className="font-mono text-xs text-zinc-400">{pct}%</span>
    </Link>
  );
}
