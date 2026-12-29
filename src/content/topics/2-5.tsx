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
import { Planner } from "@/components/viz/2-5-planner";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.5",
  summary: "Deklarativ dasturlash: \"qanday\" o'rniga \"nima\"ni aytish. SQL va uning rejalashtiruvchisi, qoidalar jadvali, kerakli holat (Terraform, Kubernetes g'oyasi) va abstraksiya teshiklari.",
  level: "o'rta",
  minutes: 40,
  prerequisites: ["2-1", "2-3"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Million buyurtmadan "yangi"larini topish kerak. Buni o'zingiz yozsangiz: faylni oching, qatorlarni o'qing, solishtiring, yadrolarga bo'ling, indeks bo'lsa undan foydalaning.
          Ertaga jadval o'n barobar o'ssa, algoritmni <strong>qayta yozasiz</strong>.
        </p>
        <p>
          SQL'da esa bitta gap: <code>WHERE status = 'yangi'</code>. Siz <strong>nima</strong> kerakligini aytasiz, <strong>qanday</strong> topishni baza hal qiladi. Indeks qo'shilsa,
          so'rov o'zgarmasdan tezlashadi. Bu <strong>deklarativ</strong> dasturlash.
        </p>
        <Callout type="info">
          <p>
            Siz uni har kuni ishlatasiz: SQL, HTML, CSS, regex, <code>docker-compose.yml</code>, Kubernetes, Terraform. Backend dasturchining ishi ko'pincha shu tillarda yozish va ularning
            ostida nima bo'layotganini tushunishdir.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: taksi">
        <Callout type="analogy">
          <p>
            Haydovchiga "to'g'ri yur, ikkinchi chorrahada chapga, keyin o'ngga" deysiz — bu <strong>imperativ</strong>. Yo'l yopiq bo'lsa, ko'rsatmangiz ishlamaydi. "Chorsuga" desangiz —{" "}
            <strong>deklarativ</strong>: haydovchi tirbandlikka qarab yo'lni o'zi tanlaydi.
          </p>
          <p>
            Manzil — sizning so'rovingiz, haydovchi — <strong>dvigatel</strong> (baza, brauzer, Terraform), tirbandlik xaritasi — statistika. Xarita eskirgan bo'lsa, haydovchi yomon yo'l
            tanlaydi. Shuning uchun gohida "qaysi yo'ldan ketyapmiz?" deb so'rashni bilish kerak.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Ikki qism: tavsif va dvigatel</h3>
        <p>
          Tavsif — siz yozgan matn yoki ma'lumot. <strong>Dvigatel</strong> uni o'qib, bajaradi. Qadamlar yo'qolgani yo'q, ular dvigatel ichiga ko'chdi. Ya'ni har deklarativ til ostida
          kimdir yozgan imperativ kod bor.
        </p>
        <h3>2. Dvigatelga erkinlik</h3>
        <p>
          Qadamlarni aytmaganingiz uchun dvigatel ularni <strong>o'zi tanlaydi</strong>: tartibni almashtiradi, parallel bajaradi, indeks ishlatadi. Natija bir xil bo'lsa bas.
        </p>
        <h3>3. Kerakli holat</h3>
        <p>
          Ikkinchi katta oila: <strong>desired state</strong>. "Uchta nusxa ishlasin" deysiz. Dvigatel hozirgi holatni ko'radi, farqni topadi va faqat o'shani tuzatadi. Bu{" "}
          <strong>reconciliation</strong> (moslashtirish) deyiladi. Uni takror ishga tushirish xavfsiz: farq bo'lmasa, ish ham yo'q.
        </p>
        <Compare
          head={["", "Imperativ", "Deklarativ"]}
          rows={[
            ["Savol", "Qanday qilinadi?", "Nima kerak?"],
            ["Misol", "2 ta nusxa qo'sh", "Nusxalar 3 ta bo'lsin"],
            ["Ikki marta bajarilsa", "4 ta qo'shiladi", "Baribir 3 ta"],
            ["Tartib", "Siz belgilaysiz", "Dvigatel belgilaydi"],
            ["Xato qidirish", "Qadamma-qadam", "Dvigatel rejasini o'qish"],
          ]}
        />
        <h3>4. Bu qora-oq emas</h3>
        <p>
          <Link href="/learn/2-3">Funksional</Link> <code>filter</code> va <code>map</code> sikldan deklarativroq, SQL esa ulardan ham: <code>filter</code> baribir hamma elementni ko'radi, SQL
          esa ko'rmasligi mumkin.
        </p>
      </Section>

      <Section id="vizual" title="Bir xil so'rov, har xil yo'l">
        <p>
          Quyida bitta so'rov. Jadval hajmi, indeks va qidirilayotgan status o'zgarganda PostgreSQL qaysi yo'lni tanlaganini ko'ring. Hammasi haqiqiy <code>EXPLAIN ANALYZE</code>{" "}
          natijalari:
        </p>
        <Planner />
        <FlowDiagram
          title="SQL matnidan natijagacha"
          height={300}
          interval={2500}
          nodes={[
            { id: "q", label: "SQL matni", icon: "📝", x: 12, y: 28 },
            { id: "p", label: "Parser", icon: "🔍", x: 48, y: 28 },
            { id: "o", label: "Planner", icon: "🧭", x: 86, y: 28 },
            { id: "s", label: "Statistika", icon: "📊", x: 86, y: 80 },
            { id: "e", label: "Executor", icon: "⚙️", x: 48, y: 80 },
            { id: "r", label: "Natija", icon: "✅", x: 12, y: 80 },
          ]}
          steps={[
            { from: "q", to: "p", label: "nima", note: "Matn tekshiriladi va daraxtga aylanadi. Hali \"qanday\" yo'q." },
            { from: "p", to: "o", label: "daraxt", note: "Planner mumkin bo'lgan yo'llarni sanaydi." },
            { from: "s", to: "o", label: "nechta qator?", note: "Statistika: jadval hajmi, qiymatlar taqsimoti. U taxminiy va eskirishi mumkin." },
            { from: "o", to: "e", label: "eng arzon reja", note: "Har yo'lning narxi hisoblanadi, eng arzoni tanlanadi. \"Qanday\" shu yerda tug'iladi." },
            { from: "e", to: "r", label: "qatorlar", note: "Executor rejani oddiy imperativ sikllar bilan bajaradi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. O'sha chek: qanday va nima</h3>
        <CodeTabs
          tabs={[
            { label: "Imperativ (Go)", content: <CodeBlock lang="go" title="main.go" highlight={[14, 17]} code={`package main

import "fmt"

type Item struct {
	Product    string
	Price, Qty int
}

func main() {
	cart := []Item{{"Klaviatura", 350_000, 1}, {"Gilamcha", 60_000, 2}}

	total := 0 // qanday: har qadamni o'zimiz aytamiz
	for i := 0; i < len(cart); i++ {
		total += cart[i].Price * cart[i].Qty
	}
	if total >= 100_000 {
		total -= 50_000
	}
	fmt.Println("jami:", total)
}`} output={`jami: 420000`} /> },
            { label: "Deklarativ (SQL)", content: <CodeBlock lang="sql" title="receipt.sql" highlight={[8, 14]} code={`CREATE TABLE cart (product text, price int, qty int);
CREATE TABLE promos (code text PRIMARY KEY, min_sum int, amount int);

INSERT INTO cart VALUES ('Klaviatura', 350000, 1), ('Gilamcha', 60000, 2);
INSERT INTO promos VALUES ('SALE50', 100000, 50000);

WITH s AS (
  SELECT sum(price * qty) AS subtotal FROM cart
)
SELECT s.subtotal,
       coalesce(p.amount, 0)              AS discount,
       s.subtotal - coalesce(p.amount, 0) AS total
FROM s
LEFT JOIN promos p ON p.code = 'SALE50' AND s.subtotal >= p.min_sum;`} output={` subtotal | discount | total
----------+----------+--------
   470000 |    50000 | 420000`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="receipt.ts" highlight={[11, 14]} code={`type Item = { product: string; price: number; qty: number };
type Promo = { minSum: number; amount: number };

const cart: Item[] = [
  { product: "Klaviatura", price: 350_000, qty: 1 },
  { product: "Gilamcha", price: 60_000, qty: 2 },
];

// Qoidalar jadvali: if'lar o'rniga ma'lumot
const promos: Record<string, Promo> = {
  SALE50: { minSum: 100_000, amount: 50_000 },
};

const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
const promo = promos["SALE50"];
const total = subtotal - (promo && subtotal >= promo.minSum ? promo.amount : 0);
console.log("jami:", total);`} output={`jami: 420000`} /> },
          ]}
        />
        <p>
          SQL'da sikl ham, <code>if</code> ham yo'q. Chegirma sharti <code>JOIN</code> ichida: mos promokod topilmasa, <code>coalesce</code> nol beradi.
        </p>

        <h3>2. Qoidalar jadvali: o'z kichik dvigatelingiz</h3>
        <p>
          Har promokod uchun yangi <code>if</code> yozsangiz, marketing har safar deploy kutadi. Qoidani ma'lumotga aylantiring:
        </p>
        <CodeBlock lang="go" title="rules/main.go" highlight={[10, 18, 35, 51, 64]} code={`package main

import (
	"encoding/json"
	"fmt"
	"strings"
)

// Rule — chegirma qoidasi. Bu ma'lumot, kod emas: bazadan yoki fayldan keladi.
type Rule struct {
	Code    string \`json:"code"\`
	MinSum  int    \`json:"min_sum"\`
	Percent int    \`json:"percent"\`
	Amount  int    \`json:"amount"\`
	Max     int    \`json:"max"\` // 0 — chegarasiz
}

func (r Rule) Validate() error {
	switch {
	case r.Code == "":
		return fmt.Errorf("code bo'sh")
	case r.Percent < 0 || r.Percent > 100:
		return fmt.Errorf("%s: percent 0..100 bo'lsin, keldi %d", r.Code, r.Percent)
	case (r.Percent == 0) == (r.Amount == 0):
		return fmt.Errorf("%s: percent yoki amount, aynan bittasi", r.Code)
	case r.Amount < 0 || r.MinSum < 0 || r.Max < 0:
		return fmt.Errorf("%s: manfiy son", r.Code)
	}
	return nil
}

// Load noma'lum maydonni ham xato deydi: "amuont" jim o'tib ketmasin.
func Load(src string) (map[string]Rule, error) {
	dec := json.NewDecoder(strings.NewReader(src))
	dec.DisallowUnknownFields()
	var list []Rule
	if err := dec.Decode(&list); err != nil {
		return nil, err
	}
	rules := make(map[string]Rule, len(list))
	for _, r := range list {
		if err := r.Validate(); err != nil {
			return nil, err
		}
		rules[r.Code] = r
	}
	return rules, nil
}

// Discount — kichik "dvigatel". Yangi promokod uni o'zgartirmaydi.
func Discount(r Rule, subtotal int) int {
	if subtotal < r.MinSum {
		return 0
	}
	d := r.Amount + subtotal*r.Percent/100
	if r.Max > 0 {
		d = min(d, r.Max)
	}
	return min(d, subtotal)
}

const source = \`[
  {"code": "SALE50",  "min_sum": 100000, "amount": 50000},
  {"code": "YANGI10", "percent": 10, "max": 40000}
]\`

func main() {
	rules, err := Load(source)
	if err != nil {
		panic(err)
	}
	const subtotal = 470_000
	for _, code := range []string{"SALE50", "YANGI10", "YOQ"} {
		fmt.Println(code, subtotal-Discount(rules[code], subtotal))
	}

	_, err = Load(\`[{"code": "XATO", "percent": 150}]\`)
	fmt.Println("xato:", err)
	_, err = Load(\`[{"code": "IMLO", "amuont": 5000}]\`)
	fmt.Println("xato:", err)
}`} output={`SALE50 420000
YANGI10 430000
YOQ 470000
xato: XATO: percent 0..100 bo'lsin, keldi 150
xato: json: unknown field "amuont"`} />
        <p>
          Yangi promokod — JSON'da yangi qator. Lekin kompilyator endi yordam bermaydi: xato matn ichida. Shuning uchun <code>Validate</code> va <code>DisallowUnknownFields</code> bezak
          emas, u yo'q bo'lsa <code>amuont</code> jimgina nol chegirma berardi.
        </p>

        <h3>3. Real loyiha: kerakli holatga keltirish</h3>
        <p>Terraform va Kubernetes yuragidagi g'oya, faqat kichkina:</p>
        <CodeTabs
          tabs={[
            { label: "plan.go", content: <CodeBlock lang="go" title="plan/plan.go" highlight={[18, 23, 25, 37, 60]} code={`package main

import (
	"fmt"
	"maps"
	"slices"
)

// State: servis nomi -> nusxalar soni.
type State map[string]int

type Action struct {
	Kind, Name string
	From, To   int
}

// Plan ikki holatni solishtiradi va faqat farqni qaytaradi. Hech narsani o'zgartirmaydi.
func Plan(desired, actual State) []Action {
	var out []Action
	for _, name := range slices.Sorted(maps.Keys(desired)) {
		have, ok := actual[name]
		switch {
		case !ok:
			out = append(out, Action{"create", name, 0, desired[name]})
		case have != desired[name]:
			out = append(out, Action{"update", name, have, desired[name]})
		}
	}
	for _, name := range slices.Sorted(maps.Keys(actual)) {
		if _, ok := desired[name]; !ok {
			out = append(out, Action{"delete", name, actual[name], 0})
		}
	}
	return out
}

func Apply(actual State, plan []Action) {
	for _, a := range plan {
		if a.Kind == "delete" {
			delete(actual, a.Name)
			continue
		}
		actual[a.Name] = a.To
	}
}

func main() {
	desired := State{"api": 3, "worker": 2}
	actual := State{"api": 1, "eski-cron": 1}

	for run := 1; run <= 2; run++ {
		plan := Plan(desired, actual)
		fmt.Printf("%d-ishga tushirish: %d ta amal\\n", run, len(plan))
		for _, a := range plan {
			fmt.Printf("  %-6s %-9s %d -> %d\\n", a.Kind, a.Name, a.From, a.To)
		}
		Apply(actual, plan)
	}

	actual["api"] = 10 // kimdir tunda qo'lda ko'paytirdi, faylni esa o'zgartirmadi
	fmt.Println("qo'lda o'zgarishdan keyin:", Plan(desired, actual))
}`} output={`1-ishga tushirish: 3 ta amal
  update api       1 -> 3
  create worker    0 -> 2
  delete eski-cron 1 -> 0
2-ishga tushirish: 0 ta amal
qo'lda o'zgarishdan keyin: [{update api 10 3}]`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="plan/plan_test.go" highlight={[10, 14, 17]} code={`package main

import (
	"maps"
	"testing"
)

func TestApplyReachesDesiredAndStops(t *testing.T) {
	desired := State{"api": 3, "worker": 2}
	starts := []State{{}, {"api": 1}, {"api": 3, "worker": 2}, {"eski": 5, "worker": 9}}

	for _, actual := range starts {
		Apply(actual, Plan(desired, actual))
		if !maps.Equal(actual, desired) {
			t.Fatalf("yetib bormadi: %v", actual)
		}
		if p := Plan(desired, actual); len(p) != 0 {
			t.Fatalf("ikkinchi marta ham ish topdi: %v", p)
		}
	}
}`} output={`--- PASS: TestApplyReachesDesiredAndStops`} /> },
          ]}
        />
        <p>
          <code>Plan</code> hech narsani o'zgartirmaydi, shuning uchun uni avval odamga ko'rsatish mumkin: <code>terraform plan</code> aynan shu. Test esa qaysi holatdan boshlansa ham bir
          joyga yetib borishini va <strong>ikkinchi marta ish topmasligini</strong> tekshiradi.
        </p>
        <p>Kubernetes'da xuddi shu gap YAML bilan aytiladi (qisqartirilgan parcha):</p>
        <CodeBlock lang="yaml" title="deployment.yaml" highlight={[6]} code={`
          apiVersion: apps/v1
          kind: Deployment
          metadata:
            name: api
          spec:
            replicas: 3 # "ikkita qo'sh" emas, "uchta bo'lsin"
        `} />
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Hisobni qayerda qilish kerak?</h3>
        <p>
          Million buyurtmaning statuslar bo'yicha yig'indisi. Birinchi usulda Go hamma qatorni olib, siklda qo'shadi. Ikkinchisida bazaga <code>GROUP BY</code> yuboriladi. Javob bir xil:
        </p>
        <BarChart
          title="Statuslar bo'yicha yig'indi, 1 000 000 qator"
          source="O'z o'lchovimiz: PostgreSQL 17.11, Go 1.26 + pgx 5, i5-12400, baza va dastur bitta kompyuterda, 7 marta medianasi. Haqiqiy tarmoqda birinchi usul yana sekinlashadi."
          unit="ms"
          data={[
            { label: "Go siklida", value: 149 },
            { label: "GROUP BY", value: 39 },
          ]}
        />
        <p>Sabab ikkita: million qator o'rniga uchta qator qaytdi va baza ishni bir necha yadroga bo'ldi.</p>
        <h3>2. Ma'nosi bir xil, narxi boshqa</h3>
        <p>Bir kunlik buyurtmalar soni. Ikkala so'rov ham 2 729 qaytaradi, <code>created_at</code> da indeks bor:</p>
        <CodeBlock lang="sql" title="dates.sql" highlight={[3, 7]} code={`-- sekin: funksiya ustunni o'rab oldi, created_at indeksi yaramaydi
SELECT count(*) FROM orders
WHERE date(created_at) = '2026-03-08';

-- tez: ustun ochiq turibdi
SELECT count(*) FROM orders
WHERE created_at >= '2026-03-08' AND created_at < '2026-03-09';`} />
        <BarChart
          title="Bitta savolning ikki yozilishi"
          source="O'z o'lchovimiz: o'sha jadval, EXPLAIN ANALYZE, 7 marta medianasi."
          unit="ms"
          data={[
            { label: "date(created_at)", value: 27.6 },
            { label: "Oraliq bilan", value: 0.3 },
          ]}
        />
        <p>
          Farq 90 barobardan ortiq. Nazariyada "nima" yetarli edi, amalda dvigatel sizning shartingizni indeksga moslay olmadi. Bu <strong>teshik abstraksiya</strong> (leaky abstraction):
          ichki tuzilish baribir tashqariga chiqadi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: tunda qaytib kelgan nosozlik (namunaviy)">
          <p>
            Aksiya kechasi API qiynaldi. Navbatchi bulut konsolida nusxalar sonini qo'lda 3 dan 10 ga ko'tardi, hammasi tinchidi. Ertalab boshqa dasturchi butunlay bog'liq bo'lmagan
            o'zgarish bilan <code>terraform apply</code> qildi. Nusxalar yana 3 ta, sayt yana sekin.
          </p>
          <p>
            <strong>Sabab:</strong> dvigatel aybdor emas, u faylda yozilganini bajardi. Haqiqat ikki joyda edi: faylda va konsolda. Yuqoridagi kodda ham shu ko'rinadi:{" "}
            <code>{"{update api 10 3}"}</code>.
          </p>
          <p>
            <strong>Yechim:</strong> qo'lda qilingan shoshilinch o'zgarish shu zahoti faylga ham yoziladi. CI har kecha rejani hisoblab, farq (<strong>drift</strong>) chiqsa xabar beradi. Reja
            har pull request'da odam ko'zidan o'tadi. Nusxalar sonini esa autoscaler boshqarsa, u fayldan olib tashlanadi: bitta qiymatga bitta egasi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🗄️", title: "Ma'lumot", body: "SQL: so'rov, cheklov (CHECK, UNIQUE), huquqlar." },
            { icon: "☁️", title: "Infratuzilma", body: "Terraform, Kubernetes, docker-compose: kerakli holat faylda, tarixi git'da." },
            { icon: "📜", title: "Shartnoma", body: "OpenAPI, JSON Schema, Protobuf: bitta tavsifdan tekshiruv, hujjat va client kodi." },
            { icon: "⚖️", title: "Biznes qoidalari", body: "Promokod, tarif, huquqlar: jadvalda turadi va deploy'siz o'zgaradi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: dvigatelni tushunish">
        <Callout type="senior" title="Planner narx hisoblaydi">
          <p>
            PostgreSQL har yo'lga <strong>taxminiy narx</strong> beradi: nechta sahifa o'qiladi, nechta qator tekshiriladi. Qatorlar sonini <code>ANALYZE</code> yig'gan namunadan biladi.
            Jadval keskin o'zgarib, statistika yangilanmasa, reja ham yomonlashadi. Shuning uchun kod o'zgarmasdan ham so'rov sekinlashishi mumkin.
          </p>
        </Callout>
        <Callout type="senior" title="Planner'ni majburlab ko'rdik">
          <p>
            Simulyatorda "yetkazilgan" uchun indeks ishlatilmadi. Sinov uchun uni majburladik (<code>enable_seqscan = off</code>): 41 ms chiqdi, oddiy o'qish esa 43 ms edi. Ya'ni farq
            yo'q hisobi, ma'lumot to'liq xotirada bo'lganda ham. Avval rejani o'qing, planner bilan keyin bahslashing.
          </p>
        </Callout>
        <Callout type="senior" title="O'z tilingizni yaratib qo'ymang">
          <p>
            Qoidalar jadvali <code>percent</code> dan boshlanadi. Keyin <code>if</code>, <code>and</code>, o'zgaruvchi, sikl so'raladi. Bir yildan keyin sizda JSON ichida yozilgan,
            debugger'i va testlari yo'q dasturlash tili bor. Shart murakkablashsa, uni oddiy kodga qaytaring, jadvalda faqat parametrlar qolsin.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Besh paradigma, bitta chek">
        <Compare
          head={["Paradigma", "Chek qanday quriladi", "Qayerda kuchli"]}
          rows={[
            [<Link key="1" href="/learn/2-1">Protsedurali</Link>, "Qadamlar ketma-ketligi", "Skript, aniq jarayon"],
            [<Link key="2" href="/learn/2-2">OOP</Link>, "Savat o'z holatini qo'riqlaydi", "Holati va qoidasi bor narsalar"],
            [<Link key="3" href="/learn/2-3">Funksional</Link>, "Sof funksiyalar quvuri", "Hisob-kitob, o'zgartirish"],
            [<Link key="4" href="/learn/2-4">Event-driven</Link>, "To'lovdan keyingi reaksiyalar", "Mustaqil modullar"],
            ["Deklarativ", "Natija tavsifi", "So'rov, sozlama, infratuzilma"],
          ]}
        />
        <p>
          Real servisda beshalasi birga: SQL ma'lumotni oladi, sof funksiya hisoblaydi, obyekt qoidani saqlaydi, protsedura qadamlarni ulaydi, hodisa boshqalarga xabar beradi.
        </p>
        <Compare
          head={["Vaziyat", "Tanlov"]}
          rows={[
            ["Filtrlash, guruhlash, birlashtirish", "SQL"],
            ["Tashqi API'ni qayta urinish bilan chaqirish", "Imperativ kod: tartib va xato muhim"],
            ["Bir xil shakldagi 30 ta qoida", "Jadval va kichik dvigatel"],
            ["Bir-biriga o'xshamagan 3 ta qoida", "Oddiy if"],
            ["Bir necha muhitdagi serverlar", "Terraform yoki Kubernetes"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: bazani siklda qayta yozish"
          goodLabel="Yaxshi: nima kerakligini aytish"
          bad={<CodeBlock lang="go" code={`
            // hamma buyurtma xotiraga keladi
            orders, _ := repo.All(ctx)
            for _, o := range orders {
                if o.Status == "yangi" {
                    sum += o.Total
                }
            }
          `} />}
          good={<CodeBlock lang="sql" code={`
            SELECT sum(total)
            FROM orders
            WHERE status = 'yangi';
          `} />}
        />
        <DoDont
          badLabel="Yomon: qadamlar skripti"
          goodLabel="Yaxshi: takrorlash xavfsiz"
          bad={<CodeBlock lang="sql" code={`
            -- ikkinchi marta xato beradi
            CREATE TABLE promos (code text);
            INSERT INTO promos VALUES ('SALE50');
          `} />}
          good={<CodeBlock lang="sql" code={`
            CREATE TABLE IF NOT EXISTS promos
              (code text PRIMARY KEY);
            INSERT INTO promos VALUES ('SALE50')
            ON CONFLICT (code) DO NOTHING;
          `} />}
        />
        <ul>
          <li>Sekin so'rovni taxmin qilmang, <code>EXPLAIN ANALYZE</code> bilan rejasini o'qing. U so'rovni haqiqatan bajaradi, <code>UPDATE</code> va <code>DELETE</code> bilan ehtiyot bo'ling.</li>
          <li>Rejani real hajmga yaqin ma'lumotda tekshiring: 1 000 qatorda hamma yo'l tez.</li>
          <li>Tavsif fayllari git'da tursin, o'zgarish pull request orqali o'tsin.</li>
          <li>Sozlamani yuklash paytida tekshiring va noma'lum maydonni rad eting.</li>
          <li>Bir qiymatni ikki joydan boshqarmang: yo fayl, yo qo'l, yo autoscaler.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Aytilmagan narsaga ishonish: tartib">
          <p>
            <code>ORDER BY</code> yozilmagan, lekin ro'yxat doim ID bo'yicha chiqardi. Bitta narx o'zgardi:
          </p>
        </Callout>
        <CodeBlock lang="sql" title="order.sql" highlight={[4, 5, 6]} code={`CREATE TABLE products (id int PRIMARY KEY, name text, price int);
INSERT INTO products VALUES (1, 'Klaviatura', 350000), (2, 'Gilamcha', 60000), (3, 'Sichqoncha', 120000);

SELECT id, name FROM products;              -- 1, 2, 3
UPDATE products SET price = 340000 WHERE id = 1;
SELECT id, name FROM products;              -- endi-chi?`} output={`1, 2, 3
2, 3, 1`} />
        <p>
          Siz tartibni so'ramagansiz, baza va'da ham bermagan. Bu yerda yangilangan qator nusxasi jadval oxiriga yozildi. Sahifalashda (pagination) bu tushib qolgan yoki takrorlangan mahsulot
          degani. Tartib muhimmi — <code>ORDER BY</code> yozing.
        </p>
        <Callout type="danger" title="NOT IN va NULL">
          <p>Qo'ng'iroq qilinmagan mijozlar kerak. Vali va Guli bor, lekin birinchi so'rov bo'sh:</p>
        </Callout>
        <CodeBlock lang="sql" title="notin.sql" highlight={[4, 7, 10]} code={`CREATE TABLE customers (id int PRIMARY KEY, name text);
CREATE TABLE calls (customer_id int);  -- NULL bo'lishi mumkin
INSERT INTO customers VALUES (1, 'Ali'), (2, 'Vali'), (3, 'Guli');
INSERT INTO calls VALUES (1), (NULL);

-- Qo'ng'iroq qilinmagan mijozlar
SELECT name FROM customers WHERE id NOT IN (SELECT customer_id FROM calls);

SELECT name FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM calls WHERE customer_id = c.id)
ORDER BY name;`} output={` name
------
(0 rows)

 name
------
 Guli
 Vali
(2 rows)`} />
        <p>
          <code>NULL</code> — "noma'lum". Baza "2 shu noma'lum songa teng emasmi?" savoliga "bilmayman" deydi va qatorni tashlaydi. Xato ham, ogohlantirish ham yo'q. Yechim:{" "}
          <code>NOT EXISTS</code> va ustunga <code>NOT NULL</code>.
        </p>
        <Callout type="warning" title="Bo'sh tavsif — hammasini o'chir degani">
          <p>
            Kerakli holat fayli xato bilan bo'sh o'qilsa, dvigatel uchun bu "hech narsa kerak emas". Farq esa — hamma narsani o'chirish. <strong>Yechim:</strong> rejani odam ko'rsin va ommaviy
            o'chirishga alohida to'siq bo'lsin (3-mashq).
          </p>
        </Callout>
        <Callout type="warning" title="Ishlayapti, demak yaxshi">
          <p>
            Deklarativ kod qisqa, shuning uchun narxi ko'rinmaydi: bitta qator SQL 0,3 ms ham, 30 soniya ham ishlashi mumkin. <strong>Yechim:</strong> sekin so'rovlar log'ini yoqing.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Deklarativ va imperativ farqi nima?", a: <p>Imperativ kod qadamlarni, deklarativ kod kerakli natijani tasvirlaydi. Qadamlarni dvigatel tanlaydi, masalan SQL'da planner. Foyda — optimallashtirish erkinligi va qisqalik, narxi — ichkarida nima bo'layotganini alohida o'rganish kerakligi.</p> },
            { q: "Indeks bor, baza esa uni ishlatmayapti. Nega?", a: <p>Kerakli qatorlar ulushi katta yoki jadval kichik bo'lsa, to'liq o'qish arzonroq bo'lishi mumkin. Boshqa sabablar: ustun funksiya ichida, turlar mos emas, statistika eskirgan. EXPLAIN ANALYZE bilan taxminiy va haqiqiy qatorlar sonini solishtiraman.</p> },
            { q: "Reconciliation nima?", a: <p>Kerakli va hozirgi holatni solishtirib, faqat farqni tuzatish. Uni qayta-qayta ishlatish xavfsiz, yarmida uzilsa keyingi urinish davom ettiradi. Kubernetes kontrollerlari buni uzluksiz, Terraform esa buyruq berilganda qiladi.</p> },
            { q: "Drift nima va u bilan nima qilasiz?", a: <p>Haqiqiy holat tavsifdan chetga chiqishi, odatda qo'lda qilingan o'zgarishdan. Muntazam reja hisoblab aniqlayman, keyin yo faylni yangilayman, yo tizimni qaytaraman. Qo'lda o'zgartirish huquqini cheklayman.</p> },
            { q: "Biznes qoidalarini qachon ma'lumotga aylantirasiz?", a: <p>Qoidalar ko'p, shakli bir xil va ular koddan tezroq o'zgarsa. Yuklashda qat'iy tekshiruv va dvigatelga testlar kerak. Shart va sikllar so'ralsa, kodga qaytaraman, aks holda yomon dasturlash tili paydo bo'ladi.</p> },
            { q: "Leaky abstraction'ga misol?", a: <p>Bir xil ma'noli ikki SQL sharti: ustunni funksiyaga o'rasak, oddiy indeks ishlamaydi, oraliq bilan yozsak ishlaydi. Ma'no bir xil, tezlik esa o'nlab barobar farq qiladi, ya'ni ichki tuzilishni bilish kerak.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Qaysi biri deklarativ?", options: ["Ikkita nusxa qo'sh", "Nusxalar soni 3 bo'lsin", "Agar 1 ta bo'lsa, yana 2 marta start ber"], answer: 1, explain: "Kerakli holat aytilgan, qadamlar emas. Takrorlansa ham natija o'zgarmaydi." },
            { q: "Statusi 94,9% qatorda uchraydigan qiymat qidirildi, indeks bor. PostgreSQL nima qildi?", options: ["Indeksdan yurdi", "Jadvalni to'liq o'qidi", "Xato berdi"], answer: 1, explain: "Deyarli hamma qator kerak, indeks orqali yurishdan foyda yo'q." },
            { q: "ORDER BY'siz so'rov bir yildan beri ID tartibida chiqyapti. Bunga tayansa bo'ladimi?", options: ["Ha, baza doim shunday qiladi", "Yo'q, bitta UPDATE ham tartibni o'zgartirishi mumkin"], answer: 1, explain: "So'ralmagan narsa va'da qilinmagan. Reja o'zgarsa ham tartib o'zgaradi." },
            { q: "Reconciliation ikki marta ketma-ket ishladi, orada hech narsa o'zgarmadi. Ikkinchisida nechta amal bo'ladi?", options: ["Birinchisidek", "0", "Hammasi qayta yaratiladi"], answer: 1, explain: "Farq yo'q, demak ish yo'q. Testda aynan shuni tekshirdik." },
            { q: "WHERE date(created_at) = '2026-03-08' sekin, created_at da indeks bor. Eng oddiy yechim?", options: ["Server xotirasini oshirish", "Shartni oraliq bilan yozish", "ORDER BY qo'shish"], answer: 1, explain: "Ustun ochiq qolsa, indeks ishlaydi: o'lchovda 27,6 o'rniga 0,3 ms." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Eng ko'p tushum keltirgan mahsulotlar"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="sql" title="top.sql" highlight={[11, 12, 13, 14]} code={`CREATE TABLE sales (order_id int, product text, price int, qty int, status text);
INSERT INTO sales VALUES
  (1, 'Klaviatura', 350000, 1, 'paid'),
  (1, 'Gilamcha',    60000, 2, 'paid'),
  (2, 'Gilamcha',    60000, 1, 'paid'),
  (3, 'Klaviatura', 350000, 1, 'cancelled'),
  (4, 'Sichqoncha', 120000, 1, 'paid');

SELECT product, sum(qty) AS dona, sum(price * qty) AS tushum
FROM sales
WHERE status = 'paid'
GROUP BY product
HAVING sum(price * qty) >= 150000
ORDER BY tushum DESC, product;`} output={`  product   | dona | tushum
------------+------+--------
 Klaviatura |    1 | 350000
 Gilamcha   |    3 | 180000`} />
              <p>
                <code>WHERE</code> guruhlashdan oldin qatorlarni, <code>HAVING</code> keyin guruhlarni tanlaydi. <code>ORDER BY</code> oxiridagi <code>product</code> tushum teng bo'lganda ham
                tartibni aniq qiladi.
              </p>
            </>
          }
        >
          <p>
            <code>sales(order_id, product, price, qty, status)</code> jadvali bor. Faqat <code>paid</code> buyurtmalar bo'yicha har mahsulotning sotilgan soni va tushumini chiqaring. Tushumi
            150 000 dan kamlar kerak emas, kattasi birinchi tursin. Bitta so'rov bilan.
          </p>
        </Exercise>
        <Exercise
          title="2. Tekshiruv sxemasi"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[9, 16, 22, 28]} code={`package main

import (
	"fmt"
	"regexp"
)

// Field — bitta maydon qoidasi. nil yoki 0 — tekshirilmaydi.
type Field struct {
	Name     string
	Required bool
	MaxLen   int
	Pattern  *regexp.Regexp
}

var orderSchema = []Field{
	{Name: "phone", Required: true, Pattern: regexp.MustCompile(\`^\\+998\\d{9}$\`)},
	{Name: "address", Required: true, MaxLen: 200},
	{Name: "promo", Pattern: regexp.MustCompile(\`^[A-Z0-9]{3,12}$\`)},
}

func Validate(schema []Field, in map[string]string) []string {
	var errs []string
	for _, f := range schema {
		v := in[f.Name]
		switch {
		case v == "" && f.Required:
			errs = append(errs, f.Name+": majburiy")
		case v == "":
			// ixtiyoriy va kelmagan
		case f.MaxLen > 0 && len([]rune(v)) > f.MaxLen:
			errs = append(errs, fmt.Sprintf("%s: %d belgidan oshmasin", f.Name, f.MaxLen))
		case f.Pattern != nil && !f.Pattern.MatchString(v):
			errs = append(errs, f.Name+": format noto'g'ri")
		}
	}
	return errs
}

func main() {
	fmt.Println(Validate(orderSchema, map[string]string{"phone": "+998901234567", "address": "Chilonzor 5"}))
	fmt.Println(Validate(orderSchema, map[string]string{"phone": "901234567", "promo": "sale 50"}))
}`} output={`[]
[phone: format noto'g'ri address: majburiy promo: format noto'g'ri]`} />
              <p>
                Birinchi xatoda to'xtamadik: xaridor hammasini birdan ko'radi. Yangi maydon — sxemada bitta qator. Real loyihada shu ishni JSON Schema yoki tayyor validator kutubxonasi
                bajaradi, g'oyasi esa shu.
              </p>
            </>
          }
        >
          <p>
            Buyurtma formasi uchun <code>if</code> lar zanjiri o'rniga qoidalar ro'yxatini yozing: <code>phone</code> majburiy va <code>+998</code> bilan 9 raqam, <code>address</code> majburiy va 200
            belgigacha, <code>promo</code> ixtiyoriy, 3–12 ta katta harf yoki raqam. Hamma xatolar birdan qaytsin.
          </p>
        </Exercise>
        <Exercise
          title="3. Ommaviy o'chirishdan himoya"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="guard.go" highlight={[6, 13, 23]} code={`package main

import "fmt"

// Check xavfli rejani to'xtatadi: borining yarmidan ko'pi o'chsa, odam qarasin.
func Check(plan []Action, actual State) error {
	deletes := 0
	for _, a := range plan {
		if a.Kind == "delete" {
			deletes++
		}
	}
	if deletes*2 > len(actual) {
		return fmt.Errorf("%d tadan %d tasi o'chadi, tasdiq kerak", len(actual), deletes)
	}
	return nil
}

func main() {
	actual := State{"api": 3, "worker": 2, "cron": 1}

	fmt.Println(Check(Plan(State{"api": 3, "worker": 2}, actual), actual))
	fmt.Println(Check(Plan(State{}, actual), actual)) // fayl bo'sh o'qildi
}`} output={`<nil>
3 tadan 3 tasi o'chadi, tasdiq kerak`} />
              <p>
                Reja alohida ma'lumot bo'lgani uchun uni bajarishdan oldin tekshirish oson. Agar kod farqni topgan zahoti o'chirsa, bunday to'siqni qo'yadigan joy ham bo'lmasdi.
              </p>
            </>
          }
        >
          <p>
            Darsdagi <code>Plan</code> uchun <code>Check(plan, actual)</code> yozing: mavjud servislarning yarmidan ko'pi o'chadigan bo'lsa, xato qaytarsin. Bo'sh <code>State{"{}"}</code> bilan
            sinang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Deklarativ kod \"nima\"ni aytadi, \"qanday\"ni dvigatel tanlaydi.",
            "Shu sabab bir xil SQL hajm, indeks va ma'lumotga qarab har xil yo'l bilan bajariladi.",
            "Kerakli holat usuli farqni topib tuzatadi, uni takrorlash xavfsiz.",
            "Haqiqat bitta joyda tursin: qo'lda qilingan o'zgarish keyingi apply'da yo'qoladi.",
            "Aytilmagan narsaga (masalan tartibga) tayanmang.",
            "Abstraksiya teshiladi: EXPLAIN va reja o'qishni bilish shart.",
            "Qoidalar jadvali foydali, lekin undan yangi dasturlash tili yasamang.",
          ]}
        />
        <p>Paradigmalar tugadi. Keyingi dars: <Link href="/learn/2-6">2.6 Inkapsulyatsiya</Link>.</p>
      </Section>
    </>
  );
}
