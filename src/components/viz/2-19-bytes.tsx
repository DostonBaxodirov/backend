"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

// sim:start
type Format = "json" | "msgpack" | "protobuf";
type Kind = "name" | "type" | "value" | "mark";
type Segment = { bytes: number[]; kind: Kind; note: string };
type Order = { id: number; sku: string; paid: boolean };

const ascii = (s: string) => [...s].map((c) => c.charCodeAt(0));
const seg = (bytes: number[], kind: Kind, note: string): Segment => ({ bytes, kind, note });

function toJson(o: Order): Segment[] {
  const text = (s: string, kind: Kind, note: string) => seg(ascii(s), kind, note);
  const name = (n: string) => text(`"${n}"`, "name", `Maydon nomi "${n}". Har bir xabarda qaytadan yoziladi.`);
  return [
    text("{", "mark", "Obyekt boshlandi."),
    name("id"),
    text(":", "mark", "Nom tugadi, qiymat keladi."),
    text(String(o.id), "value", `${o.id} soni raqamma-raqam matn qilib yozilgan: har raqam bir bayt.`),
    text(",", "mark", "Keyingi maydon."),
    name("sku"),
    text(":", "mark", "Nom tugadi, qiymat keladi."),
    text(`"${o.sku}"`, "value", "Matn qo'shtirnoq ichida. Qayerda tugashini bilish uchun har bayt ko'rib chiqiladi."),
    text(",", "mark", "Keyingi maydon."),
    name("paid"),
    text(":", "mark", "Nom tugadi, qiymat keladi."),
    text(String(o.paid), "value", `Mantiqiy qiymat ${o.paid ? 4 : 5} ta harf bilan yozilgan.`),
    text("}", "mark", "Obyekt tugadi."),
  ];
}

function toMsgpack(o: Order): Segment[] {
  const name = (n: string) => [seg([0xa0 | n.length], "type", `Turi va uzunligi bitta baytda: ${n.length} baytli matn.`), seg(ascii(n), "name", `Maydon nomi "${n}". JSON kabi har xabarda takrorlanadi.`)];
  const id = o.id < 128 ? [seg([o.id], "value", `128 dan kichik son bitta baytga sig'adi: turi ham, qiymati ham shu.`)] : o.id < 256 ? [seg([0xcc], "type", "Turi: 1 baytli musbat son."), seg([o.id], "value", `${o.id} bitta baytda.`)] : o.id < 65536 ? [seg([0xcd], "type", "Turi: 2 baytli musbat son."), seg([o.id >> 8, o.id & 255], "value", `${o.id} ikkilik ko'rinishda, katta bayt oldinda.`)] : [seg([0xce], "type", "Turi: 4 baytli musbat son."), seg([o.id >>> 24, (o.id >> 16) & 255, (o.id >> 8) & 255, o.id & 255], "value", `${o.id} ikkilik ko'rinishda, katta bayt oldinda.`)];
  return [
    seg([0x83], "type", "Obyekt, ichida 3 ta maydon. Yopuvchi belgi kerak emas."),
    ...name("id"),
    ...id,
    ...name("sku"),
    seg([0xa0 | o.sku.length], "type", `${o.sku.length} baytli matn.`),
    seg(ascii(o.sku), "value", `"${o.sku}". Uzunligi oldindan ma'lum, qo'shtirnoq kerak emas.`),
    ...name("paid"),
    seg([o.paid ? 0xc3 : 0xc2], "value", `${o.paid} bitta baytda.`),
  ];
}

function varint(n: number): number[] {
  const out: number[] = [];
  while (n >= 128) {
    out.push((n % 128) | 128);
    n = Math.floor(n / 128);
  }
  return [...out, n];
}

function toProtobuf(o: Order): Segment[] {
  const id = varint(o.id);
  return [
    seg([0x08], "type", "1-maydon, turi varint (1 × 8 + 0). Nom yo'q: 1 raqami id ekani .proto faylda yozilgan."),
    seg(id, "value", id.length === 1 ? `${o.id} — varint, bir bayt.` : `${o.id} — varint: har baytda 7 bit son, sakkizinchi bit "davomi bor" degani. Katta son ko'proq bayt oladi.`),
    seg([0x12], "type", "2-maydon, turi uzunlikli (2 × 8 + 2)."),
    seg([o.sku.length], "type", `Uzunligi: ${o.sku.length} bayt.`),
    seg(ascii(o.sku), "value", `"${o.sku}" matnining o'zi.`),
    ...(o.paid ? [seg([0x18], "type", "3-maydon, turi varint (3 × 8 + 0)."), seg([1], "value", "true — 1.")] : []),
  ];
}

const encode: Record<Format, (o: Order) => Segment[]> = { json: toJson, msgpack: toMsgpack, protobuf: toProtobuf };
// sim:end

const FORMATS: { id: Format; label: string }[] = [
  { id: "json", label: "JSON" },
  { id: "msgpack", label: "MessagePack" },
  { id: "protobuf", label: "Protobuf" },
];
const KINDS: Record<Kind, { label: string; box: string; bar: string }> = {
  name: { label: "maydon nomi", box: "border-amber-400/50 bg-amber-400/15 text-amber-100", bar: "bg-amber-400" },
  type: { label: "tur va uzunlik", box: "border-sky-400/50 bg-sky-400/15 text-sky-100", bar: "bg-sky-400" },
  value: { label: "qiymat", box: "border-emerald-400/50 bg-emerald-400/15 text-emerald-100", bar: "bg-emerald-400" },
  mark: { label: "belgilar", box: "border-zinc-500/50 bg-zinc-500/15 text-zinc-300", bar: "bg-zinc-500" },
};
const size = (s: Segment[]) => s.reduce((n, x) => n + x.bytes.length, 0);

export function Bytes() {
  const [format, setFormat] = useState<Format>("json");
  const [id, setId] = useState(1042);
  const [paid, setPaid] = useState(true);
  const [picked, setPicked] = useState<number | null>(null);
  const order: Order = { id, sku: "KB-1", paid };
  const segments = encode[format](order);
  const total = size(segments);
  const chip = (on: boolean) => cn("rounded-lg border px-3 py-1.5 text-xs transition", on ? "border-brand/70 bg-brand/15 text-zinc-100" : "border-white/10 text-zinc-300 hover:border-white/30");
  const kinds = (Object.keys(KINDS) as Kind[]).map((k) => ({ k, n: size(segments.filter((s) => s.kind === k)) })).filter((x) => x.n > 0);
  const note = picked !== null && segments[picked]
    ? segments[picked].note
    : format === "protobuf" && !paid
      ? "paid = false umuman yozilmadi: proto3 da nol va false sukut qiymat. O'quvchi maydonni ko'rmasa, false deb oladi. Shuning uchun \"yuborilmagan\" va \"false\" ni farqlab bo'lmaydi."
      : "Istalgan bo'lakni bosing: u nimani bildirishi shu yerda chiqadi.";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1117]">
      <div className="border-b border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200">Sinab ko&apos;ring: simdan aynan nima o&apos;tadi?</div>
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap gap-2">
          {FORMATS.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === format} onClick={() => { setFormat(f.id); setPicked(null); }} className={chip(f.id === format)}>
              {f.label} <span className="ml-1 font-mono text-zinc-400">{size(encode[f.id](order))} B</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-zinc-500">id:</span>
          {[1, 1042, 1000000].map((v) => (
            <button key={v} type="button" aria-pressed={v === id} onClick={() => { setId(v); setPicked(null); }} className={cn(chip(v === id), "font-mono")}>{v}</button>
          ))}
          <span className="flex items-center gap-2">
            <span className="font-mono text-xs text-zinc-500">paid:</span>
            <button type="button" aria-label={`paid: ${paid}`} onClick={() => { setPaid(!paid); setPicked(null); }} className={cn(chip(paid), "font-mono")}>{String(paid)}</button>
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-black/30 p-3">
          {segments.map((s, i) => (
            <button key={i} type="button" aria-pressed={i === picked} aria-label={s.note} onClick={() => setPicked(i === picked ? null : i)} className={cn("rounded border px-1.5 py-1 text-left font-mono text-xs leading-5 transition", KINDS[s.kind].box, i === picked && "ring-2 ring-white/70")}>
              {format === "json" ? String.fromCharCode(...s.bytes) : s.bytes.map((b) => b.toString(16).padStart(2, "0")).join(" ")}
            </button>
          ))}
        </div>
        <div>
          <div className="flex h-2.5 overflow-hidden rounded-full">
            {kinds.map(({ k, n }) => <div key={k} className={KINDS[k].bar} style={{ width: `${(n / total) * 100}%` }} />)}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
            {kinds.map(({ k, n }) => (
              <span key={k} className="flex items-center gap-1.5"><i className={cn("size-2 rounded-full", KINDS[k].bar)} />{KINDS[k].label}: <strong className="font-mono text-zinc-200">{n}</strong></span>
            ))}
          </div>
        </div>
      </div>
      <div role="status" className="min-h-28 border-t border-white/10 px-4 py-3 text-sm leading-6 text-zinc-300 sm:min-h-20">{note}</div>
    </div>
  );
}
