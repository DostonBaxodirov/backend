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
import { ErrorPath } from "@/components/viz/2-13-path";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.13",
  summary: "Xatoni yuqoriga yetkazishning ikki yo'li: exception va oddiy qiymat. Xato turlari, tozalash, o'rash, bitta joyda log va javob, qayta urinish hamda eng xavfli holat: yutilgan xato.",
  level: "o'rta",
  minutes: 50,
  prerequisites: ["2-1", "2-7"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Darsliklarda kod doim ishlaydi. Real serverda esa karta rad etiladi, tarmoq uziladi, disk to'ladi, bank jim qoladi. Bular <strong>kutilmagan hodisa emas</strong>, har kuni bo'ladigan
          oddiy ish. Dasturning sifati ko'pincha aynan shu yo'llarda bilinadi.
        </p>
        <p>
          Xato odatda <strong>pastda</strong> tug'iladi: to'lov mijozida, bazada. Nima qilish kerakligini esa <strong>yuqori</strong> biladi: xaridorga nima deyish, tovarni bo'shatish, navbatchini
          uyg'otish. Bu dars shu ikki nuqta orasidagi yo'l haqida.
        </p>
        <Callout type="info">
          <p>
            Yo'l ikki xil. <strong>Exception</strong> (istisno): xato "otiladi" va uni ushlaydigan joygacha o'zi uchib boradi. <strong>Qiymat</strong>: xato oddiy natijadek qaytariladi va har
            qavat uni qo'lda uzatadi. Python, Java, C#, JavaScript, PHP birinchi yo'lda, Go va Rust ikkinchisida.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: yong'in signali va topshiriq qog'ozi">
        <Callout type="analogy">
          <p>
            Zavodda muammo chiqdi. Birinchi usul — <strong>signal tugmasi</strong>. Bosildi, hamma ishini tashladi, ovoz to'g'ri navbatchiga yetdi. Oradagi ustalar hech narsa qilmadi. Tez, lekin
            ularning dastgohi yoqilgancha qolgan bo'lishi mumkin.
          </p>
          <p>
            Ikkinchi usul — <strong>qog'oz</strong>. Ishchi muammoni yozib ustaga berdi, usta o'z izohini qo'shib boshliqqa uzatdi. Sekinroq, ortiqcha harakat ko'p, lekin har kim nima
            bo'lganini biladi va qog'ozda butun yo'l yozilgan.
          </p>
          <p>
            Signal — <strong>exception</strong>, qog'oz — <strong>qiymat</strong>. Ikkalasida ham eng yomoni bir xil: kimdir tugmani o'chirib qo'ygan yoki qog'ozni cho'ntagiga solib ketgan.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Avval: bu qanaqa xato?</h3>
        <Compare
          head={["Turi", "Misol", "Nima qilinadi", "Javob"]}
          rows={[
            ["Kutilgan (qoida)", "Tovar tugadi, karta rad etildi", "Xaridorga aniq aytiladi", "4xx, INFO"],
            ["Muhit", "Baza yoki bank javob bermadi", "Qayta urinish, muddat, navbatchi", "5xx, ERROR"],
            ["Dasturchi xatosi", "Yo'q indeks, nil, noto'g'ri tur", "So'rovni to'xtatish, kodni tuzatish", "500, ERROR"],
          ]}
        />
        <p>
          Uchalasini bir xil ko'rish — ko'p muammoning ildizi. "Karta rad etildi" uchun navbatchini uyg'otish ham, bizning xatomizni "karta rad etildi" deb ko'rsatish ham noto'g'ri.
        </p>
        <h3>2. Exception qanday uchadi?</h3>
        <p>
          <code>raise</code> yoki <code>throw</code> bajarilishi bilan funksiya to'xtaydi. Til <Link href="/learn/2-1">chaqiruvlar stekidan</Link> pastdan yuqoriga yurib, mos{" "}
          <code>except</code> yoki <code>catch</code> ni qidiradi. Bu <strong>stack unwinding</strong>. Yo'lda <code>finally</code> bloklari bajariladi. Hech kim ushlamasa, dastur yoki so'rov
          to'xtaydi.
        </p>
        <h3>3. Qiymat qanday yuradi?</h3>
        <p>
          Funksiya ikki narsa qaytaradi: natija va xato. Chaqiruvchi tekshiradi va uchtadan birini tanlaydi: <strong>hal qilish</strong>, <strong>ma'no qo'shib uzatish</strong> yoki
          to'xtash. Go'da bu <code>if err != nil</code>, Rust'da <Link href="/learn/1-17"><code>?</code> belgisi</Link>.
        </p>
        <h3>4. Qaysi uslub bo'lmasin, to'rt qoida</h3>
        <ul>
          <li><strong>Ma'no qo'shing.</strong> "timeout" emas, "buyurtma 7: to'lov: bank: timeout".</li>
          <li><strong>O'zingizdan keyin tozalang.</strong> Band qilingan tovar, ochiq fayl, qulf xatoda ham bo'shatilsin.</li>
          <li><strong>Bir marta hal qiling.</strong> Yo log yozing, yo uzating. Ikkalasi emas.</li>
          <li><strong>Yutib yubormang.</strong> Bilmagan xatoni bilgandek ko'rsatmang.</li>
        </ul>
      </Section>

      <Section id="vizual" title="Xatoning yo'li">
        <p>
          Bir xil buyurtma kodi ikki tilda yozildi va har qavat nima qilganini o'zi yozib chiqardi. Avval ikki uslubni solishtiring. Keyin <strong>"charge xatoni yutsin"</strong> ni belgilab,
          javob kodiga qarang.
        </p>
        <ErrorPath />
        <p>Xato yuqoriga yetgach, u uch xil o'quvchiga uch xil ko'rinishda boradi:</p>
        <FlowDiagram
          title="Bitta xato, uch o'quvchi"
          height={300}
          interval={2600}
          nodes={[
            { id: "e", label: "Xato", icon: "💥", x: 12, y: 52 },
            { id: "b", label: "Chegara", icon: "🛂", x: 48, y: 52 },
            { id: "u", label: "Xaridor", icon: "🙂", x: 86, y: 24 },
            { id: "l", label: "Log", icon: "📜", x: 86, y: 52 },
            { id: "a", label: "Navbatchi", icon: "🚨", x: 86, y: 80 },
          ]}
          steps={[
            { from: "e", to: "b", label: "err", note: "\"buyurtma: saqlash: dial tcp 10.0.0.5:5432: refused\". Chegara uning turini aniqlaydi." },
            { from: "b", to: "u", label: "500 + kod", note: "Xaridorga: barqaror kod va tushunarli gap. IP manzil, SQL va stack trace unga ham, hujumchiga ham ko'rinmaydi." },
            { from: "b", to: "l", label: "hammasi", note: "Log'ga to'liq matn, yo'l, so'rov raqami. Bir marta." },
            { from: "b", to: "a", label: "faqat 5xx", note: "Navbatchi faqat biz tuzatishimiz kerak bo'lgan narsaga uyg'onadi. Rad etilgan karta uni bezovta qilmaydi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bitta oqim, ikki uslub</h3>
        <p>
          Tovarni band qilamiz, pul yechamiz. Pul yechilmasa, tovar <strong>albatta</strong> bo'shatilishi kerak:
        </p>
        <CodeTabs
          tabs={[
            { label: "Go: qiymat", content: <CodeBlock lang="go" title="main.go" highlight={[30, 32, 33, 40]} code={`package main

import (
	"errors"
	"fmt"
)

var ErrOutOfStock = errors.New("tovar tugagan")

type Declined struct{ Code string }

func (d *Declined) Error() string { return "karta rad etildi, kod " + d.Code }

func reserve(item string) error {
	if item != "kb-1" {
		return ErrOutOfStock
	}
	return nil
}

func charge(card string) error {
	if card == "0000" {
		return &Declined{Code: "51"}
	}
	return nil
}

func Place(item, card string) error {
	if err := reserve(item); err != nil {
		return fmt.Errorf("ombor: %w", err)
	}
	saved := false
	defer func() {
		if !saved { // xato ham, panic ham shu yerdan o'tadi
			fmt.Println("  band qilingan tovar bo'shatildi")
		}
	}()

	if err := charge(card); err != nil {
		return fmt.Errorf("to'lov: %w", err)
	}
	saved = true
	return nil
}

func main() {
	fmt.Println(Place("kb-1", "8600"))
	fmt.Println(Place("kb-1", "0000"))
	fmt.Println(Place("yoq", "8600"))
}`} output={`<nil>
  band qilingan tovar bo'shatildi
to'lov: karta rad etildi, kod 51
ombor: tovar tugagan`} /> },
            { label: "Python: exception", content: <CodeBlock lang="python" title="place.py" highlight={[22, 27, 36]} code={`class OutOfStock(Exception):
    pass


class Declined(Exception):
    def __init__(self, code):
        super().__init__(f"karta rad etildi, kod {code}")
        self.code = code


def reserve(item):
    if item != "kb-1":
        raise OutOfStock("tovar tugagan")


def charge(card):
    if card == "0000":
        raise Declined("51")


def place(item, card):
    reserve(item)  # xato bo'lsa, pastdagi qatorlar bajarilmaydi
    saved = False
    try:
        charge(card)
        saved = True
    finally:
        if not saved:
            print("  band qilingan tovar bo'shatildi")


for item, card in [("kb-1", "8600"), ("kb-1", "0000"), ("yoq", "8600")]:
    try:
        place(item, card)
        print("ok")
    except (OutOfStock, Declined) as e:
        print(f"{type(e).__name__}: {e}")`} output={`ok
  band qilingan tovar bo'shatildi
Declined: karta rad etildi, kod 51
OutOfStock: tovar tugagan`} /> },
          ]}
        />
        <p>
          Natija bir xil, o'qish tajribasi boshqa. Go'da har bir to'xtash joyi <strong>ko'rinib turibdi</strong>, narxi — ko'proq qator. Python'da asosiy yo'l toza, lekin{" "}
          <code>charge(card)</code> xato ko'tarishi mumkinligini faqat bilgan odam biladi.
        </p>
        <p>
          Tozalash ikkalasida ham bir xil fikrga tayanadi: <code>saved</code> bayrog'i. "Xato bo'ldimi?" emas, "<strong>oxirigacha yetdikmi?</strong>" deb so'raymiz. Sababini keng tarqalgan
          xatolarda ko'ramiz.
        </p>

        <h3>2. O'ralgan xatoni tanish</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[17, 20, 24]} code={`package main

import (
	"errors"
	"fmt"
)

var ErrOutOfStock = errors.New("tovar tugagan")

type Declined struct{ Code string }

func (d *Declined) Error() string { return "karta rad etildi, kod " + d.Code }

func main() {
	err := fmt.Errorf("buyurtma 7: %w", fmt.Errorf("ombor: %w", ErrOutOfStock))
	fmt.Println(err)
	fmt.Println("==:", err == ErrOutOfStock, " Is:", errors.Is(err, ErrOutOfStock))

	err = fmt.Errorf("buyurtma 8: %w", &Declined{Code: "51"})
	if d, ok := errors.AsType[*Declined](err); ok {
		fmt.Println("kod:", d.Code)
	}

	err = fmt.Errorf("buyurtma 9: %v", ErrOutOfStock) // %w emas, %v
	fmt.Println(err, "| Is:", errors.Is(err, ErrOutOfStock))
}`} output={`buyurtma 7: ombor: tovar tugagan
==: false  Is: true
kod: 51
buyurtma 9: tovar tugagan | Is: false`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="chain.py" highlight={[9, 16]} code={`class PaymentFailed(Exception):
    pass


def charge(order_id):
    try:
        raise TimeoutError("bank 3 soniyada javob bermadi")
    except TimeoutError as e:
        raise PaymentFailed(f"buyurtma {order_id}") from e


try:
    charge(8)
except PaymentFailed as e:
    print(repr(e))
    print("sababi:", repr(e.__cause__))`} output={`PaymentFailed('buyurtma 8')
sababi: TimeoutError('bank 3 soniyada javob bermadi')`} /> },
          ]}
        />
        <ul>
          <li><code>%w</code> asl xatoni ichida saqlaydi: matn uzayadi, tur yo'qolmaydi. <code>%v</code> faqat matnini oladi.</li>
          <li><code>errors.Is</code> — "zanjirda shu xato bormi?", <code>errors.AsType</code> (Go 1.26) — "shu turdagisi bo'lsa, ber". Eski kodda uning o'rnida <code>errors.As</code> turadi.</li>
          <li><strong>Xato matnini solishtirmang.</strong> <code>strings.Contains(err.Error(), "tugagan")</code> birinchi tarjimada sinadi.</li>
        </ul>

        <h3>3. Real loyiha: xatolar tugaydigan joy</h3>
        <p>
          Handler'lar xatoni shunchaki <strong>qaytaradi</strong>. Log, status va xaridorga matn — bitta joyda. <Link href="/learn/2-7">2.7 darsda</Link> buni JavaScript'da klasslar bilan
          qilgandik, bu yerda qiymatlar bilan, ustiga log va panic qo'shilgan:
        </p>
        <CodeTabs
          tabs={[
            { label: "web.go", content: <CodeBlock lang="go" title="web/web.go" highlight={[27, 37, 41, 47, 57, 61]} code={`package web

import (
	"context"
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"runtime/debug"
)

var ErrOutOfStock = errors.New("tovar tugagan")

type Declined struct{ Code string }

func (d *Declined) Error() string { return "karta rad etildi, kod " + d.Code }

// Problem — xaridorga ko'rinadigan qismi. Ichki tafsilot bu yerga tushmaydi.
type Problem struct {
	Status  int    \`json:"-"\`
	Code    string \`json:"code"\`
	Message string \`json:"message"\`
}

var internal = Problem{500, "internal", "Bizda xatolik. Allaqachon ko'ryapmiz."}

func classify(err error) Problem {
	if _, ok := errors.AsType[*Declined](err); ok {
		return Problem{402, "card_declined", "Karta rad etildi. Boshqa karta bilan urinib ko'ring."}
	}
	switch {
	case errors.Is(err, ErrOutOfStock):
		return Problem{409, "out_of_stock", "Tovar tugab qoldi."}
	case errors.Is(err, context.DeadlineExceeded):
		return Problem{504, "payment_unknown", "To'lov holati tekshirilmoqda. Qayta to'lamang."}
	}
	return internal // notanish xato: tafsilotini xaridorga aytmaymiz
}

// Handler oddiy handler'dan farqi: xatoni qaytara oladi.
type Handler func(http.ResponseWriter, *http.Request) error

// Wrap — xatolar tugaydigan yagona joy: bir marta log, bitta javob.
func Wrap(log *slog.Logger, h Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			if p := recover(); p != nil {
				log.Error("panic", "path", r.URL.Path, "sabab", p, "stack", string(debug.Stack()))
				reply(w, internal)
			}
		}()
		err := h(w, r)
		if err == nil {
			return
		}
		p := classify(err)
		level := slog.LevelInfo // xaridorning holati, bizning xatomiz emas
		if p.Status >= 500 {
			level = slog.LevelError
		}
		log.Log(r.Context(), level, "so'rov bajarilmadi", "path", r.URL.Path, "code", p.Code, "err", err)
		reply(w, p)
	})
}

func reply(w http.ResponseWriter, p Problem) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(p.Status)
	json.NewEncoder(w).Encode(p)
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="web/web_test.go" highlight={[24, 25, 37, 40]} code={`package web

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestWrap(t *testing.T) {
	tests := []struct {
		name, level string
		status      int
		run         func() error
	}{
		{"tugagan", "INFO", 409, func() error { return fmt.Errorf("ombor: %w", ErrOutOfStock) }},
		{"rad etilgan", "INFO", 402, func() error { return fmt.Errorf("to'lov: %w", &Declined{"51"}) }},
		{"muddat", "ERROR", 504, func() error { return fmt.Errorf("bank: %w", context.DeadlineExceeded) }},
		{"noma'lum", "ERROR", 500, func() error { return errors.New("dial tcp 10.0.0.5:5432: refused") }},
		{"panic", "ERROR", 500, func() error { var m map[string]int; m["x"] = 1; return nil }},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			var logs bytes.Buffer
			h := Wrap(slog.New(slog.NewTextHandler(&logs, nil)), func(http.ResponseWriter, *http.Request) error { return tt.run() })
			rec := httptest.NewRecorder()
			h.ServeHTTP(rec, httptest.NewRequest("POST", "/orders", nil))

			if rec.Code != tt.status {
				t.Errorf("status %d, kerak %d", rec.Code, tt.status)
			}
			if n := strings.Count(logs.String(), "level="+tt.level); n != 1 || strings.Count(logs.String(), "level=") != 1 {
				t.Errorf("bitta %s yozuvi kerak: %s", tt.level, logs.String())
			}
			for _, secret := range []string{"10.0.0.5", "nil map", "kod 51"} {
				if strings.Contains(rec.Body.String(), secret) {
					t.Errorf("ichki tafsilot xaridorga ketdi: %s", rec.Body)
				}
			}
		})
	}
}`} output={`--- PASS: TestWrap
    --- PASS: TestWrap/tugagan
    --- PASS: TestWrap/rad_etilgan
    --- PASS: TestWrap/muddat
    --- PASS: TestWrap/noma'lum
    --- PASS: TestWrap/panic`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[20, 22, 33]} code={`package main

import (
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"

	"shop/web"
)

func placeOrder(w http.ResponseWriter, r *http.Request) error {
	switch r.URL.Query().Get("item") {
	case "kb-1":
		w.WriteHeader(http.StatusCreated)
		return nil
	case "yoq":
		return fmt.Errorf("buyurtma: ombor: %w", web.ErrOutOfStock)
	}
	return fmt.Errorf("buyurtma: saqlash: dial tcp 10.0.0.5:5432: connection refused")
}

func main() {
	noTime := func(_ []string, a slog.Attr) slog.Attr {
		if a.Key == slog.TimeKey {
			return slog.Attr{}
		}
		return a
	}
	log := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{ReplaceAttr: noTime}))
	h := web.Wrap(log, placeOrder)

	for _, item := range []string{"kb-1", "yoq", "ms-1"} {
		rec := httptest.NewRecorder()
		h.ServeHTTP(rec, httptest.NewRequest("POST", "/orders?item="+item, nil))
		fmt.Println("xaridorga:", rec.Code, strings.TrimSpace(rec.Body.String()))
	}
}`} output={`xaridorga: 201 
level=INFO msg="so'rov bajarilmadi" path=/orders code=out_of_stock err="buyurtma: ombor: tovar tugagan"
xaridorga: 409 {"code":"out_of_stock","message":"Tovar tugab qoldi."}
level=ERROR msg="so'rov bajarilmadi" path=/orders code=internal err="buyurtma: saqlash: dial tcp 10.0.0.5:5432: connection refused"
xaridorga: 500 {"code":"internal","message":"Bizda xatolik. Allaqachon ko'ryapmiz."}`} /> },
          ]}
        />
        <p>
          Test uchta narsani qo'riqlaydi: status to'g'ri, log <strong>roppa-rosa bitta</strong>, ichki manzil xaridorga ketmaydi. Notanish xato sukut bo'yicha 500: yangi xato turini qo'shishni
          unutsangiz, u jim o'tib ketmaydi. Cheklovi ham bor: handler javobni yozib bo'lgan bo'lsa, statusni endi o'zgartirib bo'lmaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Exception qimmatmi?</h3>
        <p>Xato eng pastda tug'iladi va eng yuqorida ushlanadi. Oradagi funksiyalar soni o'zgaradi:</p>
        <LineChart
          title="Bitta xatoning narxi"
          source="O'z o'lchovimiz: JDK 17, Node 24, Python 3.14, Go 1.26, i5-12400. Sun'iy rekursiya, 9 marta medianasi (Go — 3 marta). Go'da xato o'ralmagan."
          unit="µs"
          xLabel="Chaqiruvlar chuqurligi"
          x={[1, 10, 50, 100]}
          series={[
            { name: "Node: throw", values: [2.2, 4.8, 7.1, 9.8] },
            { name: "Python: raise", values: [0.2, 0.92, 4.2, 8.1] },
            { name: "Java: throw", values: [0.47, 0.91, 2.9, 5.6] },
            { name: "Go: return err", values: [0.001, 0.01, 0.25, 0.63] },
          ]}
        />
        <p>
          Exception yuzlab marta qimmat ko'rinadi. Lekin o'lchov birligiga qarang: <strong>10 mikrosekund</strong>. Bankka so'rov 100 000 mikrosekund. Narxning katta qismi stekni yozib olishga
          ketadi: Java'da uni o'chirsak, 1 qavatda 0,47 o'rniga 0,005 µs chiqdi.
        </p>
        <h3>Xato bo'lmasa-chi?</h3>
        <Compare
          head={["Python, xatosiz yo'l", "10 qavat", "100 qavat"]}
          rows={[
            ["try / except", "0,30 µs", "2,4 µs"],
            ["(natija, xato) juftligi", "0,42 µs", "3,7 µs"],
          ]}
        />
        <p>
          Bu yerda exception <strong>tezroq</strong>: qiymat usulida har qavat juftlik yasaydi va tekshiradi. Xulosa oddiy: uslubni tezlik uchun tanlamang, tilning odatiga ergashing. Istisno
          bitta: million marta aylanadigan siklda "topilmadi" kabi oddiy javobni exception bilan bermang.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: hech narsa topilmadi (namunaviy)">
          <p>
            Shanba kuni savdo yarmiga tushdi. Monitoring yashil: xatolar 0%, hamma javob 200, hatto <strong>tezroq</strong> bo'lib qolgan. Xaridorlar esa "klaviatura" deb qidirsa, "hech narsa
            topilmadi" ko'ryapti. Qidiruv bazasi ertalab o'chgan edi.
          </p>
          <p>Sababi bir yil oldin "sayt yiqilmasin" deb yozilgan uch qator:</p>
        </Callout>
        <CodeBlock lang="js" title="search.mjs" highlight={[7, 16]} code={`const db = { query: async () => { throw new Error("connect ECONNREFUSED 10.0.0.5:5432"); } };

async function searchOld(text) {
  try {
    return { status: 200, items: await db.query(text) };
  } catch {
    return { status: 200, items: [] }; // "topilmadi" bilan bir xil
  }
}

async function searchNew(text) {
  try {
    return { status: 200, items: await db.query(text) };
  } catch (e) {
    console.log("LOG qidiruv ishlamadi:", e.message);
    return { status: 503, code: "search_unavailable" };
  }
}

console.log(await searchOld("klaviatura"));
console.log(await searchNew("klaviatura"));`} output={`{ status: 200, items: [] }
LOG qidiruv ishlamadi: connect ECONNREFUSED 10.0.0.5:5432
{ status: 503, code: 'search_unavailable' }`} />
        <Callout type="production" title="Nima o'zgardi">
          <ul>
            <li>"Topilmadi" va "qidira olmadik" endi ikki xil javob. Ekranda ham ikki xil matn.</li>
            <li>Zaxira yo'li (keshdagi mashhur tovarlar) qoldi, lekin u ishlaganda <strong>metrika</strong> oshadi va 5 daqiqadan keyin navbatchi xabar oladi.</li>
            <li>Bo'sh <code>catch</code> linter bilan taqiqlandi. Haqiqatan kerak joyda sababi izohda yoziladi.</li>
            <li>Alert faqat xatolarga emas, biznesga ham qo'yildi: soatlik buyurtmalar odatdagidan ikki barobar kam bo'lsa, xabar.</li>
          </ul>
        </Callout>
        <UseCases
          items={[
            { icon: "📥", title: "Fayl importi", body: "Birinchi yomon qatorda to'xtamang: hamma xatoni qator raqami bilan yig'ing (2-mashq)." },
            { icon: "🔁", title: "Tashqi API", body: "Vaqtinchalik xatoga qayta urinish, doimiysiga yo'q. Farqini xato turi aytadi (3-mashq)." },
            { icon: "📬", title: "Navbat worker'i", body: "Bitta yomon xabar butun navbatni to'xtatmasin: bir necha urinishdan keyin alohida navbatga (dead letter)." },
            { icon: "🚀", title: "Server starti", body: "Sozlama noto'g'ri bo'lsa, darrov to'xtang. Yarim ishlaydigan server to'liq o'chgandan yomon." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: uchinchi holat">
        <Callout type="senior" title="Muvaffaqiyat, xato va... noma'lum">
          <p>
            Tarmoq orqali chaqiruvning natijasi ikkita emas, <strong>uchta</strong>. Bank 3 soniyada javob bermadi: so'rov yetib bormagandir, yoki bank pulni yechib, javobi yo'lda qolgandir.
            Kodda ikkalasi ham bitta <code>timeout</code>.
          </p>
          <p>
            Shuning uchun timeout'ni "rad etildi" deb yozib qo'yish mumkin emas: xaridor qayta to'laydi va pul ikki marta ketadi. To'g'ri yo'l: buyurtmani <code>pending</code> holatida
            saqlash, bankdan holatni keyinroq so'rash, qayta yuborishni esa <Link href="/learn/1-7">idempotent kalit</Link> bilan qilish. Yuqoridagi <code>payment_unknown</code> kodi shuning
            uchun alohida.
          </p>
        </Callout>
        <Callout type="senior" title="%w — va'da">
          <p>
            Bazaning xatosini <code>%w</code> bilan uzatsangiz, chaqiruvchi <code>errors.Is(err, sql.ErrNoRows)</code> deb yozib qo'yadi. Endi bazani almashtirsangiz, uning kodi sinadi. Modul
            chegarasida xatoni o'z tilingizga <Link href="/learn/2-9">tarjima qiling</Link>, ichkarida esa bemalol o'rang.
          </p>
        </Callout>
        <Callout type="senior" title="Qachon panic?">
          <p>
            Go'da <code>panic</code> bor, lekin u exception o'rnida ishlatilmaydi. Ikki holat uchun: davom etish ma'nosiz (start paytidagi <code>regexp.MustCompile</code>) va "bu hech qachon
            bo'lmasligi kerak edi". Handler ustidagi <code>recover</code> — oxirgi to'r, boshqaruv usuli emas. Yangi goroutine ichidagi panic'ni esa u{" "}
            <Link href="/learn/1-7">ushlamaydi</Link>.
          </p>
        </Callout>
        <Callout type="senior" title="Stack trace yoki o'ralgan matn">
          <p>
            Exception stekni o'zi olib keladi: qaysi fayl, qaysi qator. Go xatosida u yo'q, uning o'rnini siz qo'shgan so'zlar bosadi. Stek <strong>qayerda</strong> ekanini aytadi, o'ram esa{" "}
            <strong>nima qilayotganda</strong> ekanini: "buyurtma 7". Eng foydalisi — ikkalasi va so'rov raqami.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Exception yoki qiymat?">
        <Compare
          head={["", "Exception", "Qiymat"]}
          rows={[
            ["Unutib qoldirilsa", "Yuqoriga uchadi, so'rov yiqiladi", "Jim davom etadi (Go), ogohlantirish (Rust)"],
            ["Kodda ko'rinishi", "Ko'rinmaydi, hujjatdan bilinadi", "Funksiya imzosida turadi"],
            ["Oradagi qavatlar", "Kod yozmaydi", "Har biri uzatadi"],
            ["Kontekst", "Stack trace tayyor", "O'zingiz qo'shasiz"],
            ["Tozalash", "finally, with, using", "defer, Drop"],
            ["Asosiy xavf", "Juda keng catch", "Tashlab ketilgan err"],
          ]}
        />
        <p>
          Birinchi qatorga e'tibor bering: exception'da <strong>unutish xavfsizroq</strong>, qiymatda esa yo'q. Shuning uchun Go loyihalarida <code>errcheck</code> linter'i deyarli majburiy.
          Java'da uchinchi yo'l ham bor: <strong>checked exception</strong>, uni ushlash yoki imzoda yozishni kompilyator talab qiladi. Amalda ko'pchilik uni{" "}
          <code>RuntimeException</code> ga o'rab qutuladi, keyingi JVM tillari (Kotlin, Scala) undan voz kechgan.
        </p>
        <p>
          Qiymat uslubi exception'li tillarda ham foydali: kutilgan natijalar uchun. <Link href="/learn/2-11">2.11 darsdagi</Link> <code>{"{ ok, value } | { ok, errors }"}</code> aynan shu.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: har qavat log yozadi"
          goodLabel="Yaxshi: o'raydi va uzatadi"
          bad={<CodeBlock lang="go" code={`
            if err != nil {
              log.Println("to'lovda xato:", err)
              return err
            }
            // 4 qavat = 4 ta yozuv,
            // bitta muammo to'rttadek ko'rinadi
          `} />}
          good={<CodeBlock lang="go" code={`
            if err != nil {
              return fmt.Errorf("to'lov: %w", err)
            }
            // log faqat yuqorida, bir marta,
            // butun yo'li bilan
          `} />}
        />
        <DoDont
          badLabel="Yomon: hammasini ushlash"
          goodLabel="Yaxshi: bilganini ushlash"
          bad={<CodeBlock lang="python" code={`
            try:
                order = build(cart)
                charge(order)
                save(order)
            except Exception:
                return "karta rad etildi"
          `} />}
          good={<CodeBlock lang="python" code={`
            order = build(cart)
            try:
                charge(order)
            except Declined as e:
                return f"karta rad etildi: {e.code}"
            save(order)
            # qolgani yuqoriga chiqadi
          `} />}
        />
        <ul>
          <li><code>try</code> ichida iloji boricha kam qator bo'lsin: qaysi amal xato berishi mumkinligi ko'rinsin.</li>
          <li>O'ram matnida "xatolik yuz berdi" demang, bu ma'lum. Nima qilinayotganini ayting: "narx o'qish", "buyurtma 7".</li>
          <li>API javobida barqaror <strong>kod</strong> bo'lsin (<code>card_declined</code>). Client kodga tayanadi, matnni esa istalgancha o'zgartirasiz.</li>
          <li>Xato yo'lini ham test qiling. U kam ishlaydi, shuning uchun eng ko'p xato o'sha yerda yashaydi.</li>
          <li>Tozalashni resurs ochilgan <strong>keyingi qatorda</strong> yozing: <code>defer</code>, <code>with</code>, <code>using</code>.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Keng catch bizning xatoni yashirdi">
          <p>Hamma xaridorning kartasi "rad etilyapti". Bank esa hech qanday so'rov kelmaganini aytadi:</p>
        </Callout>
        <CodeBlock lang="python" title="broad.py" highlight={[7, 8]} code={`def send(card):
    return "to'landi"


def charge(card):
    try:
        return send(cadr)  # imlo xatosi: card emas, cadr
    except Exception:
        return "karta rad etildi"


print(charge("8600"))`} output={`karta rad etildi`} />
        <p>
          Bitta harf xatosi <code>NameError</code> berdi, uni <code>except Exception</code> yutdi va noto'g'ri tashxis qo'ydi. <strong>Yechim:</strong> faqat kutgan turni ushlang. Notanish xato
          yuqoriga chiqib, 500 bo'lsin: u baqiradi, uni bir daqiqada topasiz.
        </p>
        <Callout type="warning" title="finally ichidagi return">
          <p>Xato bor edi va yo'q bo'ldi:</p>
        </Callout>
        <CodeBlock lang="js" title="pay.mjs" highlight={[5]} code={`function pay() {
  try {
    throw new Error("karta rad etildi");
  } finally {
    return "to'landi"; // xatoni yo'q qiladi
  }
}

console.log(pay());`} output={`to'landi`} />
        <p>
          <code>finally</code> dagi <code>return</code> uchib ketayotgan xatoni bekor qiladi. Python'da ham shunday, 3.14 versiyadan bunga <code>SyntaxWarning</code> beriladi.{" "}
          <strong>Yechim:</strong> <code>finally</code> faqat tozalaydi, hech narsa qaytarmaydi.
        </p>
        <Callout type="warning" title="Tozalash panic'ni ko'rmaydi">
          <p>Ko'p uchraydigan yozuv: <code>defer</code> ichida <code>err != nil</code> ni tekshirish:</p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[7, 20]} code={`package main

import "fmt"

func place(parse func()) (err error) {
	defer func() {
		if err != nil { // panic paytida err hali nil!
			fmt.Println("tovar bo'shatildi")
		}
	}()
	parse()
	return nil
}

func main() {
	defer func() { fmt.Println("server ushladi:", recover()) }()
	place(func() {
		parts := []string{"OK"}
		n := len(parts)
		fmt.Println(parts[n]) // chegaradan tashqarida
	})
}`} output={`server ushladi: runtime error: index out of range [1] with length 1`} />
        <p>
          "tovar bo'shatildi" chiqmadi: panic paytida funksiya hech narsa qaytarmagan, <code>err</code> hali <code>nil</code>. Server tirik, tovar esa abadiy band.{" "}
          <strong>Yechim:</strong> 1-misoldagi <code>saved</code> bayrog'i. Baza tranzaksiyasida ham shu fikr: <code>defer tx.Rollback()</code> doim yoziladi, <code>Commit</code> dan keyin u
          hech narsa qilmaydi.
        </p>
        <Callout type="warning" title="Rollback xatosi asl xatoni bosib ketdi">
          <p>
            To'lov o'tmadi, tovarni bo'shatish ham o'xshamadi. Log'da faqat ikkinchisi qoldi va jamoa ombordan muammo qidirdi. <strong>Yechim:</strong> ikkalasini birga qaytaring:{" "}
            <code>errors.Join(err, releaseErr)</code>. Python'da <code>except</code> ichida chiqqan yangi xato eskisini <code>__context__</code> da o'zi saqlaydi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Exception va qiymat sifatidagi xato: afzallik va kamchiliklari?", a: <p>Exception asosiy yo'lni toza qoldiradi, stack trace beradi va unutilsa ham yuqoriga chiqadi. Kamchiligi — imzoda ko'rinmaydi, keng catch bilan oson yutiladi. Qiymat esa har to'xtash joyini ko'rsatadi va kontekst qo'shishga undaydi, lekin kod ko'payadi va Go'da tashlab ketilgan err jim qoladi. Tilning odatiga ergashaman.</p> },
            { q: "Go'da errors.Is, errors.As va == farqi?", a: <p>== faqat eng tashqi xatoni solishtiradi, o'ralgan bo'lsa ishlamaydi. errors.Is butun zanjirdan aniq qiymatni qidiradi. errors.As (1.26 dan errors.AsType ham) kerakli turdagi xatoni topib, maydonlarini o'qishga beradi. Ishlashi uchun o'rashda %w kerak.</p> },
            { q: "Bank so'rovi timeout bo'ldi. Buyurtmani nima qilasiz?", a: <p>Bekor ham, tasdiqlangan ham demayman: natija noma'lum. pending holatida saqlayman, idempotent kalit bilan holatni so'rayman yoki qayta yuboraman, xaridorga "tekshirilmoqda, qayta to'lamang" deb ko'rsataman. Yakuniy holatni alohida jarayon solishtirib qo'yadi.</p> },
            { q: "Xatoni qayerda log qilasiz?", a: <p>Bir marta, u hal qilinadigan joyda: odatda HTTP yoki worker chegarasida. Oradagi qavatlar faqat kontekst qo'shib uzatadi. Kutilgan 4xx holatlar INFO, bizning muammolar ERROR bo'lib, so'rov raqami bilan yoziladi.</p> },
            { q: "Qaysi xatolarga qayta urinish mumkin?", a: <p>Vaqtinchalik bo'lsa va amal idempotent bo'lsa: ulanish uzilishi, 503, 429, deadlock. Karta rad etilishi, 400 yoki ruxsat yo'qligi takrorlashdan o'zgarmaydi. Urinishlar soni chekli, orasidagi kutish o'sib boradi va umumiy muddatdan oshmaydi.</p> },
            { q: "catch ichida bo'sh ro'yxat qaytarish nega xavfli?", a: <p>"Ma'lumot yo'q" va "ma'lumotni ololmadik" bir xil ko'rinib qoladi. Monitoring 200 ko'radi, nosozlik esa bir necha soat yoki kun bilinmaydi. Zaxira javob kerak bo'lsa ham, uni metrika va log bilan belgilash shart.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "err := fmt.Errorf(\"ombor: %v\", ErrOutOfStock). errors.Is(err, ErrOutOfStock) nima beradi?", options: ["true", "false", "Kompilyatsiya xatosi"], answer: 1, explain: "%v faqat matnni oladi, zanjir uziladi. %w kerak." },
            { q: "Karta rad etildi. Qaysi daraja va status mos?", options: ["ERROR va 500", "INFO va 402", "ERROR va 200"], answer: 1, explain: "Tizim to'g'ri ishladi, bu xaridorning holati. Navbatchini uyg'otish kerak emas." },
            { q: "Go: panic paytida defer ichidagi if err != nil { release() } ishlaydimi?", options: ["Ha, panic ham xato", "Yo'q, err hali nil"], answer: 1, explain: "defer bajariladi, lekin shart yolg'on. Muvaffaqiyat bayrog'ini tekshiring." },
            { q: "JS: try { throw e } finally { return 1 }. Chaqiruvchi nima oladi?", options: ["e xatosini", "1 ni", "undefined"], answer: 1, explain: "finally dagi return xatoni bekor qiladi." },
            { q: "Bankdan 3 soniyada javob kelmadi. Bu nimani anglatadi?", options: ["Pul yechilmadi", "Pul yechildi", "Bilmaymiz"], answer: 2, explain: "So'rov yetib bormagan yoki javob yo'lda qolgan. Holatni so'rab aniqlash kerak." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. To'rt muammoni toping"
          level="boshlang'ich"
          solution={
            <>
              <ul>
                <li>Hamma xato ushlangan: fayl yo'qligi ham, buzuq qator ham bir xil.</li>
                <li>Xato o'rniga <strong>0</strong> qaytadi. Bu haqiqiy javobga o'xshaydi: "bugun savdo bo'lmabdi".</li>
                <li>Xato bo'lsa, <code>f.close()</code> ga yetib borilmaydi.</li>
                <li>Qaysi qator buzuqligi hech qayerda qolmaydi.</li>
              </ul>
              <CodeBlock lang="python" title="load.py" highlight={[11, 16]} code={`import tempfile
from pathlib import Path


class BadFile(Exception):
    pass


def load(path):
    total = 0
    with open(path) as f:  # xato bo'lsa ham yopiladi
        for n, line in enumerate(f, start=1):
            try:
                total += int(line)
            except ValueError as e:
                raise BadFile(f"{Path(path).name}, {n}-qator: {line.strip()!r}") from e
    return total


with tempfile.TemporaryDirectory() as d:
    good, bad = Path(d, "good.txt"), Path(d, "bad.txt")
    good.write_text("350000\\n60000\\n")
    bad.write_text("350000\\n60 000\\n")
    for path in [good, bad, Path(d, "yoq.txt")]:
        try:
            print(load(path))
        except BadFile as e:
            print("BadFile:", e)
        except FileNotFoundError as e:
            print("FileNotFoundError:", Path(e.filename).name)`} output={`410000
BadFile: bad.txt, 2-qator: '60 000'
FileNotFoundError: yoq.txt`} />
            </>
          }
        >
          <p>Bu funksiya kunlik savdo faylini yig'adi. Unda to'rtta muammo bor. Toping va qayta yozing:</p>
          <CodeBlock lang="python" title="load.py" highlight={[9, 10]} code={`def load(path):
    try:
        f = open(path)
        total = 0
        for line in f:
            total += int(line)
        f.close()
        return total
    except Exception:
        return 0`} />
        </Exercise>
        <Exercise
          title="2. Hamma yomon qatorlar birdan"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[19, 31, 36]} code={`package main

import (
	"errors"
	"fmt"
	"strconv"
	"strings"
)

var ErrPrice = errors.New("narx musbat butun son bo'lsin")

func parseRow(row string) (id string, price int, err error) {
	id, text, ok := strings.Cut(row, ",")
	if !ok {
		return "", 0, errors.New("vergul yo'q")
	}
	price, err = strconv.Atoi(text)
	if err != nil || price <= 0 {
		return "", 0, fmt.Errorf("%s: %q: %w", id, text, ErrPrice)
	}
	return id, price, nil
}

// Import yaxshi qatorlarni ham, hamma xatolarni ham qaytaradi.
func Import(csv string) (map[string]int, error) {
	prices := map[string]int{}
	var errs []error
	for i, row := range strings.Split(csv, "\\n") {
		id, price, err := parseRow(row)
		if err != nil {
			errs = append(errs, fmt.Errorf("%d-qator: %w", i+1, err))
			continue
		}
		prices[id] = price
	}
	return prices, errors.Join(errs...)
}

func main() {
	prices, err := Import("kb-1,350000\\nms-1,arzon\\nmn-1\\nms-2,-5\\nkb-2,60000")
	fmt.Println(prices)
	fmt.Println(err)
	fmt.Println("narx xatosi bormi:", errors.Is(err, ErrPrice))
}`} output={`map[kb-1:350000 kb-2:60000]
2-qator: ms-1: "arzon": narx musbat butun son bo'lsin
3-qator: vergul yo'q
4-qator: ms-2: "-5": narx musbat butun son bo'lsin
narx xatosi bormi: true`} />
              <p>
                Import natijani ham, xatoni ham qaytaradi, bu Go'da kam uchraydigan holat, shuning uchun izohda aytilgan. Yaxshi qatorlarni saqlash yoki hammasini rad etish — biznes qarori,
                uni chaqiruvchi hal qiladi. <code>errors.Is</code> birlashtirilgan xatolar ichini ham ko'radi.
              </p>
            </>
          }
        >
          <p>
            Hamkor <code>id,narx</code> ko'rinishidagi 5 qatorli fayl yubordi, uchtasi buzuq. Go'da <code>Import</code> yozing: yaxshi qatorlarni qaytarsin, yomonlarini esa raqami va sababi
            bilan <strong>hammasini birdan</strong> aytsin. Hamkor faylni uch marta emas, bir marta tuzatsin.
          </p>
        </Exercise>
        <Exercise
          title="3. Faqat foydasi bo'lsa, qayta urin"
          level="qiyin"
          solution={
            <>
              <CodeTabs
                tabs={[
                  { label: "retry.go", content: <CodeBlock lang="go" title="retry/retry.go" highlight={[11, 14, 24, 28]} code={`package retry

import (
	"context"
	"errors"
	"fmt"
	"time"
)

// Permanent — qayta urinish foydasiz: karta rad etildi, so'rov noto'g'ri.
type Permanent struct{ Err error }

func (p Permanent) Error() string { return p.Err.Error() }
func (p Permanent) Unwrap() error { return p.Err }

func Do(ctx context.Context, attempts int, wait time.Duration, fn func() error) error {
	var errs []error
	for i := range attempts {
		err := fn()
		if err == nil {
			return nil
		}
		errs = append(errs, fmt.Errorf("%d-urinish: %w", i+1, err))
		if _, ok := errors.AsType[Permanent](err); ok || i == attempts-1 {
			break
		}
		select {
		case <-ctx.Done():
			return errors.Join(append(errs, ctx.Err())...)
		case <-time.After(wait << i): // 100, 200, 400 ms…
		}
	}
	return errors.Join(errs...)
}`} /> },
                  { label: "Test", content: <CodeBlock lang="go" title="retry/retry_test.go" highlight={[24, 25, 29]} code={`package retry

import (
	"context"
	"errors"
	"testing"
	"testing/synctest"
	"time"
)

var errBusy = errors.New("bank band")

func TestDo(t *testing.T) {
	tests := []struct {
		name  string
		errs  []error // har urinish natijasi
		limit time.Duration
		calls int
		took  time.Duration
		want  error
	}{
		{"ikkinchisida o'tdi", []error{errBusy, nil}, time.Hour, 2, 100 * time.Millisecond, nil},
		{"uchalasi ham band", []error{errBusy, errBusy, errBusy}, time.Hour, 3, 300 * time.Millisecond, errBusy},
		{"doimiy xato", []error{Permanent{errors.ErrUnsupported}}, time.Hour, 1, 0, errors.ErrUnsupported},
		{"muddat tugadi", []error{errBusy, errBusy, errBusy}, 250 * time.Millisecond, 2, 250 * time.Millisecond, context.DeadlineExceeded},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			synctest.Test(t, func(t *testing.T) {
				ctx, cancel := context.WithTimeout(t.Context(), tt.limit)
				defer cancel()
				start, calls := time.Now(), 0
				err := Do(ctx, 3, 100*time.Millisecond, func() error { calls++; return tt.errs[calls-1] })
				if calls != tt.calls || time.Since(start) != tt.took || !errors.Is(err, tt.want) {
					t.Fatalf("chaqiruv %d, vaqt %v, xato %v", calls, time.Since(start), err)
				}
			})
		})
	}
}`} output={`--- PASS: TestDo
    --- PASS: TestDo/ikkinchisida_o'tdi
    --- PASS: TestDo/uchalasi_ham_band
    --- PASS: TestDo/doimiy_xato
    --- PASS: TestDo/muddat_tugadi`} /> },
                ]}
              />
              <p>
                <code>Permanent</code> — belgi: xatoni <strong>bilgan</strong> qavat (bank mijozi) qo'yadi, <code>Do</code> esa bank haqida hech narsa bilmaydi. <code>Unwrap</code> bo'lgani uchun{" "}
                <code>errors.Is</code> asl xatoni ko'raveradi. Real tizimda kutishga biroz tasodifiylik (jitter) ham qo'shiladi, aks holda hamma mijozlar bir vaqtda qaytadi.
              </p>
            </>
          }
        >
          <p>
            Go'da <code>Do(ctx, attempts, wait, fn)</code> yozing. Vaqtinchalik xatoda kutib (har safar ikki barobar), qayta urinsin. Doimiy xatoda darrov to'xtasin. <code>ctx</code> muddati
            tugasa, kutib o'tirmasin. Oxirida hamma urinishlarning xatosi ko'rinsin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Xato pastda tug'iladi, qaror yuqorida qabul qilinadi. Exception uchadi, qiymat qo'ldan qo'lga o'tadi.",
            "Avval turini ajrating: kutilgan, muhit, dasturchi xatosi. Har biriga boshqa javob.",
            "O'rab uzating yoki hal qiling. Log bir marta, chegarada.",
            "Yutilgan xato yiqilgan serverdan yomon: 200 va bo'sh ro'yxat hech kimni uyg'otmaydi.",
            "Tozalash \"xato bo'ldimi\" ga emas, \"oxirigacha yetdikmi\" ga tayansin.",
            "Timeout — xato emas, noma'lumlik.",
            "Xaridorga kod va oddiy gap, log'ga to'liq tafsilot.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-14">2.14 Xotira boshqaruvi: stack va heap</Link>.</p>
      </Section>
    </>
  );
}
