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
import { Pipeline } from "@/components/viz/2-3-pipeline";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.3",
  summary: "Funksional dasturlash: sof funksiya, o'zgarmas ma'lumot, closure va kompozitsiya. Backend'da qarorni yon ta'sirdan ajratish va nega chiroyli reduce serverni qotirishi mumkin.",
  level: "o'rta",
  minutes: 40,
  prerequisites: ["2-1", "2-2"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Test kechagacha o'tardi, bugun yiqildi. Kod o'zgarmagan. Sabab: funksiya ichida bugungi sana olinadi, chegirma esa kecha tugagan. Boshqa kuni boshqa hikoya: narxni hisoblaydigan
          funksiya <strong>kirgan ro'yxatni ham o'zgartirib</strong> qo'ydi va xato uch fayl nariroqda chiqdi.
        </p>
        <p>
          Ikkalasining ildizi bitta: funksiya o'zi ko'rsatganidan <strong>ko'proq ish</strong> qiladi. <strong>Funksional dasturlash</strong> (FP) shuni cheklaydi: funksiya faqat kirishiga
          qarab javob bersin va tashqarida hech narsani o'zgartirmasin. Dastur shunday funksiyalarni <strong>ulash</strong> bilan quriladi.
        </p>
        <Callout type="info">
          <p>
            Matematika va "monad" haqida gapirmaymiz. Go, TypeScript va Python'da har kuni foyda beradigan qismini olamiz va uning <strong>narxini</strong> ham o'lchaymiz.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: suv filtri">
        <Callout type="analogy">
          <p>
            Suv ketma-ket filtrlardan o'tadi: biri qumni ushlaydi, ikkinchisi xlorni, uchinchisi mineral qo'shadi. Har filtr <strong>bitta ish</strong> qiladi, qo'shnisidan bexabar va
            idishdagi eski suvga qaytib tegmaydi. Bittasini alohida stakanda sinash mumkin, tartibini almashtirsa ham bo'ladi.
          </p>
          <p>
            Filtr — <strong>sof funksiya</strong>, suv — ma'lumot, quvur — <strong>kompozitsiya</strong>. Nasos va jo'mrak ham kerak, lekin ular quvurning <strong>ikki uchida</strong> turadi:
            bu baza, tarmoq va ekran.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Sof funksiya</h3>
        <p>
          Ikki shart: bir xil kirishga <strong>doim bir xil</strong> javob va <strong>yon ta'sir</strong> yo'q. Yon ta'sir — tashqi dunyoga tegish: bazaga yozish, log, global o'zgaruvchi,
          kirgan ro'yxatni saralash. Vaqt va tasodifiy sonni o'qish ham birinchi shartni buzadi.
        </p>
        <h3>2. O'zgarmas ma'lumot</h3>
        <p>
          Eskisini tuzatish o'rniga <strong>yangisini</strong> yasaymiz. Birov qo'lidagi qiymat o'zgarib qolmaydi, shuning uchun uni oqimlar orasida ham bemalol berish mumkin.
        </p>
        <h3>3. Funksiya — oddiy qiymat</h3>
        <p>
          Uni o'zgaruvchiga solish, parametr qilib berish va qaytarish mumkin. Funksiya oladigan yoki qaytaradigan funksiya <strong>yuqori tartibli</strong> deyiladi: <code>map</code>,{" "}
          <code>filter</code>, <code>reduce</code>. Qaytarilgan funksiya o'zi yaratilgan joydagi o'zgaruvchilarni eslab qoladi, bu — <strong>closure</strong>.
        </p>
        <h3>4. Kompozitsiya</h3>
        <p>
          Kichik funksiyalar ulanib, kattasi hosil bo'ladi: birining chiqishi ikkinchisining kirishi. OOP'da qurilish g'ishti obyekt bo'lsa, bu yerda — <strong>funksiyaning o'zi</strong>.
        </p>
      </Section>

      <Section id="vizual" title="Ma'lumot quvurdan qanday oqadi?">
        <p>
          Masala: omborda bor birinchi ikki mahsulot nomi. <code>filter → map → take</code>. Bitta natija, lekin ikki xil bajarilish:
        </p>
        <Pipeline />
        <FlowDiagram
          title="Sof yadro, yupqa qobiq"
          height={300}
          interval={2500}
          nodes={[
            { id: "db", label: "Baza", icon: "🗄️", x: 13, y: 28 },
            { id: "run", label: "Run (qobiq)", icon: "🔌", x: 48, y: 28 },
            { id: "plan", label: "Plan (yadro)", icon: "💎", x: 85, y: 28 },
            { id: "t", label: "Testlar", icon: "🧪", x: 85, y: 80 },
          ]}
          steps={[
            { from: "db", to: "run", label: "qoldiqlar", note: "Qobiq o'qiydi. Bu yerda tarmoq, xato va timeout bor." },
            { from: "run", to: "plan", label: "oddiy ro'yxat", note: "Yadroga faqat ma'lumot kiradi, ulanish emas." },
            { from: "plan", to: "run", label: "reja", note: "Yadro qaror qildi, lekin hech narsani bajarmadi: nima qilish kerakligini qaytardi." },
            { from: "run", to: "db", label: "INSERT", note: "Qobiq rejani bajaradi." },
            { from: "t", to: "plan", label: "kirish → chiqish", note: "Hamma murakkab qoida bazasiz, mock'siz sinaladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. O'sha chek, endi funksiyalar bilan</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[16, 20, 38, 45]} code={`package main

import (
	"fmt"

	"shop/fn"
)

type Item struct {
	Name  string
	Price int
	Count int
}

// Rule — summani olib, yangi summa qaytaradigan sof funksiya.
type Rule func(sum int) int

// promo — funksiya qaytaradigan funksiya: code va off ichida qoladi (closure).
func promo(code, want string, from, off int) Rule {
	return func(sum int) int {
		if code != want || sum < from {
			return sum
		}
		return sum - off
	}
}

func delivery(price, freeFrom int) Rule {
	return func(sum int) int {
		if sum >= freeFrom {
			return sum
		}
		return sum + price
	}
}

// pipe — kichik qoidalarni bitta qoidaga ulaydi.
func pipe(rules ...Rule) Rule {
	return func(sum int) int {
		return fn.Reduce(rules, sum, func(s int, r Rule) int { return r(s) })
	}
}

func subtotal(items []Item) int {
	lines := fn.Map(items, func(it Item) int { return it.Price * it.Count })
	return fn.Reduce(lines, 0, func(a, b int) int { return a + b })
}

func main() {
	items := []Item{{"Klaviatura", 350_000, 1}, {"Gilamcha", 60_000, 2}}

	sale := promo("SALE50", "SALE50", 100_000, 50_000)
	fmt.Println("Jami:", sale(subtotal(items)))

	withDelivery := pipe(sale, delivery(15_000, 450_000))
	fmt.Println("Yetkazish bilan:", withDelivery(subtotal(items)))

	reversed := pipe(delivery(15_000, 450_000), sale)
	fmt.Println("Tartib boshqa:", reversed(subtotal(items)))
}`} output={`Jami: 420000
Yetkazish bilan: 435000
Tartib boshqa: 420000`} /> },
            { label: "fn paketi", content: <CodeBlock lang="go" title="fn/fn.go" highlight={[4, 14, 22]} code={`// Package fn — uchta asosiy yuqori tartibli funksiya.
package fn

func Filter[T any](xs []T, keep func(T) bool) []T {
	var out []T
	for _, x := range xs {
		if keep(x) {
			out = append(out, x)
		}
	}
	return out
}

func Map[T, R any](xs []T, f func(T) R) []R {
	out := make([]R, 0, len(xs))
	for _, x := range xs {
		out = append(out, f(x))
	}
	return out
}

func Reduce[T, R any](xs []T, start R, f func(R, T) R) R {
	acc := start
	for _, x := range xs {
		acc = f(acc, x)
	}
	return acc
}`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="receipt.ts" highlight={[4, 9, 24]} code={`type Item = Readonly<{ name: string; price: number; count: number }>;
type Rule = (sum: number) => number;

const promo =
  (code: string): Rule =>
  (sum) =>
    code === "SALE50" && sum >= 100_000 ? sum - 50_000 : sum;

const pipe =
  (...rules: Rule[]): Rule =>
  (sum) =>
    rules.reduce((s, rule) => rule(s), sum);

const subtotal = (items: readonly Item[]) =>
  items.map((it) => it.price * it.count).reduce((a, b) => a + b, 0);

const items: readonly Item[] = [
  { name: "Klaviatura", price: 350_000, count: 1 },
  { name: "Gilamcha", price: 60_000, count: 2 },
];

console.log("Jami:", pipe(promo("SALE50"))(subtotal(items)));

const cheaper = items.map((it) => ({ ...it, price: it.price * 0.9 })); // yangi ro'yxat
console.log(cheaper[0].price, items[0].price);`} output={`Jami: 420000
315000 350000`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="receipt.py" highlight={[8, 14, 23]} code={`from collections.abc import Callable
from functools import reduce
from typing import NamedTuple

Rule = Callable[[int], int]


class Item(NamedTuple):  # o'zgarmas
    name: str
    price: int
    count: int


def promo(code: str) -> Rule:
    def rule(amount: int) -> int:
        if code == "SALE50" and amount >= 100_000:
            return amount - 50_000
        return amount

    return rule


def pipe(*rules: Rule) -> Rule:
    return lambda amount: reduce(lambda acc, rule: rule(acc), rules, amount)


def subtotal(items: tuple[Item, ...]) -> int:
    return sum(it.price * it.count for it in items)


items = (Item("Klaviatura", 350_000, 1), Item("Gilamcha", 60_000, 2))
print("Jami:", pipe(promo("SALE50"))(subtotal(items)))`} output={`Jami: 420000`} /> },
          ]}
        />
        <p>
          <code>promo(…)</code> hisoblamaydi, u <strong>qoida qaytaradi</strong>. Yangi aksiya — ro'yxatga yana bitta qoida, eski kodga tegilmaydi. Oxirgi ikki natijaga qarang: tartib
          almashsa, summa ham o'zgaradi. Kompozitsiya tartib haqidagi savolni yo'qotmaydi, lekin uni <strong>bitta ko'rinadigan qatorga</strong> chiqaradi.
        </p>

        <h3>2. Real loyiha: sof yadro va qobiq</h3>
        <p>
          Tungi vazifa: tugayotgan tovarlarga xarid rejasi tuzish. Odatda bunday kod baza so'rovlari orasida yoziladi. Biz qarorni ajratamiz:
        </p>
        <CodeTabs
          tabs={[
            { label: "reorder.go", content: <CodeBlock lang="go" title="reorder/reorder.go" highlight={[23, 26, 42, 47]} code={`package reorder

import (
	"cmp"
	"context"
	"fmt"
	"slices"
)

type Stock struct {
	ID       string
	Left     int
	SoldWeek int
}

type Purchase struct {
	ID    string
	Count int
}

// Plan — yadro. Baza yo'q, vaqt yo'q, log yo'q: faqat kirish va chiqish.
// Ikki haftalik zaxiradan kam qolganini to'rt haftalikka to'ldiramiz.
func Plan(stocks []Stock) []Purchase {
	var out []Purchase
	for _, s := range stocks {
		if s.SoldWeek > 0 && s.Left < 2*s.SoldWeek {
			out = append(out, Purchase{s.ID, 4*s.SoldWeek - s.Left})
		}
	}
	slices.SortFunc(out, func(a, b Purchase) int {
		return cmp.Or(cmp.Compare(b.Count, a.Count), cmp.Compare(a.ID, b.ID))
	})
	return out
}

type DB interface {
	Stocks(ctx context.Context) ([]Stock, error)
	SavePurchases(ctx context.Context, p []Purchase) error
}

// Run — qobiq: o'qiydi, yadroni chaqiradi, yozadi. Qaror qabul qilmaydi.
func Run(ctx context.Context, db DB) error {
	stocks, err := db.Stocks(ctx)
	if err != nil {
		return fmt.Errorf("ombor: %w", err)
	}
	plan := Plan(stocks)
	if len(plan) == 0 {
		return nil
	}
	return db.SavePurchases(ctx, plan)
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="reorder/reorder_test.go" highlight={[15, 21]} code={`package reorder

import (
	"slices"
	"testing"
)

func TestPlan(t *testing.T) {
	stocks := []Stock{
		{"kb-1", 5, 10},  // tugayapti
		{"ms-2", 20, 10}, // roppa-rosa 2 hafta: tegmaymiz
		{"mt-3", 0, 0},   // hech kim olmayapti
		{"hp-4", 0, 3},
	}
	want := []Purchase{{"kb-1", 35}, {"hp-4", 12}}
	if got := Plan(stocks); !slices.Equal(got, want) {
		t.Errorf("Plan() = %v, kutilgan %v", got, want)
	}
}

func TestPlanDoesNotTouchInput(t *testing.T) {
	stocks := []Stock{{"b", 0, 1}, {"a", 0, 5}}
	before := slices.Clone(stocks)
	Plan(stocks)
	if !slices.Equal(stocks, before) {
		t.Errorf("kirish o'zgardi: %v", stocks)
	}
}`} output={`--- PASS: TestPlan
--- PASS: TestPlanDoesNotTouchInput`} /> },
          ]}
        />
        <p>
          Bu uslub <strong>functional core, imperative shell</strong> deyiladi. Qo'shimcha foydasi ham bor: rejani bajarishdan oldin ekranga chiqarish (<code>--dry-run</code>) uchun bitta{" "}
          <code>if</code> yetadi.
        </p>

        <h3>3. Lazy quvur Go'da</h3>
        <CodeBlock lang="go" title="main.go" highlight={[15, 43, 60]} code={`package main

import (
	"fmt"
	"iter"
	"slices"
)

type Product struct {
	Name  string
	Price int
	Stock int
}

func filter[T any](seq iter.Seq[T], keep func(T) bool) iter.Seq[T] {
	return func(yield func(T) bool) {
		for x := range seq {
			if keep(x) && !yield(x) {
				return
			}
		}
	}
}

func mapTo[T, R any](seq iter.Seq[T], f func(T) R) iter.Seq[R] {
	return func(yield func(R) bool) {
		for x := range seq {
			if !yield(f(x)) {
				return
			}
		}
	}
}

func take[T any](seq iter.Seq[T], n int) iter.Seq[T] {
	return func(yield func(T) bool) {
		if n <= 0 {
			return
		}
		i := 0
		for x := range seq {
			i++
			if !yield(x) || i == n {
				return
			}
		}
	}
}

func main() {
	products := []Product{
		{"Klaviatura", 350_000, 3}, {"Sichqoncha", 120_000, 0}, {"Quloqchin", 280_000, 5},
		{"Gilamcha", 60_000, 9}, {"Monitor", 2_100_000, 1}, {"Kabel", 25_000, 0},
	}
	for _, n := range []int{1, 2, 6} {
		calls := 0
		inStock := func(p Product) bool { calls++; return p.Stock > 0 }
		label := func(p Product) string { calls++; return p.Name }

		names := slices.Collect(take(mapTo(filter(slices.Values(products), inStock), label), n))
		fmt.Println(n, names, "chaqiruvlar:", calls)
	}
}`} output={`1 [Klaviatura] chaqiruvlar: 2
2 [Klaviatura Quloqchin] chaqiruvlar: 5
6 [Klaviatura Quloqchin Gilamcha Monitor] chaqiruvlar: 10`} />
        <p>
          <code>iter.Seq</code> (Go 1.23 dan) — elementlarni bittadan uzatadigan funksiya. Python'da shu ishni <strong>generator</strong>, JavaScript'da iterator bajaradi. Bazadan million
          qator kelsa, ularni xotiraga yig'maslikning yo'li ham shu.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Chiroyli reduce, qotgan server</h3>
        <p>
          Ro'yxatdan <code>id → mahsulot</code> lug'ati yasash. Internetda ko'p uchraydigan "sof" variant har qadamda butun obyektni nusxalaydi:
        </p>
        <CodeBlock lang="js" title="ikki variant" code={`
          // har elementda oldingi hammasi qayta nusxalanadi
          xs.reduce((acc, x) => ({ ...acc, [x.id]: x }), {});

          // tashqaridan qaraganda bu ham sof: acc faqat shu yerda yashaydi
          const acc = {};
          for (const x of xs) acc[x.id] = x;
        `} highlight={[2]} />
        <LineChart
          title="Lug'at yasash vaqti"
          source="O'z o'lchovimiz: Node 24, i5-12400. 1000 va 2500 da 5 marta mediana, 5000 va 10 000 da spread variant bir marta o'lchandi (juda sekin)."
          unit="ms"
          xLabel="Elementlar soni"
          x={[1000, 2500, 5000, 10000]}
          series={[
            { name: "reduce + spread", values: [54.7, 595, 2803, 12230] },
            { name: "Oddiy sikl", values: [0.28, 0.29, 0.47, 0.68] },
          ]}
        />
        <p>
          10 000 elementda <strong>12 soniya</strong> va 0,7 millisoniya. Node'da bu 12 soniya davomida butun server javob bermaydi. Xulosa: <strong>lokal</strong> o'zgartirish gunoh emas.
          Funksiya tashqaridan sof bo'lsa, ichida sikl ishlatavering.
        </p>
        <h3>Go'da quvurning narxi</h3>
        <BarChart
          title="100 000 mahsulot: filter, map, yig'indi"
          source="O'z o'lchovimiz: Go 1.26, i5-12400, 3 marta mediana. Zanjir 6,1 MB xotira ajratdi, qolgan ikkitasi — nol."
          unit="ms"
          data={[{ label: "Bitta sikl", value: 0.12 }, { label: "Iterator (lazy)", value: 0.18 }, { label: "Filter + Map zanjiri", value: 1.21 }]}
        />
        <p>
          Zanjir 10 barobar sekin, sababi — ikkita oraliq ro'yxat. 100 ta elementda buni sezmaysiz, issiq yo'lda esa iterator yoki oddiy sikl oling.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: sinab bo'lmaydigan bonus hisobi (namunaviy)">
          <p>
            Do'konda oylik bonus skripti bor: bazadan o'qiydi, hisoblaydi, SMS yuboradi, bazaga yozadi. Hammasi bitta 300 qatorlik siklda. Test yo'q, chunki SMS xizmatini va soatni soxtalash
            qiyin. Har oy 2–3 mijozga noto'g'ri ball yoziladi.
          </p>
          <p>
            <strong>Yechim:</strong> hisob <code>Bonuses(orders, rules, month) []Award</code> degan sof funksiyaga chiqdi. O'tgan uch oyning haqiqiy ma'lumoti faylga olinib, yangi funksiya
            natijasi eskisi bilan solishtirildi. 14 ta farq chiqdi, 12 tasi <strong>eski kodning</strong> xatosi edi.
          </p>
          <p>
            <strong>Nega bu mumkin bo'ldi?</strong> Sof funksiyani o'tmish ma'lumotida istalgancha qayta yurgizsa bo'ladi: hech kimga SMS ketmaydi, baza o'zgarmaydi. SMS yuborish esa alohida
            qadam bo'lib, <Link href="/learn/1-7">navbatga</Link> o'tdi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🧮", title: "Narx va qoidalar", body: "Chegirma, soliq, tarif: kirish bor, chiqish bor, test oson." },
            { icon: "🔄", title: "Ma'lumot oqimi", body: "ETL, hisobot, loglar: filter, map, guruhlash." },
            { icon: "🧅", title: "Middleware", body: "Handler olib, yangi handler qaytaradi: 1.4 dagi log ham shunday." },
            { icon: "⚛️", title: "Holat o'tishi", body: "(holat, hodisa) → yangi holat: reducer va event sourcing asosi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: soflik nima beradi?">
        <Callout type="senior">
          <p>
            <strong>Keshlash.</strong> Sof chaqiruvni natijasi bilan almashtirsa bo'ladi, bu <strong>referential transparency</strong> deyiladi. Demak, eslab qolish (<strong>memoization</strong>)
            xavfsiz. Sof bo'lmasa, kesh yolg'on gapira boshlaydi, buni 2-mashqda ko'rasiz.
          </p>
          <p>
            <strong>Parallellik va takrorlash.</strong> Umumiy holat yo'q joyda qulf ham kerak emas. Xato bo'lsa, amalni qayta yurgizish mumkin: ikkinchi marta zarar qilmaydi.
          </p>
        </Callout>
        <Callout type="senior" title="Go va FP">
          <p>
            Go'da closure va generics bor, lekin qisqa lambda yozuvi yo'q, o'zgarmas struct ham. Shuning uchun <code>Filter(Map(Reduce…))</code> zanjirlari Go'da og'ir o'qiladi va jamoalar
            odatda siklni tanlaydi. Go'da FP'ning eng foydali qismi — <strong>sof yadro</strong>, zanjirlar emas.
          </p>
        </Callout>
        <Callout type="senior" title="O'zgarmaslik qanday arzonlashadi?">
          <p>
            Haskell, Clojure va Elixir kabi tillarda yangi nusxa eskisining o'zgarmagan qismini <strong>birga ishlatadi</strong> (structural sharing), to'liq ko'chirilmaydi. JavaScript'dagi{" "}
            <code>…spread</code> esa haqiqiy nusxa, faqat birinchi qavatini oladi. Yuqoridagi grafik shu farqdan.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Uch paradigma, bitta chek">
        <Compare
          head={["Savol", "Protsedurali", "OOP", "Funksional"]}
          rows={[
            ["Promokod nima?", "discount() ichidagi if", "Cart ning maydoni", "Rule turidagi funksiya"],
            ["Holat qayerda?", "Lokal o'zgaruvchi", "Obyekt ichida", "Yo'q, qiymat oqib o'tadi"],
            ["Yangi qoida", "Yana bir if", "Metodni o'zgartirish", "Ro'yxatga funksiya qo'shish"],
            ["\"To'langan savat o'zgarmasin\"", "Har joyda tekshirish", "Metod rad etadi", "O'zgartirib bo'lmaydi, yangisi yasaladi"],
            ["Kuchli joyi", "Jarayon tartibi", "Holatni himoyalash", "Hisob va aylantirish"],
          ]}
        />
        <Compare
          head={["Vaziyat", "Funksional uslub"]}
          rows={[
            ["Biznes qoida, formula, saralash", "Ha, sof funksiya"],
            ["Handler: o'qi, qaror qil, yoz", "Faqat o'rtadagi qaror qismi"],
            ["Millionlab element, issiq yo'l", "Lazy yoki oddiy sikl"],
            ["Ulanishlar to'plami, kesh", "Yo'q, bu tabiatan holat: obyekt qulayroq"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: yashirin kirish"
          goodLabel="Yaxshi: hammasi parametrda"
          bad={<CodeBlock lang="go" code={`
            func Discount(sum int) int {
                // test ertaga yiqiladi
                if time.Now().After(saleEnd) {
                    return 0
                }
                return sum / 10
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            func Discount(sum int, now, end time.Time) int {
                if now.After(end) {
                    return 0
                }
                return sum / 10
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: aqlli bir qator"
          goodLabel="Yaxshi: nomli qadamlar"
          bad={<CodeBlock lang="ts" code={`
            const r = os.reduce((a, o) =>
              o.p ? { ...a, [o.c]: (a[o.c] ?? 0)
                + o.i.reduce((s, x) =>
                  s + x.p * x.n, 0) } : a, {});
          `} />}
          good={<CodeBlock lang="ts" code={`
            const paid = orders.filter(isPaid);
            const byCity = new Map<string, number>();
            for (const o of paid) {
              const old = byCity.get(o.city) ?? 0;
              byCity.set(o.city, old + total(o));
            }
          `} />}
        />
        <ul>
          <li>Vaqt, tasodif, ID yaratish va sozlamani tashqaridan bering.</li>
          <li>Sof funksiya natija qaytarsin, yon ta'sirli esa nomida aytsin: <code>save</code>, <code>send</code>.</li>
          <li><code>map</code> ichida bazaga yozmang: u aylantirish uchun, ish bajarish uchun sikl bor.</li>
          <li>Kiruvchi ma'lumotni o'zgarmas deb e'lon qiling: <code>readonly</code>, <code>frozen=True</code>, <code>record</code>.</li>
          <li>Zanjir 4–5 qadamdan oshsa, oraliq natijaga nom bering.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="JavaScript: nusxa oldim deb o'ylash">
          <p>
            <code>sort</code> asl ro'yxatni saralaydi, <code>{"{ ...order }"}</code> esa faqat birinchi qavatni nusxalaydi. Nusxadagi shaharni o'zgartirdik, <strong>asl buyurtma</strong> ham
            ko'chib ketdi:
          </p>
        </Callout>
        <CodeBlock lang="js" title="mutate.js" highlight={[3, 8, 11]} code={`const prices = [350_000, 60_000, 280_000];

const min = prices.sort((a, b) => a - b)[0];
console.log(min, prices); // asl ro'yxat ham saralandi

const order = { id: 7, address: { city: "Toshkent" } };
const copy = { ...order };
copy.address.city = "Samarqand"; // ichki obyekt umumiy
console.log(order.address.city);

const safe = { ...order, address: { ...order.address, city: "Buxoro" } };
console.log(order.address.city, safe.address.city, prices.toSorted((a, b) => b - a)[0]);`} output={`60000 [ 60000, 280000, 350000 ]
Samarqand
Samarqand Buxoro 350000`} />
        <p>
          Yechim: <code>toSorted()</code>, ichki obyektni ham yoyish yoki <code>structuredClone</code>.
        </p>
        <Callout type="warning" title="Python: closure qiymatni emas, o'zgaruvchini eslaydi">
          <p>10, 20 va 30 chegirmali uch qoida yasadik, uchalasi ham 30 ayirdi:</p>
        </Callout>
        <CodeBlock lang="python" title="rules.py" highlight={[1, 4]} code={`rules = [lambda amount: amount - off for off in (10, 20, 30)]
print([rule(100) for rule in rules])

fixed = [lambda amount, off=off: amount - off for off in (10, 20, 30)]
print([rule(100) for rule in fixed])`} output={`[70, 70, 70]
[90, 80, 70]`} />
        <p>
          Funksiya chaqirilganda sikl tugagan, <code>off</code> esa 30 da qolgan. Go'da 1.22 dan boshlab har aylanishga yangi o'zgaruvchi beriladi, JavaScript'da <code>let</code> shunday ishlaydi.
        </p>
        <Callout type="warning" title="Generator bir martalik">
          <p>Avval sonini sanadik, keyin yig'indisini so'radik. Ikkinchisi xatosiz, jimgina 0 berdi:</p>
        </Callout>
        <CodeBlock lang="python" title="gen.py" highlight={[2, 5]} code={`orders = [350_000, 60_000, 280_000]
big = (o for o in orders if o > 100_000)  # generator

print("soni:", sum(1 for _ in big))
print("summa:", sum(big))`} output={`soni: 2
summa: 0`} />
        <p>
          Lazy ketma-ketlik oqib o'tadi va tugaydi. Ikki marta kerak bo'lsa, <code>list(…)</code> ga yig'ing.
        </p>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Sof funksiya nima va foydasi?", a: <p>Bir xil kirishga doim bir xil natija beradi va yon ta'siri yo'q. Mock'siz sinaladi, natijasini keshlash, parallel va qayta yurgizish xavfsiz, kodni o'qiyotganda tashqi holatni eslab yurish kerak emas.</p> },
            { q: "Closure nima? Misol keltiring.", a: <p>O'zi yaratilgan muhitdagi o'zgaruvchilarni eslab qoladigan funksiya. Masalan, promo(kod) qoida qaytaradi va kod shu qoida ichida qoladi. Middleware'lar ham shunday sozlanadi.</p> },
            { q: "Backend doim bazaga yozadi. Unda FP qanday ishlaydi?", a: <p>Yon ta'sirni yo'qotmaymiz, chetga suramiz: qobiq ma'lumotni o'qiydi, sof yadro qaror qabul qilib reja qaytaradi, qobiq uni bajaradi. Murakkab mantiq shunda bazasiz sinaladi.</p> },
            { q: "map, filter, reduce sikldan yaxshimi?", a: <p>Niyatni aniqroq ko'rsatadi, lekin har doim emas. Har bosqich yangi ro'yxat yaratsa, xotira va vaqt ketadi. Kichik ma'lumotda o'qilishi qulayini, issiq yo'lda lazy iterator yoki siklni tanlayman.</p> },
            { q: "O'zgarmaslikning kamchiligi?", a: <p>Nusxa olish narxi. reduce ichida spread qilinsa, murakkablik O(n²) bo'ladi. Structural sharing'li kolleksiya yoki funksiya ichida lokal o'zgartirish bilan hal qilaman, tashqariga esa tayyor qiymat chiqadi.</p> },
            { q: "Eager va lazy farqi?", a: <p>Eager har bosqichni butun ro'yxatda darhol bajaradi. Lazy elementlarni bittadan, so'ralganda uzatadi: kam xotira, erta to'xtash, cheksiz oqim. Lekin odatda bir martalik va xato kechroq, o'qish paytida chiqadi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Qaysi funksiya sof?", options: ["Bugungi sanani qaytaradigan", "Ikki narxdan kichigini qaytaradigan", "Ro'yxatni joyida saralaydigan"], answer: 1, explain: "Faqat kirishiga bog'liq va hech narsani o'zgartirmaydi." },
            { q: "copy = { ...order }; copy.address.city = \"Samarqand\". order.address.city?", options: ["Toshkentligicha qoladi", "Samarqand"], answer: 1, explain: "Spread faqat birinchi qavatni nusxalaydi, address umumiy qoladi." },
            { q: "Omborda bor 1 ta mahsulot kerak, birinchisi mos. Lazy filter → map → take(1) nechta chaqiruv qiladi?", options: ["2", "10", "6"], answer: 0, explain: "Bitta filter va bitta map. Eager variant hammasini ko'rib, 10 ta qiladi." },
            { q: "reduce ichida { ...acc, [id]: x }, 10 000 element. Asosiy muammo?", options: ["Sintaksis xatosi", "Har qadamda hammasini nusxalash: O(n²)", "Natija noto'g'ri"], answer: 1, explain: "Natija to'g'ri, lekin o'lchovda 12 soniya. Oddiy sikl 1 ms ga yetmadi." },
            { q: "Kursga bog'liq narx funksiyasini memoize qildik, kurs global o'zgaruvchida. Nima bo'ladi?", options: ["Tezlashadi, xolos", "Kurs o'zgarsa ham eski narx qaytadi", "Xato beradi"], answer: 1, explain: "Funksiya sof emas. Kursni parametr qilib bering, shunda u kalitga kiradi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Telefon raqamini tozalash quvuri"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[10, 28, 38]} code={`package main

import (
	"fmt"
	"strings"
)

type Step func(string) string

func pipe(steps ...Step) Step {
	return func(s string) string {
		for _, step := range steps {
			s = step(s)
		}
		return s
	}
}

func onlyDigits(s string) string {
	return strings.Map(func(r rune) rune {
		if r >= '0' && r <= '9' {
			return r
		}
		return -1 // belgi tashlab yuboriladi
	}, s)
}

func ensurePrefix(prefix string, localLen int) Step {
	return func(s string) string {
		if len(s) == localLen {
			return prefix + s
		}
		return s
	}
}

func main() {
	normalize := pipe(onlyDigits, ensurePrefix("998", 9))

	for _, raw := range []string{"+998 (90) 123-45-67", "90 123 45 67", "998901234567"} {
		fmt.Println(normalize(raw), normalize(normalize(raw)) == normalize(raw))
	}
}`} output={`998901234567 true
998901234567 true
998901234567 true`} />
              <p>
                Ikkinchi ustun — foydali xossa: tozalangan raqamni yana tozalasak, o'zgarmaydi (<strong>idempotent</strong>). Endi baza va qidiruv doim bir xil ko'rinishni ko'radi. Uzunligi
                noto'g'ri raqamni rad etish esa alohida qadam, uni ham qo'shib ko'ring.
              </p>
            </>
          }
        >
          <p>
            <code>"+998 (90) 123-45-67"</code>, <code>"90 123 45 67"</code> va <code>"998901234567"</code> bir xil <code>998901234567</code> ga aylansin. Har qadam alohida{" "}
            <code>func(string) string</code> bo'lsin va ular <code>pipe</code> bilan ulansin.
          </p>
        </Exercise>
        <Exercise
          title="2. memoize va uning yolg'oni"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[9, 15, 15, 37]} code={`package main

import (
	"fmt"
	"sync"
	"time"
)

func memoize[K comparable, V any](f func(K) V) func(K) V {
	var mu sync.Mutex
	cache := map[K]V{}
	return func(k K) V {
		mu.Lock()
		defer mu.Unlock()
		if v, ok := cache[k]; ok {
			return v
		}
		v := f(k)
		cache[k] = v
		return v
	}
}

func main() {
	calls := 0
	shipping := memoize(func(km int) int {
		calls++
		time.Sleep(20 * time.Millisecond) // og'ir hisob o'rnida
		return 15_000 + km*300
	})
	fmt.Println(shipping(100), shipping(100), shipping(40), "hisoblandi:", calls)

	// Sof emas: natija kirishdan tashqari narsaga ham bog'liq
	rate := 12_000
	toSum := memoize(func(usd int) int { return usd * rate })
	fmt.Println(toSum(10))
	rate = 12_500
	fmt.Println(toSum(10), "kutilgan", 10*rate)
}`} output={`45000 45000 27000 hisoblandi: 2
120000
120000 kutilgan 125000`} />
              <p>
                Uchta chaqiruv, ikkita hisob. Oxirgi qatorda esa eski kurs qaytdi: funksiya kirishida ko'rinmaydigan narsaga bog'liq edi. Bu yechimda qulf hisob paytida ham ushlab turiladi
                va kesh cheksiz o'sadi. Real loyihada o'lcham va muddat chegarasi kerak.
              </p>
            </>
          }
        >
          <p>
            Generic <code>memoize</code> yozing: funksiya oladi va natijani eslab qoladigan funksiya qaytaradi, parallel chaqirsa ham buzilmasin. Keyin uni global <code>rate</code> ga
            bog'liq funksiyaga qo'llang, kursni o'zgartiring va nima bo'lganini tushuntiring.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Sof funksiya: bir xil kirishga bir xil javob, tashqariga tegmaydi.",
            "Funksiya — qiymat: uni berish, qaytarish va ulash mumkin. Closure muhitini eslaydi.",
            "Backend'da qarorni sof yadroga, baza va tarmoqni yupqa qobiqqa ajrating.",
            "Vaqt, tasodif va global sozlama — yashirin kirish. Parametr qiling.",
            "Lokal o'zgartirish mumkin: reduce ichidagi spread 10 000 elementda 12 soniya oldi.",
            "Lazy quvur kerakli joyda to'xtaydi, lekin odatda bir martalik.",
            "Paradigmalarni aralashtiring: jarayon — protsedura, holat — obyekt, hisob — sof funksiya.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-4">2.4 Hodisaga asoslangan (event-driven)</Link>.</p>
      </Section>
    </>
  );
}
