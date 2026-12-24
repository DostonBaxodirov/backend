"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/cn";

/** Bitta g'oya bir nechta tilda. `content` ichiga <CodeBlock /> beriladi (server'da render bo'ladi). */
export function CodeTabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="my-6">
      <div role="tablist" className="flex flex-wrap gap-1">
        {tabs.map((t, k) => (
          <button key={t.label} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)} className={cn("rounded-lg px-3 py-1.5 text-sm font-medium transition", k === i ? "bg-brand text-black" : "text-zinc-400 hover:bg-white/10")}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, k) => <div key={t.label} role="tabpanel" hidden={k !== i} className="[&_.code-block]:mt-2">{t.content}</div>)}
    </div>
  );
}
