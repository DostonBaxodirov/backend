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
import { Layers } from "@/components/viz/2-10-layers";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.10",
  summary: "Kompozitsiya yoki meros: klasslar portlashi, qismlardan yig'ish, o'ramlar va ularning tartibi, merosdan maydonga o'tish qadamlari. Va meros to'g'ri tanlov bo'ladigan holatlar.",
  level: "o'rta",
  minutes: 45,
  prerequisites: ["2-7", "2-8"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          <Link href="/learn/2-7">Meros darsida</Link> buyurtmaga yetkazish qo'shdik va hammasi chiroyli chiqdi. Endi xaridor sovg'a o'rami ham, tezkor yetkazish ham, sug'urta ham tanlay
          oladi. Istalganini, istalgan birikmada. Har birikma uchun klass kerakmi?
        </p>
        <p>
          Uchta belgi — 8 ta klass, to'rttasi — 16 ta. Bu <strong>klasslar portlashi</strong>. Sababi oddiy: meros "bu <em>nima</em>?" degan savolga javob beradi, bizda esa "bunda{" "}
          <em>nimalar bor</em>?" degan savol. Ikkinchisining javobi — <strong>kompozitsiya</strong>: qismlardan yig'ish.
        </p>
        <Callout type="info">
          <p>
            "Klass merosidan ko'ra obyekt kompozitsiyasini afzal ko'ring" degan maslahat 1994-yildagi <em>Design Patterns</em> kitobidan. U "meros yomon" demaydi. Bu darsda aynan chegarani
            topamiz: qachon qaysi biri.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: palov va lavash">
        <Callout type="analogy">
          <p>
            Oshxonada "go'shtli", "go'shtli achchiq", "go'shtli achchiq pishloqli" deb har lavashga alohida retsept yozilsa, menyu bir kitob bo'ladi. Shuning uchun menyuda bitta lavash va{" "}
            <strong>qo'shimchalar ro'yxati</strong> bor. Xaridor o'zi yig'adi, oshpaz esa bitta tartibni biladi.
          </p>
          <p>
            Lavash — <strong>obyekt</strong>, qo'shimchalar — <strong>qismlar</strong>. Palovning esa retsepti butun: undan guruchni olib tashlab, "guruchsiz palov" qilib bo'lmaydi. Ba'zi narsalar
            haqiqatan yaxlit, ular uchun aniq retsept (<strong>meros</strong>) yaxshi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Ikki xil bog'lanish</h3>
        <Compare
          head={["", "Meros (is-a)", "Kompozitsiya (has-a)"]}
          rows={[
            ["Yozilishi", "class A extends B", "A ichida B maydoni"],
            ["Qachon tanlanadi", "Kod yozilganda", "Obyekt yaratilganda, keyin ham almashadi"],
            ["Nimani ko'radi", "B ning ichki chaqiruvlarini ham", "Faqat B ning ochiq metodlarini"],
            ["Nechta", "Odatda bitta ota", "Istagancha qism"],
            ["O'rniga o'tadimi", "Ha, B kutilgan joyga", "Umumiy interface bo'lsa"],
          ]}
        />
        <h3>2. Kompozitsiyaning uch ko'rinishi</h3>
        <ul>
          <li><strong>Ro'yxat:</strong> bir xil turdagi qo'shimchalar, hammasi yig'iladi. Buyurtma va uning xizmatlari.</li>
          <li><strong>Almashtiriladigan qism</strong> (Strategy): bitta joyga bitta variant qo'yiladi. Mijoz va uning chegirma darajasi.</li>
          <li><strong>O'ram</strong> (Decorator): tashqi ko'rinishi ichidagidek, lekin yo'lda bir ish qo'shadi. Log, retry, timeout.</li>
        </ul>
        <h3>3. Delegatsiya</h3>
        <p>
          Ishni o'zi qilmay, ichidagi qismga topshirish <strong>delegatsiya</strong> deyiladi: <code>add(x) {"{"} this.#cart.add(x) {"}"}</code>. Meros buni avtomatik qiladi, kompozitsiyada
          esa yozish kerak. Ortiqcha qatorlar — narxi, <strong>aniq ko'rinib turgan chegara</strong> — foydasi.
        </p>
        <h3>4. Uch savol</h3>
        <p>Meros yozishdan oldin so'rang. Bittasiga ham "yo'q" bo'lsa, maydon qiling:</p>
        <ul>
          <li>"X — bu Y" gapi <strong>har doim</strong> rostmi, obyekt yashagan butun vaqtda?</li>
          <li>Y ning <strong>hamma</strong> metodlari X uchun ma'nolimi?</li>
          <li>Y barqarormi va uni kim o'zgartirishini bilamizmi?</li>
        </ul>
      </Section>

      <Section id="vizual" title="O'ramlar tartibi">
        <p>
          Narx xizmatini to'rt o'ram bilan himoyalaymiz. Merosda <code>TimeoutRetryLogClient</code> degan klass va <strong>qotgan tartib</strong> bo'lardi. Bu yerda tartibni o'zingiz
          tanlaysiz. Birinchi holatda xaridor javob olsin, buning uchun nimani almashtirish kerak?
        </p>
        <Layers />
        <FlowDiagram
          title="So'rov qavatlardan o'tadi"
          height={300}
          interval={2500}
          nodes={[
            { id: "h", label: "Savat", icon: "🛒", x: 12, y: 24 },
            { id: "r", label: "Retry", icon: "🔁", x: 48, y: 24 },
            { id: "t", label: "Timeout", icon: "⏱️", x: 86, y: 24 },
            { id: "s", label: "Narx xizmati", icon: "💰", x: 86, y: 80 },
          ]}
          steps={[
            { from: "h", to: "r", label: "Price(kb-1)", note: "Savat Prices interface'ini ko'radi. Orqasida bitta xizmatmi yoki o'ramlar qatorimi, bilmaydi." },
            { from: "r", to: "t", label: "1-urinish", note: "Retry ham shu interface orqali keyingisini chaqiradi." },
            { from: "t", to: "s", label: "100 ms", note: "Timeout muddat qo'yib, ichkariga uzatadi." },
            { from: "t", to: "r", label: "uzildi", note: "Xizmat qotdi. Timeout xato qaytardi, retry uni ushladi." },
            { from: "r", to: "t", label: "2-urinish", note: "Yangi urinish, yangi 100 ms." },
            { from: "r", to: "h", label: "350 000", note: "Savat hech narsani sezmadi, faqat javob biroz kechroq keldi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Klasslar portlashi va uning yechimi</h3>
        <CodeTabs
          tabs={[
            { label: "Meros", content: <CodeBlock lang="ts" title="orders.ts" highlight={[7, 10, 14, 15]} code={`class Order {
  readonly items: number;
  constructor(items: number) { this.items = items; }
  total(): number { return this.items; }
}

class GiftOrder extends Order {
  override total() { return super.total() + 10_000; }
}
class ExpressOrder extends Order {
  override total() { return super.total() + 40_000; }
}
// Ikkalasi ham kerak bo'lsa-chi? Bitta otani tanlab, ikkinchisini ko'chiramiz
class GiftExpressOrder extends ExpressOrder {
  override total() { return super.total() + 10_000; } // 10 000 endi ikki joyda
}
// Sug'urta qo'shilsa: Insured, GiftInsured, ExpressInsured, GiftExpressInsured...

const all = [new Order(420_000), new GiftOrder(420_000), new ExpressOrder(420_000), new GiftExpressOrder(420_000)];
for (const o of all) console.log(o.constructor.name, o.total());`} output={`Order 420000
GiftOrder 430000
ExpressOrder 460000
GiftExpressOrder 470000`} /> },
            { label: "Kompozitsiya (Go)", content: <CodeBlock lang="go" title="main.go" highlight={[6, 30, 38, 49]} code={`package main

import "fmt"

// Extra — buyurtmaga qo'shiladigan xizmat.
type Extra interface {
	Name() string
	Fee(items int) int
}

type Flat struct { // qat'iy narx
	Title  string
	Amount int
}

func (f Flat) Name() string { return f.Title }
func (f Flat) Fee(int) int  { return f.Amount }

type Percent struct { // tovarlar summasidan foiz
	Title string
	Rate  int
}

func (p Percent) Name() string      { return p.Title }
func (p Percent) Fee(items int) int { return items * p.Rate / 100 }

// Order qo'shimchalarni ichida saqlaydi, ulardan kelib chiqmaydi.
type Order struct {
	items  int
	extras []Extra
}

func (o *Order) Add(e Extra) { o.extras = append(o.extras, e) }

func (o *Order) Total() int {
	sum := o.items
	for _, e := range o.extras {
		sum += e.Fee(o.items)
	}
	return sum
}

func main() {
	o := &Order{items: 420_000}
	fmt.Println(o.Total())

	o.Add(Flat{"sovg'a o'rami", 10_000}) // xaridor savatda belgiladi
	o.Add(Flat{"tezkor", 40_000})
	o.Add(Percent{"sug'urta", 1})
	for _, e := range o.extras {
		fmt.Println(" +", e.Name(), e.Fee(o.items))
	}
	fmt.Println(o.Total())
}`} output={`420000
 + sovg'a o'rami 10000
 + tezkor 40000
 + sug'urta 4200
474200`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="extras.py" highlight={[8, 14, 22]} code={`from collections.abc import Callable
from dataclasses import dataclass, field


@dataclass(frozen=True)
class Extra:
    name: str
    fee: Callable[[int], int]  # farq — oddiy funksiya


@dataclass
class Order:
    items: int
    extras: list[Extra] = field(default_factory=list)

    def total(self) -> int:
        return self.items + sum(e.fee(self.items) for e in self.extras)


GIFT = Extra("sovg'a o'rami", lambda _: 10_000)
EXPRESS = Extra("tezkor", lambda _: 40_000)
INSURED = Extra("sug'urta", lambda items: items // 100)

print(Order(420_000).total())
print(Order(420_000, [GIFT, EXPRESS, INSURED]).total())`} output={`420000
474200`} /> },
          ]}
        />
        <p>
          Qo'shimchalar endi <strong>ma'lumot</strong>: bazada saqlanadi, chekda alohida qator bo'lib chiqadi, xaridor ularni savatda belgilab-olib tashlaydi. Klass bilan bunday qilib
          bo'lmaydi: yaratilgan obyektning klassi o'zgarmaydi.
        </p>

        <h3>2. Merosdan maydonga o'tish</h3>
        <p>
          <Link href="/learn/2-7">2.7 darsdagi</Link> sanaydigan savat esingizdami? Ota klass <code>addAll</code> ni ichkarida o'zgartirdi va sanoq 3 o'rniga 6 chiqdi. O'sha ikki savat, endi
          meros o'rniga maydon bilan:
        </p>
        <CodeBlock lang="js" title="cart.mjs" highlight={[13, 17, 18]} code={`class CartV1 {
  items = [];
  add(item) { this.items.push(item); }
  addAll(list) { this.items.push(...list); }
}
class CartV2 {
  items = [];
  add(item) { this.items.push(item); }
  addAll(list) { for (const it of list) this.add(it); }
}

class CountingCart {
  #cart; // meros emas, maydon
  count = 0;
  constructor(cart) { this.#cart = cart; }

  add(item) { this.count++; this.#cart.add(item); }
  addAll(list) { this.count += list.length; this.#cart.addAll(list); }
  get items() { return [...this.#cart.items]; }
}

for (const Cart of [CartV1, CartV2]) {
  const cart = new CountingCart(new Cart());
  cart.addAll(["Klaviatura", "Gilamcha", "Sichqoncha"]);
  console.log(Cart.name, "tovarlar:", cart.items.length, "sanoq:", cart.count);
}`} output={`CartV1 tovarlar: 3 sanoq: 3
CartV2 tovarlar: 3 sanoq: 3`} />
        <p>
          <code>CartV2</code> ichidagi <code>this.add</code> endi savatning <strong>o'z</strong> metodini chaqiradi, o'ramnikini emas. Otaning ichki qarori tashqariga chiqmaydi. O'tish
          qadamlari shunday:
        </p>
        <ul>
          <li>Bolada otani saqlaydigan yopiq maydon oching.</li>
          <li><code>super.x()</code> larni <code>this.#cart.x()</code> ga almashtiring.</li>
          <li><code>extends</code> ni olib tashlang. Kompilyator yoki testlar yetishmayotgan metodlarni ko'rsatadi: ularni bittalab, <strong>faqat keraklisini</strong> uzating.</li>
          <li>Tashqarida ota turi kutilgan bo'lsa, o'rniga kichik interface qo'ying.</li>
        </ul>

        <h3>3. Real loyiha: tashqi xizmat mijozi</h3>
        <CodeTabs
          tabs={[
            { label: "client.go", content: <CodeBlock lang="go" title="client/client.go" highlight={[9, 18, 21, 28, 38, 45, 58]} code={`// Package client — tashqi narx xizmati va uning o'ramlari.
package client

import (
	"context"
	"time"
)

type Prices interface {
	Price(ctx context.Context, id string) (int, error)
}

type Func func(ctx context.Context, id string) (int, error)

func (f Func) Price(ctx context.Context, id string) (int, error) { return f(ctx, id) }

// Layer — Prices oladi, Prices qaytaradi.
type Layer func(Prices) Prices

// Wrap: birinchi yozilgan qatlam eng tashqarida turadi.
func Wrap(p Prices, layers ...Layer) Prices {
	for i := len(layers) - 1; i >= 0; i-- {
		p = layers[i](p)
	}
	return p
}

func Timeout(d time.Duration) Layer {
	return func(next Prices) Prices {
		return Func(func(ctx context.Context, id string) (int, error) {
			ctx, cancel := context.WithTimeout(ctx, d)
			defer cancel()
			return next.Price(ctx, id)
		})
	}
}

func Retry(times int, pause time.Duration) Layer {
	return func(next Prices) Prices {
		return Func(func(ctx context.Context, id string) (price int, err error) {
			for i := range times {
				if i > 0 {
					select {
					case <-time.After(pause):
					case <-ctx.Done(): // chaqiruvchining vaqti tugadi
						return 0, err
					}
				}
				if price, err = next.Price(ctx, id); err == nil {
					return price, nil
				}
			}
			return 0, err
		})
	}
}

func Log(write func(id string, took time.Duration, err error)) Layer {
	return func(next Prices) Prices {
		return Func(func(ctx context.Context, id string) (int, error) {
			start := time.Now()
			price, err := next.Price(ctx, id)
			write(id, time.Since(start), err)
			return price, err
		})
	}
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="client/client_test.go" highlight={[19, 40, 41, 45]} code={`package client_test

import (
	"context"
	"testing"
	"testing/synctest"
	"time"

	"shop/client"
)

// flaky: birinchi chaqiruv qotadi, keyingilari 20 ms da javob beradi.
func flaky() client.Prices {
	calls := 0
	return client.Func(func(ctx context.Context, _ string) (int, error) {
		calls++
		wait := 20 * time.Millisecond
		if calls == 1 {
			wait = time.Hour
		}
		select {
		case <-time.After(wait):
			return 350_000, nil
		case <-ctx.Done():
			return 0, ctx.Err()
		}
	})
}

func TestOrderOfLayers(t *testing.T) {
	timeout := client.Timeout(100 * time.Millisecond)
	retry := client.Retry(3, 50*time.Millisecond)

	cases := []struct {
		name   string
		layers []client.Layer
		ok     bool
		took   time.Duration
	}{
		{"retry tashqarida", []client.Layer{retry, timeout}, true, 170 * time.Millisecond},
		{"timeout tashqarida", []client.Layer{timeout, retry}, false, 100 * time.Millisecond},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			synctest.Test(t, func(t *testing.T) { // soxta soat: vaqt aniq chiqadi
				start := time.Now()
				_, err := client.Wrap(flaky(), c.layers...).Price(t.Context(), "kb-1")
				if took := time.Since(start); (err == nil) != c.ok || took != c.took {
					t.Fatalf("keldi: %v %v", took, err)
				}
			})
		})
	}
}`} output={`--- PASS: TestOrderOfLayers
    --- PASS: TestOrderOfLayers/retry_tashqarida
    --- PASS: TestOrderOfLayers/timeout_tashqarida`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[25, 26, 29]} code={`package main

import (
	"context"
	"errors"
	"fmt"
	"time"

	"shop/client"
)

func main() {
	calls := 0
	api := client.Func(func(context.Context, string) (int, error) {
		if calls++; calls < 3 {
			return 0, errors.New("503")
		}
		return 350_000, nil
	})
	logTo := func(where string) client.Layer {
		return client.Log(func(id string, _ time.Duration, err error) { fmt.Println(where, id, err) })
	}

	// O'qish tartibi: tashqaridan ichkariga
	prices := client.Wrap(api,
		logTo("[xaridor ko'rgani]"),
		client.Retry(3, 10*time.Millisecond),
		client.Timeout(100*time.Millisecond),
		logTo("  [xizmatga so'rov]"),
	)
	fmt.Println(prices.Price(context.Background(), "kb-1"))
}`} output={`  [xizmatga so'rov] kb-1 503
  [xizmatga so'rov] kb-1 503
  [xizmatga so'rov] kb-1 <nil>
[xaridor ko'rgani] kb-1 <nil>
350000 <nil>`} /> },
          ]}
        />
        <p>
          Bir xil o'ram <strong>ikki joyda</strong> ishlatildi: tashqi log xaridor nimani ko'rganini, ichkisi esa xizmatga nechta so'rov ketganini yozadi. Merosda <code>LogClient</code> ni ikki
          marta qo'yib bo'lmasdi. Test esa tartibni qoida sifatida mustahkamlaydi: 170 ms da javob yoki 100 ms da xato.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Nechta klass kerak?</h3>
        <LineChart
          title="Mustaqil qo'shimchalar soni va klasslar"
          source="O'lchov emas, hisob: har qo'shimcha bor yoki yo'q, demak 2ⁿ ta birikma. Kompozitsiyada bitta Order va har qo'shimchaga bittadan tur."
          unit="ta"
          xLabel="Qo'shimchalar soni"
          x={[1, 2, 3, 4, 5, 6]}
          series={[
            { name: "Meros: 2ⁿ", values: [2, 4, 8, 16, 32, 64] },
            { name: "Kompozitsiya: n + 1", values: [2, 3, 4, 5, 6, 7] },
          ]}
        />
        <p>
          Bitta qo'shimchada farq yo'q. Shuning uchun birinchi bola klass doim o'zini oqlaydi, muammo <strong>ikkinchi mustaqil belgi</strong> kelganda boshlanadi. O'sha payt to'xtab, qayta
          o'ylash kerak.
        </p>
        <h3>2. O'ramning narxi</h3>
        <Compare
          head={["O'ramlar soni", "0", "1", "3", "5", "10"]}
          rows={[["Bitta chaqiruv", "1,9 ns", "4,1 ns", "9,6 ns", "14 ns", "29 ns"]]}
        />
        <p>
          Bo'sh o'ram 2–3 nanosekund qo'shadi (Go 1.26, i5-12400, 5 marta medianasi). Tarmoq so'rovi oldida bu ko'rinmaydi. Haqiqiy narx o'ramning <strong>ishida</strong>: log yozish,
          kutish, qulf.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: ikki marta yechilgan pul (namunaviy)">
          <p>
            Tashqi API'lar uchun umumiy oila bor edi: <code>BaseClient → RetryClient → AuthClient</code>. Katalog, SMS va to'lov mijozlari undan meros olgan. To'lov tizimi sekinlashdi, so'rov
            uzildi va <code>RetryClient</code> uni <strong>qayta yubordi</strong>. Birinchi so'rov esa aslida o'tgan edi: pul ikki marta yechildi.
          </p>
          <p>
            To'lov mijozi qayta urinishni so'ramagan edi, u bilan <strong>birga tug'ilgan</strong>. Tezkor yamoq sifatida otaga <code>noRetry</code> bayrog'i qo'shildi, keyin yana ikkitasi.
          </p>
          <p>
            <strong>Yechim:</strong> har qobiliyat alohida o'ram bo'ldi. Katalog: <code>log, retry, timeout</code>. To'lov: <code>log, timeout</code>, retry esa faqat{" "}
            <Link href="/learn/1-7">idempotent</Link> kalit bilan. Endi mijoz nima qilishi u yig'ilgan <strong>uch qatorda</strong> ko'rinib turadi, uchta fayldagi otalarni ochish shart emas.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🧅", title: "HTTP middleware", body: "Log, auth, gzip: handler'ni o'rab, handler qaytaradi." },
            { icon: "📖", title: "Oqimlar", body: "Go: gzip.NewReader(file). Fayl, siqish va bufer ustma-ust yig'iladi." },
            { icon: "🎚️", title: "Tarif va rejalar", body: "Mijozda tarif maydoni bor, u oy o'rtasida ham almashadi." },
            { icon: "🧱", title: "Servis tuzilishi", body: "OrderService ichida repo, to'lov va xabar mijozi: hammasi konstruktordan." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: o'ramning ko'r joyi">
        <Callout type="senior" title="O'z-o'zini chaqirish o'ramni ko'rmaydi">
          <p>
            Har metodga log qo'shadigan o'ram yozdik. <code>placeAll</code> ichida <code>place</code> ikki marta chaqirilgan, log'da esa u yo'q:
          </p>
        </Callout>
        <CodeBlock lang="js" title="orders.mjs" highlight={[3, 7, 18]} code={`class Orders {
  place(id) { return \`#\${id} qabul qilindi\`; }
  placeAll(ids) { return ids.map((id) => this.place(id)); } // this — ichki obyekt
}

// Har metodni o'raydigan log: framework'lar ham shunga o'xshash qiladi
const logged = (target) => new Proxy(target, {
  get(obj, name) {
    return (...args) => {
      console.log("LOG", name);
      return obj[name](...args);
    };
  },
});

const orders = logged(new Orders());
orders.place(7);
orders.placeAll([8, 9]); // place() uchun log qani?`} output={`LOG place
LOG placeAll`} />
        <p>
          Ichki obyekt o'ralganini <strong>bilmaydi</strong>, uning <code>this</code> i o'zi. Bir oz oldin bu bizga foyda berdi (sanoq to'g'rilandi), bu yerda esa zarar. Spring'dagi mashhur
          savol ham shu: bitta klass ichidan chaqirilgan <code>@Transactional</code> metod tranzaksiya ochmaydi, chunki chaqiruv proxy orqali o'tmagan. Yechim: ichki metodni alohida obyektga
          ajratish.
        </p>
        <Callout type="senior" title="Yig'ish joyi bitta bo'lsin">
          <p>
            Kompozitsiya "kim kimdan iborat?" degan savolni kod bo'ylab sochib yuborishi mumkin. Uni bitta joyga to'plang: <code>main</code> yoki unga yaqin funksiya. Bu joy{" "}
            <strong>composition root</strong> deyiladi: qolgan kod tayyor qismlarni oladi, ularni o'zi yaratmaydi.
          </p>
        </Callout>
        <Callout type="senior" title="Tillar yordam beradi">
          <p>
            Uzatuvchi metodlarni qo'lda yozish zerikarli bo'lsa: Go'da embedding, Kotlin'da <code>by</code> kalit so'zi. Ikkalasi ham kompozitsiya, ko'rinishi esa merosga o'xshaydi. Go'da{" "}
            <Link href="/learn/2-7">chekda yo'qolgan yetkazish narxini</Link> eslang: ichki qism tashqisini bilmaydi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon qaysi biri?">
        <Compare
          head={["Vaziyat", "Tanlov", "Sababi"]}
          rows={[
            ["Bir-biridan mustaqil 2+ belgi", "Kompozitsiya", "Aks holda 2ⁿ klass"],
            ["Xulq ish vaqtida almashadi", "Kompozitsiya", "Obyekt klassi o'zgarmaydi"],
            ["Faqat kodni qayta ishlatish", "Funksiya yoki maydon", "Tur munosabati yo'q"],
            ["Log, cache, retry, auth", "O'ram", "Tartib va to'plam har joyda boshqa"],
            ["Xato klasslari oilasi", "Meros", "catch tur bo'yicha ishlaydi, daraxt sayoz"],
            ["Framework klassi talab qiladi", "Meros, yupqa qatlam", "Mantiq o'z klassingizda qolsin"],
            ["Tartib qat'iy, bir-ikki qadam farq", "Meros yoki funksiya parametr", "Template Method (2.7)"],
          ]}
        />
        <h3>Bir masala, besh dars</h3>
        <p>
          2.6–2.10 darslar bitta savolga javob berdi: <strong>kod o'zgarganda qayer sinadi?</strong> Inkapsulyatsiya qoidani ichkarida ushlaydi, abstraksiya tafsilotni kamaytiradi,
          polimorfizm variantlarni ajratadi, kompozitsiya ularni yig'adi. Meros esa eng kuchli va eng qimmat yelim: haqiqatan bitta narsa bo'lganda ishlating.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: qismni o'zi yaratadi"
          goodLabel="Yaxshi: tayyor qismni oladi"
          bad={<CodeBlock lang="ts" code={`
            class OrderService {
              #sms = new RealSms(API_KEY);
              // testda ham haqiqiy SMS ketadi
            }
          `} />}
          good={<CodeBlock lang="ts" code={`
            class OrderService {
              #sms: Sms;
              constructor(sms: Sms) {
                this.#sms = sms;
              }
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: ichkariga uzun yo'l"
          goodLabel="Yaxshi: qisqa savol"
          bad={<CodeBlock lang="ts" code={`
            // uchta klassning ichini bilamiz
            order.customer.tier.discount(sum);
          `} />}
          good={<CodeBlock lang="ts" code={`
            // buyurtma o'zi biladi
            order.discount(sum);
          `} />}
        />
        <ul>
          <li>Shubha bo'lsa, kompozitsiyadan boshlang: undan merosga o'tish oson, teskarisi qiyin.</li>
          <li>Avval ma'lumot bilan yechib ko'ring (qo'shimchalar ro'yxati), keyin funksiya, keyin klass.</li>
          <li>O'ramlar tartibini kodda bitta joyda yozing va uni test bilan himoyalang.</li>
          <li>Har o'ram bitta ish qilsin. "Log va retry" — ikkita o'ram.</li>
          <li>Konstruktor 6–7 ta qism so'rasa, klass juda ko'p ish qilyapti.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="O'ram qobiliyatni yashirib qo'ydi">
          <p>
            Status kodni log qilish uchun <code>http.ResponseWriter</code> o'raldi. Hamma testlar yashil, lekin jonli xabarlar (<code>/events</code>) ishlamay qoldi:
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[10, 21, 28]} code={`package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
)

type recorder struct {
	http.ResponseWriter // embedding: Header, Write, WriteHeader tayyor
	status              int
}

func (r *recorder) WriteHeader(code int) {
	r.status = code
	r.ResponseWriter.WriteHeader(code)
}

// stream javobni bo'lak-bo'lak yuboradi, buning uchun Flush kerak.
func stream(w http.ResponseWriter, _ *http.Request) {
	_, ok := w.(http.Flusher)
	fmt.Println("Flusher bor:", ok)
}

func main() {
	req := httptest.NewRequest("GET", "/events", nil)
	stream(httptest.NewRecorder(), req)
	stream(&recorder{ResponseWriter: httptest.NewRecorder()}, req)
}`} output={`Flusher bor: true
Flusher bor: false`} />
        <p>
          Haqiqiy <code>ResponseWriter</code> o'z interface'idan ko'proq narsani biladi: <code>Flush</code>, ulanishni egallash. O'ram esa faqat interface'dagi uch metodni uzatdi, qolgani jimgina
          yo'qoldi. Yechimi 2-mashqda: <code>Unwrap</code> metodi.
        </p>
        <Callout type="warning" title="Tartib tasodifiy">
          <p>
            <code>timeout</code> va <code>retry</code> joyi almashib qolgan, buni hech kim sezmagan: xizmat sog'lom paytda farqi yo'q. Faqat nosozlik kuni bilinadi. <strong>Yechim:</strong>{" "}
            nosoz xizmat bilan test yozing, darsdagi kabi.
          </p>
        </Callout>
        <Callout type="warning" title="Kompozitsiya niqobidagi meros">
          <p>
            O'ram otaning 25 ta metodini birma-bir uzatadi, faqat bittasini o'zgartiradi. Demak u haqiqatan "o'sha narsa" yoki interface juda keng. <strong>Yechim:</strong> avval interface'ni
            toraytiring, balki sizga uning ikkita metodi kerakdir.
          </p>
        </Callout>
        <Callout type="warning" title="Hamma narsani mayda qismga bo'lish">
          <p>
            Bitta narx hisobi uchun 9 ta strategiya, fabrika va konfiguratsiya. Kod moslashuvchan, lekin nima bo'layotganini tushunish uchun yarim kun kerak. <strong>Yechim:</strong> almashishi
            ma'lum bo'lgan joyni ajrating, qolgani oddiy funksiya bo'lib tursin.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "\"Composition over inheritance\" nimani anglatadi?", a: <p>Xulqni qayta ishlatish uchun avval obyektlarni bir-biriga joylashni ko'rib chiqish. Bog'lanish yumshoqroq bo'ladi: faqat ochiq metodlar ko'rinadi, qismni ish vaqtida almashtirish va mustaqil belgilarni erkin birlashtirish mumkin. Bu merosni taqiqlash emas.</p> },
            { q: "Meros qachon to'g'ri tanlov?", a: <p>"X — bu Y" doim rost, otaning hamma metodlari bola uchun ma'noli va ota barqaror bo'lsa. Amalda: xato klasslari, framework talab qilgan klasslar, bir-ikki qavatli yopiq oilalar.</p> },
            { q: "Decorator va Strategy farqi?", a: <p>Decorator obyektni o'sha interface bilan o'raydi va atrofida ish qo'shadi, ularni ustma-ust qo'yish mumkin. Strategy esa obyekt ichidagi bitta almashtiriladigan qaror: chegirma hisoblash usuli kabi. Birinchisi qobiqni, ikkinchisi yurakni o'zgartiradi.</p> },
            { q: "Retry va timeout qanday tartibda turishi kerak?", a: <p>Har urinishga alohida muddat kerak bo'lsa, retry tashqarida, timeout ichkarida. Odatda ustiga yana bitta umumiy timeout qo'yiladi, aks holda urinishlar yig'indisi xaridorni uzoq kuttiradi. Retry faqat idempotent amallar uchun.</p> },
            { q: "Nega Spring'da bitta klass ichidan chaqirilgan @Transactional ishlamaydi?", a: <p>Tranzaksiyani proxy, ya'ni o'ram ochadi. this.method() esa proxy'ni chetlab, to'g'ridan-to'g'ri obyektning o'ziga boradi. Metodni alohida bean'ga ajrataman yoki tranzaksiyani chaqiruvchi metodga ko'taraman.</p> },
            { q: "Merosdan kompozitsiyaga qanday o'tasiz?", a: <p>Testlar bilan boshlayman. Bolaga ota obyektini maydon qilib qo'shaman, super chaqiruvlarini shu maydonga yo'naltiraman, extends'ni olib tashlayman va faqat kerakli metodlarni uzataman. Ota turi kutilgan joylarga kichik interface kiritaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Buyurtmaga 5 ta mustaqil qo'shimcha bor. Har birikmaga klass yozilsa, nechta kerak?", options: ["5", "10", "32"], answer: 2, explain: "Har biri bor yoki yo'q: 2⁵ = 32, qo'shimchasiz oddiy buyurtma ham shuning ichida." },
            { q: "Xizmatning 1-chaqiruvi qotadi. Wrap(api, timeout 100 ms, retry 3) — timeout tashqarida. Nima bo'ladi?", options: ["2-urinish javob oladi", "100 ms da xato", "300 ms da xato"], answer: 1, explain: "Muddat hamma urinishlarga umumiy, birinchisi uni tugatdi." },
            { q: "Mijoz oddiydan \"oltin\"ga o'tdi. Qaysi dizayn qulay?", options: ["class GoldCustomer extends Customer", "Customer ichida tier maydoni"], answer: 1, explain: "Obyekt klassi o'zgarmaydi. Maydonni almashtirish yetadi, id va tarix joyida qoladi." },
            { q: "O'ralgan obyektning placeAll metodi ichida this.place chaqiriladi. O'ramdagi place ishlaydimi?", options: ["Ha", "Yo'q, this — ichki obyekt"], answer: 1, explain: "Ichki obyekt o'ram borligini bilmaydi. Merosda esa bola metodi chaqirilardi." },
            { q: "Qaysi holatda meros tabiiyroq?", options: ["HTTP mijozga log qo'shish", "OutOfStock va NotFound xatolari uchun umumiy tur", "Savatga sanagich qo'shish"], answer: 1, explain: "\"OutOfStock — bu AppError\" doim rost, catch ham shunga tayanadi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Oltin mijoz"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="ts" title="gold.ts" highlight={[1, 9, 16]} code={`type Tier = { name: string; discount: (sum: number) => number };

const regular: Tier = { name: "oddiy", discount: () => 0 };
const gold: Tier = { name: "oltin", discount: (sum) => Math.min(sum * 0.05, 50_000) };

class Customer {
  readonly id: number;
  #spent = 0;
  #tier = regular; // xulq — almashtiriladigan qism

  constructor(id: number) { this.id = id; }

  buy(sum: number): number {
    const pay = sum - this.#tier.discount(sum);
    this.#spent += pay;
    if (this.#spent >= 1_000_000) this.#tier = gold;
    return pay;
  }

  get tier(): string { return this.#tier.name; }
}

const ali = new Customer(1);
for (const sum of [420_000, 600_000, 200_000, 2_000_000]) console.log(ali.buy(sum), ali.tier);`} output={`420000 oddiy
600000 oltin
190000 oltin
1950000 oltin`} />
              <p>
                Ikkinchi xaridda jami 1 020 000 bo'ldi va daraja almashdi, chegirma esa keyingi xariddan boshlab ishladi. Obyekt o'sha, <code>id</code> va xaridlar yig'indisi saqlanib qoldi.
                Oxirgi qatorda 5% — 100 000 bo'lardi, lekin chegara 50 000.
              </p>
            </>
          }
        >
          <p>
            Mijoz jami 1 000 000 so'mlik xarid qilsa, "oltin" bo'ladi va <em>keyingi</em> xaridlaridan 5% chegirma oladi, ko'pi bilan 50 000. Bola klass yozmasdan, almashtiriladigan qism bilan
            yeching. Tekshirish uchun xaridlar: 420 000, 600 000, 200 000, 2 000 000.
          </p>
        </Exercise>
        <Exercise
          title="2. Hech narsani yo'qotmaydigan o'ram"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[15, 22, 30, 45]} code={`package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
)

type recorder struct {
	http.ResponseWriter
	status int
}

func (r *recorder) WriteHeader(code int) {
	if r.status == 0 {
		r.status = code
	}
	r.ResponseWriter.WriteHeader(code)
}

// Write: WriteHeader chaqirilmasa, net/http o'zi 200 yuboradi.
func (r *recorder) Write(b []byte) (int, error) {
	if r.status == 0 {
		r.status = http.StatusOK
	}
	return r.ResponseWriter.Write(b)
}

// Unwrap http.ResponseController'ga ichkaridagini ko'rsatadi.
func (r *recorder) Unwrap() http.ResponseWriter { return r.ResponseWriter }

func LogStatus(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		rec := &recorder{ResponseWriter: w}
		next.ServeHTTP(rec, r)
		fmt.Println(r.Method, r.URL.Path, rec.status)
	})
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/ok", func(w http.ResponseWriter, _ *http.Request) { fmt.Fprint(w, "salom") })
	mux.HandleFunc("/stream", func(w http.ResponseWriter, _ *http.Request) {
		fmt.Fprint(w, "1-bo'lak")
		fmt.Println("flush xatosi:", http.NewResponseController(w).Flush())
	})
	h := LogStatus(mux)
	for _, path := range []string{"/ok", "/yoq", "/stream"} {
		h.ServeHTTP(httptest.NewRecorder(), httptest.NewRequest("GET", path, nil))
	}
}`} output={`GET /ok 200
GET /yoq 404
flush xatosi: <nil>
GET /stream 200`} />
              <p>
                Birinchi qator ham tuzoq edi: handler <code>WriteHeader</code> ni chaqirmasa, status 0 bo'lib qolardi. <code>Unwrap</code> bo'lgach,{" "}
                <code>http.ResponseController</code> o'ramlar orqali ichkariga tushib, <code>Flush</code> ni topadi. Eski kod <code>w.(http.Flusher)</code> deb yozgan bo'lsa, unga bu yordam
                bermaydi, o'shani ham <code>ResponseController</code> ga o'tkazish kerak.
              </p>
            </>
          }
        >
          <p>
            Go'da <code>LogStatus(next http.Handler) http.Handler</code> yozing: metod, yo'l va javob statusini chiqarsin. Handler statusni o'zi yozmaganda ham to'g'ri (200) ko'rsatsin. Oqim
            bilan ishlaydigan handler <code>Flush</code> ni chaqira olsin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Meros — \"bu nima?\", kompozitsiya — \"bunda nimalar bor?\".",
            "Ikkinchi mustaqil belgi paydo bo'lganda meros 2ⁿ klassga olib boradi.",
            "Qism ish vaqtida almashadi, klass esa yo'q.",
            "O'ramlar tartibi natijani o'zgartiradi: uni test bilan mustahkamlang.",
            "Ichki obyekt o'ramni bilmaydi: goh himoya, goh tuzoq.",
            "O'ram interface'da yo'q qobiliyatlarni yashirishi mumkin.",
            "Meros sayoz, barqaror va \"bu — o'sha\" doim rost bo'lsa, to'g'ri tanlov.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-11">2.11 Statik va dinamik tiplash</Link>.</p>
      </Section>
    </>
  );
}
