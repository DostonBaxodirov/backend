import Link from "next/link";
import {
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
import { CallStack } from "@/components/viz/2-1-call-stack";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.1",
  summary: "Protsedurali dasturlash: masalani qadamlarga va kichik funksiyalarga bo'lish. Chaqiruv steki, global holat xavfi, transaction script va qachon bu usul yetmay qoladi.",
  level: "boshlang'ich",
  minutes: 35,
  prerequisites: ["1-9"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'kon uchun chek hisoblaydigan kod yozdingiz: 20 qator, hammasi <code>main</code> ichida. Keyin promokod qo'shildi, keyin yetkazish, keyin bonus. Yarim yildan so'ng u 600 qator.
          Chegirmani o'zgartirsangiz, yetkazish narxi buziladi va sababini hech kim aytolmaydi.
        </p>
        <p>
          <strong>Paradigma</strong> — kodni tashkil qilish usuli: masalani qanday bo'laklarga ajratamiz? Eng birinchi va tabiiy javob <strong>protsedurali</strong> usul: ishni ketma-ket{" "}
          <strong>qadamlarga</strong> bo'ling, har qadamni nomli funksiyaga ajrating, ma'lumotni ular orasida uzating.
        </p>
        <Callout type="info">
          <p>
            Shu va keyingi to'rt darsda <strong>bitta masalani</strong> — do'kon chekini — har xil paradigmada yozamiz. Shunda farq nazariyada emas, kodda ko'rinadi.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: retsept">
        <Callout type="analogy">
          <p>
            Palov retsepti: go'shtni qovuring, sabzini soling, guruchni dimlang. Qadamlar <strong>tartibi</strong> muhim. "Zirvak tayyorlang" degan qator esa boshqa sahifadagi kichik
            retseptga yuboradi: uni bajarib, <strong>to'xtagan joyingizga</strong> qaytasiz.
          </p>
          <p>
            Retsept — dastur, kichik retsept — <strong>protsedura</strong>, masalliq — parametr, tayyor zirvak — qaytgan qiymat. Yomon variant ham bor: hamma oshpaz bitta umumiy kosadan
            foydalansa, biri tuz solganini ikkinchisi bilmaydi. Bu — <strong>global o'zgaruvchi</strong>.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Uch xil g'isht</h3>
        <p>
          Istalgan qadamlar uchta oddiy shakldan yig'iladi: <strong>ketma-ketlik</strong> (birin-ketin), <strong>tanlash</strong> (<code>if</code>, <code>switch</code>) va{" "}
          <strong>takrorlash</strong> (<code>for</code>). Ilgari dasturlar <code>goto</code> bilan istalgan qatorga sakrardi va ularni o'qib bo'lmasdi. 1968-yilda Edsger Dijkstra bunga
          qarshi mashhur maqola yozgan, shundan keyin <strong>tuzilgan dasturlash</strong> odat bo'ldi.
        </p>
        <h3>2. Protsedura</h3>
        <p>
          Nom berilgan qadamlar to'plami. Kirishi — parametrlar, chiqishi — qaytgan qiymat. Yaxshi nom ichini o'qishga majbur qilmaydi: <code>discount(sum, code)</code> ni ko'rib, nima
          bo'lishini bilasiz. Bugun "protsedura" va "funksiya" so'zlari ko'pincha bir ma'noda ishlatiladi.
        </p>
        <h3>3. Ma'lumot alohida, amal alohida</h3>
        <p>
          <code>Item</code> — faqat maydonlar. Uni kim hisoblashi, kim chop etishi tashqaridagi funksiyalarda yozilgan. Bu usulning belgisi shu. <Link href="/learn/2-2">OOP</Link> da ma'lumot va
          amal bitta obyektga birlashadi.
        </p>
        <h3>4. Yuqoridan pastga</h3>
        <p>
          Avval katta qadamlarni nomlaysiz: hisobla, chegirma top, chek chiqar. Keyin har birining ichini yozasiz. Natijada yuqoridagi funksiya <strong>mundarijaga</strong> o'xshaydi.
        </p>
      </Section>

      <Section id="vizual" title="Funksiya chaqirilganda nima bo'ladi?">
        <p>
          Har chaqiruv xotirada o'z joyini oladi: parametrlar, ichki o'zgaruvchilar va qaytish manzili. Bu joy <strong>freym</strong>, ular ustma-ust turgan tuzilma esa{" "}
          <strong>chaqiruv steki</strong> (call stack) deyiladi. Oxirgi qo'yilgani birinchi olinadi. Bosib ko'ring:
        </p>
        <CallStack />
        <p>
          Xato chiqqanda ko'radigan <strong>stack trace</strong> — aynan shu ustunning surati. Eng ustidagi qator xato joyini, pastdagilari u yerga qanday kelinganini ko'rsatadi.
        </p>
        <FlowDiagram
          title="Buyurtma protsedurasi: to'lov o'tmasa-chi?"
          height={300}
          interval={2500}
          nodes={[
            { id: "a", label: "Tekshirish", icon: "🔎", x: 13, y: 26 },
            { id: "b", label: "Band qilish", icon: "📦", x: 48, y: 26 },
            { id: "c", label: "To'lov", icon: "💳", x: 84, y: 26 },
            { id: "d", label: "Saqlash", icon: "💾", x: 84, y: 80 },
            { id: "e", label: "Qaytarish", icon: "↩️", x: 48, y: 80 },
          ]}
          steps={[
            { from: "a", to: "b", label: "to'g'ri", note: "Arzon tekshiruvlar birinchi. Savat bo'sh bo'lsa, shu yerda tugaymiz." },
            { from: "b", to: "c", label: "bor", note: "Tovar band qilindi: endi uni boshqa xaridor ololmaydi." },
            { from: "c", to: "d", label: "o'tdi", note: "Pul yechildi, buyurtma bazaga yoziladi." },
            { from: "c", to: "e", label: "rad etildi", note: "Boshqa yo'l: pul yo'q. Band qilingan tovarni qaytarish shart, aks holda u abadiy band qoladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Boshlanish: hammasi bir joyda</h3>
        <CodeBlock lang="go" title="main.go" highlight={[5, 14]} code={`package main

import "fmt"

var sum, discount int
var code = "SALE50"

func main() {
	prices := []int{350_000, 60_000}
	counts := []int{1, 2}
	for i := 0; i < len(prices); i++ {
		sum = sum + prices[i]*counts[i]
	}
	if code != "" {
		if code == "SALE50" {
			if sum >= 100_000 {
				discount = 50_000
			}
		}
	}
	sum = sum - discount
	fmt.Println("Jami:", sum)
}`} output={`Jami: 420000`} />
        <p>
          Ishlaydi. Lekin chegirmani <strong>alohida sinab bo'lmaydi</strong>, <code>sum</code> esa avval "jami", keyin "to'lanadigan summa" ma'nosida ishlatilgan.
        </p>

        <h3>2. Protseduralarga ajratamiz</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[11, 19, 33]} code={`package main

import "fmt"

type Item struct {
	Name  string
	Price int
	Count int
}

func subtotal(items []Item) int {
	sum := 0
	for _, it := range items {
		sum += it.Price * it.Count
	}
	return sum
}

func discount(sum int, code string) int {
	if code != "SALE50" || sum < 100_000 {
		return 0
	}
	return 50_000
}

func printReceipt(items []Item, off, total int) {
	for _, it := range items {
		fmt.Printf("%-12s %d x %d\\n", it.Name, it.Count, it.Price)
	}
	fmt.Printf("Chegirma: %d\\nJami: %d\\n", off, total)
}

func checkout(items []Item, code string) {
	sum := subtotal(items)
	off := discount(sum, code)
	printReceipt(items, off, sum-off)
}

func main() {
	checkout([]Item{{"Klaviatura", 350_000, 1}, {"Gilamcha", 60_000, 2}}, "SALE50")
}`} output={`Klaviatura   1 x 350000
Gilamcha     2 x 60000
Chegirma: 50000
Jami: 420000`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="checkout.ts" highlight={[9, 14]} code={`type Item = { name: string; price: number; count: number };

function subtotal(items: Item[]): number {
  let sum = 0;
  for (const it of items) sum += it.price * it.count;
  return sum;
}

function discount(sum: number, code: string): number {
  if (code !== "SALE50" || sum < 100_000) return 0;
  return 50_000;
}

function checkout(items: Item[], code: string): number {
  const sum = subtotal(items);
  return sum - discount(sum, code);
}

const items: Item[] = [
  { name: "Klaviatura", price: 350_000, count: 1 },
  { name: "Gilamcha", price: 60_000, count: 2 },
];
console.log("Jami:", checkout(items, "SALE50"));`} output={`Jami: 420000`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="checkout.py" highlight={[5, 11]} code={`def subtotal(items: list[dict]) -> int:
    return sum(it["price"] * it["count"] for it in items)


def discount(amount: int, code: str) -> int:
    if code != "SALE50" or amount < 100_000:
        return 0
    return 50_000


def checkout(items: list[dict], code: str) -> int:
    amount = subtotal(items)
    return amount - discount(amount, code)


items = [
    {"name": "Klaviatura", "price": 350_000, "count": 1},
    {"name": "Gilamcha", "price": 60_000, "count": 2},
]
print("Jami:", checkout(items, "SALE50"))`} output={`Jami: 420000`} /> },
            { label: "Test (Go)", content: <CodeBlock lang="go" title="main_test.go" highlight={[14]} code={`package main

import "testing"

func TestDiscount(t *testing.T) {
	cases := []struct {
		name string
		sum  int
		code string
		want int
	}{
		{"kod to'g'ri", 470_000, "SALE50", 50_000},
		{"summa chegarada", 100_000, "SALE50", 50_000},
		{"summa kam", 99_999, "SALE50", 0},
		{"kod yo'q", 470_000, "", 0},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			if got := discount(c.sum, c.code); got != c.want {
				t.Errorf("discount(%d, %q) = %d, kutilgan %d", c.sum, c.code, got, c.want)
			}
		})
	}
}`} output={`--- PASS: TestDiscount
    --- PASS: TestDiscount/kod_to'g'ri
    --- PASS: TestDiscount/summa_chegarada
    --- PASS: TestDiscount/summa_kam
    --- PASS: TestDiscount/kod_yo'q`} /> },
          ]}
        />
        <p>
          Global o'zgaruvchi qolmadi. Hisoblash (<code>subtotal</code>, <code>discount</code>) chop etishdan ajraldi, shuning uchun ularni ekransiz sinash mumkin. Uch qavatli{" "}
          <code>if</code> ham bitta <strong>erta qaytish</strong>ga aylandi: noto'g'ri holat boshida chiqib ketadi.
        </p>

        <h3>3. Real loyiha: buyurtma protsedurasi</h3>
        <p>
          Backend'da eng ko'p uchraydigan shakl — <strong>transaction script</strong>: bitta so'rovga bitta protsedura, qadamlari yuqoridan pastga o'qiladi.
        </p>
        <CodeTabs
          tabs={[
            { label: "order.go", content: <CodeBlock lang="go" title="order/order.go" highlight={[30, 44, 50]} code={`package order

import (
	"context"
	"errors"
	"fmt"
)

var (
	ErrEmpty   = errors.New("savat bo'sh")
	ErrSoldOut = errors.New("tovar tugagan")
)

type Request struct {
	ProductID string
	Count     int
	Card      string
}

// Deps — protseduraga kerak bo'ladigan tashqi amallar.
type Deps struct {
	Price   func(ctx context.Context, id string) (int, error)
	Reserve func(ctx context.Context, id string, count int) error
	Release func(ctx context.Context, id string, count int) error
	Charge  func(ctx context.Context, card string, sum int) error
	Save    func(ctx context.Context, r Request, sum int) (int64, error)
}

// Place — buyurtmaning butun yo'li, yuqoridan pastga.
func Place(ctx context.Context, d Deps, r Request) (int64, error) {
	// 1. Tekshirish
	if r.Count <= 0 {
		return 0, ErrEmpty
	}

	// 2. Hisoblash
	price, err := d.Price(ctx, r.ProductID)
	if err != nil {
		return 0, fmt.Errorf("narx: %w", err)
	}
	sum := price * r.Count

	// 3. Tovarni band qilish
	if err := d.Reserve(ctx, r.ProductID, r.Count); err != nil {
		return 0, fmt.Errorf("ombor: %w", err)
	}

	// 4. To'lov. O'tmasa, tovarni qaytaramiz
	if err := d.Charge(ctx, r.Card, sum); err != nil {
		back := d.Release(context.WithoutCancel(ctx), r.ProductID, r.Count)
		return 0, errors.Join(fmt.Errorf("to'lov: %w", err), back)
	}

	// 5. Saqlash
	id, err := d.Save(ctx, r, sum)
	if err != nil {
		return 0, fmt.Errorf("to'lov o'tdi, lekin saqlanmadi: %w", err)
	}
	return id, nil
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="order/order_test.go" highlight={[39, 34]} code={`package order

import (
	"context"
	"errors"
	"slices"
	"testing"
)

func fake(log *[]string, chargeErr error) Deps {
	add := func(s string) { *log = append(*log, s) }
	return Deps{
		Price:   func(context.Context, string) (int, error) { return 350_000, nil },
		Reserve: func(context.Context, string, int) error { add("band"); return nil },
		Release: func(context.Context, string, int) error { add("qaytarildi"); return nil },
		Charge:  func(context.Context, string, int) error { add("to'lov"); return chargeErr },
		Save:    func(context.Context, Request, int) (int64, error) { add("saqlandi"); return 7, nil },
	}
}

func TestPlace(t *testing.T) {
	var log []string
	id, err := Place(t.Context(), fake(&log, nil), Request{"kb-1", 1, "8600"})
	if err != nil || id != 7 {
		t.Fatalf("id=%d err=%v", id, err)
	}
	if want := []string{"band", "to'lov", "saqlandi"}; !slices.Equal(log, want) {
		t.Errorf("tartib %v, kutilgan %v", log, want)
	}
}

func TestPlaceReturnsStockWhenPaymentFails(t *testing.T) {
	var log []string
	noMoney := errors.New("mablag' yetarli emas")
	_, err := Place(t.Context(), fake(&log, noMoney), Request{"kb-1", 1, "8600"})
	if !errors.Is(err, noMoney) {
		t.Fatalf("to'lov xatosi kutilgan edi: %v", err)
	}
	if want := []string{"band", "to'lov", "qaytarildi"}; !slices.Equal(log, want) {
		t.Errorf("tartib %v, kutilgan %v", log, want)
	}
}

func TestPlaceRejectsEmpty(t *testing.T) {
	var log []string
	if _, err := Place(t.Context(), fake(&log, nil), Request{"kb-1", 0, "8600"}); !errors.Is(err, ErrEmpty) || len(log) > 0 {
		t.Fatalf("err=%v log=%v", err, log)
	}
}`} output={`--- PASS: TestPlace
--- PASS: TestPlaceReturnsStockWhenPaymentFails
--- PASS: TestPlaceRejectsEmpty`} /> },
          ]}
        />
        <p>
          E'tibor bering: tashqi amallar <code>Deps</code> orqali <strong>parametr</strong> bo'lib kirdi, shuning uchun testda bank ham, baza ham kerak emas.{" "}
          <code>context.WithoutCancel</code> esa xaridor sahifani yopib ketsa ham tovar qaytarilishini ta'minlaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Funksiyaga ajratsam, sekinlashadimi?</h3>
        <Compare
          head={["Sikl ichidagi hisob", "Bitta qadam"]}
          rows={[
            ["Funksiyasiz, joyida yozilgan", "0,26 ns"],
            ["Kichik funksiya orqali", "0,26 ns"],
            ["Funksiya, inline taqiqlangan", "0,61 ns"],
          ]}
        />
        <p>
          O'z o'lchovimiz: Go 1.26, i5-12400, 3 marta mediana. Go kompilyatori kichik funksiyani chaqiruv joyiga <strong>ko'chirib qo'yadi</strong> (inlining), ikkinchi qator shuning uchun
          bepul. Inline bo'lmaganda ham narxi nanosoniyadan kam: bazaga bitta so'rov undan millionlab marta uzoq. O'qilishi uchun bemalol ajrating.
        </p>
        <h3>Stekning chegarasi</h3>
        <p>O'zini chaqiradigan funksiya (rekursiya) har safar yangi freym qo'yadi. Chegara tilga bog'liq:</p>
        <Compare
          head={["Til", "Sinovda", "To'lsa"]}
          rows={[
            ["Python 3.14", "sukutda 1000", "RecursionError"],
            ["Node.js 24", "12 518 (bo'sh funksiya)", "Maximum call stack size exceeded"],
            ["Go 1.26", "10 000 000 ham o'tdi", "Dastur butunlay to'xtaydi, recover yordam bermaydi"],
          ]}
        />
        <p>
          Go'da stek kerak bo'lganda o'sadi. Bu qulay, lekin foydalanuvchi yuborgan ichma-ich JSON kabi ma'lumotda chuqurlikni <strong>o'zingiz cheklang</strong>.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: yo'qolgan tovarlar (namunaviy)">
          <p>
            Do'konda omborda 40 ta klaviatura bor, sayt esa "tugagan" deydi. Buyurtma kodi 450 qatorlik bitta funksiya edi. To'lov rad etilganda tovarni qaytarish <strong>uchta</strong>{" "}
            joydan ikkitasida yozilgan, uchinchisi — bank javob bermay qolgan holat — unutilgan.
          </p>
          <p>
            <strong>Yechim:</strong> funksiya yuqoridagi <code>Place</code> kabi besh qadamga ajratildi. Qaytarish bitta joyda qoldi va unga test yozildi. OOP yoki yangi framework kerak
            bo'lmadi.
          </p>
          <p>
            <strong>Qolgan xavf:</strong> 4 va 5-qadam orasida server o'chsa, pul yechilgan, buyurtma esa yo'q. Kod tartibi buni hal qilmaydi: buyurtma avval "kutilmoqda" holatida saqlanadi va
            to'lov natijasi <Link href="/learn/1-7">alohida worker</Link> bilan solishtiriladi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🧾", title: "API handler'lari", body: "Tekshir, bajar, javob ber: ko'p endpoint uchun protsedurali kod yetarli." },
            { icon: "🔁", title: "Skript va migratsiya", body: "Fayl o'qish, aylantirish, yozish. Bash skriptlari ham shunday." },
            { icon: "🐧", title: "Tizim dasturlari", body: "C'da yozilgan Linux yadrosi va PostgreSQL asosan shu usulda." },
            { icon: "🗄️", title: "Baza protseduralari", body: "PL/pgSQL kabi tillarda yozilgan saqlanadigan protseduralar." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: global holat nega xavfli?">
        <Callout type="senior">
          <p>
            Bitta foydalanuvchi bilan global o'zgaruvchi "ishlaydi". Backend'da esa so'rovlar <strong>birga</strong> keladi. 100 ta parallel buyurtma, summa globalda saqlanadi, orada bazaga
            1 ms lik murojaat bor:
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[10, 13, 24]} code={`package main

import (
	"fmt"
	"sync"
	"sync/atomic"
	"time"
)

var current int // "hozirgi buyurtma summasi"

func setSum(sum int) { current = sum }
func loadPromo()     { time.Sleep(time.Millisecond) } // bazaga borib-kelish
func total() int     { return current - 50_000 }

func main() {
	var wrong atomic.Int64
	var wg sync.WaitGroup
	for i := range 100 {
		wg.Go(func() {
			sum := 100_000 + i*1_000
			setSum(sum)
			loadPromo()
			if total() != sum-50_000 {
				wrong.Add(1)
			}
		})
	}
	wg.Wait()
	fmt.Println("birovning summasini olganlar:", wrong.Load(), "/ 100")
}`} output={`birovning summasini olganlar: 99 / 100`} />
        <p>
          99 kishi <strong>begona summani</strong> oldi. <code>go run -race</code> ham buni ko'rsatadi. Qulf (mutex) qo'yish yechim emas: u navbat yaratadi, muammo esa ma'lumotning noto'g'ri
          joydaligida. So'rovga tegishli narsa parametr bo'lib yursin.
        </p>
        <Callout type="senior" title="Qachon yetmay qoladi?">
          <p>
            Belgilari: bir xil tekshiruv beshta protsedurada takrorlanadi; funksiya 7–8 parametr oladi va ular doim birga yuradi; <code>if order.Type == …</code> hamma faylda. Bu ma'lumot va
            uning qoidalari bitta joyga so'ralayotganini bildiradi. <Link href="/learn/2-2">Keyingi darsda</Link> shuni qilamiz.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Boshqa paradigmalar yonida">
        <Compare
          head={["Mezon", "Protsedurali", "OOP", "Funksional"]}
          rows={[
            ["Asosiy g'isht", "Qadam va funksiya", "Obyekt", "Sof funksiya"],
            ["Ma'lumot", "Alohida, uzatiladi", "Obyekt ichida", "O'zgarmaydi, yangisi yaratiladi"],
            ["Yangi amal qo'shish", "Oson: yana bir funksiya", "Har klassga tegish mumkin", "Oson"],
            ["Yangi tur qo'shish", "Har switch'ga tegish kerak", "Oson: yangi klass", "Har switch'ga tegish kerak"],
            ["Yaxshi joyi", "Aniq ketma-ket jarayon", "Qoidalari ko'p biznes modeli", "Ma'lumotni aylantirish"],
          ]}
        />
        <p>
          Bular dushman emas. Go, Python va TypeScript loyihasida odatda <strong>uchalasi</strong> bor: protsedurali handler, ichida bir nechta obyekt, hisob uchun sof funksiyalar.
        </p>
        <Compare
          head={["Vaziyat", "Protsedurali mosmi?"]}
          rows={[
            ["Kichik servis, CRUD", "Ha, ortiqcha qatlam kerak emas"],
            ["Bir martalik skript", "Ha"],
            ["10 xil yetkazish turi, har birining o'z qoidasi", "Odatda yo'q, polimorfizm qulayroq"],
            ["Uzoq yashaydigan murakkab biznes qoidalar", "Boshlash uchun ha, keyin modelga o'ting"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: ma'nosi noma'lum bayroq"
          goodLabel="Yaxshi: ikki aniq funksiya"
          bad={<CodeBlock lang="go" code={`
            // true nima degani?
            sendReceipt(order, true, false)

            func sendReceipt(o Order,
                email, urgent bool) {}
          `} />}
          good={<CodeBlock lang="go" code={`
            emailReceipt(order)
            printReceipt(order)
          `} />}
        />
        <DoDont
          badLabel="Yomon: yashirin tartib"
          goodLabel="Yaxshi: natija keyingisiga kiradi"
          bad={<CodeBlock lang="go" code={`
            // joyi almashsa, jimgina
            // noto'g'ri summa chiqadi
            loadItems()
            applyPromo()
            calcTotal()
          `} />}
          good={<CodeBlock lang="go" code={`
            items := loadItems(id)
            sum := subtotal(items)
            off := discount(sum, code)
            // boshqa tartibda yozib bo'lmaydi
          `} />}
        />
        <ul>
          <li>Funksiya nomi fe'l bo'lsin va <strong>hamma</strong> ishini aytsin. <code>checkPrice</code> bazaga yozmasin.</li>
          <li>Hisoblash va tashqi amalni (baza, tarmoq, ekran) ajrating: birinchisi oson sinaladi.</li>
          <li>Noto'g'ri holatlarni boshida qaytaring, asosiy yo'l chuqur <code>if</code> ichida qolmasin.</li>
          <li>Bitta funksiya — bitta daraja. "To'lovni o'tkaz" yonida matnni kesish turmasin.</li>
          <li>Birga yuradigan parametrlarni <code>struct</code> ga yig'ing.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Orqaga qaytarish unutilgan">
          <p>
            Uchinchi qadamda xato chiqdi, birinchi ikkitasining izi qoldi: tovar band, bonus yechilgan. <strong>Yechim:</strong> har "oldim" qadamini yozayotib, "qaytaraman" qadamini ham yozing
            va aynan <strong>xato yo'lini</strong> sinang. Hammasi bitta bazada bo'lsa, tranzaksiya buni o'zi qiladi.
          </p>
        </Callout>
        <Callout type="warning" title="Kirgan ma'lumotni jimgina o'zgartirish">
          <p>Eng arzon narxni so'radik, u esa bizning ro'yxatimizni saralab qo'ydi:</p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[9, 14]} code={`package main

import (
	"fmt"
	"slices"
)

func cheapest(prices []int) int {
	slices.Sort(prices) // chaqiruvchining ro'yxati ham o'zgardi!
	return prices[0]
}

func cheapestSafe(prices []int) int {
	return slices.Min(prices)
}

func main() {
	prices := []int{350_000, 60_000, 280_000}
	fmt.Println(cheapestSafe(prices), prices)
	fmt.Println(cheapest(prices), prices)
}`} output={`60000 [350000 60000 280000]
60000 [60000 280000 350000]`} />
        <p>
          Go'da slice, JavaScript'da massiv, Python'da list uzatilganda ro'yxat <strong>nusxalanmaydi</strong>. Yechim: o'zgartirmaydigan amal tanlang, nusxa oling yoki o'zgartirishini nomida
          ayting: <code>sortPrices</code>.
        </p>
        <Callout type="warning" title="Hamma narsani mayda bo'laklash">
          <p>
            Bir marta chaqiriladigan ikki qatorli o'nta funksiya ham o'qishni qiyinlashtiradi: ko'z fayl bo'ylab sakraydi. <strong>Yechim:</strong> qator soniga emas, ma'noga qarang. Nomi
            ichidagi koddan aniqroq bo'lsa, ajrating.
          </p>
        </Callout>
        <Callout type="warning" title="utils.go hamma narsa uchun">
          <p>
            Yarim yildan keyin u 2000 qator va hamma unga bog'liq. <strong>Yechim:</strong> funksiyani mavzusiga qarab joylang: <code>price</code>, <code>stock</code>, <code>receipt</code>.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Protsedurali dasturlash nima?", a: <p>Dastur ketma-ket qadamlardan iborat, ular nomli protseduralarga ajratiladi, ma'lumot esa ulardan alohida turadi va parametr orqali uzatiladi. Asosiy vositalari: ketma-ketlik, tanlash, takrorlash va funksiya.</p> },
            { q: "Protsedurali va OOP orasidagi asosiy farq?", a: <p>Birinchisida ma'lumot va amal ajratilgan, ikkinchisida obyektda birlashgan va ma'lumot yashirilgan. Protseduralida yangi amal qo'shish oson, OOP'da esa yangi tur qo'shish. Qaysi biri tez-tez o'zgarishiga qarab tanlayman.</p> },
            { q: "Call stack nima va u qachon to'ladi?", a: <p>Har chaqiruv uchun parametr, lokal o'zgaruvchi va qaytish manzili saqlanadigan freymlar ustuni. To'xtash sharti yo'q yoki juda chuqur rekursiyada to'ladi. Yechim: siklga o'tkazish yoki chuqurlikni cheklash.</p> },
            { q: "Global o'zgaruvchi nega yomon? Umuman ishlatib bo'lmaydimi?", a: <p>Kim va qachon o'zgartirishi ko'rinmaydi, test bir-biriga ta'sir qiladi, parallel so'rovlar bir-birining ma'lumotini buzadi. O'zgarmaydigan konstanta yoki start paytida bir marta o'qiladigan sozlama bo'lsa, zarari kam.</p> },
            { q: "Transaction script qachon yetarli?", a: <p>Bitta so'rov aniq qadamlar bilan bajarilsa va qoidalar kam takrorlansa. Bir xil qoida ko'p skriptga tarqala boshlasa, ularni umumiy funksiyaga, keyin domen modeliga ko'chiraman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "main → checkout → discount. discount ishlayotganda stekda nechta freym bor?", options: ["1", "2", "3"], answer: 2, explain: "main va checkout tugamagan, ular discount javobini kutib turibdi." },
            { q: "Buyurtma summasini global o'zgaruvchida saqladik. Qachon buziladi?", options: ["Hech qachon", "So'rovlar parallel kelganda", "Faqat summa katta bo'lsa"], answer: 1, explain: "Sinovda 100 tadan 99 tasi begona summani oldi." },
            { q: "To'lov rad etildi. Place funksiyasi keyin nima qilishi kerak?", options: ["Faqat xato qaytarish", "Band qilingan tovarni qaytarib, keyin xato qaytarish", "Buyurtmani saqlash"], answer: 1, explain: "Aks holda tovar hech kimga sotilmaydi, lekin band turaveradi." },
            { q: "Kodni kichik funksiyalarga ajratish uni sezilarli sekinlashtiradimi?", options: ["Ha, doim", "Yo'q, narxi nanosoniya atrofida yoki nol", "Faqat Go'da"], answer: 1, explain: "O'lchovda kichik funksiya farq bermadi, inline taqiqlanganda 0,35 ns qo'shildi." },
            { q: "Qaysi holatda protsedurali usul noqulaylashadi?", options: ["Ketma-ket jarayon bo'lsa", "Bir xil tur tekshiruvi hamma faylda takrorlansa", "Skript qisqa bo'lsa"], answer: 1, explain: "Yangi tur qo'shganda har bir switch'ni topib o'zgartirish kerak bo'ladi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Yetkazish narxi"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[10, 34, 38]} code={`package main

import (
	"errors"
	"fmt"
)

var ErrTooHeavy = errors.New("30 kg dan og'ir")

func validate(weight float64) error {
	if weight <= 0 {
		return fmt.Errorf("vazn noto'g'ri: %v", weight)
	}
	if weight > 30 {
		return ErrTooHeavy
	}
	return nil
}

func basePrice(city string) int {
	if city == "Toshkent" {
		return 15_000
	}
	return 35_000
}

func weightFee(weight float64) int {
	if weight <= 5 {
		return 0
	}
	return int(weight-5) * 2_000
}

func deliveryPrice(city string, weight float64, orderSum int) (int, error) {
	if err := validate(weight); err != nil {
		return 0, err
	}
	if orderSum >= 500_000 {
		return 0, nil
	}
	return basePrice(city) + weightFee(weight), nil
}

func main() {
	fmt.Println(deliveryPrice("Toshkent", 2, 350_000))
	fmt.Println(deliveryPrice("Samarqand", 8, 350_000))
	fmt.Println(deliveryPrice("Samarqand", 8, 600_000))
	fmt.Println(deliveryPrice("Toshkent", 40, 600_000))
}`} output={`15000 <nil>
41000 <nil>
0 <nil>
0 30 kg dan og'ir`} />
              <p>
                Oxirgi qatorga qarang: buyurtma katta bo'lsa ham, 40 kg lik yuk rad etildi. Tekshiruv bepul yetkazishdan <strong>oldin</strong> turgani uchun. Protsedurada tartib — qoidaning
                bir qismi.
              </p>
            </>
          }
        >
          <p>
            Qoidalar: Toshkent 15 000, boshqa shahar 35 000 so'm. 5 kg dan keyingi har to'liq kg uchun 2 000. Buyurtma 500 000 dan boshlab bepul. 30 kg dan og'iri va noto'g'ri vazn — xato.
            Kamida uchta kichik funksiyaga ajrating, global o'zgaruvchi ishlatmang.
          </p>
        </Exercise>
        <Exercise
          title="2. Globallardan qutuling"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[5, 12, 22]} code={`package main

import "fmt"

type Stats struct {
	Count int
	Sum   int
	Max   int
}

func collect(orders []int) Stats {
	var s Stats
	for _, sum := range orders {
		s.Count++
		s.Sum += sum
		s.Max = max(s.Max, sum)
	}
	return s
}

func average(s Stats) int {
	if s.Count == 0 {
		return 0
	}
	return s.Sum / s.Count
}

func main() {
	monday := collect([]int{350_000, 60_000, 280_000})
	sunday := collect(nil)
	fmt.Println(monday, average(monday))
	fmt.Println(sunday, average(sunday))
}`} output={`{3 690000 350000} 230000
{0 0 0} 0`} />
              <p>
                Har chaqiruv o'z <code>Stats</code> qiymatini yaratadi, shuning uchun ikki hisob bir-biriga tegmaydi va parallel ishlasa ham xavfsiz. Bo'sh kun ham hisobga olindi: nolga
                bo'lish yo'q.
              </p>
            </>
          }
        >
          <p>Bu kod dushanba uchun to'g'ri, yakshanbani hisoblasangiz xato natija beradi. Sababini toping va global o'zgaruvchisiz qayta yozing:</p>
          <CodeBlock lang="go" code={`
            var count, sum, maxSum int

            func collect(orders []int) {
                for _, o := range orders {
                    count++
                    sum += o
                    maxSum = max(maxSum, o)
                }
            }

            func average() int { return sum / count }
          `} />
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Protsedurali usul: ish — qadamlar, qadam — nomli funksiya, ma'lumot — parametr.",
            "Har chaqiruv stekda o'z freymini oladi, tugagach faqat natija qoladi.",
            "So'rovga tegishli ma'lumotni globalda saqlamang: parallel so'rovlar uni buzadi.",
            "Hisoblashni tashqi amallardan ajrating, test o'zidan-o'zi osonlashadi.",
            "Har \"oldim\" qadamiga \"qaytaraman\" yozing va xato yo'lini sinang.",
            "Funksiyaga ajratish deyarli bepul, o'qilishi esa qimmat.",
            "Bir xil qoida tarqala boshlasa, ma'lumot va amalni birlashtirish vaqti keldi.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-2">2.2 Obyektga yo'naltirilgan (OOP)</Link>.</p>
      </Section>
    </>
  );
}
