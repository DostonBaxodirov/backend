import Link from "next/link";
import { BookOpen, Code2, Layers, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/anim/FadeIn";
import { ContinueCard } from "@/components/layout/ContinueCard";
import { isWritten } from "@/content/registry";
import { curriculum, topics } from "@/lib/curriculum";

export default function Home() {
  const first = topics[0];
  const ready = topics.filter((t) => isWritten(t.slug));

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand/20 via-[#0b1220] to-[#07090d] p-10 md:p-14">
        <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-brand/20 blur-3xl" />
        <FadeIn>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs text-brand">
            <Sparkles size={13} /> {curriculum.total_topics} mavzu · {curriculum.total_sections} bo&apos;lim
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
            Noldan <span className="text-brand">Senior backend</span> dasturchigacha
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
            Har bir mavzu alohida dars: hayotiy o&apos;xshatishlar, ishlaydigan kod misollari, animatsion vizualizatsiyalar,
            ichki mexanizm tahlili, best practice&apos;lar, intervyu savollari va amaliy mashqlar.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ContinueCard first={first.slug} lessons={ready.map((t) => ({ slug: t.slug, id: t.id, title: t.title, section: t.sectionTitle }))} />
            <span className="inline-flex items-center rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-400">
              Tayyor darslar: <b className="ml-1 text-white">{ready.length}</b>&nbsp;/ {topics.length}
            </span>
          </div>
        </FadeIn>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { icon: BookOpen, t: "Maydalab tushuntirish", d: "Har bir darsda faqat bitta tushuncha — chuqur va to'liq." },
          { icon: Code2, t: "Real kod", d: "Ishlaydigan misollar va real loyihalardagi qo'llanishi." },
          { icon: Layers, t: "Senior daraja", d: "Ichki ishlash mexanizmi, trade-off'lar va production amaliyoti." },
        ].map(({ icon: Icon, t, d }, i) => (
          <FadeIn key={t} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <Icon className="mb-3 text-brand" size={22} />
              <div className="font-semibold text-white">{t}</div>
              <div className="mt-1 text-sm text-zinc-400">{d}</div>
            </div>
          </FadeIn>
        ))}
      </section>

      <h2 className="mb-5 mt-14 text-2xl font-bold text-white">O&apos;quv yo&apos;li</h2>
      <div className="space-y-8">
        {curriculum.parts.map((p) => (
          <FadeIn key={p.part}>
            <div>
              <div className="mb-3 flex items-baseline gap-3">
                <span className="font-mono text-sm text-brand">{String(p.part).padStart(2, "0")}</span>
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {p.sections.map((s) => (
                  <Link key={s.id} href={`/section/${s.id}`} className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 transition hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white/[0.04]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">{s.id}-bo&apos;lim</span>
                      <span className="text-xs text-zinc-600">{s.topics.length} mavzu</span>
                    </div>
                    <div className="mt-1 font-medium text-zinc-100 group-hover:text-brand">{s.title}</div>
                    <div className="mt-2 line-clamp-2 text-xs text-zinc-500">{s.topics.slice(0, 5).map((t) => t.title).join(" · ")}</div>
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </main>
  );
}
