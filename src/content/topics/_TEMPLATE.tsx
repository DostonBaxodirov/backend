/**
 * DARS SHABLONI: `cp _TEMPLATE.tsx <slug>.tsx`, so'ng `src/content/registry.ts` ga bitta qator qo'shing.
 * Tuzilish va sifat talablari — PROGRESS.md, 3-bo'lim. Bu faylning o'zi registry'ga QO'SHILMAYDI.
 * Mavzuga keraksiz komponentni o'chiring, lekin ★ bo'limlar doim qoladi.
 */
import {
  BarChart,
  Callout,
  CodeBlock,
  CodeTabs,
  Compare,
  DoDont,
  Exercise,
  FlowDiagram,
  Interview,
  KeyPoints,
  LineChart,
  Quiz,
  Section,
  SequenceDiagram,
  StepPlayer,
  Terminal,
  UseCases,
} from "@/components/lesson";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "0.0",
  summary: "Mavzuning 1–2 jumlali qisqa tavsifi.",
  level: "boshlang'ich",
  minutes: 15,
  prerequisites: [],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>Muammo: bu tushunchasiz nima qiyin bo'lardi?</p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish">
        <Callout type="analogy">
          <p>Kundalik hayotdan misol. Oxirida: o'xshatishning qaysi qismi nimaga mos kelishi.</p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Birinchi qism</h3>
        <p>Oddiydan murakkabga, maydalab.</p>
      </Section>

      <Section id="vizual" title="Animatsiyada ko'ramiz">
        <FlowDiagram
          title="So'rov yo'li"
          nodes={[
            { id: "client", label: "Client", icon: "📱", x: 12, y: 50 },
            { id: "api", label: "API", icon: "⚙️", x: 50, y: 50 },
            { id: "cache", label: "Redis", icon: "⚡", x: 87, y: 22 },
            { id: "db", label: "PostgreSQL", icon: "🗄️", x: 87, y: 78 },
          ]}
          steps={[
            { from: "client", to: "api", label: "GET /users/42", note: "Client so'rov yuboradi." },
            { from: "api", to: "cache", label: "GET user:42", note: "API avval keshni tekshiradi." },
            { from: "cache", to: "api", label: "miss", kind: "error", note: "Keshda yo'q." },
            { from: "api", to: "db", label: "SELECT …", note: "Shuning uchun bazaga boradi." },
            { from: "db", to: "api", label: "1 qator", note: "Baza javob qaytaradi." },
            { from: "api", to: "client", label: "200 OK", note: "Client javobni oladi." },
          ]}
        />
        <SequenceDiagram
          title="Vaqt bo'yicha"
          actors={["Client", "API", "Baza"]}
          messages={[
            { from: "Client", to: "API", label: "POST /orders" },
            { from: "API", to: "API", label: "validatsiya" },
            { from: "API", to: "Baza", label: "INSERT" },
            { from: "Baza", to: "API", label: "id = 7", reply: true },
            { from: "API", to: "Client", label: "201 Created", reply: true },
          ]}
        />
        <StepPlayer
          title="Jarayon qadam-baqadam"
          steps={[
            { title: "1-qadam", body: <p>…</p> },
            { title: "2-qadam", body: <p>…</p> },
          ]}
        />
      </Section>

      <Section id="grafik" title="Raqamlarda">
        <LineChart
          title="Yuklama oshganda kechikish"
          source="Tushuntirish uchun taxminiy raqamlar, real o'lchov emas."
          unit="ms"
          xLabel="RPS"
          x={[100, 200, 400, 800, 1600]}
          series={[
            { name: "Keshsiz", values: [20, 24, 45, 130, 420] },
            { name: "Kesh bilan", values: [4, 4, 5, 8, 15] },
          ]}
        />
        <BarChart
          title="Operatsiya vaqti"
          source="Tushuntirish uchun taxminiy raqamlar, real o'lchov emas."
          unit="ms"
          data={[{ label: "Redis", value: 0.5 }, { label: "PostgreSQL", value: 5 }]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <CodeTabs
          tabs={[
            {
              label: "Go",
              content: (
                <CodeBlock
                  title="main.go"
                  highlight={[6]}
                  code={`
                    package main

                    import "fmt"

                    func main() {
                        fmt.Println("Salom, backend!")
                    }
                  `}
                  output={`Salom, backend!`}
                />
              ),
            },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="main.ts" code={`console.log("Salom, backend!");`} output={`Salom, backend!`} /> },
          ]}
        />
        <Terminal lines={[{ cmd: "curl -i localhost:8080/health", out: "HTTP/1.1 200 OK" }]} />
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production">
          <p>Aniq senariy: tizim (masalan, internet-do'kon), yuklama, qaror, natija, nima buzilishi mumkin.</p>
        </Callout>
        <UseCases items={[{ icon: "🛒", title: "Internet-do'kon", body: "…" }]} />
      </Section>

      <Section id="ichki" title="Ichkarida nima bo'ladi?">
        <Callout type="senior">
          <p>Ichki mexanizm va trade-off'lar.</p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Muqobillar bilan taqqoslash">
        <Compare head={["Mezon", "A", "B"]} rows={[["Tezlik", "…", "…"]]} />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont bad={<CodeBlock code={`// yomon`} />} good={<CodeBlock code={`// yaxshi`} />} />
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning">
          <p>Xato, uning oqibati va undan qochish yo'li.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview items={[{ q: "Savol?", a: <p>Javob.</p> }]} />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz questions={[{ q: "Savol?", options: ["A", "B", "C"], answer: 0, explain: "Izoh." }]} />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise title="Mashq nomi" level="boshlang'ich" solution={<CodeBlock code={`// yechim`} />}>
          <p>Mashq sharti.</p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints items={["Birinchi asosiy fikr", "Ikkinchi asosiy fikr"]} />
      </Section>
    </>
  );
}
