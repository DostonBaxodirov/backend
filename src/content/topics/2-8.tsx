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
  LineChart,
  Quiz,
  Section,
  UseCases,
} from "@/components/lesson";
import { ChangeCost } from "@/components/viz/2-8-change";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.8",
  summary: "Polimorfizm: bitta chaqiruv, har xil bajarilish. Interface, generic va overload farqi, Go'dagi nil interface tuzog'i, qachon switch yaxshiroq va yangi tur qo'shish qancha turadi.",
  level: "o'rta",
  minutes: 45,
  prerequisites: ["2-2", "2-7"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konda ikki xil yetkazish bor edi: kuryer va pochta. Narx ham, muddat ham <code>switch</code> bilan hisoblanardi. Yangi tur — topshirish punkti — qo'shildi. Dasturchi muddatni
          yozdi, narxni esa <strong>unutdi</strong>:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[7, 14, 23]} code={`package main

import "fmt"

type Parcel struct{ Grams, Km int }

func price(kind string, p Parcel) int {
	switch kind {
	case "kuryer":
		return 25_000 + max(0, p.Km-5)*3_000
	case "pochta":
		return 15_000 + (p.Grams+999)/1000*2_000
	}
	return 0
}

func days(kind string) int {
	switch kind {
	case "kuryer":
		return 1
	case "pochta":
		return 4
	case "punkt": // yangi tur shu yerga qo'shildi, price() esa unutildi
		return 2
	}
	return 0
}

func main() {
	p := Parcel{Grams: 1200, Km: 3}
	for _, kind := range []string{"kuryer", "pochta", "punkt"} {
		fmt.Println(kind, price(kind, p), "so'm,", days(kind), "kun")
	}
}`} output={`kuryer 25000 so'm, 1 kun
pochta 19000 so'm, 4 kun
punkt 0 so'm, 2 kun`} />
        <p>
          Xato ham, ogohlantirish ham yo'q: yetkazish bepul bo'lib qoldi. Real loyihada bunday <code>switch</code> lar ikkita emas, o'nta bo'ladi: chek, hisobot, SMS matni, admin panel.
        </p>
        <p>
          <strong>Polimorfizm</strong> savolni teskari qiladi. Kod "sen kimsan?" deb so'ramaydi, <strong>"narxing qancha?"</strong> deydi. Har tur o'zi javob beradi.
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: rozetka">
        <Callout type="analogy">
          <p>
            Rozetkaga choynak ham, noutbuk ham, chiroq ham ulanadi. Elektr tarmog'i ularni <strong>tanimaydi</strong>, faqat vilkasi mos kelsa bas. Ertaga hali ixtiro qilinmagan asbob ham
            ulanadi va devorni buzish kerak bo'lmaydi.
          </p>
          <p>
            Vilka shakli — <strong>interface</strong>, asboblar — <strong>har xil turlar</strong>, "tok ber" — <strong>bitta chaqiruv</strong>. Shakl kelishilgan bo'lsa, ikki tomon
            bir-birini bilmasdan ham rivojlanadi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Bitta so'z, uch xil narsa</h3>
        <Compare
          head={["Turi", "Ma'nosi", "Qachon tanlanadi", "Misol"]}
          rows={[
            ["Subtype", "Bir interface, ko'p tur", "Ish vaqtida, obyektga qarab", "m.Price(p)"],
            ["Parametrik (generic)", "Bir kod, istalgan tur", "Kompilyatsiyada", "MinBy[T]"],
            ["Ad-hoc (overload)", "Bir nom, har xil parametr", "Kompilyatsiyada", "label(Courier)"],
          ]}
        />
        <p>
          Odatda "polimorfizm" deganda birinchisi tushuniladi. Intervyuda esa uchalasini so'rashadi.
        </p>
        <h3>2. Interface — shartnoma</h3>
        <p>
          <strong>Interface</strong> — metodlar ro'yxati, ichida kod yo'q. "Shu savollarga javob bera olsang, mos kelasan". Chaqiruvchi faqat shu ro'yxatga tayanadi.
        </p>
        <h3>3. Kim o'zini mos deb biladi?</h3>
        <ul>
          <li><strong>Java, C#:</strong> klass ochiq yozadi: <code>implements Method</code>.</li>
          <li><strong>Go, TypeScript:</strong> hech narsa yozilmaydi, <strong>shakli mos</strong> kelsa bo'ldi. Kompilyator tekshiradi.</li>
          <li><strong>Python, Ruby, JavaScript:</strong> <strong>duck typing</strong>: metod bormi, chaqiramiz. Yo'q bo'lsa, xato ish vaqtida chiqadi.</li>
        </ul>
        <h3>4. Meros shart emas</h3>
        <p>
          <Link href="/learn/2-7">Merosda</Link> ham override orqali polimorfizm bor edi. Lekin bu yerda umumiy ota kerak emas: kuryer va pochtaning umumiy <em>kodi</em> yo'q, umumiy{" "}
          <em>savoli</em> bor.
        </p>
      </Section>

      <Section id="vizual" title="O'zgarish qancha turadi?">
        <p>
          Interface har doim yaxshimi? Yo'q. Uch usulda yangi <strong>tur</strong> va yangi <strong>amal</strong> qo'shib, nechta eski fayl o'zgarishiga qarang:
        </p>
        <ChangeCost />
        <p>
          Bu <strong>expression problem</strong> deb ataladi: bir usulda turlar oson qo'shiladi, boshqasida amallar. Savol "qaysi biri to'g'ri?" emas, <strong>"nima ko'proq
          o'zgaradi?"</strong>.
        </p>
        <FlowDiagram
          title="Kassa hammasidan bir xil so'raydi"
          height={300}
          interval={2500}
          nodes={[
            { id: "c", label: "Kassa", icon: "🛒", x: 12, y: 52 },
            { id: "i", label: "Provider", icon: "🔌", x: 48, y: 52 },
            { id: "k", label: "Kuryer API", icon: "🛵", x: 86, y: 16 },
            { id: "p", label: "Pochta API", icon: "📮", x: 86, y: 52 },
            { id: "t", label: "Taksi API", icon: "🚕", x: 86, y: 88 },
          ]}
          steps={[
            { from: "c", to: "i", label: "Quote(1200 g)", note: "Kassa faqat shu savolni biladi. Orqada kim turganini emas." },
            { from: "i", to: "k", label: "Quote", note: "Kuryer: 25 000 so'm." },
            { from: "i", to: "p", label: "Quote", note: "Pochta qotib qoldi. 100 ms dan keyin timeout: bu ham oddiy javob, xato bilan." },
            { from: "i", to: "t", label: "Quote", note: "Taksi keyin qo'shilgan. Kassa kodi o'zgarmagan." },
            { from: "i", to: "c", label: "eng arzoni", note: "Kelgan javoblar saralanadi. Bitta xizmat yiqilgani uchun xarid to'xtamaydi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. switch o'rniga interface</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="delivery/delivery.go" highlight={[14, 22, 29, 36, 48]} code={`// Package delivery — yetkazish usullari.
package delivery

import "errors"

var (
	ErrTooHeavy = errors.New("posilka og'ir")
	ErrNoMethod = errors.New("mos usul yo'q")
)

type Parcel struct{ Grams, Km int }

// Method — har qanday yetkazish usuli. Kim ekani muhim emas, shu ikki savolga javob bersin.
type Method interface {
	Name() string
	Price(p Parcel) (int, error)
}

type Courier struct{}

func (Courier) Name() string { return "kuryer" }
func (Courier) Price(p Parcel) (int, error) {
	return 25_000 + max(0, p.Km-5)*3_000, nil
}

type Post struct{}

func (Post) Name() string { return "pochta" }
func (Post) Price(p Parcel) (int, error) {
	return 15_000 + (p.Grams+999)/1000*2_000, nil // har boshlangan kilogramm
}

type Pickup struct{ MaxGrams int }

func (Pickup) Name() string { return "punkt" }
func (m Pickup) Price(p Parcel) (int, error) {
	if p.Grams > m.MaxGrams {
		return 0, ErrTooHeavy
	}
	return 5_000, nil
}

// Cheapest eng arzonini topadi. Unda birorta ham aniq tur nomi yo'q.
func Cheapest(methods []Method, p Parcel) (Method, int, error) {
	var best Method
	bestPrice := 0
	for _, m := range methods {
		price, err := m.Price(p)
		if err != nil {
			continue // bu usul posilkaga to'g'ri kelmadi
		}
		if best == nil || price < bestPrice {
			best, bestPrice = m, price
		}
	}
	if best == nil {
		return nil, 0, ErrNoMethod
	}
	return best, bestPrice, nil
}`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[10, 16]} code={`package main

import (
	"fmt"

	"shop/delivery"
)

func main() {
	methods := []delivery.Method{
		delivery.Courier{},
		delivery.Post{},
		delivery.Pickup{MaxGrams: 10_000},
	}
	for _, p := range []delivery.Parcel{{Grams: 1200, Km: 3}, {Grams: 12_000, Km: 3}} {
		m, price, err := delivery.Cheapest(methods, p)
		if err != nil {
			fmt.Println(err)
			continue
		}
		fmt.Println(p.Grams, "g:", m.Name(), price)
	}
}`} output={`1200 g: punkt 5000
12000 g: kuryer 25000`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="delivery.ts" highlight={[3, 8, 19, 26]} code={`type Parcel = { grams: number; km: number };

interface Method {
  readonly name: string;
  price(p: Parcel): number | null; // null — mos emas
}

class Courier implements Method {
  readonly name = "kuryer";
  price(p: Parcel) { return 25_000 + Math.max(0, p.km - 5) * 3_000; }
}

class Post implements Method {
  readonly name = "pochta";
  price(p: Parcel) { return 15_000 + Math.ceil(p.grams / 1000) * 2_000; }
}

// Klass shart emas: shakli mos kelgan har qanday obyekt bo'ladi
const pickup: Method = {
  name: "punkt",
  price: (p) => (p.grams > 10_000 ? null : 5_000),
};

function cheapest(methods: Method[], p: Parcel) {
  return methods
    .map((m) => ({ name: m.name, price: m.price(p) }))
    .filter((o): o is { name: string; price: number } => o.price !== null)
    .sort((a, b) => a.price - b.price)[0];
}

const methods = [new Courier(), new Post(), pickup];
console.log(cheapest(methods, { grams: 1200, km: 3 }));
console.log(cheapest(methods, { grams: 12_000, km: 3 }));`} output={`{ name: 'punkt', price: 5000 }
{ name: 'kuryer', price: 25000 }`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="delivery.py" highlight={[12, 40, 49]} code={`from dataclasses import dataclass
from math import ceil
from typing import Protocol


@dataclass(frozen=True)
class Parcel:
    grams: int
    km: int


class Method(Protocol):  # shakl: hech kim undan meros olmaydi
    name: str

    def price(self, p: Parcel) -> int | None: ...


class Courier:
    name = "kuryer"

    def price(self, p: Parcel) -> int | None:
        return 25_000 + max(0, p.km - 5) * 3_000


class Post:
    name = "pochta"

    def price(self, p: Parcel) -> int | None:
        return 15_000 + ceil(p.grams / 1000) * 2_000


class Pickup:
    name = "punkt"

    def price(self, p: Parcel) -> int | None:
        return None if p.grams > 10_000 else 5_000


def cheapest(methods: list[Method], p: Parcel) -> tuple[int, str]:
    offers = [(price, m.name) for m in methods if (price := m.price(p)) is not None]
    return min(offers)


methods = [Courier(), Post(), Pickup()]
print(cheapest(methods, Parcel(1200, 3)))
print(cheapest(methods, Parcel(12_000, 3)))

try:
    cheapest(["kuryer"], Parcel(1200, 3))  # xato faqat ishlaganda chiqadi
except AttributeError as e:
    print(e)`} output={`(5000, 'punkt')
(25000, 'kuryer')
'str' object has no attribute 'price'`} /> },
          ]}
        />
        <p>
          <code>Cheapest</code> ichida birorta ham aniq tur nomi yo'q. 12 kg lik posilkani punkt qabul qilmaydi, lekin bu shart ham punktning o'zida. Endi <code>Price</code> ni yozish esdan
          chiqsa, kod <strong>yig'ilmaydi</strong>.
        </p>

        <h3>2. Sinov uchun soxta usul</h3>
        <CodeBlock lang="go" title="delivery/delivery_test.go" highlight={[11, 21, 30]} code={`package delivery_test

import (
	"errors"
	"testing"

	"shop/delivery"
)

// fake — sinov uchun usul: haqiqiy tariflarga bog'lanmaymiz.
type fake struct {
	name  string
	price int
	err   error
}

func (f fake) Name() string                       { return f.name }
func (f fake) Price(delivery.Parcel) (int, error) { return f.price, f.err }

func TestCheapest(t *testing.T) {
	broken := fake{"buzuq", 1, errors.New("ishlamaydi")}
	m, price, err := delivery.Cheapest([]delivery.Method{
		fake{"a", 300, nil}, broken, fake{"b", 200, nil},
	}, delivery.Parcel{})
	if err != nil || m.Name() != "b" || price != 200 {
		t.Fatalf("keldi: %v %d %v", m, price, err)
	}

	_, _, err = delivery.Cheapest([]delivery.Method{broken}, delivery.Parcel{})
	if !errors.Is(err, delivery.ErrNoMethod) {
		t.Fatalf("ErrNoMethod kutilgan edi: %v", err)
	}
}`} output={`--- PASS: TestCheapest`} />
        <p>
          <code>fake</code> — test ichidagi yana bir tur. Haqiqiy tarif o'zgarsa ham, tanlash mantig'i testi buzilmaydi. Polimorfizmning eng ko'p ishlatiladigan foydasi aslida shu.
        </p>

        <h3>3. Real loyiha: tashqi xizmatlardan narx yig'ish</h3>
        <CodeTabs
          tabs={[
            { label: "quotes.go", content: <CodeBlock lang="go" title="quotes/quotes.go" highlight={[13, 18, 23, 38, 45]} code={`// Package quotes — tashqi yetkazish xizmatlaridan narx yig'adi.
package quotes

import (
	"cmp"
	"context"
	"slices"
	"sync"
	"time"
)

// Provider — tashqi xizmat. Interface shu yerda, uni ishlatadigan kod yonida turadi.
type Provider interface {
	Quote(ctx context.Context, grams int) (int, error)
}

// Func oddiy funksiyani Provider qiladi (http.HandlerFunc kabi).
type Func func(ctx context.Context, grams int) (int, error)

func (f Func) Quote(ctx context.Context, grams int) (int, error) { return f(ctx, grams) }

// WithTimeout Provider oladi va Provider qaytaradi: kim ekanini bilishi shart emas.
func WithTimeout(p Provider, d time.Duration) Provider {
	return Func(func(ctx context.Context, grams int) (int, error) {
		ctx, cancel := context.WithTimeout(ctx, d)
		defer cancel()
		return p.Quote(ctx, grams)
	})
}

type Offer struct {
	Name  string
	Price int
	Err   error
}

// Collect hammasidan parallel so'raydi. Bittasi yiqilsa, qolganlari ishlayveradi.
func Collect(ctx context.Context, providers map[string]Provider, grams int) []Offer {
	var (
		mu     sync.Mutex
		wg     sync.WaitGroup
		offers []Offer
	)
	for name, p := range providers {
		wg.Go(func() {
			price, err := p.Quote(ctx, grams)
			mu.Lock()
			defer mu.Unlock()
			offers = append(offers, Offer{name, price, err})
		})
	}
	wg.Wait()
	slices.SortFunc(offers, func(a, b Offer) int {
		if (a.Err == nil) != (b.Err == nil) { // xatolar oxirida
			if a.Err == nil {
				return -1
			}
			return 1
		}
		return cmp.Or(cmp.Compare(a.Price, b.Price), cmp.Compare(a.Name, b.Name))
	})
	return offers
}`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[13, 27, 32]} code={`package main

import (
	"context"
	"errors"
	"fmt"
	"time"

	"shop/quotes"
)

// service — tashqi API o'rnida: shuncha kutib, javob beradi.
func service(wait time.Duration, price int, err error) quotes.Provider {
	return quotes.Func(func(ctx context.Context, _ int) (int, error) {
		select {
		case <-time.After(wait):
			return price, err
		case <-ctx.Done():
			return 0, ctx.Err()
		}
	})
}

func main() {
	providers := map[string]quotes.Provider{
		"kuryer": service(20*time.Millisecond, 25_000, nil),
		"pochta": service(3*time.Second, 19_000, nil), // qotib qoldi
		"punkt":  service(10*time.Millisecond, 0, errors.New("503")),
		"taksi":  service(30*time.Millisecond, 22_000, nil),
	}
	for name, p := range providers {
		providers[name] = quotes.WithTimeout(p, 100*time.Millisecond)
	}

	start := time.Now()
	for _, o := range quotes.Collect(context.Background(), providers, 1200) {
		fmt.Println(o.Name, o.Price, o.Err)
	}
	fmt.Println("jami:", time.Since(start).Round(50*time.Millisecond))
}`} output={`taksi 22000 <nil>
kuryer 25000 <nil>
pochta 0 context deadline exceeded
punkt 0 503
jami: 100ms`} /> },
          ]}
        />
        <p>
          Ikki narsaga e'tibor bering. <code>Func</code> oddiy funksiyani interface'ga aylantiradi, <code>http.HandlerFunc</code> ham aynan shunday qurilgan. <code>WithTimeout</code> esa{" "}
          <code>Provider</code> olib, <code>Provider</code> qaytaradi: log, cache va qayta urinishni ham xuddi shunday ustma-ust qo'yish mumkin.
        </p>

        <h3>4. Turlar soni aniq bo'lsa: union</h3>
        <p>
          Yetkazish turlari kam o'zgaradi, amallar esa ko'payib boradi, deylik. Unda <code>switch</code> yaxshi, faqat <strong>to'liqligini kompilyator tekshirsin</strong>:
        </p>
        <CodeBlock lang="ts" title="price.ts" highlight={[1, 6, 14, 15]} code={`type Delivery =
  | { kind: "courier"; km: number }
  | { kind: "post"; grams: number }
  | { kind: "pickup"; grams: number };

function unreachable(d: never): never {
  throw new Error(\`noma'lum tur: \${JSON.stringify(d)}\`);
}

function price(d: Delivery): number {
  switch (d.kind) {
    case "courier": return 25_000 + Math.max(0, d.km - 5) * 3_000;
    case "post": return 15_000 + Math.ceil(d.grams / 1000) * 2_000;
    case "pickup": return 5_000;
    default: return unreachable(d);
  }
}

function days(d: Delivery): number {
  switch (d.kind) {
    case "courier": return 1;
    case "post": return 4;
    case "pickup": return 2;
    default: return unreachable(d);
  }
}

const list: Delivery[] = [{ kind: "courier", km: 3 }, { kind: "post", grams: 1200 }, { kind: "pickup", grams: 1200 }];
for (const d of list) console.log(d.kind, price(d), days(d));`} output={`courier 25000 1
post 19000 4
pickup 5000 2`} />
        <p>
          <code>price</code> dagi <code>"pickup"</code> qatorini o'chirsak, dastur ishga ham tushmaydi:
        </p>
        <CodeBlock lang="text" title="tsc --strict" code={`price.ts(14,33): error TS2345: Argument of type '{ kind: "pickup"; grams: number; }' is not assignable to parameter of type 'never'.`} />
        <p>
          <code>never</code> — "bu yerga hech qanday qiymat yetib kelmaydi" degan tur. Hamma tarmoq yozilgan bo'lsa, shu gap rost. Kotlin'da <code>sealed</code>, Rust'da <code>enum</code> va{" "}
          <code>match</code> shu tekshiruvni o'zi qiladi. Go'da bunday tekshiruv yo'q, u yerda linter kerak.
        </p>

        <h3>5. Generic: tur muhim bo'lmaganda</h3>
        <CodeBlock lang="go" title="main.go" highlight={[9, 25, 26]} code={`package main

import (
	"cmp"
	"fmt"
)

// MinBy har qanday T uchun ishlaydi: turni bilmaydi, faqat kalitni solishtiradi.
func MinBy[T any, K cmp.Ordered](items []T, key func(T) K) (T, bool) {
	var best T
	for i, it := range items {
		if i == 0 || key(it) < key(best) {
			best = it
		}
	}
	return best, len(items) > 0
}

type Offer struct {
	Name  string
	Price int
}

func main() {
	cheap, _ := MinBy([]Offer{{"kuryer", 25_000}, {"punkt", 5_000}}, func(o Offer) int { return o.Price })
	first, _ := MinBy([]string{"pochta", "kuryer"}, func(s string) string { return s })
	_, ok := MinBy([]Offer{}, func(o Offer) int { return o.Price })
	fmt.Println(cheap.Name, first, ok)
}`} output={`punkt kuryer false`} />
        <p>
          <code>MinBy</code> takliflar bilan ham, matnlar bilan ham ishladi. Interface "nima qila olasan?" deb so'raydi, generic esa <strong>"kimligingning farqi yo'q, lekin turing
          yo'qolmasin"</strong> deydi: <code>cheap</code> haqiqiy <code>Offer</code> bo'lib qaytdi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Bitta joydan nechta tur o'tsa, tez?</h3>
        <p>
          JavaScript dvigateli har chaqiruv joyida ko'rgan turlarini eslab qoladi. Bitta <code>a[i].price(i)</code> qatoridan 1 tadan 8 tagacha har xil klass o'tkazdik:
        </p>
        <LineChart
          title="Bitta chaqiruv vaqti, Node 24"
          source="O'z o'lchovimiz: Node 24.14, i5-12400, 1024 obyektli massiv, 8 mln chaqiruv, 7 marta medianasi. Sikl vaqti ham ichida."
          unit="ns"
          xLabel="Shu qatordan o'tgan klasslar soni"
          x={[1, 2, 3, 4, 5, 6, 8]}
          series={[{ name: "price() chaqiruvi", values: [0.97, 1.01, 1.03, 1.1, 7.4, 8.6, 7.05] }]}
        />
        <p>
          To'rttagacha deyarli tekin, beshinchisida <strong>7 barobar</strong> sakrash. V8 to'rttagacha turni shu joyning o'zida eslaydi, ko'pi uchun umumiy, sekinroq qidiruvga o'tadi
          (<strong>megamorphic</strong> chaqiruv).
        </p>
        <p>
          Xavotir olish kerakmi? Bitta so'rovda uchta usulni solishtirayotgan bo'lsangiz, yo'q: farq 6 nanosekund. Million elementli siklda esa bu 6 millisekund, shunda bilib qo'ygan foydali.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: uch hafta bepul yetkazish (namunaviy)">
          <p>
            Do'kon topshirish punktlarini ochdi. Yetkazish turi bo'yicha <code>switch</code> yettita faylda bor edi, dasturchi oltitasini topdi. Yettinchisi — kuryerlik kompaniyasi bilan
            hisob-kitob fayli — <code>default</code> tarmog'iga tushib, 0 yozdi. Buni uch haftadan keyin buxgalter sezdi.
          </p>
          <p>
            <strong>Yechim, 1-bosqich:</strong> o'sha kuni <code>default</code> lar <code>0</code> o'rniga xato qaytaradigan qilindi. Jim noto'g'ri raqamdan ko'ra baland ovozli xato yaxshi.
          </p>
          <p>
            <strong>2-bosqich:</strong> narx, muddat va cheklov <code>Method</code> interface'iga yig'ildi. Taksi qo'shilganda bitta fayl yozildi, qolgani o'zgarmadi. Hisobot matnlari esa{" "}
            <code>switch</code> da qoldi: ularni har turga metod qilish yetkazish kodiga hisobot tashvishini olib kirardi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "💳", title: "Tashqi provayderlar", body: "To'lov, SMS, yetkazish, fayl ombori: bir interface, bir nechta kompaniya." },
            { icon: "🧪", title: "Test", body: "Baza va API o'rnida soxta variant, testlar tez va barqaror." },
            { icon: "🧅", title: "O'ramlar", body: "Log, cache, timeout, retry: bir xil interface ustida qatlam." },
            { icon: "📚", title: "Standart kutubxona", body: "Go'da io.Reader: fayl, tarmoq, arxiv va xotira bir xil o'qiladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: interface dizayni">
        <Callout type="senior" title="Metod ish vaqtida qanday topiladi?">
          <p>
            Java, C# va C++ har klass uchun metodlar jadvalini (<strong>vtable</strong>) saqlaydi. Go'da interface qiymati — <strong>ikki ko'rsatkich</strong>: biri tur va metodlar jadvaliga,
            biri ma'lumotga. Python klass lug'atidan qidiradi va natijani eslab qoladi. Go'dagi "ikki ko'rsatkich"ni yodda tuting, pastdagi eng mashhur tuzoq shundan.
          </p>
        </Callout>
        <Callout type="senior" title="Kichik va ishlatuvchi tomonida">
          <p>
            Go'da interface'ni odatda <strong>uni chaqiradigan</strong> paket e'lon qiladi, amalga oshiradigani emas. Shunda unda faqat haqiqatan kerakli bir-ikki metod bo'ladi. 15 metodli
            interface uchun soxta variant yozish azob, <code>io.Reader</code> esa bitta metod va hamma joyda ishlaydi.
          </p>
        </Callout>
        <Callout type="senior" title="Shartnoma metod nomidan kattaroq">
          <p>
            Interface imzoni aytadi, xulqni emas: xato bo'lsa nima qaytadi, ikki marta chaqirsa bo'ladimi, narx qaysi valyutada? Buni izohga yozing va hamma variantlarni{" "}
            <strong>bitta test to'plami</strong> bilan tekshiring. Aks holda "mos keladi", lekin <Link href="/learn/2-7">o'rnini bosa olmaydi</Link>.
          </p>
        </Callout>
        <Callout type="senior" title="Umumiy maxraj tuzog'i">
          <p>
            Uch provayderni bitta interface'ga siqsangiz, faqat uchalasida bor imkoniyat qoladi. Bittasining o'ziga xos funksiyasi kerak bo'lsa, uni interface'ga majburlab qo'shmang: alohida
            kichik interface qiling yoki o'sha turni to'g'ridan-to'g'ri ishlating.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Interface, union yoki generic?">
        <Compare
          head={["Savol", "Interface", "Union + switch", "Generic"]}
          rows={[
            ["Yangi tur", "Oson: yangi fayl", "Hamma switch o'zgaradi", "Hech narsa o'zgarmaydi"],
            ["Yangi amal", "Hamma tur o'zgaradi", "Oson: yangi funksiya", "—"],
            ["Turlar ro'yxati", "Ochiq, begona ham qo'sha oladi", "Yopiq va ma'lum", "Istalgan"],
            ["Bir ro'yxatda aralash turlar", "Ha", "Ha", "Yo'q, bittasi"],
            ["Eng mos joyi", "Provayder, plagin", "Holat, hodisa, xabar turi", "Kolleksiya, yordamchi"],
          ]}
        />
        <Compare
          head={["Vaziyat", "Tanlov"]}
          rows={[
            ["To'lov tizimlari, har yili yangisi qo'shiladi", "Interface"],
            ["Buyurtma holati: 5 ta, amallar ko'p", "Union yoki enum va to'liq switch"],
            ["Ro'yxatdan eng kattasini topish", "Generic"],
            ["Ikki tur, bitta joyda farq", "Oddiy if"],
            ["Hozircha bitta variant, ikkinchisi rejada ham yo'q", "Hech biri: to'g'ridan-to'g'ri yozing"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: turini so'rash"
          goodLabel="Yaxshi: ishni so'rash"
          bad={<CodeBlock lang="go" code={`
            switch m := m.(type) {
            case Courier:
                price = courierPrice(m, p)
            case Post:
                price = postPrice(m, p)
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            price, err := m.Price(p)
            if err != nil {
                return err
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: jim default"
          goodLabel="Yaxshi: noma'lum tur — xato"
          bad={<CodeBlock lang="go" code={`
            switch kind {
            case "kuryer":
                return 25_000
            default:
                return 0
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            switch kind {
            case "kuryer":
                return 25_000, nil
            default:
                return 0, fmt.Errorf(
                    "noma'lum tur: %q", kind)
            }
          `} />}
        />
        <ul>
          <li>Interface'ni ikkinchi haqiqiy variant yoki test talab qilganda yarating, "kelajak uchun" emas.</li>
          <li>Funksiya interface qabul qilsin, aniq tur qaytarsin (Go odati).</li>
          <li>Tur tanlash <strong>bitta joyda</strong> qolsin: sozlamadan o'qib, kerakli obyektni yaratadigan funksiya. U yerda <code>switch</code> bo'lishi normal.</li>
          <li>Metod nomi umumiy tilda bo'lsin: <code>Quote</code>, <code>CallCourierApi</code> emas.</li>
          <li>Go'da <code>var _ Method = Drone{"{}"}</code> qatori moslikni tur yonida tekshiradi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Go: nil bo'lmagan nil">
          <p>
            Usul topilmadi, funksiya <code>nil</code> qaytardi, <code>if m != nil</code> tekshiruvi ham bor. Baribir panic:
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[11, 19, 24]} code={`package main

import "fmt"

type Method interface{ Name() string }

type Courier struct{ city string }

func (c *Courier) Name() string { return "kuryer: " + c.city }

func find(city string) *Courier {
	if city == "Toshkent" {
		return &Courier{city}
	}
	return nil // topilmadi
}

func main() {
	var m Method = find("Nukus")
	fmt.Println(m == nil) // interface ichida tur bor, qiymati nil
	fmt.Printf("%T\\n", m)

	defer func() { fmt.Println("panic:", recover()) }()
	if m != nil {
		fmt.Println(m.Name())
	}
}`} output={`false
*main.Courier
panic: runtime error: invalid memory address or nil pointer dereference`} />
        <p>
          Interface ikki qismdan iborat: tur va qiymat. Bu yerda qiymat <code>nil</code>, lekin <strong>tur bor</strong>: <code>*main.Courier</code>. Shuning uchun u <code>nil</code> ga teng
          emas. Xuddi shu narsa <code>error</code> bilan ham bo'ladi: funksiya <code>*MyError</code> qaytarsa, "xato yo'q" ham xato bo'lib ko'rinadi. <strong>Yechim:</strong> qaytish turi
          interface bo'lsin va <code>return nil</code> ochiq yozilsin.
        </p>
        <Callout type="warning" title="Go: metod bor, lekin mos emas">
          <p>Metod ko'rsatkichga yozilgan, siz esa qiymat beryapsiz:</p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[7, 10]} code={`package main

type Method interface{ Name() string }

type Courier struct{ trips int }

func (c *Courier) Name() string { c.trips++; return "kuryer" }

func main() {
	var m Method = Courier{}
	_ = m
}`} output={`# shop/recv
recv/main.go:10:17: cannot use Courier{} (value of struct type Courier) as Method value in variable declaration: Courier does not implement Method (method Name has pointer receiver)`} />
        <p>
          Yechim: <code>&Courier{"{}"}</code>. Yana bir o'xshash holat: <code>[]Courier</code> ni <code>[]Method</code> o'rniga berib bo'lmaydi, garchi har bir elementi mos bo'lsa ham.
          Ro'yxatni siklda aylantirish kerak.
        </p>
        <Callout type="warning" title="Java: overload'ni override deb o'ylash">
          <p>Obyekt bitta, natija esa har xil:</p>
        </Callout>
        <CodeBlock lang="java" title="Main.java" highlight={[15, 18, 19]} code={`class Main {
    static class Method {
        String name() { return "usul"; }
    }

    static class Courier extends Method {
        @Override String name() { return "kuryer"; }
    }

    // overload: nomi bitta, parametr turi har xil
    static String label(Method m) { return "umumiy yorliq"; }
    static String label(Courier c) { return "kuryer yorlig'i"; }

    public static void main(String[] args) {
        Method m = new Courier(); // o'zgaruvchi turi Method, obyekt esa Courier

        System.out.println(m.name());           // override: obyektga qaraydi
        System.out.println(label(m));           // overload: o'zgaruvchi turiga qaraydi
        System.out.println(label(new Courier()));
    }
}`} output={`kuryer
umumiy yorliq
kuryer yorlig'i`} />
        <p>
          Override <strong>obyektga</strong> qaraydi, overload esa <strong>o'zgaruvchining e'lon qilingan turiga</strong>, chunki u kompilyatsiyada tanlanadi. Yechim: farq obyektga bog'liq
          bo'lsa, uni metod qiling.
        </p>
        <Callout type="warning" title="Har klassga bitta interface">
          <p>
            <code>UserService</code> va <code>IUserService</code>, <code>OrderService</code> va <code>IOrderService</code>… Har birining bitta varianti bor. O'qiyotgan odam har safar ikki
            fayl orasida sakraydi. <strong>Yechim:</strong> tashqi chegaralarda (baza, API, vaqt) interface qiling, ichkarida oddiy klass yetadi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Polimorfizm nima, qanday turlari bor?", a: <p>Bitta kod har xil turlar bilan ishlashi. Subtype: interface yoki ota tur orqali, metod ish vaqtida obyektga qarab tanlanadi. Parametrik: generic, kod turni bilmaydi. Ad-hoc: overload, kompilyator argument turiga qarab tanlaydi.</p> },
            { q: "switch'ni qachon interface bilan almashtirasiz?", a: <p>Bir xil tur bo'yicha switch bir nechta joyda takrorlansa va yangi turlar qo'shilib tursa. Turlar yopiq, amallar esa ko'payadigan bo'lsa, switch'ni qoldiraman, lekin kompilyator to'liqligini tekshiradigan qilaman yoki default'da xato qaytaraman.</p> },
            { q: "Duck typing va strukturali tiplash farqi?", a: <p>Ikkalasida ham tur nomi emas, shakli muhim. Duck typing'da moslik ish vaqtida, metod chaqirilganda bilinadi (Python). Strukturali tiplashda kompilyator oldindan tekshiradi (Go, TypeScript). Python'da Protocol va mypy ikkinchisiga yaqinlashtiradi.</p> },
            { q: "Go'da nega err != nil true bo'lib qoladi, garchi nil qaytargan bo'lsak ham?", a: <p>Interface tur va qiymatdan iborat. Funksiya nil *MyError ni error sifatida qaytarsa, tur qismi to'la bo'ladi va taqqoslash false beradi. Qaytish turini error qilaman va muvaffaqiyatda ochiq nil qaytaraman.</p> },
            { q: "Interface'ni kim e'lon qilishi kerak?", a: <p>Go'da ko'pincha iste'molchi: unga kerak bo'lgan bir-ikki metod bilan. Shunda amalga oshiruvchi paket hech kimga bog'lanmaydi va test uchun soxta variant yozish oson. Java'da interface alohida modulda turishi odatiy.</p> },
            { q: "Polimorfizm testlashga qanday yordam beradi?", a: <p>Baza, tashqi API yoki vaqt interface ortida bo'lsa, testda ularning o'rniga oddiy soxta obyekt beraman: kerakli javob yoki xatoni o'zim belgilayman. Test tez, tarmoqqa bog'liq emas va kamdan-kam bo'ladigan xatolarni ham tekshiradi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Yetkazish turlari tez-tez qo'shiladi, amallar esa ikkita va o'zgarmaydi. Nima qulay?", options: ["Interface", "Union va switch", "Overload"], answer: 0, explain: "Yangi tur — bitta yangi fayl, eski kodga tegilmaydi." },
            { q: "Go: func find() *Courier nil qaytardi. var m Method = find(); m == nil?", options: ["true", "false", "Kompilyatsiya xatosi"], answer: 1, explain: "Interface ichida *Courier turi bor, faqat qiymati nil." },
            { q: "Java: Method m = new Courier(); label(m) ikki overload'dan qaysisini tanlaydi: label(Method) yoki label(Courier)?", options: ["label(Courier), chunki obyekt Courier", "label(Method), chunki o'zgaruvchi turi Method"], answer: 1, explain: "Overload kompilyatsiyada tanlanadi, u yerda faqat e'lon qilingan tur ma'lum." },
            { q: "switch'da default: return 0 bor. Yangi tur qo'shildi va unutildi. Nima bo'ladi?", options: ["Kompilyator aytadi", "Jimgina noto'g'ri natija", "panic"], answer: 1, explain: "default hamma noma'lum turni yutadi. Xato qaytaring yoki to'liqlik tekshiruvini yoqing." },
            { q: "WithTimeout(p Provider, d) Provider qaytaradi. Bu nima beradi?", options: ["Tezlik", "Istalgan provayderga, hatto boshqa o'ramga ham qo'yish mumkin", "Provider'ni sinash shart emas"], answer: 1, explain: "Kirish va chiqish shakli bir xil, shuning uchun qatlamlar ustma-ust yig'iladi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Dron qo'shing"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[10, 15, 19]} code={`package main

import (
	"errors"
	"fmt"

	"shop/delivery"
)

type Drone struct{ MaxGrams, MaxKm int }

var ErrRange = errors.New("dron yetib bormaydi")

// Kompilyator shu qatorda tekshiradi: Drone haqiqatan Method'mi?
var _ delivery.Method = Drone{}

func (Drone) Name() string { return "dron" }

func (d Drone) Price(p delivery.Parcel) (int, error) {
	if p.Grams > d.MaxGrams || p.Km > d.MaxKm {
		return 0, ErrRange
	}
	return 12_000, nil
}

func main() {
	methods := []delivery.Method{delivery.Courier{}, delivery.Post{}, Drone{MaxGrams: 2000, MaxKm: 8}}
	for _, p := range []delivery.Parcel{{Grams: 1200, Km: 3}, {Grams: 1200, Km: 20}, {Grams: 2001, Km: 3}} {
		m, price, err := delivery.Cheapest(methods, p)
		fmt.Println(p, m.Name(), price, err)
	}
}`} output={`{1200 3} dron 12000 <nil>
{1200 20} pochta 19000 <nil>
{2001 3} pochta 21000 <nil>`} />
              <p>
                <code>delivery</code> paketida bitta belgi ham o'zgarmadi. Uchinchi posilka chegaradan bir gramm og'ir: bunday chekka holatni doim tekshiring. Cheklov dronning o'zida, shuning
                uchun <code>Cheapest</code> uni boshqa usullar kabi jimgina o'tkazib yubordi.
              </p>
            </>
          }
        >
          <p>
            Darsdagi <code>delivery</code> paketiga tegmasdan <code>Drone</code> usulini qo'shing: narxi 12 000, ko'pi bilan 2 000 g va 8 km. Uni kuryer va pochta bilan birga{" "}
            <code>Cheapest</code> ga bering. Chegaraning ikki tomonini ham sinang.
          </p>
        </Exercise>
        <Exercise
          title="2. Zaxira kanalli bildirishnoma"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[9, 34, 36, 45, 49]} code={`package main

import (
	"errors"
	"fmt"
	"strings"
)

type Channel interface {
	Send(to, text string) error
}

type SMS struct{ Down bool }

func (s SMS) Send(to, text string) error {
	if s.Down {
		return errors.New("sms: xizmat o'chiq")
	}
	fmt.Println("SMS ->", to, text)
	return nil
}

type Email struct{}

func (Email) Send(to, text string) error {
	if !strings.Contains(to, "@") {
		return errors.New("email: manzil noto'g'ri")
	}
	fmt.Println("Email ->", to, text)
	return nil
}

// Fallback — bir nechta kanaldan yasalgan kanal. O'zi ham Channel.
type Fallback []Channel

func (f Fallback) Send(to, text string) error {
	var errs []error
	for _, ch := range f {
		err := ch.Send(to, text)
		if err == nil {
			return nil
		}
		errs = append(errs, err)
	}
	return errors.Join(errs...)
}

// notify bitta kanalmi yoki zanjirmi, bilmaydi.
func notify(ch Channel, to string) {
	if err := ch.Send(to, "Buyurtma #7 yo'lda"); err != nil {
		fmt.Println("yetmadi:", strings.ReplaceAll(err.Error(), "\\n", "; "))
	}
}

func main() {
	notify(SMS{}, "+998901234567")
	notify(Fallback{SMS{Down: true}, Email{}}, "ali@example.com")
	notify(Fallback{SMS{Down: true}, Email{}}, "+998901234567")
}`} output={`SMS -> +998901234567 Buyurtma #7 yo'lda
Email -> ali@example.com Buyurtma #7 yo'lda
yetmadi: sms: xizmat o'chiq; email: manzil noto'g'ri`} />
              <p>
                <code>Fallback</code> ichida kanallar bor va o'zi ham kanal. Demak uni boshqa <code>Fallback</code> ichiga ham qo'yish mumkin. <code>notify</code> farqni sezmaydi. Hammasi
                yiqilganda <strong>hamma</strong> sabablar qaytadi: navbatchiga faqat oxirgisi yetarli emas.
              </p>
            </>
          }
        >
          <p>
            <code>Channel</code> interface'i, <code>SMS</code> va <code>Email</code> yozing. Keyin <code>Fallback</code>: birinchi kanal yiqilsa, keyingisini sinasin, hammasi yiqilsa, hamma
            xatoni qaytarsin. <code>notify(ch Channel, …)</code> funksiyasi oddiy kanal bilan ham, <code>Fallback</code> bilan ham o'zgarishsiz ishlasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Polimorfizm: \"kimsan?\" emas, \"shuni qila olasanmi?\" deb so'rash.",
            "Uch turi: interface (ish vaqtida), generic va overload (kompilyatsiyada).",
            "Interface yangi turni, union va switch yangi amalni arzon qiladi.",
            "Jim default eng qimmat xato: noma'lum turga xato qaytaring.",
            "Go'da interface tur va qiymatdan iborat, shuning uchun nil ko'rsatkich nil interface emas.",
            "Interface kichik bo'lsin va uni ishlatadigan tomonda tursin.",
            "Bitta variant uchun interface yaratmang, test yoki ikkinchi variantni kuting.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-9">2.9 Abstraksiya</Link>.</p>
      </Section>
    </>
  );
}
