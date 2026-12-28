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
import { EventBus } from "@/components/viz/2-4-event-bus";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.4",
  summary: "Hodisaga asoslangan dasturlash: \"to'landi\" deb e'lon qilish va kim eshitishini bilmaslik. Event bus, sinxron va asinxron obunachi, xato, tartib va yo'qolgan hodisalar.",
  level: "o'rta",
  minutes: 40,
  prerequisites: ["1-7", "2-3"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          <code>pay()</code> funksiyasi pul yechardi. Keyin undan chek yuborish so'raldi. Keyin bonus, ombor, hisobot, Telegram xabari. Endi to'lov fayli olti modulni import qiladi, SMS
          xizmati qotsa <strong>to'lov ham qotadi</strong> va bonus jamoasi har o'zgarishda to'lov kodiga tegadi.
        </p>
        <p>
          <strong>Hodisaga asoslangan</strong> (event-driven) usul yo'nalishni teskari qiladi: to'lov hech kimni chaqirmaydi, faqat <strong>"buyurtma to'landi"</strong> deb e'lon qiladi.
          Kimga kerak bo'lsa, o'zi eshitadi.
        </p>
        <Callout type="info">
          <p>
            Bu darsda hodisalar <strong>bitta dastur ichida</strong>. Serverlar orasidagi variantini (Kafka, RabbitMQ) alohida bo'limlarda ko'ramiz, lekin asosiy tushunchalar va tuzoqlar
            aynan shu yerda boshlanadi.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: maktab qo'ng'irog'i">
        <Callout type="analogy">
          <p>
            Qo'ng'iroq chalindi. O'quvchilar tanaffusga chiqadi, oshxona ovqat suzadi, navbatchi yo'lakka boradi. Qo'ng'iroq bu odamlarni <strong>tanimaydi</strong> va ularga buyruq
            bermaydi, faqat "dars tugadi" deydi. Yangi buffet ochilsa, qo'ng'iroqni qayta ulash kerak emas.
          </p>
          <p>
            Qo'ng'iroq — <strong>publisher</strong>, chalinishi — <strong>hodisa</strong>, eshitganlar — <strong>obunachilar</strong> (subscriber). Kamchiligi ham shu yerda: oshxona
            eshitmay qolsa, qo'ng'iroq buni bilmaydi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Hodisa — bo'lib o'tgan fakt</h3>
        <p>
          Nomi o'tgan zamonda: <code>OrderPaid</code>, <code>UserRegistered</code>. Uni rad etib bo'lmaydi, chunki u <strong>allaqachon sodir bo'lgan</strong>. <strong>Buyruq</strong> esa
          iltimos: <code>PayOrder</code>, <code>SendSms</code>. Unga "yo'q" deb javob berish mumkin.
        </p>
        <Compare
          head={["", "Buyruq (command)", "Hodisa (event)"]}
          rows={[
            ["Ma'nosi", "Shuni qil", "Shunday bo'ldi"],
            ["Qabul qiluvchi", "Aniq bitta", "Nol, bitta yoki ko'p"],
            ["Yuboruvchi", "Natijani kutadi", "Kim eshitishini bilmaydi"],
            ["Misol", "ReserveStock", "StockReserved"],
          ]}
        />
        <h3>2. Boshqaruv teskari</h3>
        <p>
          Protsedurali kodda siz keyingi qadamni chaqirasiz. Bu yerda funksiyangizni ro'yxatga qo'yasiz va u <strong>kerak paytda</strong> chaqiriladi. Bu <strong>inversion of control</strong>{" "}
          deyiladi. HTTP handler'ingiz ham shunday: uni siz emas, server chaqiradi.
        </p>
        <h3>3. Event bus</h3>
        <p>
          Yuboruvchi va obunachi orasidagi vositachi. Ichi juda oddiy: hodisa turi → funksiyalar ro'yxati. <code>Subscribe</code> qo'shadi, <code>Publish</code> hammasini chaqirib chiqadi.
        </p>
        <h3>4. Sinxron yoki asinxron</h3>
        <p>
          Hodisa degani "orqa fonda" degani <strong>emas</strong>. Oddiy bus obunachilarni navbat bilan, shu so'rovning o'zida chaqiradi. Orqa fonga o'tkazish — alohida qaror va uning
          o'z narxi bor.
        </p>
      </Section>

      <Section id="vizual" title="Obunachi sekin yoki buzuq bo'lsa-chi?">
        <p>To'lov o'tdi, <code>OrderPaid</code> yuborildi. To'rt obunachi bor. Uch xil bus'ni solishtiring va SMS xizmatini o'chirib ko'ring:</p>
        <EventBus />
        <FlowDiagram
          title="Kim kimni biladi?"
          height={300}
          interval={2500}
          nodes={[
            { id: "p", label: "To'lov", icon: "💳", x: 12, y: 52 },
            { id: "b", label: "Event bus", icon: "📣", x: 48, y: 52 },
            { id: "r", label: "Chek", icon: "🧾", x: 86, y: 18 },
            { id: "g", label: "Bonus", icon: "🎁", x: 86, y: 52 },
            { id: "s", label: "Hisobot (yangi)", icon: "📊", x: 86, y: 86 },
          ]}
          steps={[
            { from: "r", to: "b", label: "obuna", note: "Dastur boshlanganda har modul o'zini ro'yxatga qo'yadi." },
            { from: "p", to: "b", label: "OrderPaid", note: "To'lov faqat bus'ni biladi. Chek yoki bonus haqida unda bitta ham qator yo'q." },
            { from: "b", to: "r", label: "chaqiradi", note: "Bus ro'yxat bo'yicha yuradi." },
            { from: "b", to: "g", label: "chaqiradi", note: "Bonus chek borligini ham bilmaydi." },
            { from: "s", to: "b", label: "obuna", note: "Yarim yildan keyin hisobot qo'shildi. To'lov kodi o'zgarmadi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. O'sha chek, endi hodisa bilan</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[17, 38, 47, 51]} code={`package main

import (
	"context"
	"fmt"

	"shop/bus"
)

type Item struct {
	Name  string
	Price int
	Count int
}

// OrderPaid — bo'lib o'tgan fakt. Nomi o'tgan zamonda, ichi o'zgarmaydi.
type OrderPaid struct {
	OrderID int
	Items   []Item
	Total   int
}

func total(items []Item, code string) int {
	sum := 0
	for _, it := range items {
		sum += it.Price * it.Count
	}
	if code == "SALE50" && sum >= 100_000 {
		sum -= 50_000
	}
	return sum
}

// pay faqat o'z ishini biladi: kim tinglayotganidan bexabar.
func pay(ctx context.Context, b *bus.Bus, id int, items []Item, code string) error {
	sum := total(items, code)
	fmt.Println("to'landi:", sum)
	return bus.Publish(ctx, b, OrderPaid{id, items, sum})
}

func main() {
	b := bus.New()
	bus.Subscribe(b, "chek", func(_ context.Context, e OrderPaid) error {
		fmt.Printf("  chek #%d: %d tovar turi, %d so'm\\n", e.OrderID, len(e.Items), e.Total)
		return nil
	})
	bus.Subscribe(b, "bonus", func(_ context.Context, e OrderPaid) error {
		fmt.Println("  bonus:", e.Total/10_000, "ball")
		return nil
	})
	bus.Subscribe(b, "ombor", func(_ context.Context, e OrderPaid) error {
		for _, it := range e.Items {
			fmt.Printf("  ombor: %s -%d\\n", it.Name, it.Count)
		}
		return nil
	})

	items := []Item{{"Klaviatura", 350_000, 1}, {"Gilamcha", 60_000, 2}}
	if err := pay(context.Background(), b, 7, items, "SALE50"); err != nil {
		fmt.Println("xato:", err)
	}
}`} output={`to'landi: 420000
  chek #7: 2 tovar turi, 420000 so'm
  bonus: 42 ball
  ombor: Klaviatura -1
  ombor: Gilamcha -2`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="shop.ts" highlight={[6, 10]} code={`import { EventEmitter } from "node:events";

type OrderPaid = Readonly<{ orderId: number; total: number }>;
const events = new EventEmitter<{ orderPaid: [OrderPaid] }>();

events.on("orderPaid", (e) => console.log("chek:", e.total));
events.on("orderPaid", (e) => console.log("bonus:", Math.floor(e.total / 10_000)));

function pay(orderId: number, total: number) {
  events.emit("orderPaid", { orderId, total });
  console.log("javob ketdi"); // obunachilardan keyin!
}

pay(7, 420_000);`} output={`chek: 420000
bonus: 42
javob ketdi`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="shop.py" highlight={[15, 23, 28]} code={`from collections import defaultdict
from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class OrderPaid:
    order_id: int
    total: int


handlers: dict[type, list[Callable]] = defaultdict(list)


def on(event_type: type):
    def register(fn: Callable) -> Callable:
        handlers[event_type].append(fn)
        return fn

    return register


def publish(event: object) -> None:
    for fn in handlers[type(event)]:
        fn(event)


@on(OrderPaid)
def send_receipt(e: OrderPaid) -> None:
    print("chek:", e.total)


@on(OrderPaid)
def add_bonus(e: OrderPaid) -> None:
    print("bonus:", e.total // 10_000)


publish(OrderPaid(order_id=7, total=420_000))`} output={`chek: 420000
bonus: 42`} /> },
          ]}
        />
        <p>
          TypeScript natijasiga qarang: "javob ketdi" <strong>oxirida</strong> chiqdi. Node'ning <code>EventEmitter</code> i nomiga qaramay sinxron, <code>emit</code> hamma obunachi tugaguncha
          kutadi.
        </p>

        <h3>2. Bus'ning ichi</h3>
        <CodeTabs
          tabs={[
            { label: "bus.go", content: <CodeBlock lang="go" title="bus/bus.go" highlight={[22, 28, 40, 49]} code={`// Package bus — bitta process ichidagi hodisalar shinasi.
package bus

import (
	"context"
	"errors"
	"fmt"
	"reflect"
	"sync"
)

type Handler[E any] func(ctx context.Context, event E) error

type Bus struct {
	mu   sync.RWMutex
	subs map[reflect.Type][]any
}

func New() *Bus { return &Bus{subs: map[reflect.Type][]any{}} }

// Subscribe — "shu turdagi hodisa bo'lsa, meni chaqir".
func Subscribe[E any](b *Bus, name string, h Handler[E]) {
	b.mu.Lock()
	defer b.mu.Unlock()
	t := reflect.TypeFor[E]()
	b.subs[t] = append(b.subs[t], Handler[E](func(ctx context.Context, e E) (err error) {
		defer func() {
			if r := recover(); r != nil {
				err = fmt.Errorf("%s: panic: %v", name, r)
			}
		}()
		if err := h(ctx, e); err != nil {
			return fmt.Errorf("%s: %w", name, err)
		}
		return nil
	}))
}

// Publish — hammani navbat bilan chaqiradi. Bittasining xatosi qolganini to'xtatmaydi.
func Publish[E any](ctx context.Context, b *Bus, event E) error {
	b.mu.RLock()
	list := b.subs[reflect.TypeFor[E]()]
	b.mu.RUnlock()

	var errs []error
	for _, h := range list {
		errs = append(errs, h.(Handler[E])(ctx, event))
	}
	return errors.Join(errs...)
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="bus/bus_test.go" highlight={[16, 17, 29]} code={`package bus

import (
	"context"
	"errors"
	"slices"
	"testing"
)

type paid struct{ ID int }

func TestOneFailureDoesNotStopOthers(t *testing.T) {
	b := New()
	var got []string
	Subscribe(b, "chek", func(context.Context, paid) error { got = append(got, "chek"); return nil })
	Subscribe(b, "sms", func(context.Context, paid) error { return errors.New("xizmat o'chiq") })
	Subscribe(b, "xato", func(context.Context, paid) error { panic("nil map") })
	Subscribe(b, "bonus", func(context.Context, paid) error { got = append(got, "bonus"); return nil })

	err := Publish(t.Context(), b, paid{7})
	if !slices.Equal(got, []string{"chek", "bonus"}) {
		t.Errorf("chaqirilganlar: %v", got)
	}
	if want := "sms: xizmat o'chiq\\nxato: panic: nil map"; err == nil || err.Error() != want {
		t.Errorf("xato = %v", err)
	}
}

func TestAsyncCloseDrainsQueue(t *testing.T) {
	n := 0
	enqueue, stop := Async(10, func(context.Context, paid) error { n++; return nil })
	for i := range 5 {
		if err := enqueue(t.Context(), paid{i}); err != nil {
			t.Fatal(err)
		}
	}
	stop()
	if n != 5 {
		t.Errorf("bajarildi %d, kutilgan 5", n)
	}
	if err := enqueue(t.Context(), paid{6}); !errors.Is(err, ErrClosed) {
		t.Errorf("ErrClosed kutilgan edi: %v", err)
	}
}`} output={`--- PASS: TestOneFailureDoesNotStopOthers
--- PASS: TestAsyncCloseDrainsQueue`} /> },
          ]}
        />
        <p>
          Kalit — hodisaning <strong>turi</strong>, matnli nom emas: <code>"order_payed"</code> kabi imlo xatosi kompilyatsiyadan o'tmaydi. Obunachi <code>panic</code> qilsa ham, u oddiy
          xatoga aylanadi va qolganlar ishlayveradi.
        </p>

        <h3>3. Real loyiha: sekin obunachini ajratish</h3>
        <CodeBlock lang="go" title="bus/async.go" highlight={[17, 28, 43, 53]} code={`package bus

import (
	"context"
	"errors"
	"log"
	"sync"
)

var (
	ErrFull   = errors.New("navbat to'la")
	ErrClosed = errors.New("navbat yopilgan")
)

// Async — sekin obunachini alohida goroutine'ga o'tkazadi.
// close navbatdagi hamma ish tugashini kutadi.
func Async[E any](size int, h Handler[E]) (enqueue Handler[E], closeFn func()) {
	var (
		mu     sync.RWMutex
		closed bool
		queue  = make(chan E, size)
		done   = make(chan struct{})
	)
	go func() {
		defer close(done)
		for e := range queue {
			// so'rov tugagan bo'lishi mumkin, shuning uchun yangi context
			if err := h(context.Background(), e); err != nil {
				log.Println("hodisa bajarilmadi:", err)
			}
		}
	}()
	enqueue = func(_ context.Context, e E) error {
		mu.RLock()
		defer mu.RUnlock()
		if closed {
			return ErrClosed
		}
		select {
		case queue <- e:
			return nil
		default:
			return ErrFull // cheksiz yig'ilmaydi
		}
	}
	closeFn = func() {
		mu.Lock()
		if !closed {
			closed = true
			close(queue)
		}
		mu.Unlock()
		<-done
	}
	return enqueue, closeFn
}`} />
        <p>
          Uchta qaror bor. Navbat <strong>cheklangan</strong>: to'lsa, xato qaytadi. Context yangi, chunki so'rovniki javob ketishi bilan bekor bo'ladi. <code>close</code> esa navbat
          bo'shashini kutadi. Oxirgisini unutsangiz, nima bo'ladi?
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[26, 27]} code={`package main

import (
	"context"
	"fmt"
	"os"
	"sync/atomic"
	"time"

	"shop/bus"
)

func main() {
	graceful := len(os.Args) > 1
	var sent atomic.Int64
	enqueue, stop := bus.Async(100, func(context.Context, int) error {
		time.Sleep(10 * time.Millisecond) // SMS yuborish
		sent.Add(1)
		return nil
	})
	for i := range 100 {
		enqueue(context.Background(), i)
	}

	time.Sleep(200 * time.Millisecond) // deploy boshlandi
	if graceful {
		stop()
	}
	fmt.Println("yuborildi:", sent.Load(), "yo'qoldi:", 100-sent.Load())
}`} output={`# stop() chaqirilmadi
yuborildi: 19 yo'qoldi: 81

# stop() bilan
yuborildi: 100 yo'qoldi: 0`} />
        <p>
          Bu faqat <strong>tartibli</strong> to'xtashdan himoya. Server birdan o'chsa, xotiradagi navbat baribir yo'qoladi. Yo'qolishi mumkin bo'lmagan ish bazaga yoki broker'ga yozilsin:{" "}
          <Link href="/learn/1-7">outbox</Link> shu uchun.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Har yangi obunachi to'lovni sekinlashtiradimi?</h3>
        <p>Har obunachi 50 ms ishlaydi (tashqi xizmatga so'rov o'rnida). <code>Publish</code> qancha vaqt oldi:</p>
        <LineChart
          title="Publish vaqti"
          source="O'z o'lchovimiz: Go 1.26, i5-12400, darsdagi bus, 5 marta o'lchov medianasi. Asinxron variantda faqat navbatga qo'yish vaqti."
          unit="ms"
          xLabel="Obunachilar soni"
          x={[1, 2, 3, 5, 8]}
          series={[
            { name: "Sinxron", values: [50, 100, 150, 251, 401] },
            { name: "Asinxron", values: [0, 0, 0, 0, 0] },
          ]}
        />
        <p>
          Sinxron bus'da kod ajralgan, <strong>vaqt</strong> esa ajralmagan. Buni jamoa odatda sakkizinchi obunachidan keyin sezadi, chunki to'lov kodida hech narsa o'zgarmagan.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: yo'qolgan bonuslar (namunaviy)">
          <p>
            Do'kon to'lovdan keyingi ishlarni xotiradagi asinxron bus'ga o'tkazdi. Javob 600 ms dan 90 ms ga tushdi, hamma xursand. Ikki haftadan keyin mijozlar yozdi: bonus{" "}
            <strong>ba'zan</strong> yozilmayapti. Loglarda xato yo'q.
          </p>
          <p>
            <strong>Sabab:</strong> kuniga 5–6 marta deploy. Har safar xotiradagi navbat, o'rtacha bir necha o'nlab hodisa, izsiz o'chgan. Xato yo'q edi, chunki kod umuman ishlamagan.
          </p>
          <p>
            <strong>Yechim:</strong> obunachilar ikkiga bo'lindi. Yo'qolsa bo'ladiganlar (statistika, keshni yangilash) xotirada qoldi va to'xtashda navbat kutiladi. Bonus va chek esa to'lov
            bilan <strong>bitta tranzaksiyada</strong> outbox jadvaliga yoziladi. Har kuni "to'langan buyurtma soni = bonus yozuvi soni" solishtiriladi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🔔", title: "Asosiy ishdan keyingi ishlar", body: "Ro'yxatdan o'tdi → xat, tahlil, CRM." },
            { icon: "🪝", title: "Webhook", body: "To'lov tizimi sizga hodisa yuboradi: xuddi shu g'oya, HTTP orqali." },
            { icon: "🖥️", title: "Event loop", body: "Node va brauzer: \"soket tayyor\", \"tugma bosildi\" ham hodisa." },
            { icon: "🔌", title: "Plagin tizimlari", body: "WordPress hook'lari: yadro o'zgarmasdan yangi xulq qo'shiladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: ajralishning narxi">
        <Callout type="senior" title="Oqim ko'rinmaydi">
          <p>
            Protsedurali kodda buyurtma yo'lini yuqoridan pastga o'qiysiz. Bu yerda <code>Publish(OrderPaid)</code> dan keyin nima bo'lishini bilish uchun butun loyihadan obunachilarni
            qidirasiz. Yordam: obunalarni <strong>bitta joyda</strong> ulang va har hodisaga ID berib, uni log'da olib yuring.
          </p>
        </Callout>
        <Callout type="senior" title="Tranzaksiya chegarasi">
          <p>
            Hodisani commit'dan <strong>oldin</strong> yuborsangiz, tranzaksiya bekor bo'lib, chek allaqachon ketgan bo'lishi mumkin. <strong>Keyin</strong> yuborsangiz, ikkisining orasida
            server o'chib, hodisa yo'qoladi. Xotiradagi bus bu ikkilanishni hal qilolmaydi.
          </p>
        </Callout>
        <Callout type="senior" title="Hodisa ichida nima bo'lsin?">
          <p>
            Faqat ID (<code>{"{ orderId: 7 }"}</code>) — ixcham, lekin obunachi bazaga boradi va u yerda <strong>yangiroq</strong> holatni ko'rishi mumkin. To'liq ma'lumot — mustaqil, lekin
            shakli shartnomaga aylanadi va uni o'zgartirish qiyinlashadi. Odatda o'rtasi olinadi: ID va o'sha paytdagi muhim qiymatlar.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="To'g'ridan-to'g'ri chaqiruvmi, hodisami?">
        <Compare
          head={["Mezon", "Oddiy chaqiruv", "Hodisa"]}
          rows={[
            ["Natija kerakmi", "Ha, darhol qaytadi", "Yo'q"],
            ["Yangi reaksiya qo'shish", "Asosiy kod o'zgaradi", "Faqat yangi obunachi"],
            ["Kodni kuzatish", "Oson", "Qidirish kerak"],
            ["Xato", "Chaqiruvchi biladi", "Alohida siyosat kerak"],
            ["Tartib", "Yozilganidek", "Kafolat bermang va kutmang"],
          ]}
        />
        <Compare
          head={["Vaziyat", "Tanlov"]}
          rows={[
            ["Ombor band bo'lmasa, to'lov ham bo'lmasin", "Chaqiruv: bu shart, reaksiya emas"],
            ["To'lovdan keyin chek, bonus, statistika", "Hodisa"],
            ["Bitta joyda bitta reaksiya, ko'payishi kutilmaydi", "Chaqiruv, bus ortiqcha"],
            ["Boshqa servis ham bilishi kerak", "Broker orqali hodisa"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: hodisa niqobidagi buyruq"
          goodLabel="Yaxshi: fakt"
          bad={<CodeBlock lang="ts" code={`
            // yuboruvchi SMS haqida biladi
            events.emit("sendPaymentSms", {
              phone, text: "To'lov o'tdi",
            });
          `} />}
          good={<CodeBlock lang="ts" code={`
            // SMS moduli matnni o'zi tuzadi
            events.emit("orderPaid", {
              orderId: 7, total: 420_000,
            });
          `} />}
        />
        <DoDont
          badLabel="Yomon: javobni hodisadan kutish"
          goodLabel="Yaxshi: javob kerakmi — chaqiring"
          bad={<CodeBlock lang="ts" code={`
            events.emit("checkStock", { id });
            events.once("stockChecked", (ok) => {
              // kimning javobi? qachon keladi?
            });
          `} />}
          good={<CodeBlock lang="ts" code={`
            const ok = await stock.reserve(id, 1);
            if (!ok) return soldOut();
          `} />}
        />
        <ul>
          <li>Hodisaga ID va vaqt qo'shing: takrorni topish va kuzatish shularsiz qiyin.</li>
          <li>Obunachi bir hodisani ikki marta olishga tayyor bo'lsin.</li>
          <li>Obunachilar bir-birining tartibiga tayanmasin. Tartib kerak bo'lsa, bu bitta jarayon.</li>
          <li>Navbat uzunligi, eng eski hodisa yoshi va xatolar sonini kuzating.</li>
          <li>Hodisalar ro'yxatini hujjatlang: nomi, maydonlari, kim yuboradi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Node: obunachi xatosi yuboruvchini yiqitadi">
          <p>SMS moduli xato berdi. Bonus yozilmadi, to'lov kodi esa "xato" deb javob qaytaradi, garchi pul yechilgan:</p>
        </Callout>
        <CodeBlock lang="js" title="throw.mjs" highlight={[6, 8, 12]} code={`import { EventEmitter } from "node:events";
const events = new EventEmitter();

events.on("orderPaid", () => console.log("chek yuborildi"));
events.on("orderPaid", () => {
  throw new Error("SMS xizmati o'chiq");
});
events.on("orderPaid", () => console.log("bonus yozildi"));

try {
  events.emit("orderPaid");
} catch (e) {
  console.log("to'lov kodi yiqildi:", e.message);
}`} output={`chek yuborildi
to'lov kodi yiqildi: SMS xizmati o'chiq`} />
        <p>
          <code>async</code> obunachi bilan ahvol yomonroq: <code>try/catch</code> uni <strong>ushlamaydi</strong>, ushlanmagan rejection esa butun Node process'ini to'xtatdi. Yechim: har
          obunachining ichida o'z <code>try/catch</code> i yoki shu ishni qiladigan o'ram.
        </p>
        <Callout type="warning" title="Obunadan chiqish unutilgan">
          <p>Obuna so'rov ichida qilinsa, ro'yxat har so'rovda o'sadi va hech qachon bo'shamaydi:</p>
        </Callout>
        <CodeBlock lang="js" title="leak.mjs" highlight={[6]} code={`import { EventEmitter } from "node:events";
const events = new EventEmitter();

function handleRequest(id) {
  // har so'rov yangi obunachi qo'shadi, hech kim olib tashlamaydi
  events.on("priceChanged", () => id);
}

for (let i = 0; i < 1000; i++) handleRequest(i);
console.log("obunachilar:", events.listenerCount("priceChanged"));`} output={`obunachilar: 1000
MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 priceChanged listeners added`} />
        <p>
          Bu xotira oqishi va har hodisa sekinlashadi. Ogohlantirishni <code>setMaxListeners</code> bilan o'chirmang, sababini toping. Obuna — dastur boshida bir marta, vaqtinchalik bo'lsa{" "}
          <code>off</code> bilan juft.
        </p>
        <Callout type="warning" title="Hodisalar halqasi">
          <p>
            <code>PriceChanged</code> → kesh yangilanadi → <code>CacheUpdated</code> → narx qayta hisoblanadi → <code>PriceChanged</code>… <strong>Yechim:</strong> hodisa faqat haqiqiy
            o'zgarishda chiqsin, zanjir uzunligini log'dagi ID orqali kuzating.
          </p>
        </Callout>
        <Callout type="warning" title="Hamma narsani hodisaga aylantirish">
          <p>
            Ikki modul, bitta reaksiya va o'rtada bus: kodni o'qish qiyinlashdi, foyda esa yo'q. <strong>Yechim:</strong> uchinchi mustaqil reaksiya paydo bo'lganda o'ting.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Event-driven dasturlash nima?", a: <p>Dastur oqimini hodisalar belgilaydi: komponent bo'lib o'tgan faktni e'lon qiladi, obuna bo'lganlar unga javoban ishlaydi. Yuboruvchi qabul qiluvchilarni bilmaydi, shuning uchun yangi reaksiya qo'shganda u o'zgarmaydi.</p> },
            { q: "Hodisa va buyruq farqi?", a: <p>Buyruq — aniq bir qabul qiluvchiga iltimos, uni rad etish mumkin va natijasi muhim. Hodisa — bo'lib o'tgan fakt, qabul qiluvchilar nol yoki ko'p bo'lishi mumkin va yuboruvchi ularga bog'liq emas.</p> },
            { q: "Event bus asinxronmi?", a: <p>Shart emas. Node'ning EventEmitter'i va oddiy bus obunachilarni ketma-ket, shu oqimda chaqiradi, yuboruvchi kutadi. Asinxronlik alohida qo'shiladi, shunda navbat chegarasi, xato va to'xtashdagi yo'qolishni hal qilish kerak.</p> },
            { q: "Xotiradagi bus qachon yetmaydi?", a: <p>Hodisa yo'qolishi mumkin bo'lmasa yoki boshqa servis ham olishi kerak bo'lsa. Process o'chsa, navbat ketadi. Unda hodisani tranzaksiya ichida outbox'ga yozib, broker orqali yetkazaman.</p> },
            { q: "Obunachi nega idempotent bo'lishi kerak?", a: <p>Ishonchli yetkazishda javob yo'qolsa, hodisa qayta yuboriladi, demak ikki marta kelishi mumkin. Hodisa ID'sini saqlab, takrorini o'tkazib yuboraman, bazada bu noyob kalit bilan kafolatlanadi.</p> },
            { q: "Bu usulning kamchiliklari?", a: <p>Oqimni kodda kuzatish qiyin, xato va tartib uchun alohida siyosat kerak, natija kechroq mos holatga keladi. Ikki modul orasidagi oddiy bog'lanish uchun bu ortiqcha murakkablik.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Qaysi nom hodisa?", options: ["SendReceipt", "OrderPaid", "CheckStock"], answer: 1, explain: "Bo'lib o'tgan fakt, o'tgan zamonda. Qolgan ikkitasi — iltimos, ya'ni buyruq." },
            { q: "Node'da emit() chaqirildi, obunachi 200 ms sinxron ishlaydi. emit dan keyingi qator qachon ishlaydi?", options: ["Darhol", "200 ms dan keyin", "Keyingi tick'da"], answer: 1, explain: "EventEmitter sinxron: hamma obunachi tugashini kutadi." },
            { q: "Xotiradagi navbatda 81 ta hodisa bor, process to'xtatildi, navbat kutilmadi. Nima bo'ladi?", options: ["Keyingi startda davom etadi", "Yo'qoladi", "Boshqa server oladi"], answer: 1, explain: "Xotira process bilan ketadi. Tartibli to'xtash yoki doimiy saqlash kerak." },
            { q: "Tovar band bo'lmasa, to'lov bo'lmasligi shart. Ombor bilan qanday gaplashamiz?", options: ["Hodisa bilan", "To'g'ridan-to'g'ri chaqiruv bilan"], answer: 1, explain: "Natija darhol kerak va u keyingi qadamni hal qiladi. Bu reaksiya emas, shart." },
            { q: "Bir hodisa ikki marta keldi va mijoz 42 o'rniga 84 ball oldi. Yechim?", options: ["Bus'ni almashtirish", "Hodisa ID'sini eslab, takrorini o'tkazib yuborish", "Obunachini sinxron qilish"], answer: 1, explain: "Takror yetkazish normal holat, obunachi unga tayyor bo'lsin." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Hisobot moduli"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[21, 27]} code={`package main

import (
	"context"
	"fmt"

	"shop/bus"
)

type OrderPaid struct{ OrderID, Total int }
type OrderCancelled struct {
	OrderID int
	Reason  string
}

type Report struct {
	Paid, Cancelled, Revenue int
}

// Listen — hisobot moduli o'zini o'zi ulaydi. To'lov kodi o'zgarmaydi.
func (r *Report) Listen(b *bus.Bus) {
	bus.Subscribe(b, "hisobot", func(_ context.Context, e OrderPaid) error {
		r.Paid++
		r.Revenue += e.Total
		return nil
	})
	bus.Subscribe(b, "hisobot", func(_ context.Context, e OrderCancelled) error {
		r.Cancelled++
		return nil
	})
}

func main() {
	b, r := bus.New(), &Report{}
	r.Listen(b)

	ctx := context.Background()
	bus.Publish(ctx, b, OrderPaid{7, 420_000})
	bus.Publish(ctx, b, OrderPaid{8, 60_000})
	bus.Publish(ctx, b, OrderCancelled{8, "fikridan qaytdi"})
	fmt.Printf("%+v\\n", *r)
}`} output={`{Paid:2 Cancelled:1 Revenue:480000}`} />
              <p>
                Modul o'zini o'zi ulaydi, to'lov faylida bitta qator ham o'zgarmadi. E'tibor bering: bekor qilingan buyurtma puli <code>Revenue</code> dan ayirilmadi, chunki hodisada summa yo'q.
                Hodisa ichiga nima qo'yish — jiddiy qaror. Parallel <code>Publish</code> bo'lsa, <code>Report</code> ga qulf ham kerak.
              </p>
            </>
          }
        >
          <p>
            Yuqoridagi <code>bus</code> paketidan foydalanib, <code>Report</code> yozing: u to'langan va bekor qilingan buyurtmalar sonini hamda tushumni hisoblasin. Yangi{" "}
            <code>OrderCancelled</code> hodisasini qo'shing, to'lov kodiga tegmang.
          </p>
        </Exercise>
        <Exercise
          title="2. Takror hodisa"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[28, 31]} code={`package main

import (
	"fmt"
	"sync"
)

type OrderPaid struct {
	EventID string
	Client  string
	Total   int
}

type Bonus struct {
	mu     sync.Mutex
	seen   map[string]bool
	points map[string]int
}

func NewBonus() *Bonus {
	return &Bonus{seen: map[string]bool{}, points: map[string]int{}}
}

// Handle bir hodisani necha marta olmasin, ball bir marta yoziladi.
func (b *Bonus) Handle(e OrderPaid) {
	b.mu.Lock()
	defer b.mu.Unlock()
	if b.seen[e.EventID] {
		return
	}
	b.seen[e.EventID] = true
	b.points[e.Client] += e.Total / 10_000
}

func main() {
	b := NewBonus()
	first := OrderPaid{"ev-1", "Ali", 420_000}
	b.Handle(first)
	b.Handle(first) // qayta yetkazildi
	b.Handle(OrderPaid{"ev-2", "Ali", 60_000})
	fmt.Println("Ali:", b.points["Ali"])
}`} output={`Ali: 48`} />
              <p>
                42 + 6 = 48, takror hisobga kirmadi. Tekshirish va yozish bitta qulf ichida. Real tizimda <code>seen</code> xotirada bo'lmaydi: restart'da o'chadi va cheksiz o'sadi. Uning o'rniga
                bazada <code>event_id</code> ga noyob indeks qo'yiladi va ball bilan <strong>bitta tranzaksiyada</strong> yoziladi.
              </p>
            </>
          }
        >
          <p>
            Bonus obunachisi bir hodisani ikki marta olishi mumkin. Uni shunday yozingki, <code>ev-1</code> (420 000) ikki marta va <code>ev-2</code> (60 000) bir marta kelsa, Alida aynan 48 ball
            bo'lsin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Hodisa — bo'lib o'tgan fakt, buyruq — iltimos. Nomi buni ko'rsatsin.",
            "Yuboruvchi obunachilarni bilmaydi: yangi reaksiya eski kodni o'zgartirmaydi.",
            "Hodisa o'zi asinxron emas: sinxron bus'da yuboruvchi hammani kutadi.",
            "Bitta obunachining xatosi qolganini to'xtatmasin, uni alohida ushlang.",
            "Xotiradagi navbat process bilan yo'qoladi: muhim ish outbox yoki broker'da.",
            "Obunachi takror hodisaga tayyor bo'lsin.",
            "Natija darhol kerak bo'lsa, hodisa emas, oddiy chaqiruv.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-5">2.5 Deklarativ dasturlash</Link>.</p>
      </Section>
    </>
  );
}
