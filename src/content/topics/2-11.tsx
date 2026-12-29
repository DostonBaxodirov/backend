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
  Quiz,
  Section,
  UseCases,
} from "@/components/lesson";
import { When } from "@/components/viz/2-11-when";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.11",
  summary: "Tur qachon tekshiriladi, nimani ushlaydi va nimani yo'q: type inference, asta-sekin tiplash, chegarada tekshirish, domen turlari. Statik va dinamik til orasida ongli tanlov.",
  level: "o'rta",
  minutes: 45,
  prerequisites: ["1-13", "1-14"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'kon buyurtma haqida xabar yuboradi. Bir kun ishladi, ikki kun ishladi, uchinchi kuni bitta xaridor buyurtmasini <strong>bekor qildi</strong> va server 500 qaytardi. Sababi:{" "}
          <code>total</code> o'rniga <code>totl</code> yozilgan. Xato birinchi kundan beri kodda turgan, faqat o'sha qatorga hech kim yetib bormagan.
        </p>
        <p>
          Ba'zi tillarda bu kod umuman ishga tushmasdi. Farq bitta savolda: <strong>tur qachon tekshiriladi?</strong> Bu savolning javobi xatoni kim birinchi ko'rishini hal qiladi: sizmi
          yoki xaridor.
        </p>
        <Callout type="info">
          <p>
            <strong>Tur</strong> (type) — qiymat nima ekanini va u bilan nima qilish mumkinligini aytadigan yorliq. Sonni ayirsa bo'ladi, matnni katta harfga o'girsa bo'ladi, teskarisi
            ma'nosiz.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: chipta tekshiruvi">
        <Callout type="analogy">
          <p>
            Samolyotda chipta <strong>uchishdan oldin</strong> tekshiriladi. Navbat bor, vaqt ketadi, lekin havoda "siz noto'g'ri reysdasiz" degan gap bo'lmaydi. Elektrichkada esa
            to'g'ridan-to'g'ri o'tirasiz, nazoratchi <strong>yo'lda</strong> keladi. Tez va qulay, faqat xato bo'lsa, bekat emas, dala o'rtasida bilinadi.
          </p>
          <p>
            Aeroport — <strong>statik</strong>, elektrichka — <strong>dinamik</strong> tiplash. Yana bir moslik: aeroport chiptangizni tekshiradi, lekin sayohatingiz to'g'ri o'ylanganini
            emas. Kompilyator ham shunday.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Tur kimga tegishli?</h3>
        <Compare
          head={["", "Statik", "Dinamik"]}
          rows={[
            ["Tur kimga tegishli", "O'zgaruvchiga", "Qiymatga"],
            ["Qachon tekshiriladi", "Ishga tushirmasdan, butun kod", "Har amal bajarilayotganda"],
            ["Bitta nomga son, keyin matn", "Mumkin emas", "Mumkin"],
            ["Bajarilmagan qator", "Baribir tekshiriladi", "Tekshirilmaydi"],
            ["Tillar", "Go, Java, C#, Rust, TypeScript", "Python, JavaScript, Ruby, PHP, Elixir"],
          ]}
        />
        <p>
          Eng muhimi to'rtinchi qator. Python faylni o'qiyotganda sintaksisni ko'radi: qavs yopilganmi, ikki nuqta bormi. <code>totl</code> degan maydon borligini esa faqat{" "}
          <strong>o'sha qatorga yetganda</strong> qidiradi.
        </p>
        <h3>2. Statik — har joyda tur yozish degani emas</h3>
        <p>
          Kompilyator ko'p turlarni o'zi chiqaradi. Bu <strong>type inference</strong>: <code>x := 5</code> yozilsa, <code>x</code> butun son. U keyin matn bo'la olmaydi, demak bu dinamik
          tiplash emas, faqat qisqa yozuv.
        </p>
        <h3>3. O'rtadagi yo'l: asta-sekin tiplash</h3>
        <p>
          <strong>Gradual typing</strong> — dinamik tilga turlarni bo'lak-bo'lak qo'shish. JavaScript uchun <Link href="/learn/1-14">TypeScript</Link>, Python uchun{" "}
          <Link href="/learn/1-13">type hint va mypy</Link>. Tekshiruv dasturdan tashqarida turadi va xohlagan joyda o'chiriladi: <code>any</code> aynan o'sha o'chirgich.
        </p>
        <h3>4. Turlar nimani ko'rmaydi</h3>
        <ul>
          <li><strong>Tashqi ma'lumotni.</strong> JSON, baza, fayl, muhit o'zgaruvchisi dastur ishlaganda keladi.</li>
          <li><strong>Ma'noni.</strong> Buyurtma raqami ham, summa ham <code>int</code>. Agar farqini o'zingiz aytmasangiz.</li>
          <li><strong>Mantiqni.</strong> Chegirmani ayirish o'rniga qo'shsangiz, turlar joyida qoladi.</li>
        </ul>
        <p>
          Yana bir farq: statik degani "qattiq" degani emas. Turlarni jimgina aylantirib yuborish yoki yubormaslik boshqa o'lchov, uni <Link href="/learn/2-12">keyingi darsda</Link> ko'ramiz.
        </p>
      </Section>

      <Section id="vizual" title="Xato qachon ko'rinadi?">
        <p>
          Oltita xato, beshta til. Har xabar haqiqiy: har bir kod ishga tushirilgan. Tanlashdan oldin o'zingiz taxmin qiling: qaysi xatoni <strong>hech kim</strong> oldindan topmaydi?
        </p>
        <When />
        <p>To'rtinchi xato alohida e'tiborga loyiq: tashqi ma'lumot. Uni kompilyator emas, chegaradagi kod ushlaydi:</p>
        <FlowDiagram
          title="Tekshiruv chegarada, ishonch ichkarida"
          height={300}
          interval={2500}
          nodes={[
            { id: "n", label: "Internet", icon: "🌐", x: 12, y: 24 },
            { id: "p", label: "Chegara", icon: "🛂", x: 48, y: 24 },
            { id: "c", label: "Ichki kod", icon: "⚙️", x: 86, y: 24 },
            { id: "d", label: "Baza", icon: "🗄️", x: 86, y: 80 },
          ]}
          steps={[
            { from: "n", to: "p", label: "JSON", note: "Bu hali faqat baytlar. Ichida nima borligini hech kim kafolatlamaydi." },
            { from: "p", to: "n", label: "400", note: "Tur yoki qiymat noto'g'ri: so'rov shu yerda qaytadi, xabarda qaysi maydon ekani aytiladi." },
            { from: "n", to: "p", label: "JSON", note: "Tuzatilgan so'rov." },
            { from: "p", to: "c", label: "Order", note: "Endi bu tekshirilgan Order. Bundan keyin kompilyator qo'riqlaydi, qayta tekshirish kerak emas." },
            { from: "c", to: "d", label: "INSERT", note: "Baza ham boshqa dunyo: ustun turlari kodnikidan farq qilishi mumkin." },
            { from: "d", to: "c", label: "qator", note: "Qaytgan qator ham chegaradan o'tadi. Masalan, ustun NULL bo'lsa, turda bu ko'rinishi kerak." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Kamdan-kam ishlaydigan qator</h3>
        <CodeTabs
          tabs={[
            { label: "Python", content: <CodeBlock lang="python" title="cancel.py" highlight={[8, 12]} code={`class Order:
    def __init__(self, id, total, status="new"):
        self.id, self.total, self.status = id, total, status


def message(order):
    if order.status == "cancelled":
        return f"#{order.id}: {order.totl} so'm qaytariladi"  # imlo xatosi
    return f"#{order.id}: {order.total} so'm, yo'lda"


for order in [Order(7, 420_000), Order(8, 60_000), Order(9, 350_000, "cancelled")]:
    try:
        print(message(order))
    except AttributeError as e:
        print("500 Internal Server Error:", e)`} output={`#7: 420000 so'm, yo'lda
#8: 60000 so'm, yo'lda
500 Internal Server Error: 'Order' object has no attribute 'totl'`} /> },
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[12]} code={`package main

import "fmt"

type Order struct {
	ID, Total int
	Status    string
}

func message(o Order) string {
	if o.Status == "cancelled" {
		return fmt.Sprintf("#%d: %d so'm qaytariladi", o.ID, o.Totl) // imlo xatosi
	}
	return fmt.Sprintf("#%d: %d so'm, yo'lda", o.ID, o.Total)
}

func main() {
	fmt.Println(message(Order{ID: 7, Total: 420_000}))
}`} output={`# shop/cancel
cancel/main.go:12:58: o.Totl undefined (type Order has no field or method Totl)`} /> },
            { label: "TypeScript (tsc)", content: <CodeBlock lang="ts" title="cancel.ts" highlight={[5]} code={`type Order = { id: number; total: number; status: "new" | "cancelled" };

function message(order: Order): string {
  if (order.status === "cancelled") {
    return \`#\${order.id}: \${order.totl} so'm qaytariladi\`; // imlo xatosi
  }
  return \`#\${order.id}: \${order.total} so'm, yo'lda\`;
}

console.log(message({ id: 7, total: 420_000, status: "new" }));`} output={`cancel.ts(5,35): error TS2551: Property 'totl' does not exist on type 'Order'. Did you mean 'total'?`} /> },
          ]}
        />
        <p>
          Python'da ikkita buyurtma o'tdi va xato uchinchisida chiqdi. Go va TypeScript'da esa <code>main</code> da bekor qilingan buyurtma <strong>umuman yo'q</strong>, xato baribir topildi.
          Dinamik tilda buni faqat o'sha tarmoqdan o'tadigan test topadi.
        </p>

        <h3>2. Turni yozmasdan ham statik</h3>
        <CodeBlock lang="ts" title="cart.ts" highlight={[9, 10]} code={`const shop = new Map([
  ["kb-1", { name: "Klaviatura", price: 350_000 }],
  ["mat-1", { name: "Gilamcha", price: 60_000 }],
]);
const cart = [{ id: "kb-1", qty: 1 }, { id: "mat-1", qty: 2 }];

let total = 0; // number
for (const line of cart) {
  const p = shop.get(line.id); // { name: string; price: number } | undefined
  if (!p) throw new Error(\`\${line.id} topilmadi\`);
  total += p.price * line.qty; // p endi undefined emas
}
console.log(total);`} output={`470000`} />
        <p>
          Bu faylda bironta ham tur yozilmagan, lekin hammasi ma'lum. E'tibor bering: <code>Map.get</code> "bo'lmasligi ham mumkin" deydi va kompilyator <code>if</code> ni{" "}
          <strong>talab qiladi</strong>. O'sha qator olib tashlansa:
        </p>
        <CodeBlock lang="ts" title="cart.ts, tekshiruvsiz" highlight={[3]} code={`const shop = new Map([["kb-1", { name: "Klaviatura", price: 350_000 }]]);
const p = shop.get("kb-1");
console.log(p.price);`} output={`inferbad.ts(3,13): error TS18048: 'p' is possibly 'undefined'.`} />

        <h3>3. Chegara: tur bor, lekin yetarli emas</h3>
        <p>
          <Link href="/learn/1-14">1.14 darsda</Link> <code>as Order</code> hech narsani tekshirmasligini ko'rdik. Go yaxshiroq: <code>Unmarshal</code> turga qaraydi. Shunda ham ikkita
          teshik qoladi:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[19, 23, 37]} code={`package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"strings"
)

type Order struct {
	ID    int64 \`json:"id"\`
	Price int   \`json:"price"\`
}

// Parse: chegara. Bu yerdan o'tgan Order to'g'ri, ichkarida qayta tekshirilmaydi.
func Parse(body string) (Order, error) {
	var o Order
	d := json.NewDecoder(strings.NewReader(body))
	d.DisallowUnknownFields()
	if err := d.Decode(&o); err != nil {
		return Order{}, err
	}
	if o.ID <= 0 || o.Price <= 0 {
		return Order{}, errors.New("id va price musbat bo'lsin")
	}
	return o, nil
}

func main() {
	for _, body := range []string{
		\`{"id":7,"price":350000}\`,
		\`{"id":7,"price":"350000"}\`, // tur xato
		\`{"id":7,"prise":350000}\`,   // nom xato
		\`{"id":7}\`,                  // maydon yo'q
	} {
		var plain Order
		err := json.Unmarshal([]byte(body), &plain)
		fmt.Println("Unmarshal:", plain, err)
		_, err = Parse(body)
		fmt.Println("    Parse:", err)
	}
}`} output={`Unmarshal: {7 350000} <nil>
    Parse: <nil>
Unmarshal: {7 0} json: cannot unmarshal string into Go struct field Order.price of type int
    Parse: json: cannot unmarshal string into Go struct field Order.price of type int
Unmarshal: {7 0} <nil>
    Parse: json: unknown field "prise"
Unmarshal: {7 0} <nil>
    Parse: id va price musbat bo'lsin`} />
        <p>
          Uchinchi va to'rtinchi holatda <code>Unmarshal</code> xato bermadi, narx esa <strong>0 so'm</strong> bo'lib qoldi. Tur "bu son" deydi, "bu son yuborilgan" demaydi.{" "}
          <code>Parse</code> dan chiqqan <code>Order</code> esa har doim to'g'ri, shuning uchun ichkarida hech kim qayta tekshirmaydi.
        </p>
        <p>
          TypeScript'da ikkita narsa kerak: ish vaqtidagi tekshiruv va tur. Ularni alohida yozsangiz, bir kun kelib farq qilib qoladi. Yechim — turni <strong>tekshiruvning o'zidan</strong>{" "}
          chiqarish. Zod kabi kutubxonalar shu g'oyaga qurilgan, mana uning kichik nusxasi:
        </p>
        <CodeBlock lang="ts" title="schema.ts" highlight={[2, 21, 22]} code={`type Check<T> = (x: unknown, at: string) => T;
type Infer<S> = { [K in keyof S]: S[K] extends Check<infer T> ? T : never };

const num: Check<number> = (x, at) => {
  if (typeof x === "number") return x;
  throw new TypeError(\`\${at}: number kerak, \${typeof x} keldi\`);
};
const str: Check<string> = (x, at) => {
  if (typeof x === "string") return x;
  throw new TypeError(\`\${at}: string kerak, \${typeof x} keldi\`);
};
function object<S extends Record<string, Check<unknown>>>(shape: S): Check<Infer<S>> {
  return (x, at) => {
    if (typeof x !== "object" || x === null) throw new TypeError(\`\${at}: obyekt kerak\`);
    const from = x as Record<string, unknown>;
    const out = Object.entries(shape).map(([k, check]) => [k, check(from[k], \`\${at}.\${k}\`)]);
    return Object.fromEntries(out) as Infer<S>;
  };
}

const parseOrder = object({ id: num, item: str, price: num }); // ish vaqtidagi tekshiruv
type Order = ReturnType<typeof parseOrder>; // tur ham shundan chiqadi, alohida yozilmaydi

const withFee = (o: Order) => o.price + 25_000;

for (const body of ['{"id":7,"item":"kb-1","price":350000}', '{"id":7,"item":"kb-1","price":"350000"}', '{"id":7,"item":"kb-1"}']) {
  try {
    console.log(withFee(parseOrder(JSON.parse(body), "order")));
  } catch (e) {
    console.log(String(e));
  }
}`} output={`375000
TypeError: order.price: number kerak, string keldi
TypeError: order.price: number kerak, undefined keldi`} />
        <p>
          <code>object({"{ … }"})</code> ga maydon qo'shsangiz, <code>Order</code> turi ham o'zi o'zgaradi va kompilyator uni ishlatadigan joylarni tekshiradi. Bitta manba, ikkita himoya.
        </p>

        <h3>4. Real loyiha: ma'noni turga ko'chirish</h3>
        <p>
          Vizualdagi "o'rni almashgan" xatoni hech kim topmadi, chunki ikkalasi ham <code>int</code> edi. Kompilyatorga farqini aytamiz:
        </p>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[5, 6, 16]} code={`package main

import "fmt"

type OrderID int64
type Som int64

func Refund(id OrderID, amount Som) string {
	return fmt.Sprintf("#%d buyurtmaga %d so'm qaytarildi", id, amount)
}

func main() {
	var id OrderID = 7
	var paid Som = 60_000

	fmt.Println(Refund(paid, id)) // o'rni almashgan
}`} output={`# shop/ids
ids/main.go:16:21: cannot use paid (variable of int64 type Som) as OrderID value in argument to Refund
ids/main.go:16:27: cannot use id (variable of int64 type OrderID) as Som value in argument to Refund`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="refund.ts" highlight={[1, 2, 12]} code={`type OrderId = number & { readonly brand: "OrderId" };
type Som = number & { readonly brand: "Som" };

const orderId = (n: number) => n as OrderId; // yagona eshiklar
const som = (n: number) => n as Som;

function refund(id: OrderId, amount: Som): string {
  return \`#\${id} buyurtmaga \${amount} so'm qaytarildi\`;
}

console.log(refund(orderId(7), som(60_000)));
console.log(refund(60_000, 7)); // yalang'och son ham o'tmaydi`} output={`brand.ts(12,20): error TS2345: Argument of type 'number' is not assignable to parameter of type 'OrderId'.
  Type 'number' is not assignable to type '{ readonly brand: "OrderId"; }'.`} /> },
          ]}
        />
        <p>
          Bular <strong>domen turlari</strong>: ish vaqtida oddiy son, kompilyator uchun alohida narsa. Go'da bu tilning o'z imkoniyati. TypeScript turlarni nomi bo'yicha emas,{" "}
          <strong>shakli</strong> bo'yicha solishtiradi, shuning uchun soxta <code>brand</code> yorlig'i qo'shildi. U faqat turda bor, xotirada yo'q.
        </p>

        <h3>5. Eski JavaScript loyihaga birinchi qadam</h3>
        <p>Hamma faylni TypeScript'ga o'girish shart emas. Birinchi qatorga bitta izoh qo'shing:</p>
        <CodeBlock lang="js" title="report.js" highlight={[1, 6]} code={`// @ts-check
const orders = [
  { id: 7, priceSom: 350_000 }, // maydon nomi o'zgargan: price edi
  { id: 8, priceSom: 60_000 },
];
const total = orders.reduce((sum, o) => sum + o.price, 0); // bu joy unutilgan

console.log(total, JSON.stringify({ month: "2026-12", total }));`} output={`reportcheck.js(6,49): error TS2339: Property 'price' does not exist on type '{ id: number; priceSom: number; }'.`} />
        <p>
          Bironta tur yozilmadi, <code>tsc --allowJs</code> esa xatoni topdi. Bu xato nimaga olib kelishini hozir ko'ramiz.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Javobni qancha kutasiz?</h3>
        <p>
          300 ta fayl, 40 tasida <code>order.price</code> bor. Maydon nomini <code>priceSom</code> ga o'zgartirdik. Ikkala kompilyator ham <strong>40 joyning hammasini</strong> ko'rsatdi.
          Tekshiruv vaqti:
        </p>
        <BarChart
          title="300 faylni tekshirish"
          source="O'z o'lchovimiz: tsc 5.9 (19 500 qator) va go build 1.26 (27 300 qator, 30 paket), i5-12400, 5 marta medianasi. Kod sun'iy, bir xil funksiyalardan iborat."
          unit="s"
          data={[
            { label: "tsc, hammasi", value: 0.8 },
            { label: "tsc --incremental, bitta fayl o'zgardi", value: 0.39 },
            { label: "go build, umumiy tur o'zgardi", value: 0.26 },
            { label: "go build, bitta fayl o'zgardi", value: 0.05 },
          ]}
        />
        <p>
          Bir soniyadan kam vaqtda 40 ta joy ro'yxat bo'lib chiqdi. Dinamik tilda shu ish qidiruv va testlarga qoladi. Refaktoringdan qo'rqmaslik — statik tiplashning eng katta foydasi.
        </p>
        <h3>2. Chegaradagi tekshiruv qimmatmi?</h3>
        <Compare
          head={["100 ta buyurtma, 4 KB JSON", "Vaqt"]}
          rows={[
            ["Faqat JSON.parse", "15,7 µs"],
            ["+ qo'lda yozilgan if'lar", "16,1 µs"],
            ["+ yuqoridagi object() sxemasi", "55 µs"],
          ]}
        />
        <p>
          Sxema eng sodda usulda yozilgan, shunda ham bitta buyurtmaga 0,4 mikrosekund qo'shdi (Node 24, 7 marta medianasi, 3 takror). Bazaga bitta so'rov bundan yuzlab marta qimmat.
          Tezlik bahonasida chegarani ochiq qoldirmang.
        </p>
        <h3>3. Turlar nechta xatoni topadi?</h3>
        <p>
          2017-yilgi{" "}
          <a href="https://ieeexplore.ieee.org/document/7985711/" target="_blank" rel="noreferrer">tadqiqotda</a> ochiq JavaScript loyihalaridan 400 ta tuzatilgan xato olindi va
          tuzatishdan oldingi kodga turlar qo'shib chiqildi. TypeScript ham, Flow ham 60 tasini, ya'ni <strong>15%</strong> ini topgan bo'lardi. Bular test va review'dan o'tib ketgan
          xatolar edi, muharrirda darrov tuzatilganlari hisobga kirmagan. Raqamning ikki tomoni bor: 15% tekin topiladi, qolgan 85% uchun testlar kerak.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: bo'sh hisobot (namunaviy)">
          <p>
            Do'kon backend'i JavaScript'da. Valyuta qo'shilishi munosabati bilan <code>price</code> maydoni <code>priceSom</code> deb nomlandi. Qidiruv bilan 31 joy tuzatildi, testlar yashil.
            Bitta joy qoldi: oyda bir marta ishlaydigan hisobot. Uning testi yo'q edi.
          </p>
        </Callout>
        <CodeBlock lang="js" title="report.js" highlight={[5]} code={`const orders = [
  { id: 7, priceSom: 350_000 }, // maydon nomi o'zgargan: price edi
  { id: 8, priceSom: 60_000 },
];
const total = orders.reduce((sum, o) => sum + o.price, 0); // bu joy unutilgan

console.log(total, JSON.stringify({ month: "2026-12", total }));`} output={`NaN {"month":"2026-12","total":null}`} />
        <Callout type="production" title="Nima bo'ldi va nima o'zgardi">
          <p>
            Hech narsa yiqilmadi. <code>undefined</code> qo'shilib <code>NaN</code> bo'ldi, JSON'da esa <code>NaN</code> yo'q, u <code>null</code> ga aylandi. Rahbar bo'sh katakni ko'rguncha
            uch kun o'tdi: log'da xato yo'q, status 200.
          </p>
          <p>
            <strong>Yechim</strong> bosqichma-bosqich bo'ldi, hamma narsani qayta yozishsiz:
          </p>
          <ul>
            <li>CI'da <code>tsc --noEmit --allowJs</code>, eng muhim fayllarga <code>{"//"} @ts-check</code>. Birinchi kuni shu hisobot topildi.</li>
            <li>So'rov kiradigan joylarga sxema: ichkariga faqat tekshirilgan <code>Order</code> o'tadi.</li>
            <li>Yangi fayllar faqat TypeScript'da, <code>strict</code> bilan. Eskilari tegilganda ko'chiriladi.</li>
            <li>Pul va identifikatorlar uchun alohida turlar.</li>
          </ul>
        </Callout>
        <UseCases
          items={[
            { icon: "🔗", title: "API shartnomasi", body: "OpenAPI yoki Protobuf'dan ikki tomonga tur yaratiladi. Maydon o'zgarsa, client yig'ilmay qoladi." },
            { icon: "🗄️", title: "SQL so'rovlari", body: "sqlc kabi vositalar so'rovni baza sxemasi bilan solishtirib, Go kodini turlari bilan beradi." },
            { icon: "🧪", title: "Ma'lumot tahlili", body: "Notebook'da jadvalning shakli har qadamda o'zgaradi. Dinamik til bu yerda tezroq." },
            { icon: "⚙️", title: "Konfiguratsiya", body: "Muhit o'zgaruvchilari — doim matn. Start paytida bir marta turga o'giriladi, xato bo'lsa server ko'tarilmaydi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: tur ichkarida">
        <Callout type="senior" title="Dinamik qiymat turini yonida olib yuradi">
          <p>
            Go'da <code>int</code> — 8 bayt, turi faqat kompilyator xotirasida. Python'da har bir son alohida obyekt: turi, havolalar soni va qiymati bilan 28 bayt. Million ta butun son:
          </p>
        </Callout>
        <Compare
          head={["1 000 000 ta butun son", "Xotira"]}
          rows={[
            ["Go: []int", "8 MB"],
            ["Go: []any (tur qiymat bilan birga)", "24 MB"],
            ["Python: list", "40 MB"],
            ["Python: array(\"q\")", "8 MB"],
          ]}
        />
        <p>
          O'lchov Go 1.26 va Python 3.14 da. Demak gap tilda emas, <strong>tur qayerda turishida</strong>: Go'da <code>any</code> ishlatsangiz, siz ham to'laysiz. Tezlikka ham shu ta'sir
          qiladi: har amaldan oldin "bu nima?" deb so'rash kerak. JavaScript dvigateli turlarni kuzatib, taxmin bilan tez kod yasaydi,{" "}
          <Link href="/learn/2-8">2.8 darsda</Link> taxmin buzilganda nima bo'lishini o'lchaganmiz.
        </p>
        <Callout type="senior" title="Tur tizimi ham adashadi">
          <p>
            Kompilyator jim bo'lsa, xato yo'qligi kafolatlanadimi? Tilga bog'liq. TypeScript mualliflari to'liq kafolatni ataylab maqsad qilmagan, ular qulaylikni tanlagan:
          </p>
        </Callout>
        <CodeBlock lang="ts" title="sound.ts" highlight={[2, 3]} code={`const names: string[] = ["Klaviatura"];
const mixed: (string | number)[] = names; // ruxsat berilgan
mixed.push(60_000);

try {
  for (const n of names) console.log(n.toUpperCase());
} catch (e) {
  console.log(String(e));
}`} output={`KLAVIATURA
TypeError: n.toUpperCase is not a function`} />
        <p>
          Bitta massivga ikkita nom berildi, ikkinchisi orqali son kirib qoldi. <code>tsc --strict</code> bunga jim. Bunday tizim <strong>unsound</strong> deyiladi. Amalda bu kam uchraydi,
          lekin "TypeScript'da ish vaqtida tur xatosi bo'lmaydi" degan gap noto'g'ri.
        </p>
        <Callout type="senior" title="Eng qimmat int">
          <p>
            1999-yilda NASA Mars Climate Orbiter apparatini yo'qotdi. Yerdagi dastur turtki kuchini funt-soniyada yozgan, uni o'qiydigan tomon esa nyuton-soniya deb hisoblagan, farqi 4,45
            marta.{" "}
            <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf" target="_blank" rel="noreferrer">Tekshiruv hisobotida</a> sinov va jarayondagi kamchiliklar ham sanalgan, lekin
            ildizi shu: ikkala tomonda ham <strong>shunchaki son</strong> turgan. Pul (so'm yoki tiyin), vaqt (soniya yoki millisoniya) va og'irlikda siz ham xuddi shu joydasiz.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon qaysi biri?">
        <Compare
          head={["Vaziyat", "Tanlov", "Sababi"]}
          rows={[
            ["Bir necha kishi, bir necha yil", "Statik yoki to'liq tiplangan", "Refaktoring va o'qish osonlashadi"],
            ["Bir martalik skript, 50 qator", "Dinamik", "Hammasi ko'z oldida, tez yoziladi"],
            ["Ma'lumotni o'rganish, notebook", "Dinamik", "Shakl hali ma'lum emas"],
            ["Pul, to'lov, hisob-kitob", "Statik + domen turlari", "Jim xato eng qimmat joy"],
            ["Katta eski JS yoki Python loyiha", "Asta-sekin tiplash", "Qayta yozish shart emas"],
            ["Qoida va shakllar tez-tez o'zgaradi", "Ikkalasi ham bo'ladi", "Jamoa qaysi tilni bilishi muhimroq (1.19)"],
          ]}
        />
        <p>
          Dinamik tillar "yomon" emas: Instagram Python'da, Stripe Ruby'da o'sgan. Lekin kod kattalashgach, Meta (Instagram egasi) Python uchun Pyre'ni, Stripe esa Ruby uchun Sorbet'ni yaratgan:
          ikkalasi ham tur tekshiruvchi. Demak kod bazasi o'sgan sari turlar <strong>kelishuv hujjatiga</strong> aylanadi.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: map butun dastur bo'ylab"
          goodLabel="Yaxshi: chegarada bir marta"
          bad={<CodeBlock lang="go" code={`
            func Pay(data map[string]any) error {
              // har funksiya o'zi taxmin qiladi
              sum, ok := data["total"].(float64)
              if !ok { return errBadTotal }
              // ...
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            // Order ni faqat Parse yaratadi
            func Pay(o Order) error {
              // o.Total bor va musbat
              // ...
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: kompilyatorni jim qilish"
          goodLabel="Yaxshi: savoliga javob berish"
          bad={<CodeBlock lang="ts" code={`
            // "bor bo'lsa kerak"
            const p = shop.get(id)!;
            const o = body as any as Order;
          `} />}
          good={<CodeBlock lang="ts" code={`
            const p = shop.get(id);
            if (!p) return notFound(id);
            const o = parseOrder(body, "body");
          `} />}
        />
        <ul>
          <li>Yangi loyihada qat'iy rejimni birinchi kundan yoqing: <code>strict</code>, <code>mypy --strict</code>. Keyin yoqish yuzlab xatoni birdan ko'rsatadi.</li>
          <li>Tekshiruv CI'da bo'lsin. Faqat muharrirda turgan tekshiruvni kimdir ko'rmay o'tadi.</li>
          <li>Funksiya imzosida turni yozing, ichidagi o'zgaruvchilarni inference'ga qoldiring.</li>
          <li>Domen turini adashtirish xavfi bor joyga qo'ying: identifikatorlar, pul, vaqt birligi. Har <code>int</code> ga emas.</li>
          <li>Bo'lmasligi mumkin bo'lgan qiymatni turda ko'rsating: <code>| undefined</code>, <code>Optional</code>, Go'da <code>(T, bool)</code> yoki xato.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="any istalgan turga jimgina o'tadi">
          <p>Funksiya <code>number</code> qaytaraman deb va'da bergan. <code>tsc --strict</code> xato ko'rmadi:</p>
        </Callout>
        <CodeBlock lang="ts" title="total.ts" highlight={[2, 7]} code={`function loadTotal(body: string): number {
  return JSON.parse(body).total; // any: istalgan turga jimgina o'tadi
}

const total = loadTotal('{"total":"420000"}'); // turi number, qiymati matn
try {
  console.log(total.toFixed(0));
} catch (e) {
  console.log(String(e));
}`} output={`TypeError: total.toFixed is not a function`} />
        <p>
          <code>JSON.parse</code> <code>any</code> qaytaradi, u esa <code>number</code> ga tekshiruvsiz aylandi. Xato bu funksiyada emas, uni ishlatgan <strong>boshqa joyda</strong> chiqadi.{" "}
          <strong>Yechim:</strong> natijani darrov <code>unknown</code> ga oling yoki sxemadan o'tkazing, linter'da <code>any</code> ni taqiqlang.
        </p>
        <Callout type="warning" title="Massivdagi yo'q element">
          <p>Turi — <code>number</code>, qiymati — <code>undefined</code>:</p>
        </Callout>
        <CodeBlock lang="ts" title="prices.ts" highlight={[2]} code={`const prices = [350_000, 60_000];
const third = prices[2]; // turi: number, qiymati: undefined

console.log(third * 2);`} output={`NaN`} />
        <p>
          <code>strict</code> buni o'z ichiga olmaydi. <strong>Yechim:</strong> <code>noUncheckedIndexedAccess</code> ni yoqing, shunda <code>tsc</code> shu faylda{" "}
          <code>'third' is possibly 'undefined'</code> deydi.
        </p>
        <Callout type="warning" title="Go'da yalang'och son domen turidan o'tib ketadi">
          <p>
            <code>Refund(60_000, 7)</code> yozilsa, Go kompilyatori jim: yozib qo'yilgan son hali turga ega emas va istalgan son turiga aylanadi. Natija:{" "}
            <code>#60000 buyurtmaga 7 so'm qaytarildi</code>. <strong>Yechim:</strong> himoya o'zgaruvchilarda ishlaydi, shuning uchun qiymatlar chegarada turlansin; testlarda ham nomli
            qiymat ishlating.
          </p>
        </Callout>
        <Callout type="warning" title="Turlar bor, test shart emas">
          <p>
            Vizualdagi oxirgi xatoni eslang: 520 000. Hamma turlar to'g'ri. <strong>Yechim:</strong> "maydon bormi, matnmi" degan testlarni yozmang, uni kompilyator qiladi. Vaqtni mantiq
            testlariga bering: chegirma, chegara qiymatlar, holat o'zgarishi.
          </p>
        </Callout>
        <Callout type="warning" title="Tur jumboqqa aylandi">
          <p>
            Uch qavat shartli tur, xato xabari 40 qator, jamoada uni bitta odam tushunadi. <strong>Yechim:</strong> tur o'quvchiga yordam bersin. Murakkab turni bitta kutubxona faylida yashiring
            yoki soddaroq, biroz takrorli kod yozing.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Statik va dinamik tiplashning farqi nima?", a: <p>Tur qachon tekshirilishida. Statik tilda tur o'zgaruvchiga tegishli va butun kod ishga tushmasdan tekshiriladi, bajarilmagan tarmoqlar ham. Dinamikda tur qiymatga tegishli va har amal bajarilayotganda tekshiriladi, shuning uchun xato o'sha qatorga yetilganda bilinadi.</p> },
            { q: "Type inference bor til dinamik hisoblanadimi?", a: <p>Yo'q. Turni kompilyator o'zi topadi, lekin u baribir bitta va o'zgarmaydi. x := 5 dan keyin x ga matn berib bo'lmaydi, xato ishga tushirmasdan chiqadi.</p> },
            { q: "Statik til bo'lsa, kirish ma'lumotini tekshirish nega kerak?", a: <p>Kompilyator dastur ishlaganda keladigan baytlarni ko'rmaydi. Go'ning Unmarshal'i tur nomosligini topadi, lekin yo'q maydonni jimgina 0 qiladi. TypeScript'dagi as esa umuman tekshirmaydi. Chegarada bir marta to'liq tekshirib, ichkariga ishonchli tur uzataman.</p> },
            { q: "Katta JavaScript yoki Python loyihasiga turlarni qanday qo'shasiz?", a: <p>Bosqichma-bosqich. Avval tekshiruvchini CI'ga yumshoq rejimda qo'yaman, keyin chegaralar va eng ko'p ishlatiladigan modullardan boshlab tiplayman. Yangi kod qat'iy rejimda yoziladi, eskisi tegilganda ko'chadi. any soni o'smasligini kuzataman.</p> },
            { q: "Kompilyator qanday xatolarni topa olmaydi?", a: <p>Mantiq xatolarini (qo'shish o'rniga ayirish), ma'no xatolarini (so'm va tiyin ikkalasi ham int), tashqi ma'lumotdagi nomoslikni va ko'p tillarda nil'ga murojaatni. Ma'noni domen turlari bilan qisman yopish mumkin, qolgani testlarga qoladi.</p> },
            { q: "\"Parse, don't validate\" degani nima?", a: <p>Tekshiruv natijasi true/false emas, kuchliroq tur bo'lsin. validate(body) dan keyin body hali ham noaniq, uni yana tekshirish kerak bo'ladi. parse(body) esa Order qaytaradi: tekshirilgani turning o'zida yozilgan va kompilyator buni eslab qoladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Python funksiyasining if tarmog'ida maydon nomi xato yozilgan. Bu tarmoq hali bajarilmagan. Nima bo'ladi?", options: ["Fayl import qilinganda xato", "Hech narsa, o'sha qatorga yetguncha", "Funksiya chaqirilganda xato"], answer: 1, explain: "Import paytida faqat sintaksis ko'riladi. Maydon o'sha qator bajarilganda qidiriladi. Buni mypy yoki test oldindan topadi." },
            { q: "TypeScript: let x = 5; x = \"a\"; Nima bo'ladi?", options: ["Ishlaydi, tur yozilmagan-ku", "tsc xato beradi", "x \"a\" bo'ladi, tsc ogohlantiradi"], answer: 1, explain: "Inference x ni number deb belgiladi. Tur yozilmagani turi yo'q degani emas." },
            { q: "Go: {\"id\":7} JSON'i Price int maydoni bor struct'ga Unmarshal qilindi. Natija?", options: ["Xato: maydon yetishmaydi", "Price = 0, xato yo'q", "panic"], answer: 1, explain: "Yo'q maydon nol qiymatda qoladi. Shuning uchun Parse ichida qiymat ham tekshiriladi." },
            { q: "type OrderID int64, type Som int64. Qaysi chaqiruvni Go kompilyatori o'tkazib yuboradi?", options: ["Refund(paid, id)", "Refund(60_000, 7)", "Ikkalasini ham to'xtatadi"], answer: 1, explain: "Yozib qo'yilgan son turga ega emas, u OrderID ga ham, Som ga ham aylanadi. O'zgaruvchilar esa to'xtatiladi." },
            { q: "Qaysi xatoni faqat test topadi?", options: ["order.totl", "total + discount (ayirish kerak edi)", "total(420000, \"25000\")"], answer: 1, explain: "Ikkala tomon ham son, natija ham son. Turlar uchun hammasi joyida." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. @ts-check nechtasini topadi?"
          level="boshlang'ich"
          solution={
            <>
              <p>Bittasini, birinchisini:</p>
              <CodeBlock lang="text" title="tsc --noEmit --allowJs --strict three.js" code={`three.js(4,19): error TS2551: Property 'totl' does not exist on type '{ id: number; total: number; fee: number; }'. Did you mean 'total'?`} />
              <p>
                Ikkinchisi — tashqi ma'lumot: <code>JSON.parse</code> natijasi <code>any</code>, uni sxema ushlaydi. Uchinchisi — mantiq: <code>{">="}</code> kerak edi, uni chegara qiymatli test
                ushlaydi. Dastur esa <code>NaN 42000025000 false</code> chiqaradi va xatosiz tugaydi.
              </p>
            </>
          }
        >
          <p>Quyidagi faylda uchta xato bor. Avval ayting: qaysi birini <code>tsc</code> topadi, qolganlarini nima topadi? Keyin tekshiring.</p>
          <CodeBlock lang="js" title="three.js" highlight={[4, 6, 7]} code={`// @ts-check
const order = { id: 7, total: 420_000, fee: 25_000 };

const pay = order.totl + order.fee; //                                   1
const body = JSON.parse('{"total":"420000"}');
const paid = body.total + order.fee; //                                  2
const free = order.total <= 300_000; // 300 000 dan boshlab bepul edi     3

console.log(pay, paid, free);`} />
        </Exercise>
        <Exercise
          title="2. Hamma xatoni birdan ayting"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="ts" title="errors.ts" highlight={[3, 19, 27]} code={`type Check<T> = (x: unknown) => x is T;
type Infer<S> = { [K in keyof S]: S[K] extends Check<infer T> ? T : never };
type Result<T> = { ok: true; value: T } | { ok: false; errors: string[] };

const isNum = (x: unknown): x is number => typeof x === "number";
const isStr = (x: unknown): x is string => typeof x === "string";

function parse<S extends Record<string, Check<unknown>>>(shape: S, body: string): Result<Infer<S>> {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return { ok: false, errors: ["JSON buzuq"] };
  }
  if (typeof data !== "object" || data === null) return { ok: false, errors: ["obyekt kerak"] };

  const from = data as Record<string, unknown>;
  const errors = Object.keys(shape)
    .filter((k) => !shape[k](from[k]))
    .map((k) => (k in from ? \`\${k}: tur noto'g'ri (\${typeof from[k]})\` : \`\${k}: maydon yo'q\`));
  if (errors.length > 0) return { ok: false, errors };
  return { ok: true, value: Object.fromEntries(Object.keys(shape).map((k) => [k, from[k]])) as Infer<S> };
}

const order = { id: isNum, item: isStr, price: isNum };
for (const body of ['{"id":7,"item":"kb-1","price":350000,"admin":true}', '{"id":"7","item":"kb-1"}', "null"]) {
  const r = parse(order, body);
  console.log(r.ok ? r.value.price + 25_000 : r.errors);
}`} output={`375000
[ "id: tur noto'g'ri (string)", "price: maydon yo'q" ]
[ 'obyekt kerak' ]`} />
              <p>
                <code>Check</code> endi <strong>type guard</strong>: <code>x is T</code> deb qaytaradi. <code>ok</code> ni tekshirmasdan <code>r.value</code> ni o'qib bo'lmaydi, kompilyator
                ruxsat bermaydi. <code>admin</code> maydoni esa natijaga o'tmadi.
              </p>
            </>
          }
        >
          <p>
            Darsdagi <code>object()</code> birinchi xatoda to'xtaydi, xaridor esa formani uch marta qayta yuboradi. Hamma maydonlarni tekshirib,{" "}
            <code>{"{ ok: true, value }"}</code> yoki <code>{"{ ok: false, errors }"}</code> qaytaradigan <code>parse(shape, body)</code> yozing. <code>value</code> turi sxemadan chiqsin.
          </p>
        </Exercise>
        <Exercise
          title="3. Bitta ID turi, hamma jadvalga"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[9, 11, 19, 22]} code={`package main

import (
	"fmt"
	"strconv"
)

// ID[T]: T hech qayerda saqlanmaydi, u faqat kompilyator uchun yorliq.
type ID[T any] int64

func ParseID[T any](s string) (ID[T], error) {
	n, err := strconv.ParseInt(s, 10, 64)
	if err != nil || n <= 0 {
		return 0, fmt.Errorf("id noto'g'ri: %q", s)
	}
	return ID[T](n), nil
}

type Order struct{ ID ID[Order] }
type Product struct{ ID ID[Product] }

func Cancel(id ID[Order]) { fmt.Println("bekor qilindi:", id) }

func main() {
	id, err := ParseID[Order]("7")
	fmt.Println(id, err)
	Cancel(id)

	_, err = ParseID[Order]("7; DROP")
	fmt.Println(err)
}`} output={`7 <nil>
bekor qilindi: 7
id noto'g'ri: "7; DROP"`} />
              <p>Endi <code>Cancel</code> ga mahsulot raqamini berib ko'ramiz:</p>
              <CodeBlock lang="go" title="xato chaqiruv" highlight={[11]} code={`package main

type ID[T any] int64
type Order struct{ ID ID[Order] }
type Product struct{ ID ID[Product] }

func Cancel(id ID[Order]) {}

func main() {
	p := Product{ID: 3}
	Cancel(p.ID)
}`} output={`# shop/phantombad
phantombad/main.go:11:9: cannot use p.ID (variable of int64 type ID[Product]) as ID[Order] value in argument to Cancel`} />
              <p>
                <code>T</code> hech qayerda ishlatilmaydi, u faqat yorliq. Bunday parametr <strong>phantom type</strong> deyiladi. <code>ParseID</code> chegara vazifasini bajaradi: URL'dan
                kelgan matn shu yerda turga aylanadi yoki rad etiladi.
              </p>
            </>
          }
        >
          <p>
            Go'da <code>OrderID</code>, <code>ProductID</code>, <code>UserID</code> deb har biriga alohida tur va alohida o'qish funksiyasi yozish zerikarli. Generic bilan bitta{" "}
            <code>ID</code> turi va bitta <code>ParseID</code> yozing, lekin buyurtma raqami o'rniga mahsulot raqami berilsa, kod yig'ilmasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Farq bitta savolda: tur ishga tushirmasdan tekshiriladimi yoki amal bajarilayotganda.",
            "Statik tekshiruv bajarilmagan qatorni ham ko'radi, dinamikda buni test qiladi.",
            "Inference — qisqa yozuv, dinamik tiplash emas.",
            "Tashqi ma'lumotni kompilyator ko'rmaydi: chegarada bir marta parse qiling, ichkarida turga ishoning.",
            "Bir xil int'larni domen turlari bilan ajrating: identifikator, pul, vaqt birligi.",
            "any va as tekshiruvni o'chiradi, xato esa boshqa faylda chiqadi.",
            "Turlar mantiqni tekshirmaydi: ular testlarni almashtirmaydi, faqat kamaytiradi.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-12">2.12 Kuchli va zaif tiplash</Link>.</p>
      </Section>
    </>
  );
}
