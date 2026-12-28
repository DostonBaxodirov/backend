import Link from "next/link";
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
  UseCases,
} from "@/components/lesson";
import { EventLoopOrder } from "@/components/viz/1-14-event-loop";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.14",
  summary: "Node.js va TypeScript backend'da: event loop tartibi, turlar qayerda tugaydi, stream'lar, npm xavfsizligi. Frontend bilan bitta til nima beradi va nimasi xavfli.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["1-7", "1-13"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Kichik jamoa, uch dasturchi, hammasi React yozadi. Endi server kerak. Yangi til o'rganish — oylar, yangi odam olish — pul. Lekin ular biladigan til serverda ham
          ishlaydi: <strong>JavaScript</strong>. Shu sabab juda ko'p loyiha Node.js'da boshlanadi va ko'pi unda qolib ham ketadi.
        </p>
        <p>
          <strong>Node.js</strong> — brauzersiz ishlaydigan JavaScript muhiti. 2009-yilda Ryan Dahl yaratgan: Chrome'ning V8 dvigateliga fayl va tarmoq bilan ishlashni qo'shgan.{" "}
          <strong>TypeScript</strong> — JavaScript'ga turlar qo'shadigan til, 2012-yilda Microsoft chiqargan. Bugun jiddiy backend deyarli doim TypeScript'da yoziladi.
        </p>
        <Callout type="info">
          <p>
            Kodlar <strong>Node 24 LTS</strong> da ishga tushirilgan. U <code>.ts</code> faylni to'g'ridan-to'g'ri ishlatadi. Node'dan tashqari Deno va Bun ham bor, biz eng ko'p
            tarqalganini olamiz.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: bitta tezkor ofitsiant">
        <Callout type="analogy">
          <p>
            Restoranda bitta ofitsiant bor, lekin juda chaqqon. Buyurtmani oladi, oshxonaga beradi va <strong>kutib turmaydi</strong>: boshqa stolga ketadi. Taom tayyor bo'lsa,
            qo'ng'iroq chalinadi. Shunday qilib bir o'zi ellikta stolga ulguradi.
          </p>
          <p>
            Lekin bir mijoz undan hisobni ustunma-ustun qo'lda qo'shib berishni so'rasa, <strong>butun restoran</strong> qotadi. Ofitsiant — event loop, oshxona — baza va tarmoq,
            qo'ng'iroq — callback, qo'lda hisoblash — og'ir hisob-kitob. TypeScript esa buyurtma daftaridagi bosma katakchalar: xatoni yozayotganda ko'rsatadi, lekin
            mijoz nima deganini tekshirmaydi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Node'ni Node qilgan to'rt narsa">
        <h3>1. Bitta oqim va event loop</h3>
        <p>
          JavaScript kodingiz bitta oqimda ishlaydi. Tarmoqni operatsion tizim kuzatadi, tayyor bo'lgach, <strong>event loop</strong> kerakli funksiyani chaqiradi. Og'ir hisob uni
          to'xtatib qo'yishini <Link href="/learn/1-7">1.7-darsda</Link> o'lchagan edik. Yaxshi tomoni: ikki <code>await</code> orasidagi kod hech qachon bo'linmaydi, oddiy
          hisoblagichga qulf kerak emas.
        </p>
        <h3>2. Promise va async/await</h3>
        <p>
          <strong>Promise</strong> — keyin keladigan qiymat yoki xato. U yaratilgan zahoti ish <strong>allaqachon boshlangan</strong> bo'ladi (Python'da esa coroutine
          kutilmaguncha boshlanmaydi). <code>await</code> uni kutadi.
        </p>
        <h3>3. TypeScript: turlar faqat yozish paytida</h3>
        <p>
          Kod ishga tushishidan oldin turlar <strong>o'chirib tashlanadi</strong>. Node hech qanday tekshiruv qilmaydi, tekshiruv — alohida qadam: <code>tsc --noEmit</code>.
          Turlar <strong>tuzilishga</strong> qarab mos keladi, Go interface'iga o'xshab.
        </p>
        <h3>4. npm: dunyodagi eng katta paketlar ombori</h3>
        <p>
          Deyarli hamma narsaga tayyor paket bor. Teskari tomoni: bitta paket o'nlab boshqasini olib keladi va ularning har biri sizning serveringizda ishlaydigan <strong>begona
          kod</strong>.
        </p>
      </Section>

      <Section id="vizual" title="Event loop tartibi">
        <EventLoopOrder />
        <p>
          Amaliy ma'nosi: <code>await</code> dan keyingi kod "keyin" emas, joriy kod tugashi bilanoq ishlaydi. Cheksiz microtask yaratsangiz, tarmoq hodisalariga navbat{" "}
          <strong>umuman yetmaydi</strong>.
        </p>
        <FlowDiagram
          title="TypeScript qayerda himoya qiladi, qayerda yo'q"
          height={300}
          interval={2600}
          nodes={[
            { id: "e", label: "Muharrir", icon: "📝", x: 11, y: 25 },
            { id: "t", label: "tsc", icon: "🧪", x: 45, y: 25 },
            { id: "n", label: "Node.js", icon: "🟢", x: 84, y: 25 },
            { id: "p", label: "Tekshiruv", icon: "🛂", x: 84, y: 78 },
            { id: "c", label: "Client", icon: "📱", x: 45, y: 78 },
          ]}
          steps={[
            { from: "e", to: "t", label: "kod", note: "Turlar shu yerda tekshiriladi: CI'da va muharrirda." },
            { from: "t", to: "e", label: "TS2322", kind: "error", note: "Matnni songa berdingiz. Xato production'ga yetib bormadi." },
            { from: "t", to: "n", label: "turlarsiz kod", note: "Ishga tushganda turlar yo'q. Oddiy JavaScript qoldi." },
            { from: "c", to: "p", label: "qty: \"2\"", note: "Client'dan kelgan JSON haqida tsc hech narsa bilmaydi." },
            { from: "p", to: "c", label: "400", kind: "error", note: "Shuning uchun chegarada ish vaqtidagi tekshiruv turishi shart." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. To'liq kichik servis: Fastify</h3>
        <p>
          Eng mashhur framework — Express, kattaroq jamoalarda NestJS ham ko'p. Biz <strong>Fastify</strong>'ni olamiz: ixcham, log va test vositasi o'zida.
        </p>
        <CodeTabs
          tabs={[
            { label: "app.ts", content: <CodeBlock lang="ts" title="app.ts" highlight={[6, 21, 26]} code={`import Fastify, { type FastifyInstance } from "fastify";

export type Product = { id: string; name: string; price: number };

export interface Store {
  find(id: string): Promise<Product | undefined>;
}

export class MemoryStore implements Store {
  #data = new Map([["kb-1", { id: "kb-1", name: "Klaviatura", price: 350_000 }]]);

  async find(id: string) {
    return this.#data.get(id);
  }
}

export function buildApp(store: Store, logger = false): FastifyInstance {
  const app = Fastify({ logger });

  app.get<{ Params: { id: string } }>("/api/products/:id", async (req, reply) => {
    const product = await store.find(req.params.id);
    if (!product) return reply.code(404).send({ error: "topilmadi" });
    return product;
  });

  app.setErrorHandler((err, req, reply) => {
    req.log.error(err, "so'rov bajarilmadi"); // tafsilot faqat logda
    return reply.code(500).send({ error: "ichki xato" });
  });

  return app;
}`} /> },
            { label: "server.ts", content: <CodeBlock lang="ts" title="server.ts" highlight={[6]} code={`import { buildApp, MemoryStore } from "./app.ts";

const app = buildApp(new MemoryStore(), true);
await app.listen({ port: 18080 });

process.once("SIGTERM", async () => {
  await app.close(); // yangi so'rov olinmaydi, boshlangani tugaydi
});`} /> },
            { label: "Test", content: <CodeBlock lang="ts" title="app.test.ts" highlight={[5, 19, 22]} code={`import assert from "node:assert/strict";
import { test } from "node:test";
import { buildApp, MemoryStore, type Store } from "./app.ts";

const broken: Store = {
  async find() {
    throw new Error("baza javob bermadi: 10.0.0.5");
  },
};

const cases = [
  { name: "bor", store: new MemoryStore(), id: "kb-1", code: 200, text: "Klaviatura" },
  { name: "yo'q", store: new MemoryStore(), id: "zz", code: 404, text: "topilmadi" },
  { name: "baza yiqildi", store: broken, id: "kb-1", code: 500, text: "ichki xato" },
];

for (const c of cases) {
  test(c.name, async () => {
    const res = await buildApp(c.store).inject(\`/api/products/\${c.id}\`); // port ochilmaydi
    assert.equal(res.statusCode, c.code);
    assert.ok(res.body.includes(c.text));
    assert.ok(!res.body.includes("10.0.0.5")); // ichki tafsilot chiqmadi
  });
}`} output={`✔ bor (45.769208ms)
✔ yo'q (2.026203ms)
✔ baza yiqildi (1.867842ms)
ℹ pass 3
ℹ fail 0`} /> },
            { label: "tsconfig.json", content: <CodeBlock lang="json" title="tsconfig.json" highlight={[6, 7]} code={`{
  "compilerOptions": {
    "target": "esnext",
    "module": "nodenext",
    "types": ["node"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true
  }
}`} /> },
          ]}
        />
        <p>
          <code>buildApp</code> portni ochmaydi, faqat ilovani yig'adi. Shu bitta ajratish tufayli test tarmoqsiz ishlaydi. Test vositasi (<code>node:test</code>) Node'ning o'zida bor.
        </p>
        <CodeBlock lang="bash" title="sinaymiz" code={`
          npm install
          npx tsc --noEmit     # turlar
          node --test          # testlar
          node server.ts &     # yig'ish bosqichi yo'q
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <p>
          SIGTERM bilan ham sinadik: 1,5 soniyalik so'rov 200 javobini oldi, yangi ulanish rad etildi, jarayon 0 kodi bilan tugadi. Lekin buni <code>server.ts</code> dagi
          uch qator qildi: ularsiz Node SIGTERM'da darrov o'chadi.
        </p>

        <h3>2. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="ts" title="quotes.ts" highlight={[6, 10, 11]} code={`import { setTimeout as sleep } from "node:timers/promises";

type Quote = { seller: string; price: number };

async function ask(seller: string, price: number, ms: number, signal: AbortSignal): Promise<Quote> {
  await sleep(ms, undefined, { signal }); // tarmoq o'rnida; fetch ham signal oladi
  return { seller, price };
}

const signal = AbortSignal.timeout(200);
const results = await Promise.allSettled([
  ask("A do'kon", 355_000, 50, signal),
  ask("B do'kon", 349_000, 120, signal),
  ask("C do'kon", 310_000, 3_000, signal), // juda sekin
]);

const quotes = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
const late = results.filter((r) => r.status === "rejected");
console.log("keldi:", quotes.length, "kechikdi:", late.map((r) => r.reason.name));
console.log("eng arzoni:", quotes.toSorted((a, b) => a.price - b.price)[0]);`} output={`keldi: 2 kechikdi: [ 'AbortError' ]
eng arzoni: { seller: "B do'kon", price: 349000 }`} />
        <p>
          <code>AbortSignal</code> — C#'dagi bekor qilish tokenining o'xshashi. <code>Promise.all</code> bittasi yiqilsa, darrov xato beradi, lekin qolganlarini <strong>to'xtatmaydi</strong>.{" "}
          <code>allSettled</code> hammasining natijasini yig'adi.
        </p>

        <h3>3. as — tekshiruv emas, va'da</h3>
        <CodeBlock lang="ts" title="erased.ts" highlight={[4, 6]} code={`type Order = { id: string; qty: number };

const body = '{"id": "kb-1", "qty": "2"}'; // client matn yubordi
const order = JSON.parse(body) as Order; // va'da, tekshiruv emas

console.log(order.qty + 1);`} output={`21`} />
        <p>
          Kutilgan 3 o'rniga 21: <code>"2" + 1</code> matn bo'lib qo'shildi. <code>tsc</code> jim, chunki biz <code>as Order</code> deb unga <strong>yolg'on gapirdik</strong>. To'g'ri yo'l —{" "}
          <code>unknown</code> dan boshlash. Uni tekshirmaguningizcha ishlatib bo'lmaydi:
        </p>
        <CodeBlock lang="ts" title="parse.ts" highlight={[5, 16]} code={`type Order = { id: string; qty: number };
type Parsed = { ok: true; order: Order } | { ok: false; error: string };

export function parseOrder(json: string): Parsed {
  let data: unknown; // unknown: tekshirmasdan ishlatib bo'lmaydi
  try {
    data = JSON.parse(json);
  } catch {
    return { ok: false, error: "JSON buzuq" };
  }
  if (typeof data !== "object" || data === null) return { ok: false, error: "obyekt kerak" };
  if (!("id" in data) || typeof data.id !== "string") return { ok: false, error: "id matn bo'lsin" };
  if (!("qty" in data) || typeof data.qty !== "number" || !Number.isInteger(data.qty) || data.qty < 1) {
    return { ok: false, error: "qty musbat butun son bo'lsin" };
  }
  return { ok: true, order: { id: data.id, qty: data.qty } }; // faqat kerakli maydonlar
}

for (const json of ['{"id":"kb-1","qty":2,"admin":true}', '{"id":"kb-1","qty":"2"}', "null", "{"]) {
  const r = parseOrder(json);
  console.log(r.ok ? r.order : r.error);
}`} output={`{ id: 'kb-1', qty: 2 }
qty musbat butun son bo'lsin
obyekt kerak
JSON buzuq`} />
        <p>
          <code>admin: true</code> ham tushib qoldi, chunki faqat bilgan maydonlarni oldik. Real loyihada buni qo'lda yozmaysiz: Zod kabi kutubxona yoki Fastify'ning JSON schema
          tekshiruvi bajaradi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Katta fayl: hammasini yoki oqim bilan?</h3>
        <p>
          <strong>Stream</strong> — ma'lumotni bo'lak-bo'lak o'qish. Bir xil vazifa: fayl xeshini hisoblash. <code>readFile</code> butun faylni xotiraga oladi, <code>createReadStream</code>{" "}
          kichik bo'laklar beradi:
        </p>
        <LineChart
          title="Jarayon ishlatgan eng ko'p xotira"
          source="O'z o'lchovimiz: Node 24, Linux, jarayonning eng yuqori xotirasi (VmHWM), har holat 3 marta, mediana."
          unit="MB"
          xLabel="Fayl hajmi, MB"
          x={[50, 200, 400, 800]}
          series={[
            { name: "readFile", values: [98, 248, 449, 849] },
            { name: "stream", values: [66, 66, 75, 80] },
          ]}
        />
        <p>Besh foydalanuvchi bir vaqtda 400 MB dan yuklasa, birinchi usul 2 GB so'raydi va konteyner o'ladi. Ikkinchisi buni sezmaydi.</p>
        <h3>JavaScript hisobda sekinmi?</h3>
        <BarChart
          title="5 000 000 qator bo'yicha tushum (1.13-darsdagi vazifa)"
          source="O'z o'lchovimiz: Node 24, Python 3.14, Go 1.26, bitta oqim. Mediana: Node 7, qolganlari 5 marta."
          unit="ms"
          data={[{ label: "Python, for sikli", value: 164 }, { label: "Node, for sikli", value: 7.3 }, { label: "Go, for sikli", value: 3.5 }]}
        />
        <p>
          V8 qizigan kodni mashina kodiga o'giradi, shuning uchun oddiy sikl Python'dan ancha tez. Bir nechta yadro uchun <strong>worker_threads</strong> bor: 24 ta SHA-256 ishi 1, 6 va 12
          worker'da 522, 109 va 80 ms oldi.
        </p>
        <p>
          Servis narxi: ikki so'rovdan keyin <strong>90 MB</strong> xotira, port 0,13 s da ochildi. .NET (72 MB) va Python (58 MB) bilan bir toifada, Go'dan (8,6 MB) ancha og'ir.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: mobil ilova uchun BFF (namunaviy)">
          <p>
            Do'konning buyurtma va ombor servislari Go va Java'da. Mobil ilova bosh sahifasi uchun oltita so'rov yuborardi. Frontend jamoasi Node'da{" "}
            <Link href="/learn/1-2">BFF</Link> yozdi: u oltita javobni birga olib, bitta ixcham JSON qaytaradi.
          </p>
          <p>
            <strong>Nega Node:</strong> ish faqat kutish va JSON yig'ish. Uni aynan ilovani yozadigan jamoa boshqaradi, turlar ham ikki tomonga umumiy.
          </p>
          <p>
            <strong>Muammo:</strong> bir kuni kimdir shu yerga PDF chek yasashni qo'shdi. Har PDF 400 ms hisob: tushlikda hamma so'rov sekinlashdi. PDF navbat ortidagi alohida
            worker'ga chiqarildi, monitoringga <strong>event loop kechikishi</strong> qo'shildi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🔀", title: "BFF va gateway", body: "Ko'p servisdan yig'ish, formatlash, frontend bilan bitta til." },
            { icon: "💬", title: "Real vaqt", body: "Chat, bildirishnoma, birga tahrirlash: ko'p ochiq ulanish, har birida ish kam." },
            { icon: "🌐", title: "SSR saytlar", body: "Next.js kabi framework'lar serverda Node bilan ishlaydi. Shu sayt ham shunday yig'ilgan." },
            { icon: "🧰", title: "Dasturchi vositalari", body: "Frontend yig'uvchilar va linter'lar atrofidagi ekotizim npm'da yashaydi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: npm — sizning hujum yuzangiz">
        <Callout type="senior">
          <p>
            <strong>Begona kod hajmi.</strong> Biz bitta paket so'radik (<code>fastify</code>), o'rnatilgani <strong>48 ta</strong>. Har biri serveringiz huquqi bilan ishlaydi: muhit
            o'zgaruvchilari, tokenlar, baza. Mashhur paketning egasi akkauntini o'g'irlab, zararli versiya chiqarish — npm'da bir necha bor takrorlangan voqea.
          </p>
          <p>
            <strong>Himoya:</strong> (1) <code>package-lock.json</code> git'da, CI'da <code>npm ci</code>: u lock fayldan chetga chiqmaydi; (2) o'rnatish paytidagi skriptlarni o'chirish:{" "}
            <code>npm ci --ignore-scripts</code>, kerak bo'lganlarini alohida ruxsat bilan; (3) yangi chiqqan versiyani darrov olmaslik, bir necha kun kutish; (4) kichik ish uchun paket emas, Node'ning o'zi:{" "}
            <code>fetch</code>, <code>node:test</code>, <code>node:crypto</code>.
          </p>
          <p>
            <strong>Fondagi oqimlar.</strong> "Bitta oqim" — faqat sizning kodingiz uchun. Fayl, DNS'ning bir qismi, siqish va parol xeshlash (<code>scrypt</code>) libuv'ning sukut
            bo'yicha <strong>4 ta</strong> oqimida bajariladi. Birdan ko'p login kelsa, xeshlash shu to'rttasini band qiladi va fayl o'qish ham navbatda turadi. Buni{" "}
            <code>UV_THREADPOOL_SIZE</code> sozlaydi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Node, qachon emas?">
        <Compare
          head={["Vaziyat", "Node mosmi?", "Sababi"]}
          rows={[
            ["Jamoa frontend'dan, tez boshlash kerak", "Ha", "Bitta til, umumiy turlar"],
            ["BFF, real vaqt, ko'p kutish", "Ha", "Event loop aynan shu uchun"],
            ["SSR va React serveri", "Ha", "Tabiiy muhit"],
            ["Og'ir hisob: video, PDF, ML", "Yo'q", "Bitta oqim. Alohida servis yoki worker"],
            ["Pul va murakkab biznes qoidalari", "Intizom bilan", "Aniq o'nlik tur yo'q, turlar o'chiriladi"],
            ["Qat'iy xavfsizlik talabi", "Ehtiyot bo'ling", "Paketlar zanjiri uzun"],
          ]}
        />
        <h3>JavaScript yoki TypeScript?</h3>
        <Compare
          head={["Mezon", "JavaScript", "TypeScript"]}
          rows={[
            ["Boshlash", "Darrov", "Deyarli darrov: Node .ts ni o'zi ishlatadi"],
            ["Maydon nomini o'zgartirish", "Qidirib, umid qilasiz", "Kompilyator hamma joyni ko'rsatadi"],
            ["Ish vaqtidagi himoya", "Yo'q", "Bu ham yo'q!"],
            ["Qachon", "Kichik skript", "Bir haftadan uzoq yashaydigan hamma narsa"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: any hamma narsani o'chiradi"
          goodLabel="Yaxshi: unknown va tekshiruv"
          bad={<CodeBlock lang="ts" code={`
            const body: any = await req.json();
            // xato nom, tsc jim
            charge(body.ammount);
          `} />}
          good={<CodeBlock lang="ts" code={`
            const body: unknown =
              await req.json();
            const r = parsePayment(body);
            if (!r.ok) return bad(r.error);
            charge(r.payment.amount);
          `} />}
        />
        <DoDont
          badLabel="Yomon: keraksiz navbat"
          goodLabel="Yaxshi: mustaqillari birga"
          bad={<CodeBlock lang="ts" code={`
            const user = await getUser(id);
            const cart = await getCart(id);
            const news = await getNews();
            // vaqtlar qo'shildi
          `} />}
          good={<CodeBlock lang="ts" code={`
            const [user, cart, news] =
              await Promise.all([
                getUser(id),
                getCart(id),
                getNews(),
              ]);
          `} />}
        />
        <ul>
          <li><code>strict</code> va <code>noUncheckedIndexedAccess</code> birinchi kundan. Keyin yoqish — yuzlab xatoni tuzatish.</li>
          <li>Holatlarni <code>{"{ ok: true } | { ok: false }"}</code> ko'rinishida yozing: kompilyator tekshirmasdan ichini ko'rsatmaydi.</li>
          <li>Pul — butun son, eng kichik birlikda. Katta ID'lar — matn.</li>
          <li>Har tashqi chaqiruvga <code>AbortSignal.timeout</code>.</li>
          <li>Event loop kechikishini o'lchang: <code>perf_hooks</code> dagi <code>monitorEventLoopDelay</code>.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Kutilmagan promise serverni o'chiradi">
          <p><code>await</code> unutilsa, <code>try/catch</code> xatoni ko'rmaydi. Ushlanmagan promise xatosi esa Node jarayonini to'xtatadi:</p>
        </Callout>
        <CodeBlock lang="js" title="reject.mjs" highlight={[9]} code={`import { setTimeout as sleep } from "node:timers/promises";

async function sendEmail() {
  await sleep(50);
  throw new Error("pochta javob bermadi");
}

try {
  sendEmail(); // await yo'q
} catch {
  console.log("ushlandi"); // bu yerga kelmaydi
}
await sleep(200);
console.log("server ishlayapti"); // bu yerga ham`} output={`Error: pochta javob bermadi
    at sendEmail (reject.mjs:5:9)

Node.js v24.14.0`} />
        <p>
          "server ishlayapti" chiqmadi. Bitta xat tufayli hamma foydalanuvchi uzildi. ESLint'ning <code>no-floating-promises</code> qoidasi (typescript-eslint) bunday joylarni topadi. Ataylab
          kutmasangiz, <code>.catch(log)</code> qo'shing.
        </p>
        <Callout type="warning" title="forEach ichida async">
          <p><code>forEach</code> qaytgan promise'larga qaramaydi. Uchta mahsulot saqlanishi kerak edi:</p>
        </Callout>
        <CodeBlock lang="js" title="foreach.mjs" highlight={[9]} code={`import { setTimeout as sleep } from "node:timers/promises";

const saved = [];
async function save(id) {
  await sleep(20);
  saved.push(id);
}

["kb-1", "ms-1", "mn-1"].forEach(async (id) => {
  await save(id);
});
console.log("saqlandi:", saved.length); // forEach va'dalarni kutmaydi`} output={`saqlandi: 0`} />
        <Callout type="warning" title="Sonlar va saralash">
          <p>Uchta qator, uchta kutilmagan natija:</p>
        </Callout>
        <CodeBlock lang="js" title="numbers.mjs" highlight={[1, 3]} code={`console.log([100, 25, 9].sort()); // matn sifatida saralaydi
console.log([100, 25, 9].toSorted((a, b) => a - b));
console.log(JSON.parse('{"id": 9007199254740993}').id);`} output={`[ 100, 25, 9 ]
[ 9, 25, 100 ]
9007199254740992`} />
        <ul>
          <li><code>sort()</code> sukut bo'yicha matn sifatida saralaydi. Sonlar uchun taqqoslash funksiyasini bering.</li>
          <li>
            Oxirgi raqamga qarang: 3 o'rniga <strong>2</strong>. JavaScript soni 2⁵³ dan keyin butunlarni aniq saqlamaydi. Bazangizdagi <code>bigint</code> ID JSON'da son bo'lib ketsa, boshqa
            yozuvni ochib yuborishi mumkin.
          </li>
        </ul>
        <Callout type="warning" title="Turlarni xavfsizlik deb o'ylash">
          <p>
            <code>wrong.ts</code> da <code>const price: number = "350000"</code> yozib, <code>node wrong.ts</code> qildik: bemalol ishladi va <code>price + 1</code> natijasi 3500001 chiqdi. Faqat{" "}
            <code>tsc</code> to'xtatadi. CI'da <code>tsc --noEmit</code> bo'lmasa, TypeScript'ingiz bezak xolos.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Node bitta oqimda qanday minglab so'rovga xizmat qiladi?", a: <p>So'rovlarning ko'p vaqti baza va tarmoqni kutish. Kutishni operatsion tizim kuzatadi, event loop esa faqat tayyor bo'lgan callback'larni bajaradi. Har so'rovning JavaScript qismi qisqa bo'lsa, bitta oqim yetadi.</p> },
            { q: "nextTick, promise, setImmediate va setTimeout tartibi?", a: <p>I/O callback ichida: joriy kod tugaydi, nextTick navbati, promise microtask'lari, keyin setImmediate, so'ng setTimeout. Asosiy modulda setTimeout 0 va setImmediate tartibi kafolatlanmagan.</p> },
            { q: "interface va type, any va unknown farqi?", a: <p>interface obyekt shaklini e'lon qiladi va qayta ochib kengaytirsa bo'ladi, type esa union kabi har qanday turga nom beradi. any tekshiruvni o'chiradi, unknown esa ishlatishdan oldin toraytirishni talab qiladi.</p> },
            { q: "Promise.all, allSettled, race va any?", a: <p>all — hammasi yoki birinchi xato. allSettled — hammasining yakuni. race — birinchi tugagani, xato bo'lsa ham. any — birinchi muvaffaqiyatlisi. Hech biri qolgan ishlarni o'zi to'xtatmaydi, buning uchun AbortSignal kerak.</p> },
            { q: "Stream va backpressure nima?", a: <p>Stream ma'lumotni bo'laklab uzatadi. Yozuvchi o'qituvchidan sekin bo'lsa, o'qish sekinlashishi kerak: bu backpressure. pipeline buni va xatoda resurslarni yopishni o'zi bajaradi, qo'lda write chaqirsam, qaytgan false va drain hodisasini hisobga olaman.</p> },
            { q: "CPU'ni ko'p ishlatadigan ish bor. Variantlaringiz?", a: <p>Bir necha marta va qisqa bo'lsa — worker_threads pool'i. Uzoq bo'lsa — navbat va alohida servis. Butun API uchun yadrolardan foydalanish kerak bo'lsa — bir nechta process yoki konteyner nusxasi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "JSON.parse(body) as Order — client qty ni matn yubordi. Nima bo'ladi?", options: ["TypeScript ish vaqtida xato beradi", "Hech narsa tekshirilmaydi, matn o'tib ketadi", "Matn songa aylanadi"], answer: 1, explain: "as — kompilyatorga va'da. Ish vaqtida turlar yo'q. Sinovda 3 o'rniga 21 chiqdi." },
            { q: "try ichida sendEmail() await'siz chaqirildi va u keyin xato berdi. Natija?", options: ["catch ushlaydi", "Xato yo'qoladi", "Jarayon to'xtaydi"], answer: 2, explain: "Try bloki allaqachon tugagan. Node 15 dan beri ushlanmagan rejection sukut bo'yicha jarayonni to'xtatadi." },
            { q: "Handler ichida: setTimeout 0, setImmediate, promise.then. Birinchisi qaysi?", options: ["setTimeout", "setImmediate", "promise.then"], answer: 2, explain: "Microtask'lar event loop keyingi bosqichga o'tishidan oldin bajariladi." },
            { q: "400 MB faylni foydalanuvchiga berish kerak. Qaysi biri?", options: ["readFile va send", "Stream va pipeline", "Base64 qilib JSON'da"], answer: 1, explain: "Stream xotirani deyarli o'zgarmas ushlab turadi: 800 MB faylda ham 80 MB atrofida." },
            { q: "CI'da nega npm install emas, npm ci?", options: ["Tezroq yozilgani uchun", "Lock fayldagi aniq versiyalarni o'rnatadi, farq bo'lsa to'xtaydi", "Paketlarni tekshirib, zararlisini o'chiradi"], answer: 1, explain: "Zararli paketni u ham tanimaydi, lekin siz sinagan versiyalar o'zgarmaydi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. forEach'ni tuzating"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="js" title="foreach_ok.mjs" highlight={[10, 13]} code={`import { setTimeout as sleep } from "node:timers/promises";

const saved = [];
async function save(id) {
  await sleep(20);
  saved.push(id);
}

const ids = ["kb-1", "ms-1", "mn-1"];
for (const id of ids) await save(id); // birma-bir, tartib bilan
console.log("saqlandi:", saved.length);

await Promise.all(ids.map(save)); // birga
console.log("saqlandi:", saved.length);`} output={`saqlandi: 3
saqlandi: 6`} />
              <p>Birma-bir — tartib muhim yoki baza nozik bo'lsa. Birga — tezroq, lekin ro'yxat minglab bo'lsa, bir vaqtdagi sonini cheklang (1.7-dars mashqi).</p>
            </>
          }
        >
          <p><code>foreach.mjs</code> haqiqatan 3 ta saqlab, keyin sonini chiqarsin. Ikki xil yozing: birma-bir va birga. Qaysi biri qachon kerak?</p>
        </Exercise>
        <Exercise
          title="2. Katta CSV import"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="js" title="import.mjs" highlight={[8, 15]} code={`import { createReadStream, createWriteStream } from "node:fs";
import { writeFile, readFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { pipeline } from "node:stream/promises";

await writeFile("in.csv", "kb-1;350000\\nxato\\nms-1;120000\\n");

async function* toJson(source) {
  for await (const line of createInterface({ input: source })) {
    const [id, price] = line.split(";");
    if (Number(price) > 0) yield JSON.stringify({ id, price: Number(price) }) + "\\n";
  }
}

await pipeline(createReadStream("in.csv"), toJson, createWriteStream("out.jsonl"));
console.log(await readFile("out.jsonl", "utf8"));`} output={`{"id":"kb-1","price":350000}
{"id":"ms-1","price":120000}`} />
              <p>
                O'rtadagi qism — oddiy async generator. <code>pipeline</code> uch narsani o'zi qiladi: yozish sekin bo'lsa, o'qishni to'xtatib turadi, xatoda hamma faylni yopadi va
                tugashini kutadi. Buzuq qator tashlab yuborildi, real loyihada uni alohida faylga yozing.
              </p>
            </>
          }
        >
          <p>
            <code>id;narx</code> ko'rinishidagi CSV'ni har qatori JSON bo'lgan faylga o'giring. Fayl 10 GB bo'lishi mumkin. Narxi noto'g'ri qatorlar o'tmasin. Ishora: <code>pipeline</code>.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Node — bitta tezkor oqim: kutishga juda yaxshi, og'ir hisobga yomon.",
            "Tartib: joriy kod, nextTick, promise, setImmediate, setTimeout.",
            "TypeScript turlari ish vaqtida yo'q: CI'da tsc, chegarada esa haqiqiy tekshiruv.",
            "as va any — va'da, unknown — tekshiruvga majburlash.",
            "Har promise kutilsin yoki xatosi ushlansin: ushlanmagani jarayonni o'chiradi.",
            "Katta ma'lumot — stream va pipeline.",
            "npm paketi — begona kod: lock fayl, npm ci, kam bog'liqlik.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-15">1.15 PHP</Link>.</p>
      </Section>
    </>
  );
}
