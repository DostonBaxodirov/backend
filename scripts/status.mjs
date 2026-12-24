// Tayyor darslarni tekshiradi va PROGRESS.md dagi "Joriy holat" jadvalini qayta yozadi.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
const at = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => readFileSync(at(p), "utf8");

const { parts } = JSON.parse(read("src/data/curriculum.json"));
const all = parts.flatMap((p) => p.sections.flatMap((s) => s.topics.map((t) => ({ ...t, slug: t.id.replace(".", "-"), part: p, section: s }))));
const written = [...read("src/content/registry.ts").matchAll(/^\s*"([\d-]+)":\s*\(\)\s*=>\s*import\("\.\/topics\/([\d-]+)"\)/gm)];
const errors = [];
const REQUIRED = ["Callout", "CodeBlock", "DoDont", "UseCases", "Interview", "Quiz", "Exercise", "KeyPoints"];
const ANIM = /<(FlowDiagram|SequenceDiagram|StepPlayer|Terminal|LineChart|BarChart)\b|components\/viz\//;

for (const [, slug, file] of written) {
  if (slug !== file) errors.push(`${slug}: registry boshqa faylga ulangan (${file})`);
  if (!all.some((t) => t.slug === slug)) errors.push(`${slug}: curriculum'da yo'q`);
  const path = `src/content/topics/${slug}.tsx`;
  if (!existsSync(at(path))) { errors.push(`${slug}: ${path} yo'q`); continue; }
  const src = read(path);
  if (!src.includes(`id: "${slug.replace("-", ".")}"`)) errors.push(`${slug}: meta.id mos emas`);
  for (const c of REQUIRED) if (!src.includes(`<${c}`)) errors.push(`${slug}: majburiy <${c}> yo'q`);
  if (!src.includes('type="production"')) errors.push(`${slug}: "Real loyihada" (Callout type="production") yo'q`);
  if (!ANIM.test(src)) errors.push(`${slug}: animatsiya yoki grafik yo'q`);
}
const done = new Set(written.map((m) => m[1]));
for (const f of readdirSync(at("src/content/topics"))) {
  const slug = f.replace(".tsx", "");
  if (f !== "_TEMPLATE.tsx" && !done.has(slug)) errors.push(`${slug}: fayl bor, lekin registry.ts da yo'q (chala dars?)`);
}

const ready = all.filter((t) => done.has(t.slug));
const last = ready.at(-1);
const next = all.find((t) => !done.has(t.slug));
const name = (t) => `${t.id} — ${t.title}`;
const table = [
  "| Ko'rsatkich | Qiymat |", "|---|---|",
  `| Tayyor mavzular | **${ready.length} / ${all.length}** |`,
  `| Oxirgi tayyor mavzu | ${last ? name(last) : "—"} |`,
  `| **Keyingi mavzu** | ${next ? `**${name(next)}** (\`src/content/topics/${next.slug}.tsx\`)` : "Hammasi tayyor 🎉"} |`,
  ...(next ? [`| Joriy qism / bo'lim | ${next.part.part}-qism "${next.part.title}" → ${next.section.id}-bo'lim "${next.section.title}"${next.group ? ` → ${next.group}` : ""} |`] : []),
  "", "| Qism | Bo'limlar | Mavzular | Tayyor |", "|---|---|---|---|",
  ...parts.map((p) => {
    const ts = all.filter((t) => t.part === p);
    return `| ${p.part}. ${p.title} | ${p.sections[0].id}–${p.sections.at(-1).id} | ${ts.length} | ${ts.filter((t) => done.has(t.slug)).length} |`;
  }),
].join("\n");

const md = read("PROGRESS.md");
const re = /(<!-- STATUS:BEGIN[^>]*-->\n)[\s\S]*?(<!-- STATUS:END -->)/;
if (!re.test(md)) errors.push("PROGRESS.md: STATUS belgilari topilmadi");
else writeFileSync(at("PROGRESS.md"), md.replace(re, (_, a, b) => a + table + "\n" + b));

console.log(`Tayyor: ${ready.length}/${all.length}. Keyingi: ${next ? name(next) : "—"}`);
if (errors.length) { console.error("\nXatolar:\n- " + errors.join("\n- ")); process.exit(1); }
