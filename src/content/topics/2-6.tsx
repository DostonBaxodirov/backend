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
import { Leak } from "@/components/viz/2-6-leak";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.6",
  summary: "Inkapsulyatsiya: holatni yashirish emas, qoidani (invariantni) himoya qilish. Ko'rinish darajalari, tashqariga chiqib ketgan ichki ro'yxat, bazadan tiklash, paket chegarasi va getter/setter tuzog'i.",
  level: "o'rta",
  minutes: 40,
  prerequisites: ["2-2"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konda qisman qaytarish bor: 420 000 so'mlik buyurtmadan yirtiq gilamcha uchun 60 000 qaytarildi. Qoida bitta: <strong>qaytarilgan pul to'langandan oshmasin</strong>. Tekshiruv
          yozilgan, testlari ham bor. Lekin kimdir boshqa faylda ro'yxatni tozalab qo'ydi va pul ikkinchi marta ketdi:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[10, 33, 34]} code={`package main

import "fmt"

type Refund struct {
	Amount int
	Reason string
}

type Order struct { // hamma maydon ochiq
	Total   int
	Refunds []Refund
}

func refund(o *Order, amount int) error {
	sum := 0
	for _, r := range o.Refunds {
		sum += r.Amount
	}
	if sum+amount > o.Total {
		return fmt.Errorf("ko'pi bilan %d", o.Total-sum)
	}
	o.Refunds = append(o.Refunds, Refund{Amount: amount})
	return nil
}

func main() {
	o := &Order{Total: 420_000}
	fmt.Println(refund(o, 420_000)) // hammasi qaytdi
	fmt.Println(refund(o, 60_000))  // qoida ishladi

	// Boshqa faylda, boshqa odam: "ro'yxatni tozalab qo'yaman"
	o.Refunds = nil
	fmt.Println(refund(o, 420_000)) // pul ikkinchi marta ketdi
}`} output={`<nil>
ko'pi bilan 0
<nil>`} />
        <p>
          <code>refund</code> funksiyasida xato yo'q. Xato shundaki, unga <strong>murojaat qilmasdan ham</strong> ma'lumotni o'zgartirsa bo'ladi. Inkapsulyatsiya aynan shu yo'lni yopadi.
        </p>
        <Callout type="info">
          <p>
            <Link href="/learn/2-2">OOP darsida</Link> qoidani obyekt ichiga joyladik. Bu yerda keyingi savol: obyekt haqiqatan yopiqmi yoki faqat shunday ko'rinadimi?
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: dorixona">
        <Callout type="analogy">
          <p>
            Dorixonada dorilar peshtaxta ortida. Siz dorini so'raysiz, dorixonachi retseptni tekshirib, o'zi olib beradi. Javonga o'zingiz o'tsangiz, retsept qoidasining foydasi qolmaydi,
            garchi u devorda yozilgan bo'lsa ham.
          </p>
          <p>
            Peshtaxta — <strong>ko'rinish chegarasi</strong>, dorixonachi — <strong>metod</strong>, retsept qoidasi — <strong>invariant</strong>. Endi tasavvur qiling, dorixonachi
            "ko'rib chiqing" deb javon kalitini berdi. Eshik yopiq, lekin kalit sizda. Kodda bu juda ko'p uchraydi va uni pastda ko'ramiz.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Maqsad — invariant</h3>
        <p>
          <strong>Invariant</strong> — obyekt yashagan har lahzada to'g'ri bo'lishi shart bo'lgan gap: "qaytarilgan ≤ to'langan", "boshlanish &lt; tugash". Inkapsulyatsiya "maydonni{" "}
          <code>private</code> qilish" emas, <strong>invariantni buzadigan yo'l qoldirmaslik</strong>. Yashirish — shuning vositasi.
        </p>
        <h3>2. Uch eshik</h3>
        <ul>
          <li><strong>Yaratish:</strong> konstruktor noto'g'ri obyekt bermaydi.</li>
          <li><strong>O'zgartirish:</strong> har metod oldin tekshiradi, keyin yozadi.</li>
          <li><strong>Chiqarish:</strong> tashqariga nusxa yoki o'zgarmas qiymat beriladi. Eng ko'p unutiladigani shu.</li>
        </ul>
        <h3>3. Chegara har tilda boshqa joyda</h3>
        <Compare
          head={["Til", "Yopish", "Kim ko'radi", "Qachon tekshiriladi"]}
          rows={[
            ["Go", "kichik harf: total", "Butun paket", "Kompilyatsiyada"],
            ["Java, C#", "private", "Shu klass", "Kompilyatsiyada va ishlaganda"],
            ["TypeScript", "private", "Shu klass", "Faqat kompilyatsiyada"],
            ["JavaScript", "#total", "Shu klass", "Ishlaganda ham"],
            ["Python", "_total", "Hamma", "Hech qachon: bu kelishuv"],
          ]}
        />
        <p>
          Go'dagi farqqa e'tibor bering: himoya birligi <strong>klass emas, paket</strong>. Bitta paketga hamma narsani solsangiz, kichik harfning foydasi yo'q.
        </p>
        <h3>4. Ikkinchi foyda: o'zgartirish erkinligi</h3>
        <p>
          Tashqarida faqat metodlar ko'rinsa, ichini xohlagancha qayta yozasiz. Maydon ochiq bo'lsa, uning nomi ham, turi ham va'daga aylanadi.
        </p>
      </Section>

      <Section id="vizual" title="Himoyani buzib ko'ring">
        <p>
          Uchala variantda ham <code>Refund</code> metodi bir xil va to'g'ri tekshiradi. Farq faqat ro'yxat tashqariga qanday chiqishida:
        </p>
        <Leak />
        <FlowDiagram
          title="Obyektga kirish va undan chiqish"
          height={300}
          interval={2600}
          nodes={[
            { id: "h", label: "Handler", icon: "🌐", x: 12, y: 24 },
            { id: "g", label: "Konstruktor", icon: "🚪", x: 48, y: 52 },
            { id: "d", label: "Baza", icon: "🗄️", x: 12, y: 80 },
            { id: "o", label: "Order", icon: "🔒", x: 86, y: 24 },
            { id: "s", label: "Snapshot", icon: "📷", x: 86, y: 80 },
          ]}
          steps={[
            { from: "h", to: "g", label: "yangi", note: "Yangi buyurtma New dan o'tadi: summa musbat bo'lsin." },
            { from: "d", to: "g", label: "qator", note: "Bazadagi qator FromSnapshot orqali, o'sha tekshiruvdan o'tib kiradi. Kimdir uni qo'lda o'zgartirgan bo'lishi mumkin." },
            { from: "g", to: "o", label: "to'g'ri holat", note: "Order mavjudmi, demak invariant bajarilgan. Keyingi kod buni qayta tekshirmaydi." },
            { from: "o", to: "s", label: "nusxa", note: "Tashqariga ochiq, lekin alohida nusxa chiqadi." },
            { from: "s", to: "d", label: "saqlash", note: "Nusxani JSON ham, SQL ham bemalol o'qiydi. Order'ning ichi yopiqligicha qoladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Yopiq buyurtma</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="order/order.go" highlight={[18, 25, 33, 45, 54, 57]} code={`// Package order — buyurtma va unga qaytarilgan pullar.
package order

import (
	"errors"
	"fmt"
	"iter"
	"slices"
)

var ErrAmount = errors.New("summa musbat bo'lsin")

type Refund struct {
	Amount int    \`json:"amount"\`
	Reason string \`json:"reason"\`
}

// Order invarianti: 0 <= qaytarilgan <= total. Hech bir metod uni buzmaydi.
type Order struct {
	id      int64
	total   int
	refunds []Refund
}

func New(id int64, total int) (*Order, error) {
	if total <= 0 {
		return nil, ErrAmount
	}
	return &Order{id: id, total: total}, nil
}

// Refund — ro'yxatga yozadigan yagona joy.
func (o *Order) Refund(amount int, reason string) error {
	if amount <= 0 {
		return ErrAmount
	}
	if left := o.Refundable(); amount > left {
		return fmt.Errorf("ko'pi bilan %d qaytariladi", left)
	}
	o.refunds = append(o.refunds, Refund{amount, reason})
	return nil
}

// Refundable — yana qancha qaytarish mumkin. Saqlanmaydi, hisoblanadi.
func (o *Order) Refundable() int {
	left := o.total
	for _, r := range o.refunds {
		left -= r.Amount
	}
	return left
}

// Refunds nusxa qaytaradi: chaqiruvchi uni bemalol o'zgartirsin.
func (o *Order) Refunds() []Refund { return slices.Clone(o.refunds) }

// Each nusxasiz ko'rsatadi: qiymatlar beriladi, ro'yxatning o'zi emas.
func (o *Order) Each() iter.Seq[Refund] { return slices.Values(o.refunds) }`} /> },
            { label: "Test (Go)", content: <CodeBlock lang="go" title="order/order_test.go" highlight={[1, 25, 27]} code={`package order_test // tashqi paket: test ham faqat ochiq metodlarni ko'radi

import (
	"math/rand/v2"
	"testing"

	"shop/order"
)

// Tasodifiy amallar: nima qilsak ham, invariant saqlansin.
func TestInvariantAlwaysHolds(t *testing.T) {
	rnd := rand.New(rand.NewPCG(1, 2))
	for range 1000 {
		o, err := order.New(7, 420_000)
		if err != nil {
			t.Fatal(err)
		}
		paidOut := 0
		for range 50 {
			amount := rnd.IntN(200_000) - 20_000 // manfiy ham bo'ladi
			if o.Refund(amount, "test") == nil {
				paidOut += amount
			}
			if list := o.Refunds(); len(list) > 0 {
				list[0].Amount = 0 // buzishga urinish
			}
			if paidOut < 0 || paidOut > 420_000 || o.Refundable() != 420_000-paidOut {
				t.Fatalf("buzildi: berildi %d, qoldi %d", paidOut, o.Refundable())
			}
		}
	}
}

func TestNewRejectsBadTotal(t *testing.T) {
	if _, err := order.New(7, 0); err == nil {
		t.Fatal("nol summali buyurtma yaratildi")
	}
}`} output={`--- PASS: TestInvariantAlwaysHolds
--- PASS: TestNewRejectsBadTotal`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="order.ts" highlight={[5, 6, 26, 32]} code={`type Refund = { amount: number; reason: string };

class Order {
  readonly id: number;
  #total: number;
  #refunds: Refund[] = [];

  constructor(id: number, total: number) {
    if (total <= 0) throw new Error("summa musbat bo'lsin");
    this.id = id;
    this.#total = total;
  }

  refund(amount: number, reason: string): void {
    if (amount <= 0) throw new Error("summa musbat bo'lsin");
    if (amount > this.refundable) throw new Error(\`ko'pi bilan \${this.refundable} qaytariladi\`);
    this.#refunds.push({ amount, reason });
  }

  get refundable(): number {
    return this.#refunds.reduce((left, r) => left - r.amount, this.#total);
  }

  // ro'yxat ham, ichidagi obyektlar ham nusxa
  get refunds(): Refund[] {
    return this.#refunds.map((r) => ({ ...r }));
  }
}

const o = new Order(7, 420_000);
o.refund(60_000, "Gilamcha yirtiq");
o.refunds[0].amount = 0; // nusxa o'zgardi
console.log(o.refundable);
try {
  o.refund(400_000, "xato summa");
} catch (e) {
  console.log((e as Error).message);
}`} output={`360000
ko'pi bilan 360000 qaytariladi`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="order.py" highlight={[4, 15, 31, 42]} code={`from dataclasses import dataclass


@dataclass(frozen=True)
class Refund:
    amount: int
    reason: str


class Order:
    def __init__(self, id: int, total: int) -> None:
        if total <= 0:
            raise ValueError("summa musbat bo'lsin")
        self.id = id
        self._total = total  # _ — "ichki, tegmang" degan kelishuv
        self._refunds: list[Refund] = []

    def refund(self, amount: int, reason: str) -> None:
        if amount <= 0:
            raise ValueError("summa musbat bo'lsin")
        if amount > self.refundable:
            raise ValueError(f"ko'pi bilan {self.refundable} qaytariladi")
        self._refunds.append(Refund(amount, reason))

    @property
    def refundable(self) -> int:
        return self._total - sum(r.amount for r in self._refunds)

    @property
    def refunds(self) -> tuple[Refund, ...]:
        return tuple(self._refunds)  # tuple va frozen: o'zgartirib bo'lmaydi


o = Order(7, 420_000)
o.refund(60_000, "Gilamcha yirtiq")
print(o.refundable)
try:
    o.refund(400_000, "xato summa")
except ValueError as e:
    print(e)
try:
    o.refundable = 999_999
except AttributeError as e:
    print(e)`} output={`360000
ko'pi bilan 360000 qaytariladi
property 'refundable' of 'Order' object has no setter`} /> },
          ]}
        />
        <p>
          Qoldiq alohida maydonda saqlanmaydi, ro'yxatdan hisoblanadi. Ikkita raqam bo'lmasa, ular bir-biriga zid ham bo'lmaydi: <strong>eng yaxshi invariant — kerak bo'lmagani</strong>.
        </p>
        <p>
          Testga ham qarang. U bitta misolni emas, <strong>invariantning o'zini</strong> tekshiradi: 50 000 ta tasodifiy amal, orada nusxani buzishga urinish, har qadamda "pul oshib
          ketmadimi?".
        </p>

        <h3>2. Yomon niyatsiz buzilish</h3>
        <p>
          Maydon yopiq, lekin getter ichki ro'yxatning <strong>o'zini</strong> qaytaradi. Hisobot yozgan dasturchi buyurtmani o'zgartirmoqchi emas edi, u faqat yirik qaytarishlarni ajratib
          oldi:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[15, 27, 43]} code={`package main

import "fmt"

type Refund struct {
	Amount int
	Reason string
}

type Order struct {
	total   int
	refunds []Refund
}

func (o *Order) Refunds() []Refund { return o.refunds } // ichki ro'yxatning o'zi

func (o *Order) Refunded() (sum int) {
	for _, r := range o.refunds {
		sum += r.Amount
	}
	return sum
}

// big hisobot uchun faqat yiriklarini qoldiradi. Xotira tejash uchun
// o'sha massivning o'ziga yozadi. Bu Go'da odatiy usul.
func big(list []Refund) []Refund {
	out := list[:0]
	for _, r := range list {
		if r.Amount >= 200_000 {
			out = append(out, r)
		}
	}
	return out
}

func main() {
	o := &Order{total: 420_000, refunds: []Refund{
		{50_000, "promokod ishlamadi"},
		{60_000, "gilamcha yirtiq"},
		{200_000, "kechikish"},
	}}
	fmt.Println("oldin: ", o.Refunded())
	fmt.Println("yirik: ", len(big(o.Refunds())))
	fmt.Println("keyin: ", o.Refunded(), "jami to'lov", o.total)
}`} output={`oldin:  310000
yirik:  1
keyin:  460000 jami to'lov 420000`} />
        <p>
          Filtr natijani o'sha xotiraning ustiga yozdi. Buyurtma endi o'zi to'laganidan ko'p qaytarilgan deb hisoblaydi. JavaScript'da shuning o'zi <code>list.sort()</code> yoki{" "}
          <code>list.pop()</code> bilan bo'ladi: ular ham joyida o'zgartiradi.
        </p>

        <h3>3. Real loyiha: bazaga yozish va tiklash</h3>
        <p>
          Eng ko'p beriladigan savol: "Maydonlar yopiq bo'lsa, bazadan qanday o'qiyman?" Javob — ochiq <strong>snapshot</strong> (surat) va o'sha tekshiruvdan o'tadigan ikkinchi konstruktor:
        </p>
        <CodeTabs
          tabs={[
            { label: "snapshot.go", content: <CodeBlock lang="go" title="order/snapshot.go" highlight={[6, 12, 17, 23]} code={`package order

import "fmt"

// Snapshot — bazaga va JSON'ga chiqadigan ochiq ko'rinish. Unda qoida yo'q.
type Snapshot struct {
	ID      int64    \`json:"id"\`
	Total   int      \`json:"total"\`
	Refunds []Refund \`json:"refunds"\`
}

func (o *Order) Snapshot() Snapshot {
	return Snapshot{ID: o.id, Total: o.total, Refunds: o.Refunds()}
}

// FromSnapshot ham o'sha eshikdan kiradi: bazadagi buzuq qator obyektga aylanmaydi.
func FromSnapshot(s Snapshot) (*Order, error) {
	o, err := New(s.ID, s.Total)
	if err != nil {
		return nil, fmt.Errorf("buyurtma %d: %w", s.ID, err)
	}
	for _, r := range s.Refunds {
		if err := o.Refund(r.Amount, r.Reason); err != nil {
			return nil, fmt.Errorf("buyurtma %d: %w", s.ID, err)
		}
	}
	return o, nil
}`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[14, 17, 25]} code={`package main

import (
	"encoding/json"
	"fmt"

	"shop/order"
)

func main() {
	o, _ := order.New(7, 420_000)
	o.Refund(60_000, "gilamcha yirtiq")

	b, err := json.Marshal(o)
	fmt.Println(string(b), err) // yopiq maydonlar jimgina tashlab ketildi

	b, _ = json.Marshal(o.Snapshot())
	fmt.Println(string(b))

	var s order.Snapshot
	json.Unmarshal(b, &s)
	back, err := order.FromSnapshot(s)
	fmt.Println(back.Refundable(), err)

	s.Refunds[0].Amount = 900_000 // kimdir bazani qo'lda "tuzatdi"
	_, err = order.FromSnapshot(s)
	fmt.Println(err)
}`} output={`{} <nil>
{"id":7,"total":420000,"refunds":[{"amount":60000,"reason":"gilamcha yirtiq"}]}
360000 <nil>
buyurtma 7: ko'pi bilan 420000 qaytariladi`} /> },
          ]}
        />
        <p>
          Birinchi qatorga qarang: <code>json.Marshal</code> yopiq maydonlarni <strong>jimgina</strong> tashlab ketdi, xato ham bermadi. Bazaga shu yozilsa, buyurtma yo'qoladi. Oxirgi qator
          esa himoya: qo'lda buzilgan yozuv obyektga aylanmadi va qaysi buyurtma ekani aytildi.
        </p>

        <h3>4. Paket darajasida</h3>
        <p>Klass ichini yopdik, lekin modul ichidagi yordamchi fayllar ham begona kodga ko'rinmasligi kerak:</p>
        <CodeTabs
          tabs={[
            { label: "Go: internal", content: <CodeBlock lang="go" title="app/main.go" highlight={[3]} code={`package main

import "shop/tax/internal/rates"

func main() { println(rates.VAT) }`} output={`package shop/app
	app/main.go:3:8: use of internal package shop/tax/internal/rates not allowed`} /> },
            { label: "Node: exports", content: <><CodeBlock lang="json" title="shop-order/package.json" highlight={[4]} code={`{
  "name": "shop-order",
  "type": "module",
  "exports": { ".": "./src/index.js" }
}`} /><CodeBlock lang="js" title="app.mjs" highlight={[5]} code={`import { refund } from "shop-order";
console.log(refund());

try {
  await import("shop-order/src/refund.js");
} catch (e) {
  console.log(e.code);
}`} output={`ok
ERR_PACKAGE_PATH_NOT_EXPORTED`} /></> },
          ]}
        />
        <p>
          Go'da <code>internal</code> papkasini faqat uning ota papkasidagi kod import qiladi. Node'da <code>exports</code> ro'yxatiga kirmagan fayl tashqaridan ochilmaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Nusxa olish qimmatmi?</h3>
        <p>100 ta qaytarish yozuvini o'qib, yig'indisini hisobladik. Uch xil getter:</p>
        <BarChart
          title="100 elementni o'qish"
          source="O'z o'lchovimiz: Go 1.26, i5-12400, har element 24 bayt, 5 marta o'lchov medianasi."
          unit="ns"
          data={[
            { label: "Ro'yxatning o'zi", value: 40 },
            { label: "Iterator (Each)", value: 187 },
            { label: "Nusxa (Clone)", value: 419 },
          ]}
        />
        <Compare
          head={["Elementlar", "O'zi", "Iterator", "Nusxa", "Nusxa xotirasi"]}
          rows={[
            ["1", "0,9 ns", "3,4 ns", "28 ns", "24 B"],
            ["10", "3,3 ns", "20 ns", "66 ns", "240 B"],
            ["1 000", "0,29 µs", "1,8 µs", "2,7 µs", "24 KB"],
          ]}
        />
        <p>
          Nisbat katta, raqamning o'zi kichik: 1 000 elementli nusxa uch mikrosoniyadan kam. Bazaga bitta so'rov undan yuzlab marta uzoq. Odatda <strong>nusxa qaytaring</strong>. Ro'yxat
          katta yoki juda tez-tez o'qilsa, iterator bering: xotira ajratmaydi va ichkarini ochmaydi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: kechki hisobot buzgan buyurtmalar (namunaviy)">
          <p>
            Buxgalteriya xabar berdi: 12 ta buyurtmada qaytarilgan pul to'langandan ko'p. Kassada esa bunday to'lov yo'q. Log toza, <code>Refund</code> testlari yashil.
          </p>
          <p>
            <strong>Sabab:</strong> tungi vazifa buyurtmani yuklaydi, hisobotga yirik qaytarishlarni ajratadi, "hisobotga kirdi" belgisini qo'yadi va <strong>saqlaydi</strong>. Ajratish
            yuqoridagi <code>list[:0]</code> bilan yozilgan. Buzilgan ro'yxat bazaga tushgan.
          </p>
          <p>
            <strong>Yechim:</strong> getter nusxa qaytaradigan bo'ldi, bir qatorli o'zgarish. <code>FromSnapshot</code> tekshiruvi qo'shilgach, shu paytgacha sezilmagan yana uchta buzuq
            yozuv topildi. Bazaga <code>CHECK (amount {">"} 0)</code> va qaytarishlarga faqat qo'shiladigan alohida jadval qo'yildi: kodda yana xato bo'lsa ham, tarix ustiga yozilmaydi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "💰", title: "Pul va limitlar", body: "Hisob, qaytarish, kvota: buzilgan holat to'g'ridan-to'g'ri zarar." },
            { icon: "🔑", title: "Maxfiy qiymatlar", body: "Kalit va parol o'z turida tursin, log'ga tushmasin (2-mashq)." },
            { icon: "🔌", title: "Kutubxonalar", body: "Ochiq API tor bo'lsa, ichini yangilash mijozlarni buzmaydi." },
            { icon: "👥", title: "Jamoa chegaralari", body: "Har modulning ochiq qismi aniq, qolganiga boshqa jamoa bog'lanmaydi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: chegara qayergacha?">
        <Callout type="senior" title="Umumiy baza — ochiq maydon">
          <p>
            Ikki servis bitta jadvalga yozsa, birinchisining qoidalarini ikkinchisi chetlab o'tadi. Bu xuddi <code>o.Refunds = nil</code>, faqat tizim miqyosida. Shu sabab mikroservislarda
            jadvalning <strong>bitta egasi</strong> bo'ladi, qolganlar uning API'siga murojaat qiladi. Monolitda ham modullar uchun shu qoida foydali.
          </p>
        </Callout>
        <Callout type="senior" title="Ko'ringan narsaga kimdir tayanadi">
          <p>
            <strong>Hyrum qonuni</strong>: foydalanuvchi yetarlicha ko'p bo'lsa, API'ning har qanday kuzatiladigan xulqiga kimdir tayanib qoladi, va'da qilingan-qilinmaganidan qat'i nazar.
            Xato matni, ro'yxat tartibi, ortiqcha JSON maydoni ham shunga kiradi. Ochish oson, qayta yopish — uzoq kelishuv. Shuning uchun <strong>yopiqdan boshlang</strong>.
          </p>
        </Callout>
        <Callout type="senior" title="Go: New'ni chetlab o'tish mumkin">
          <p>
            Tashqi paket <code>var o order.Order</code> yozsa, kompilyator to'xtatmaydi: hamma maydoni nol obyekt chiqadi. Shuning uchun <strong>nol qiymat zararsiz</strong> bo'lsin. Bizda
            shunday: <code>total</code> nol, demak <code>Refund</code> hech narsa qaytarmaydi ("ko'pi bilan 0").
          </p>
        </Callout>
        <Callout type="senior" title="Parallel so'rovlar">
          <p>
            Yopiq maydon ikki goroutine'dan himoya qilmaydi: tekshirish va yozish orasiga boshqasi kirib oladi. Obyekt umumiy bo'lsa, qulf ham ichkarida, yopiq <code>mu</code> maydonida
            tursin. <code>sync.Mutex</code> ni struct'ga nomsiz qo'shsangiz, <code>Lock()</code> tashqariga ham ochilib qoladi. Bir nechta server bo'lsa, himoya bazada kerak.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon yopish, qachon ochiq qoldirish?">
        <Compare
          head={["Narsa", "Qaror", "Sababi"]}
          rows={[
            ["Buyurtma, hisob, obuna", "Yopiq", "Invarianti bor"],
            ["Pul, muddat, email", "Yopiq va o'zgarmas", "Bir marta tekshiriladi, keyin ishoniladi"],
            ["JSON so'rov va javob (DTO)", "Ochiq", "Vazifasi — shaklni ko'rsatish"],
            ["Sozlamalar struct'i", "Ochiq, yuklashda tekshiruv", "Bir marta o'qiladi"],
            ["Bitta funksiya ichidagi struct", "Ochiq", "Tashqariga chiqmaydi"],
          ]}
        />
        <h3>Ro'yxatni tashqariga berish usullari</h3>
        <Compare
          head={["Usul", "Himoya", "Narxi", "Qachon"]}
          rows={[
            ["O'zini qaytarish", "Yo'q", "0", "Faqat paket ichida"],
            ["Nusxa", "To'liq", "Xotira ajratadi", "Odatiy tanlov"],
            ["Iterator", "Elementlar qiymat bo'lsa, to'liq", "Xotirasiz", "Katta ro'yxat"],
            ["Tayyor javob: Refundable()", "To'liq", "0", "Chaqiruvchiga aslida shu kerak bo'lsa"],
          ]}
        />
        <p>Oxirgi qator ko'pincha eng yaxshisi. Ro'yxatni so'raganlarning yarmi aslida bitta songa muhtoj.</p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: yopiq maydon, ochiq setter"
          goodLabel="Yaxshi: biznes amali"
          bad={<CodeBlock lang="go" code={`
            // private, lekin himoya yo'q
            list := o.GetRefunds()
            list = append(list, r)
            o.SetRefunds(list)
          `} />}
          good={<CodeBlock lang="go" code={`
            // tekshiruv va yozish birga
            err := o.Refund(60_000, "yirtiq")
          `} />}
        />
        <DoDont
          badLabel="Yomon: ma'nosiz holat mumkin"
          goodLabel="Yaxshi: uni yozib ham bo'lmaydi"
          bad={<CodeBlock lang="ts" code={`
            type Order = {
              paid: boolean;
              cancelled: boolean;
              reason?: string;
            };
            // cancelled, lekin sababi yo'q?
          `} />}
          good={<CodeBlock lang="ts" code={`
            type Order =
              | { status: "new" }
              | { status: "paid" }
              | { status: "cancelled";
                  reason: string };
          `} />}
        />
        <ul>
          <li>Invariantni klass ustiga bir jumlada yozing. Yozolmasangiz, balki u klass kerak emasdir.</li>
          <li>Hammasini yopiq boshlang, so'ralganda bittadan oching.</li>
          <li>Konstruktorga kelgan ro'yxatdan ham nusxa oling: chaqiruvchi uni keyin o'zgartirishi mumkin.</li>
          <li>Testni tashqi paketdan yozing (<code>order_test</code>): u ham ochiq API bilan ishlasin.</li>
          <li>Bitta fayl yoki klass emas, <strong>bitta fikr</strong> bitta paketda bo'lsin.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="TypeScript private — haqiqiy qulf emas">
          <p>
            <code>private</code> kompilyatsiyadan keyin yo'qoladi. <code>any</code> orqali yozish ham, JSON'ga chiqib ketishi ham mumkin:
          </p>
        </Callout>
        <CodeBlock lang="ts" title="private.ts" highlight={[2, 5, 12, 13]} code={`class Soft {
  private total = 420_000; // faqat TypeScript tekshiradi
}
class Hard {
  #total = 420_000; // JavaScript'ning o'zi himoya qiladi
  get total() {
    return this.#total;
  }
}

const soft = new Soft();
(soft as any).total = 0; // jimgina o'tdi
console.log(JSON.stringify(soft));

const hard = new Hard();
try {
  (hard as any).total = 0;
} catch (e) {
  console.log((e as Error).message);
}
console.log(JSON.stringify(hard), hard.total);

export {}; // modul: strict rejim, xato jimgina yutilmaydi`} output={`{"total":0}
Cannot set property total of #<Hard> which has only a getter
{} 420000`} />
        <p>
          <code>private</code> parol API javobida paydo bo'lishi — real xato turi. Himoya kerak bo'lsa <code>#</code> ishlating, javobni esa doim alohida DTO'dan yig'ing.
        </p>
        <Callout type="warning" title="Python: ikki chiziq ham yashirmaydi">
          <p><code>__total</code> nomi shunchaki o'zgartiriladi. Bu meros'da nomlar to'qnashmasligi uchun, xavfsizlik uchun emas:</p>
        </Callout>
        <CodeBlock lang="python" title="mangle.py" highlight={[4, 8, 14]} code={`class Order:
    def __init__(self):
        self._total = 420_000   # kelishuv
        self.__total = 420_000  # nomi o'zgartiriladi


o = Order()
o._total = 0  # hech kim to'xtatmadi
print(o._total)
try:
    print(o.__total)
except AttributeError as e:
    print(e)
print(o._Order__total)  # yashirin emas, faqat boshqa nomda`} output={`0
'Order' object has no attribute '__total'
420000`} />
        <p>
          Python'da bitta <code>_</code> yetarli: u hamkasbga "bunga tayanma" degan belgi. Qolganini linter va review ushlaydi.
        </p>
        <Callout type="warning" title="Har maydonga avtomatik getter va setter">
          <p>
            IDE 12 ta maydonga 24 ta metod yaratdi. Bu ochiq maydonning uzunroq yozilishi, xolos. <strong>Yechim:</strong> setter o'rniga amal nomi (<code>Refund</code>, <code>Cancel</code>),
            getter esa faqat kimdir haqiqatan so'raganda.
          </p>
        </Callout>
        <Callout type="warning" title="Inkapsulyatsiyani xavfsizlik deb o'ylash">
          <p>
            U hamkasbning <strong>xatosidan</strong> saqlaydi, hujumchidan emas. Reflection, xotira dump'i yoki bazaga to'g'ridan-to'g'ri kirish uni aylanib o'tadi. <strong>Yechim:</strong>{" "}
            huquqlarni server va baza darajasida tekshiring.
          </p>
        </Callout>
        <Callout type="warning" title="Ortiqcha yopish">
          <p>
            Uch maydonli DTO'ga konstruktor, uchta getter va builder yozilgan, himoya qiladigan qoida esa yo'q. <strong>Yechim:</strong> invariant bo'lmasa, oddiy ochiq struct qoldiring.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Inkapsulyatsiya nima?", a: <p>Holatni va uni o'zgartiradigan qoidalarni bitta chegara ichida saqlash. Tashqaridan faqat amallar ko'rinadi, shuning uchun obyekt invarianti buzilmaydi va ichki tuzilishni chaqiruvchilarga tegmasdan o'zgartirish mumkin.</p> },
            { q: "private maydon va getter/setter bo'lsa, inkapsulyatsiya bormi?", a: <p>Har doim emas. Setter tekshiruvsiz yozsa, bu ochiq maydonning o'zi. Getter o'zgaradigan ichki ro'yxatni qaytarsa ham himoya yo'q. Men amallarni metod qilaman, ro'yxatning esa nusxasini yoki iteratorini beraman.</p> },
            { q: "Inkapsulyatsiya va abstraksiya farqi?", a: <p>Inkapsulyatsiya ichki holatni himoya qiladi: kim va qanday o'zgartira olishi. Abstraksiya esa keraksiz tafsilotni olib tashlab, soddaroq tushuncha beradi. Ular ko'pincha birga keladi, lekin interface'siz ham inkapsulyatsiya bo'ladi.</p> },
            { q: "Go'da private bormi?", a: <p>Klass darajasida yo'q. Kichik harfli nom paket ichida ko'rinadi, tashqarida yo'q. Shuning uchun himoya qilinadigan turni alohida kichik paketga ajrataman, modul ichidagi yordamchi paketlarni esa internal papkasiga qo'yaman.</p> },
            { q: "Yopiq maydonli obyektni bazadan qanday tiklaysiz?", a: <p>Ochiq snapshot struct orqali: repozitoriy qatorni unga o'qiydi, keyin tekshiruvli konstruktor obyekt yaratadi. Shunda bazadagi buzuq yozuv ham darhol bilinadi. ORM reflection bilan to'g'ridan-to'g'ri yozsa, tekshiruv chetlab o'tiladi, buni yodda tutaman.</p> },
            { q: "Mikroservislarda inkapsulyatsiya qanday ko'rinadi?", a: <p>Servis o'z jadvallarining yagona egasi bo'ladi, boshqalar API yoki hodisalar orqali ishlaydi. Umumiy baza bo'lsa, istalgan servis boshqasining qoidasini chetlab o'tadi va sxemani o'zgartirish hammaga bog'liq bo'lib qoladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Go'da maydon kichik harfli, getter esa return o.refunds. Tashqi kod list[0].Amount = 0 yozdi. Nima bo'ladi?", options: ["Kompilyatsiya xatosi", "Buyurtma ichidagi yozuv o'zgaradi", "Faqat nusxa o'zgaradi"], answer: 1, explain: "Slice ichki massivga havola. slices.Clone qaytarilsa, faqat nusxa o'zgarardi." },
            { q: "json.Marshal hamma maydoni kichik harfli struct'ga chaqirildi. Natija?", options: ["Xato qaytadi", "{} va xato nil", "Hamma maydon chiqadi"], answer: 1, explain: "Yopiq maydonlar jimgina tashlab ketiladi. Snapshot kerak." },
            { q: "Qaysi biri invariant?", options: ["Buyurtmada id maydoni bor", "Qaytarilgan summa to'langandan oshmaydi", "Refund metodi tez ishlaydi"], answer: 1, explain: "Obyekt yashagan har lahzada to'g'ri bo'lishi shart bo'lgan qoida." },
            { q: "TypeScript'da private password bor obyekt JSON.stringify qilindi. Parol chiqadimi?", options: ["Yo'q, u private", "Ha"], answer: 1, explain: "private faqat kompilyatorda bor. #password chiqmaydi, lekin javobni baribir DTO'dan yig'ing." },
            { q: "Qaysi struct'ni ochiq qoldirgan ma'qul?", options: ["Qoldig'i bor hisob", "HTTP so'rov tanasi (DTO)", "Aksiya muddati"], answer: 1, explain: "Unda himoya qilinadigan qoida yo'q, vazifasi — kelgan shaklni ko'rsatish." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Aksiya muddati"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[12, 15, 22, 28]} code={`package main

import (
	"errors"
	"fmt"
	"time"
)

var ErrPeriod = errors.New("tugash vaqti boshlanishidan keyin bo'lsin")

// Period — aksiya muddati. Invariant: from < to. Yaratilgandan keyin o'zgarmaydi.
type Period struct{ from, to time.Time }

func NewPeriod(from, to time.Time) (Period, error) {
	if !from.Before(to) {
		return Period{}, ErrPeriod
	}
	return Period{from, to}, nil
}

// Contains: boshlanishi kiradi, tugashi kirmaydi.
func (p Period) Contains(t time.Time) bool {
	return !t.Before(p.from) && t.Before(p.to)
}

// Extend o'zini o'zgartirmaydi, yangi muddat qaytaradi.
func (p Period) Extend(d time.Duration) (Period, error) {
	return NewPeriod(p.from, p.to.Add(d))
}

func main() {
	day := func(d int) time.Time { return time.Date(2026, 3, d, 0, 0, 0, 0, time.UTC) }

	sale, err := NewPeriod(day(8), day(10))
	fmt.Println(sale.Contains(day(8)), sale.Contains(day(10)), err)

	longer, err := sale.Extend(24 * time.Hour)
	fmt.Println(longer.Contains(day(10)), sale.Contains(day(10)), err)

	_, err = sale.Extend(-72 * time.Hour)
	fmt.Println(err)
	_, err = NewPeriod(day(10), day(8))
	fmt.Println(err)
}`} output={`true false <nil>
true false <nil>
tugash vaqti boshlanishidan keyin bo'lsin
tugash vaqti boshlanishidan keyin bo'lsin`} />
              <p>
                <code>Extend</code> ham <code>NewPeriod</code> dan o'tadi, shuning uchun manfiy muddat bilan ham teskari davr yasab bo'lmaydi. Ikkinchi qatorda <code>sale</code> o'zgarmagani
                ko'rinadi. Tugash vaqti kirmaydi: ketma-ket ikki aksiya bitta lahzada ustma-ust tushmaydi.
              </p>
            </>
          }
        >
          <p>
            <code>Period</code> turini yozing: boshlanishi tugashidan oldin bo'lsin va buni hech kim buza olmasin. <code>Contains(t)</code> va muddatni uzaytiradigan <code>Extend(d)</code>{" "}
            bo'lsin. <code>Extend</code> eski qiymatni o'zgartirmasin, yangisini qaytarsin.
          </p>
        </Exercise>
        <Exercise
          title="2. Log'ga tushmaydigan kalit"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[12, 16, 25, 26]} code={`package main

import (
	"encoding/json"
	"fmt"
	"log/slog"
	"os"
)

// Secret log'ga, JSON'ga va xato matniga tushmaydi. Qiymat faqat Reveal bilan olinadi.
// Ko'rsatkich — ikkinchi himoya: fmt ichkaridagi maydonda String() ni chaqira olmaydi.
type Secret struct{ v *string }

func NewSecret(s string) Secret { return Secret{&s} }

func (s Secret) Reveal() string {
	if s.v == nil {
		return ""
	}
	return *s.v
}

func (Secret) String() string               { return "***" }
func (Secret) GoString() string             { return "***" }
func (Secret) MarshalJSON() ([]byte, error) { return []byte(\`"***"\`), nil }
func (Secret) LogValue() slog.Value         { return slog.StringValue("***") }

type Config struct {
	Shop string
	Key  Secret
}

func main() {
	cfg := Config{"do'kon", NewSecret("sk_test_123")}

	fmt.Printf("%v | %+v | %#v\\n", cfg.Key, cfg, cfg.Key)
	b, _ := json.Marshal(cfg)
	fmt.Println(string(b))
	log := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{
		ReplaceAttr: func(_ []string, a slog.Attr) slog.Attr {
			if a.Key == slog.TimeKey {
				return slog.Attr{} // natija har safar bir xil chiqsin
			}
			return a
		},
	}))
	log.Info("ulandi", "key", cfg.Key)
	fmt.Println(len(cfg.Key.Reveal()))
}`} output={`*** | {Shop:do'kon Key:***} | ***
{"Shop":"do'kon","Key":"***"}
level=INFO msg=ulandi key=***
11`} />
              <p>
                Nega oddiy <code>string</code> emas, ko'rsatkich? Chunki faqat <code>String()</code> yozish yetmaydi. Kalit boshqa struct'ning <strong>yopiq maydonida</strong> bo'lsa,{" "}
                <code>fmt</code> metodni chaqira olmaydi va ichini chop etadi:
              </p>
              <CodeBlock lang="go" title="main.go" highlight={[9, 14]} code={`package main

import "fmt"

type Naive struct{ value string }

func (Naive) String() string { return "***" }

type Client struct{ key Naive } // yopiq maydon ichida

func main() {
	k := Naive{"sk_test_123"}
	fmt.Println(k)
	fmt.Printf("%+v\\n", Client{k})
}`} output={`***
{key:{value:sk_test_123}}`} />
              <p>
                Ko'rsatkich bilan u yerda kalit emas, xotira manzili chiqadi. Kodda <code>Reveal()</code> ni qidirsangiz, kalit ishlatiladigan hamma joy topiladi.
              </p>
            </>
          }
        >
          <p>
            To'lov tizimi kaliti uchun <code>Secret</code> turini yozing. <code>fmt</code> (<code>%v</code>, <code>%+v</code>, <code>%#v</code>), <code>encoding/json</code> va <code>slog</code> uni
            faqat <code>***</code> qilib ko'rsatsin. Haqiqiy qiymat bitta aniq metod bilan olinsin. Kalit boshqa struct ichida bo'lganda ham sinang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Inkapsulyatsiyaning maqsadi — invariant, private so'zi esa faqat vosita.",
            "Uch eshikni yoping: yaratish, o'zgartirish va chiqarish.",
            "Ichki ro'yxatni qaytarmang: nusxa, iterator yoki tayyor javob bering.",
            "Go'da chegara — paket, TypeScript private esa faqat kompilyatorda.",
            "Bazaga snapshot orqali chiqing va tekshiruvli konstruktor orqali qayting.",
            "Umumiy baza — tizim darajasidagi ochiq maydon.",
            "Invariant bo'lmasa, ochiq struct ham to'g'ri yechim.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-7">2.7 Meros</Link>.</p>
      </Section>
    </>
  );
}
