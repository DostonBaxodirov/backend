import Link from "next/link";
import {
  BarChart,
  Callout,
  CodeBlock,
  CodeTabs,
  Compare,
  DoDont,
  Exercise,
  Interview,
  KeyPoints,
  Quiz,
  Section,
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { Bytes } from "@/components/viz/2-19-bytes";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.19",
  summary: "Xotiradagi obyekt qanday baytlarga aylanadi va qaytib tiklanadi: JSON, Protobuf va MessagePack, yo'lda yo'qoladigan narsalar, sxemani buzmasdan o'zgartirish, xavfsiz o'qish.",
  level: "boshlang'ich",
  minutes: 50,
  prerequisites: ["2-11", "2-12", "2-14"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'kon servisida <code>Order</code> obyekti bor: ichida raqam, mijoz ismi va mahsulotlar ro'yxati. Uni to'lov servisiga yuborish kerak. Xotiradagi baytlarni shundayligicha jo'natsak bo'lmaydimi?
        </p>
        <p>
          Yo'q. Xotirada ism o'rnida matnning o'zi emas, <Link href="/learn/2-14"><strong>ko'rsatkich</strong></Link> turadi: "matn 0xc000012345 manzilda". Boshqa kompyuterda, hatto o'sha dasturning keyingi ishga tushirilishida ham bu
          manzilda umuman boshqa narsa bo'ladi. Ustiga ustak, u yoqdagi servis Python'da yozilgan bo'lishi mumkin.
        </p>
        <p>
          Shuning uchun obyekt avval mustaqil baytlar qatoriga aylantiriladi. Bu <strong>serializatsiya</strong>. Baytlardan obyektni qayta qurish — <strong>deserializatsiya</strong>. Bu ish har qadamda uchraydi: API javobi, navbatdagi xabar,
          Redis'dagi kesh, fayl, cookie.
        </p>
        <p>Bitta chaqiruvga o'xshaydi, lekin savollar aynan shu yerda chiqadi:</p>
        <ul>
          <li>"Buyurtma raqami bazada …993, brauzerda esa …992."</li>
          <li>"Yangi versiyani chiqardik, eski servis xabarlarni o'qiy olmay qoldi."</li>
          <li>"Mijoz ma'lumotini qaytargandik, ichida parol hash'i ham ketibdi."</li>
        </ul>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: shkafni boshqa uyga ko'chirish">
        <Callout type="analogy">
          <p>
            Yig'ilgan shkaf eshikdan sig'maydi. Uni qismlarga ajratib, qutiga joylaysiz (<strong>serializatsiya</strong>), yangi uyda qayta yig'asiz (<strong>deserializatsiya</strong>).
          </p>
          <p>
            Qutini ikki xil joylash mumkin. Har qismga "chap eshik", "yuqori tokcha" deb yozib chiqasiz: joy ko'p ketadi, lekin istalgan odam tushunadi. Bu <strong>JSON</strong>. Yoki faqat raqam yozasiz: 1, 2, 3. Quti ixcham, lekin
            yig'ish uchun <strong>yo'riqnoma</strong> kerak. Bu <strong>Protobuf</strong>, yo'riqnoma esa <strong>sxema</strong>.
          </p>
          <p>
            Yangi modelda 2-raqam endi "oyna" bo'lsa, eski yo'riqnoma bilan yig'gan odam oynani eshik o'rniga qo'yadi. Va nihoyat, notanish odam bergan qutidagi "avval shu tugmani bosing" degan qog'ozga bo'ysunmang. Ikkalasiga ham pastda
            qaytamiz.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Matnli va ikkilik formatlar</h3>
        <p>
          <strong>Matnli</strong> formatda (JSON, XML, YAML, CSV) hamma narsa harf bilan yoziladi. 1042 soni to'rtta belgi: <code>1</code>, <code>0</code>, <code>4</code>, <code>2</code>. Ko'z bilan o'qiladi, <code>curl</code> bilan
          tekshiriladi.
        </p>
        <p>
          <strong>Ikkilik</strong> (binary) formatda (Protobuf, MessagePack, Avro) son xotiradagiga yaqin ko'rinishda yoziladi: 1042 ikkita baytga sig'adi. Hajmi kichik, o'qish tez, lekin maxsus vositasiz ko'rib bo'lmaydi.
        </p>
        <h3>2. O'zini tasvirlaydigan va sxemali</h3>
        <p>
          Bu boshqa savol: <strong>maydon nomi xabarning ichidami?</strong> JSON va MessagePack'da ichida, shuning uchun xabarni hech narsa bilmasdan ham ochib ko'rasiz. Protobuf'da nom o'rnida raqam turadi, raqamning ma'nosi alohida{" "}
          <code>.proto</code> faylda. Ikkala tomonda shu fayl bo'lishi shart:
        </p>
        <CodeBlock lang="protobuf" title="shop.proto" highlight={[8, 10]} code={`syntax = "proto3";

package shop;

option go_package = "shop/shoppb";

message Order {
  int64 id = 1;
  string customer = 2;
  repeated Item items = 3;
  int64 total = 4;
  int64 paid_at = 5;
}

message Item {
  string sku = 1;
  string name = 2;
  int64 price = 3;
  int32 qty = 4;
}`} />
        <p>
          <code>= 1</code> bu yerda qiymat emas, <strong>maydon raqami</strong>. Simdan aynan shu raqam o'tadi. Shu fayldan <code>protoc</code> Go, Java, Python va boshqa tillar uchun tayyor klasslar yasaydi.
        </p>
        <h3>3. Son qanday yoziladi</h3>
        <p>
          1042 ikki baytda <code>04</code> va <code>12</code> (16 lik sanoqda). Qaysi biri oldinda? <strong>Big-endian</strong>da katta bayt oldinda: <code>04 12</code>. <strong>Little-endian</strong>da kichigi: <code>12 04</code>. Tartibni
          adashtirsangiz, 1042 o'rniga 4612 o'qiysiz. Shuning uchun har formatning tartibi qat'iy belgilangan.
        </p>
        <p>
          Protobuf esa <strong>varint</strong> (uzunligi o'zgaruvchan son) ishlatadi: har baytda 7 bit son, sakkizinchi bit "davomi bor" belgisi. Kichik son bitta bayt, kattasi ko'proq oladi. 1042 = 8 × 128 + 18, shuning uchun{" "}
          <code>92 08</code>: avval 18 (belgi bilan 0x92), keyin 8.
        </p>
        <h3>4. Sxema o'zgaradi, eski xabarlar qoladi</h3>
        <p>
          Yangi versiya hamma serverga bir lahzada chiqmaydi. Bir necha daqiqa eski va yangi kod yonma-yon ishlaydi, navbatda yoki bazada esa eski ko'rinishdagi xabarlar oylab yotadi. Shuning uchun ikki moslik kerak:
        </p>
        <ul>
          <li><strong>Backward compatibility</strong> — yangi kod eski xabarni o'qiy oladi.</li>
          <li><strong>Forward compatibility</strong> — eski kod yangi xabarni o'qiy oladi.</li>
        </ul>
        <Compare
          head={["O'zgarish", "JSON", "Protobuf"]}
          rows={[
            ["Maydon qo'shish", "Xavfsiz, agar o'quvchi notanish maydonni rad etmasa", "Xavfsiz, yangi raqam bilan"],
            ["Maydonni o'chirish", "O'quvchi nol yoki undefined oladi", "Xuddi shunday. Raqam va nomni reserved qiling"],
            ["Nomini o'zgartirish", "Buzadi: bu yangi maydon", "Ikkilik ko'rinishda buzmaydi, nom simda yo'q"],
            ["Turini o'zgartirish", "Ko'pincha xato chiqadi", "Xatosiz, jimgina bo'sh maydon"],
            ["Ma'nosini o'zgartirish (so'm → tiyin)", "Hech kim sezmaydi", "Hech kim sezmaydi"],
          ]}
        />
        <p>
          Oxirgi qatorni hech bir format ushlamaydi. Ma'no o'zgarsa, yangi nomli maydon oching.
        </p>
      </Section>

      <Section id="vizual" title="Simdan nima o'tadi">
        <p>
          Bitta kichik buyurtma, uch format. Formatlarni almashtirib, hajmga va ranglarga qarang. Keyin <code>id</code> ni kattalashtiring va <code>paid</code> ni o'chiring: Protobuf'da nima yo'qoldi?
        </p>
        <Bytes />
        <p>Endi vaqt bo'yicha qaraymiz. Yangi servis chiqdi, eskisi hali ishlab turibdi:</p>
        <SequenceDiagram
          title="Bitta xabar, ikki versiya"
          actors={["Do'kon (yangi)", "Navbat", "Bonus (eski)"]}
          messages={[
            { from: "Do'kon (yangi)", to: "Navbat", label: "v2 xabar" },
            { from: "Navbat", to: "Bonus (eski)", label: "v2 xabar" },
            { from: "Bonus (eski)", to: "Navbat", label: "v2 ni bilmayman", error: true },
            { from: "Navbat", to: "Navbat", label: "chetda saqlash" },
            { from: "Navbat", to: "Bonus (eski)", label: "yangilangach, qayta" },
            { from: "Bonus (eski)", to: "Navbat", label: "qabul qildim", reply: true },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Borib-kelgan obyekt o'shami?</h3>
        <p>Obyektni JSON'ga yozib, darrov qayta o'qiymiz. Xato yo'q, lekin natija boshqacha:</p>
        <CodeTabs
          tabs={[
            { label: "JavaScript", content: <CodeBlock lang="js" title="trip.mjs" highlight={[2, 15]} code={`const order = {
  id: 9007199254740993n, // 2^53 + 1
  paidAt: new Date("2026-12-29T09:00:00Z"),
  note: undefined,
  tags: new Set(["tez"]),
  rate: NaN,
};
try {
  JSON.stringify(order);
} catch (e) {
  console.log(e.message);
}

order.id = Number(order.id); // "tuzatdik"
const back = JSON.parse(JSON.stringify(order));
for (const k in order) {
  console.log(k.padEnd(6), order[k]?.constructor.name, "->", back[k]?.constructor.name, back[k]);
}`} output={`Do not know how to serialize a BigInt
id     Number -> Number 9007199254740992
paidAt Date -> String 2026-12-29T09:00:00.000Z
note   undefined -> undefined undefined
tags   Set -> Object {}
rate   Number -> undefined null`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="trip.py" highlight={[6, 9]} code={`import json
from datetime import datetime
from decimal import Decimal

order = {"id": 9007199254740993, "point": (41.3, 69.2), 7: "yetti", "rate": float("nan")}
print(json.loads(json.dumps(order)))
print(json.dumps({"rate": float("nan")}), "- bu JSON emas")

for v in datetime(2026, 12, 29), Decimal("0.10"), {"tez"}:
    try:
        json.dumps(v)
    except TypeError as e:
        print(e)`} output={`{'id': 9007199254740993, 'point': [41.3, 69.2], '7': 'yetti', 'rate': nan}
{"rate": NaN} - bu JSON emas
Object of type datetime is not JSON serializable
Object of type Decimal is not JSON serializable
Object of type set is not JSON serializable`} /> },
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[15, 30]} code={`package main

import (
	"encoding/json"
	"fmt"
	"time"
)

type Order struct {
	ID     int64          \`json:"id"\`
	PaidAt time.Time      \`json:"paid_at"\`
	Items  []string       \`json:"items"\`
	Photo  []byte         \`json:"photo"\`
	Meta   map[string]any \`json:"meta"\`
	note   string
}

func main() {
	o := Order{
		ID:     9007199254740993,
		PaidAt: time.Date(2026, 12, 29, 14, 0, 0, 0, time.FixedZone("", 5*3600)),
		Photo:  []byte("rasm"),
		Meta:   map[string]any{"id": int64(9007199254740993)},
		note:   "eshik oldida",
	}
	b, _ := json.Marshal(o)
	fmt.Println(string(b))

	var back Order
	json.Unmarshal(b, &back)
	fmt.Printf("id %d, note %q, meta.id %.0f (%T)\\n", back.ID, back.note, back.Meta["id"], back.Meta["id"])
}`} output={`{"id":9007199254740993,"paid_at":"2026-12-29T14:00:00+05:00","items":null,"photo":"cmFzbQ==","meta":{"id":9007199254740993}}
id 9007199254740993, note "", meta.id 9007199254740992 (float64)`} /> },
          ]}
        />
        <p>
          Sababi oddiy: JSON'da faqat oltita tur bor — obyekt, ro'yxat, matn, son, <code>true/false</code>, <code>null</code>. Sana, to'plam, bayt, pul uchun tur <strong>yo'q</strong>. Har kutubxona ularni o'zicha moslashtiradi: Python
          to'xtaydi, JavaScript esa jimgina o'zgartiradi. Go'da kichik harfli maydon umuman yozilmaydi, baytlar base64 matnga aylanadi (hajmi uchdan birga ko'payadi).
        </p>

        <h3>2. 98 MB lik fayl</h3>
        <p>
          Hisobot xizmati yarim million buyurtmali JSON fayl oldi. Uni ikki usulda o'qiymiz: butunlay xotiraga va <strong>oqim</strong> (stream) bilan, bittadan.
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[23, 37, 41]} code={`package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"os"
	"syscall"
)

type Order struct {
	ID    int64 \`json:"id"\`
	Total int64 \`json:"total"\`
	Items []struct {
		SKU string \`json:"sku"\`
		Qty int    \`json:"qty"\`
	} \`json:"items"\`
}

// whole: hammasi bir yo'la xotirada.
func whole(r io.Reader) (n int, sum int64, err error) {
	b, err := io.ReadAll(r)
	if err != nil {
		return 0, 0, err
	}
	var orders []Order
	err = json.Unmarshal(b, &orders)
	for _, o := range orders {
		sum += o.Total
	}
	return len(orders), sum, err
}

// stream: xotirada doim bitta buyurtma.
func stream(r io.Reader) (n int, sum int64, err error) {
	dec := json.NewDecoder(r)
	if _, err := dec.Token(); err != nil { // ochuvchi [
		return 0, 0, err
	}
	for dec.More() {
		var o Order
		if err := dec.Decode(&o); err != nil {
			return n, sum, fmt.Errorf("%d-buyurtma: %w", n+1, err)
		}
		n++
		sum += o.Total
	}
	_, err = dec.Token() // yopuvchi ]
	return n, sum, err
}

func main() {
	read := map[string]func(io.Reader) (int, int64, error){"whole": whole, "stream": stream}[os.Args[1]]
	n, sum, err := read(os.Stdin)
	if err != nil {
		log.Fatal(err)
	}
	var u syscall.Rusage
	syscall.Getrusage(syscall.RUSAGE_SELF, &u)
	fmt.Println(n, sum, u.Maxrss/1024, "MB")
}`} />
        <CodeBlock lang="bash" title="bitta fayl, ikki usul" code={`./stream whole < big.json
./stream stream < big.json`} output={`500000 196252500000 238 MB
500000 196252500000 7 MB`} />
        <p>
          Javob bir xil, vaqt ham (1,1 s atrofida), xotira esa 30 barobar atrofida farq qiladi. Bir vaqtda o'nta shunday so'rov kelsa, birinchi usul 2,4 GB so'raydi. Yozayotgan tomon ham sizniki bo'lsa, <strong>NDJSON</strong>{" "}
          qulay: har qatorda bitta mustaqil JSON. Faylning o'rtasidan davom etish ham oson.
        </p>

        <h3>3. Real loyiha: navbatdagi xabar</h3>
        <p>
          "Buyurtma to'landi" xabarining birinchi versiyasida summa oddiy son edi. Endi valyuta ham kerak. Eski xabarlar navbatda turibdi, ularni yo'qotib bo'lmaydi. Yechim: xabarni <strong>konvert</strong>ga solamiz, ustiga turi va versiyasini
          yozamiz.
        </p>
        <CodeBlock lang="go" title="events/events.go" highlight={[26, 30, 36, 43, 59]} code={`// Package events — navbatdagi "order.paid" xabarini yozish va o'qish.
package events

import (
	"encoding/json"
	"errors"
	"fmt"
	"time"
)

// OrderPaid — kod ishlatadigan ko'rinish. JSON teglari yo'q: u simga chiqmaydi.
type OrderPaid struct {
	OrderID int64
	Amount  Money
	PaidAt  time.Time
}

type Money struct {
	Value    int64  \`json:"value"\`
	Currency string \`json:"currency"\`
}

type envelope struct {
	Type string          \`json:"type"\`
	V    int             \`json:"v"\`
	Data json.RawMessage \`json:"data"\` // turini bilgunimizcha ochmaymiz
}

// Simdagi ko'rinishlar. Chiqarilgandan keyin o'zgartirilmaydi, yangisi qo'shiladi.
type orderPaidV1 struct {
	OrderID int64 \`json:"order_id"\`
	Amount  int64 \`json:"amount"\`  // so'm
	PaidAt  int64 \`json:"paid_at"\` // unix, sekund
}

type orderPaidV2 struct {
	OrderID int64     \`json:"order_id,string"\` // JavaScript uchun matn
	Amount  Money     \`json:"amount"\`
	PaidAt  time.Time \`json:"paid_at"\`
}

// ErrUnknown: xabar buzilmagan, lekin bu versiya uni bilmaydi. Tashlab yubormang.
var ErrUnknown = errors.New("events: notanish xabar")

func Encode(o OrderPaid) ([]byte, error) {
	data, err := json.Marshal(orderPaidV2{o.OrderID, o.Amount, o.PaidAt.UTC()})
	if err != nil {
		return nil, err
	}
	return json.Marshal(envelope{Type: "order.paid", V: 2, Data: data})
}

func Decode(b []byte) (OrderPaid, error) {
	var e envelope
	if err := json.Unmarshal(b, &e); err != nil {
		return OrderPaid{}, fmt.Errorf("events: %w", err)
	}
	switch fmt.Sprintf("%s/%d", e.Type, e.V) {
	case "order.paid/1":
		var d orderPaidV1
		err := json.Unmarshal(e.Data, &d)
		return OrderPaid{d.OrderID, Money{d.Amount, "UZS"}, time.Unix(d.PaidAt, 0).UTC()}, err
	case "order.paid/2":
		var d orderPaidV2
		err := json.Unmarshal(e.Data, &d)
		return OrderPaid(d), err
	}
	return OrderPaid{}, fmt.Errorf("%w: %s v%d", ErrUnknown, e.Type, e.V)
}`} />
        <p>
          Diqqat qiling: uchta alohida tur bor. <code>OrderPaid</code> bilan biznes kod ishlaydi, <code>orderPaidV1</code> va <code>V2</code> esa faqat simdagi ko'rinish. Shuning uchun ichki turni bemalol o'zgartirasiz. Testlar haqiqiy
          matnlarni saqlab turadi:
        </p>
        <CodeBlock lang="go" title="events/events_test.go" highlight={[12, 15, 33]} code={`package events

import (
	"errors"
	"testing"
	"time"
)

var want = OrderPaid{1042, Money{420000, "UZS"}, time.Date(2026, 12, 29, 9, 0, 0, 0, time.UTC)}

// Haqiqiy loyihada bu matnlar production'dan olinadi. Test o'tmasa, matnni emas, kodni tuzating.
var golden = map[string]string{
	"v1":                \`{"type":"order.paid","v":1,"data":{"order_id":1042,"amount":420000,"paid_at":1798534800}}\`,
	"v2":                \`{"type":"order.paid","v":2,"data":{"order_id":"1042","amount":{"value":420000,"currency":"UZS"},"paid_at":"2026-12-29T09:00:00Z"}}\`,
	"v2 + yangi maydon": \`{"type":"order.paid","v":2,"data":{"order_id":"1042","amount":{"value":420000,"currency":"UZS"},"paid_at":"2026-12-29T09:00:00Z","channel":"web"}}\`,
}

func TestOldMessagesStillWork(t *testing.T) {
	for name, msg := range golden {
		if got, err := Decode([]byte(msg)); err != nil || got != want {
			t.Errorf("%s: %+v, %v", name, got, err)
		}
	}
}

func TestEncode(t *testing.T) {
	b, err := Encode(want)
	if err != nil || string(b) != golden["v2"] {
		t.Errorf("%s, %v", b, err)
	}
}

func TestUnknownIsNotLost(t *testing.T) {
	if _, err := Decode([]byte(\`{"type":"order.paid","v":3,"data":{}}\`)); !errors.Is(err, ErrUnknown) {
		t.Error(err)
	}
	if _, err := Decode([]byte(\`{"type":"order\`)); err == nil || errors.Is(err, ErrUnknown) {
		t.Error(err)
	}
}`} output={`--- PASS: TestOldMessagesStillWork
--- PASS: TestEncode
--- PASS: TestUnknownIsNotLost`} />
        <p>
          Bular <strong>golden test</strong>: kimdir maydon nomini "chiroyliroq" qilsa, kompilyator indamaydi, bu test esa yiqiladi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <p>Klaviatura va ikkita gilamchali o'sha buyurtma, besh formatda:</p>
        <BarChart
          title="Bitta buyurtma hajmi"
          source="O'z o'lchovimiz: Go 1.26 (encoding/json, encoding/xml, encoding/gob, protobuf 1.36), msgpack (Python). Bir xil ma'lumot."
          unit="bayt"
          data={[
            { label: "XML", value: 277 },
            { label: "gob (Go)", value: 236 },
            { label: "JSON", value: 195 },
            { label: "MessagePack", value: 139 },
            { label: "Protobuf", value: 76 },
          ]}
        />
        <p>
          Protobuf 2,5 barobar kichik. Lekin tarmoqda ko'pincha <strong>gzip</strong> ham bor, u takrorlangan nomlarni o'zi siqadi:
        </p>
        <Compare
          head={["10 000 buyurtma", "Siqilmagan", "gzip bilan"]}
          rows={[
            ["JSON", "1 944 KB", "164 KB"],
            ["MessagePack", "1 373 KB", "132 KB"],
            ["gob", "794 KB", "125 KB"],
            ["Protobuf", "754 KB", "125 KB"],
          ]}
        />
        <p>
          Farq 2,6 dan 1,3 barobarga tushdi. Demak, faqat hajm uchun formatni almashtirishdan oldin siqishni yoqib ko'ring. Tezlikda farq saqlanadi:
        </p>
        <BarChart
          title="Bitta buyurtmani yozish va o'qish"
          source="O'z o'lchovimiz: Go 1.26 benchmark, 3 marta medianasi, i5-12400. JSON v2 — GOEXPERIMENT=jsonv2 bilan yig'ilgan o'sha kod."
          unit="ns"
          data={[
            { label: "JSON: yozish", value: 596 },
            { label: "JSON v2: yozish", value: 910 },
            { label: "Protobuf: yozish", value: 309 },
            { label: "JSON: o'qish", value: 2792 },
            { label: "JSON v2: o'qish", value: 1459 },
            { label: "Protobuf: o'qish", value: 644 },
          ]}
        />
        <p>
          O'qish yozishdan qimmat: har belgini tekshirish, nomni topish, xotira ajratish kerak. Ammo o'lchovni to'g'ri tushuning: 2 792 ns — 0,003 ms. Baza so'rovi 1 ms olsa, JSON uning mingdan uch qismi. Format tezligi ro'yxat uzun bo'lganda
          (10 000 ta buyurtma — 28 ms ga qarshi 6 ms) yoki servislar soniyasiga minglab xabar almashganda muhim bo'ladi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlatiladi?">
        <Callout type="production" title="Namunaviy senariy: bonuslar nega to'xtab qoldi?">
          <p>
            Do'kon chet el kartalarini qabul qila boshladi. Dasturchi xabardagi <code>"amount": 420000</code> ni <code>"amount": {"{"}"value": 420000, "currency": "UZS"{"}"}</code> ga o'zgartirdi. Do'kon testlari yashil, deploy muvaffaqiyatli.
          </p>
          <p>
            Bonus servisi esa son kutardi. Har xabarda "obyektni songa aylantirib bo'lmadi" xatosi chiqdi. Eng yomoni, kodi xatoni logga yozib, xabarni <strong>qabul qildim</strong> deb belgilardi. Navbat bo'sh, monitoring yashil, bonuslar
            esa yo'q.
          </p>
          <p>Jamoa uch narsani o'zgartirdi:</p>
          <ol>
            <li><strong>Tartib:</strong> avval hamma o'quvchilar ikkala versiyani tushunadigan bo'ladi, keyin yozuvchi yangisiga o'tadi, eski kod eng oxirida o'chiriladi (expand – migrate – contract).</li>
            <li><strong>Notanish xabar yo'qolmaydi:</strong> u alohida navbatga (dead letter queue) tushadi va ogohlantirish yuboradi. Servis yangilangach, qayta ishlanadi.</li>
            <li><strong>Golden testlar</strong> ikkala repoda ham turadi.</li>
          </ol>
        </Callout>
        <UseCases
          items={[
            { icon: "🌐", title: "Ommaviy API", body: "JSON. Uni istalgan mijoz tushunadi, xatoni ko'z bilan topasiz. gzip yoki brotli yoqilgan bo'lsin." },
            { icon: "🔁", title: "Ichki servislar", body: "Ko'p va mayda chaqiruvlar bo'lsa, Protobuf (gRPC). Asosiy foyda tezlikdan ham ko'ra ikki tomonga umumiy sxema." },
            { icon: "🗃️", title: "Kesh", body: "Redis'dagi qiymat ham xabar: deploy'dan keyin eski ko'rinishi qoladi. Kalitga versiya qo'shing: product:v2:kb-1." },
            { icon: "📊", title: "Tahlil", body: "Millionlab qator uchun NDJSON yoki ustunli format (Parquet): faqat kerakli ustun o'qiladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: baytlar ichida">
        <Callout type="senior" title="Protobuf'ni o'zimiz yozamiz">
          <p>
            Format sehrli ko'rinadi, aslida bitta qoida bor: har maydon oldida <strong>kalit</strong> turadi, u <code>raqam × 8 + tur</code>. Tur o'quvchiga keyingi bo'lak qayerda tugashini aytadi.
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[16, 20, 27]} code={`package main

import (
	"encoding/binary"
	"fmt"
	"os"
)

const (
	varint = 0 // son, uzunligi o'zidan bilinadi
	block  = 2 // uzunlik, keyin shuncha bayt: matn yoki ichki xabar
)

// key: maydon raqami va turi bitta sonda. Nom yozilmaydi.
func key(b []byte, num, kind int) []byte {
	return binary.AppendUvarint(b, uint64(num<<3|kind))
}

func putInt(b []byte, num int, v int64) []byte {
	if v == 0 {
		return b // nol yozilmaydi: o'quvchi yo'q maydonni nol deb biladi
	}
	return binary.AppendUvarint(key(b, num, varint), uint64(v))
}

func putBytes(b []byte, num int, v []byte) []byte {
	b = binary.AppendUvarint(key(b, num, block), uint64(len(v)))
	return append(b, v...)
}

func item(sku, name string, price, qty int64) []byte {
	b := putBytes(nil, 1, []byte(sku))
	b = putBytes(b, 2, []byte(name))
	b = putInt(b, 3, price)
	return putInt(b, 4, qty)
}

func main() {
	b := putInt(nil, 1, 1042)
	b = putBytes(b, 2, []byte("Ali Valiyev"))
	b = putBytes(b, 3, item("KB-1", "Klaviatura", 350000, 1))
	b = putBytes(b, 3, item("GL-2", "Gilamcha", 60000, 2))
	b = putInt(b, 4, 420000)
	b = putInt(b, 5, 1798534800)

	fmt.Println(len(b), "bayt")
	fmt.Printf("% x\\n", b[:16])
	os.WriteFile("order.pb", b, 0o644)
}`} output={`76 bayt
08 92 08 12 0b 41 6c 69 20 56 61 6c 69 79 65 76`} />
        <p>
          Natija rasmiy kutubxona chiqargan 76 bayt bilan bittama-bitta bir xil. Shu kod uchta muhim narsani tushuntiradi:
        </p>
        <ul>
          <li><strong>Nol yozilmaydi.</strong> proto3 da <code>qty = 0</code> va "qty yuborilmagan" bir xil ko'rinadi. Farqi kerak bo'lsa, maydonni <code>optional</code> deb belgilang.</li>
          <li><strong>1–15 raqamli maydonlar kaliti bitta bayt</strong>, 16 dan boshlab ikkita. Ko'p uchraydiganlariga kichik raqam bering.</li>
          <li><strong>Manfiy int64 doim 10 bayt oladi</strong> (−1 ni tekshirdik: kalit bilan 11). Manfiy sonlar ko'p bo'lsa, <code>sint64</code> turi bor.</li>
        </ul>
        <Callout type="senior" title="Bo'shagan raqamni qayta ishlatish">
          <p>
            Kimdir <code>customer = 2</code> ni o'chirib, o'rniga <code>promo = 2</code> qo'shdi. Turlari bir xil. Eski xabarni yangi sxema bilan ochamiz:
          </p>
        </Callout>
        <CodeTabs
          tabs={[
            { label: "raqam takrorlandi", content: <CodeBlock lang="bash" title="promo = 2 (qisqartirilgan)" highlight={[4]} code={`protoc --decode=Order reuse.proto < order.pb

id: 1042
promo: "Ali Valiyev"
total: 420000`} /> },
            { label: "tur o'zgardi", content: <CodeBlock lang="bash" title="string total = 4 (qisqartirilgan)" highlight={[6]} code={`protoc --decode=Order type.proto < order.pb

id: 1042
customer: "Ali Valiyev"
...
4: 420000      # notanish maydon bo'lib qoldi, total bo'sh`} /> },
            { label: "eski sxema", content: <CodeBlock lang="bash" title="items va paid_at ni bilmaydi (qisqartirilgan)" highlight={[6, 7]} code={`protoc --decode=Order old.proto < order.pb

id: 1042
customer: "Ali Valiyev"
total: 420000
3 { 1: "KB-1"  2: "Klaviatura"  3: 350000  4: 1 }
5: 1798534800`} /> },
          ]}
        />
        <p>
          Hech bir holatda xato chiqmadi. Mijozning ismi promokod bo'lib ko'rindi, summa yo'qoldi. Shuning uchun o'chirilgan maydon o'rniga <code>reserved 2;</code> va <code>reserved "customer";</code> yoziladi: endi <code>protoc</code>{" "}
          uni qayta ishlatishga ruxsat bermaydi. Uchinchi varaqda esa forward compatibility ishlab turibdi: eski sxema notanish maydonlarni tashlamay, raqami bilan saqlab qoldi.
        </p>
        <p>
          Yana bir trade-off: JSON'ni imzolasangiz (masalan to'lov tizimining webhook'i), imzoni <strong>kelgan xom baytlar</strong> ustida tekshiring. Obyektga o'qib, qayta yozsangiz, bo'sh joy yoki kalitlar tartibi o'zgaradi va to'g'ri imzo
          ham mos kelmaydi.
        </p>
      </Section>

      <Section id="taqqoslash" title="Taqqoslash">
        <Compare
          head={["Format", "Kuchli tomoni", "Qachon emas"]}
          rows={[
            ["JSON", "Hamma joyda ishlaydi, o'qiladi", "Katta sonlar, xom baytlar, juda ko'p mayda xabar"],
            ["Protobuf", "Ixcham, tez, sxema va kod generatsiyasi", "Ommaviy API, sxemasiz ochib ko'rish kerak bo'lsa"],
            ["MessagePack, CBOR", "JSON modeli, ikkilik ko'rinish, xom baytlar bor", "Sxema kerak bo'lsa; brauzerda kutubxona talab qiladi"],
            ["Avro", "Sxema bilan birga saqlash, Kafka va fayllar", "Oddiy ikki servis orasida ortiqcha"],
            ["CSV", "Excel, jadval, oddiy eksport", "Ichma-ich ma'lumot; turlar yo'q, vergul va qator tuzoqlari"],
            ["YAML, TOML", "Odam yozadigan sozlama", "Servislararo xabar"],
            ["pickle, gob, Java serialization", "Bitta til ichida qulay", "Boshqa til, uzoq saqlash, begona ma'lumot"],
          ]}
        />
        <p>
          Shubha bo'lsa, <strong>JSON + siqish</strong> bilan boshlang. O'tish uchun aniq sabab bo'lsin: o'lchangan protsessor vaqti, umumiy sxemaga ehtiyoj yoki juda katta hajm.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <h3>Simga nima chiqishini o'zingiz tanlang</h3>
        <DoDont
          badLabel="Yomon: baza obyektining o'zi"
          goodLabel="Yaxshi: alohida javob turi (DTO)"
          bad={<CodeBlock lang="go" code={`type Customer struct {
    ID           int64
    Name         string
    PasswordHash string
}

json.NewEncoder(w).Encode(customer)
// {"ID":7,"Name":"Ali",
//  "PasswordHash":"$2a$10$abc"}`} />}
          good={<CodeBlock lang="go" code={`type customerResponse struct {
    ID   int64  \`json:"id,string"\`
    Name string \`json:"name"\`
}

func toResponse(c Customer) customerResponse {
    return customerResponse{ID: c.ID, Name: c.Name}
}
// {"id":"7","name":"Ali"}`} />}
        />
        <p>
          <strong>DTO</strong> (data transfer object) — faqat uzatish uchun tur. <code>PasswordHash</code> ga <code>json:"-"</code> qo'yish ham yordam beradi, lekin ertaga qo'shilgan yangi maxfiy maydon yana chiqib ketadi. DTO'da esa hech narsa
          o'z-o'zidan qo'shilmaydi.
        </p>
        <h3>Begona baytlarga chegara qo'ying</h3>
        <DoDont
          badLabel="Yomon: qancha kelsa, shuncha"
          goodLabel="Yaxshi: chegara va aniq javob"
          bad={<CodeBlock lang="go" code={`b, _ := io.ReadAll(r.Body)
json.Unmarshal(b, &in)
// 5 GB yuborilsa, 5 GB o'qiydi
// xato e'tiborsiz qoldi`} />}
          good={<CodeBlock lang="go" code={`r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
err := json.NewDecoder(r.Body).Decode(&in)

var tooBig *http.MaxBytesError
switch {
case errors.As(err, &tooBig):
    http.Error(w, "so'rov juda katta", 413)
    return
case err != nil:
    http.Error(w, "JSON noto'g'ri", 400)
    return
}`} />}
        />
        <ul>
          <li>Vaqtni zona bilan yozing: <code>2026-12-29T09:00:00Z</code> (RFC 3339). Pulni butun son va valyuta bilan.</li>
          <li>Chop etilgan maydon nomi yoki raqami — shartnoma. Uni o'zgartirmang, yangisini qo'shing.</li>
          <li>Ro'yxat bo'sh bo'lsa, <code>null</code> emas, <code>[]</code> qaytaring.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Begona ma'lumotni pickle bilan o'qish">
          <p>
            Ba'zi formatlar ma'lumotni emas, <strong>obyektni qanday qurishni</strong> saqlaydi: Python <code>pickle</code>, Java <code>ObjectInputStream</code>, PHP <code>unserialize</code>. Ularda baytlarni yozgan odam sizning
            serveringizda qaysi kod ishlashini tanlay oladi:
          </p>
        </Callout>
        <CodeBlock lang="python" title="gift.py" highlight={[6, 11]} code={`import json
import pickle


class Gift:
    def __reduce__(self):  # "meni qanday tiklash kerak": istalgan funksiya va argument
        return print, ("begona kod ishladi",)


data = pickle.dumps(Gift())  # tarmoqdan kelgan baytlar deb faraz qiling
pickle.loads(data)

try:
    json.loads(data)
except ValueError as e:
    print("json:", type(e).__name__)`} output={`begona kod ishladi
json: UnicodeDecodeError`} />
        <p>
          Biz natijani hatto ishlatmadik, o'qishning o'zi yetdi. Python hujjatining o'zida "faqat ishonchli ma'lumotni oching" deyilgan. Java'da 2015-yilda shu turdagi zaiflik Oracle WebLogic'da topildi (CVE-2015-4852, 10 balldan 9,8).
          Cookie, so'rov, yuklangan fayl, umumiy navbat uchun <strong>JSON yoki Protobuf</strong> ishlating. Ular faqat ma'lumot beradi, kodni siz yozasiz.
        </p>
        <Callout type="danger" title="Katta raqamli ID son sifatida">
          <p>
            JavaScript'da son 2⁵³ dan keyin aniqligini yo'qotadi: <code>9007199254740993</code> brauzerda <code>…992</code> bo'ladi va foydalanuvchi <strong>begona buyurtmani</strong> ochadi. Go'da <code>any</code> ga o'qilsa ham shunday.
            Twitter 2010-yilda 64 bitli ID'ga o'tganda aynan shu sabab javobga matnli <code>id_str</code> maydonini qo'shgan. Yechim: ID'ni boshidan matn qilib yuboring, Go'da buning uchun <code>json:"id,string"</code> yetadi.
          </p>
        </Callout>
        <Callout type="warning" title="Zonasiz sana">
          <p>Bitta kun, uch xil yozuv, Toshkentdagi brauzer:</p>
        </Callout>
        <CodeBlock lang="js" title="date.mjs" highlight={[3]} code={`process.env.TZ = "Asia/Tashkent";

for (const s of ["2026-12-29", "2026-12-29T00:00", "2026-12-29T00:00+05:00"]) {
  console.log(s.padEnd(22), new Date(s).toISOString());
}`} output={`2026-12-29             2026-12-29T00:00:00.000Z
2026-12-29T00:00       2026-12-28T19:00:00.000Z
2026-12-29T00:00+05:00 2026-12-28T19:00:00.000Z`} />
        <p>
          Faqat sana UTC deb, sana va vaqt esa mahalliy deb o'qildi: 5 soat farq. Aniq lahza uchun doim zona yozing. Tug'ilgan kun kabi <strong>lahza bo'lmagan</strong> sanani esa matn holida qoldiring va <code>Date</code> ga aylantirmang.
        </p>
        <Callout type="warning" title="Bo'sh ro'yxat null bo'lib ketdi">
          <p>
            Go'da nil slice <code>null</code> bo'lib yoziladi. Frontend <code>order.items.map(...)</code> qilsa, faqat mahsulotsiz buyurtmada sahifa qulaydi. DTO yasaydigan funksiyada <code>make([]Item, 0, n)</code> bilan boshlang.
          </p>
        </Callout>
        <Callout type="warning" title="Takror kalitlar">
          <p>
            <code>{`{"total": 1, "TOTAL": 2, "Total": 3}`}</code> ni Go'ning <code>encoding/json</code> paketi bitta <code>Total</code> maydoniga o'qiydi va <strong>3</strong> beradi: harf kattaligiga qaramaydi, oxirgisi yutadi. JavaScript
            uchta alohida maydon ko'radi. Bir servis tekshirib, boshqasi bajaradigan tizimda bu teshik: birinchisi 1 ni tekshiradi, ikkinchisi 3 ni yechadi. Yechim: kelgan matnni uzatmang, tekshirilgan obyektdan qayta yozing. Go'ning yangi{" "}
            <code>encoding/json/v2</code> paketi takror kalitni xato deb qaytaradi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Serializatsiya nima va nega xotirani shundayligicha yuborib bo'lmaydi?", a: <p>Obyektni mustaqil baytlar qatoriga aylantirish. Xotirada ko'rsatkichlar bor, ular faqat shu jarayon ichida ma'noga ega. Bundan tashqari, maydonlar joylashuvi, bayt tartibi va turlar til, kompilyator va protsessorga bog'liq. Serializatsiya kelishilgan, ulardan mustaqil ko'rinish beradi.</p> },
            { q: "JSON va Protobuf orasida qanday tanlaysiz?", a: <p>Ommaviy API va kam yuklamali joyda JSON: hamma tushunadi, tekshirish oson. Ichki, ko'p chaqiriladigan servislarda Protobuf: ixcham, tez, umumiy sxema va kod generatsiyasi beradi. Hajm sabab bo'lsa, avval gzip'ni o'lchayman: bizning misolda farq 2,6 dan 1,3 barobarga tushgan edi.</p> },
            { q: "Backward va forward compatibility farqi nima? Nega ikkalasi ham kerak?", a: <p>Backward — yangi kod eski ma'lumotni o'qiydi, forward — eski kod yangi ma'lumotni o'qiydi. Bosqichma-bosqich deploy paytida ikkala versiya birga ishlaydi, navbat va bazada esa eski yozuvlar qoladi. Rollback qilinsa ham eski kod yangi yozuvlarga duch keladi.</p> },
            { q: "Protobuf'da maydonni qanday xavfsiz o'chirasiz?", a: <p>Avval hech kim o'qimayotganiga ishonch hosil qilaman, keyin maydonni olib tashlab, raqami va nomini reserved qilaman. Raqam qayta ishlatilsa, eski xabardagi qiymat xatosiz, boshqa ma'noda o'qiladi.</p> },
            { q: "Ishonchsiz ma'lumotni deserializatsiya qilishning xavfi nimada?", a: <p>pickle yoki Java ObjectInputStream kabi formatlar obyekt qurish jarayonida kod ishga tushiradi, natijada masofadan kod bajarish mumkin. Ma'lumot formatlarida (JSON, Protobuf) bu yo'q, lekin hajm, ichma-ichlik chuqurligi va turlar tekshirilishi kerak: aks holda xotira yoki stek tugaydi.</p> },
            { q: "PATCH so'rovida \"yuborilmagan\" va null ni qanday ajratasiz?", a: <p>Oddiy maydon yoki bitta ko'rsatkich yetmaydi: ikkalasi ham nil bo'ladi. Go'da o'z UnmarshalJSON metodi bor uch holatli tur yozaman, u faqat kalit matnda bo'lsa chaqiriladi. JavaScript'da "note" in body tekshiruvi yetadi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Protobuf xabarida customer maydonining nomi qayerda?", options: ["Xabar ichida, qiymatdan oldin", "Faqat .proto faylda, xabarda raqami bor", "Xabar oxiridagi lug'atda"], answer: 1, explain: "Shuning uchun ixcham va shuning uchun ikkala tomonda sxema bo'lishi shart." },
            { q: "JSON'da amount sondan obyektga o'zgaradi. To'g'ri tartib qaysi?", options: ["Avval yozuvchi, keyin o'quvchilar", "Hammasi bir vaqtda deploy qilinadi", "Avval o'quvchilar ikkalasini tushunadi, keyin yozuvchi o'tadi"], answer: 2, explain: "\"Bir vaqtda\" amalda bo'lmaydi: bosqichli deploy va navbatdagi eski xabarlar bor." },
            { q: "JSON.parse(\"9007199254740993\") nima beradi?", options: ["9007199254740993", "9007199254740992", "Xato"], answer: 1, explain: "Son 2⁵³ dan katta, double unga eng yaqin qiymatni oladi. Xato ham, ogohlantirish ham yo'q." },
            { q: "2 GB lik JSON massivni qanday o'qiysiz?", options: ["Serverga ko'proq xotira beramiz", "Oqim bilan, elementma-element", "Protobuf'ga o'tamiz"], answer: 1, explain: "Oqimda xotira fayl hajmiga bog'liq emas: 98 MB fayl 7–8 MB bilan o'qildi." },
            { q: "Foydalanuvchi cookie'sidagi sessiyani pickle.loads bilan o'qish nega xavfli?", options: ["Sekin ishlaydi", "O'qishning o'zi begona kodni ishga tushirishi mumkin", "Matnlar buziladi"], answer: 1, explain: "Cookie foydalanuvchi qo'lida. pickle obyekt qurish ko'rsatmalarini bajaradi." },
            { q: "Eski servis v3 xabarni tushunmadi. Nima qilsin?", options: ["Logga yozib, qabul qildim desin", "Chetga olib qo'ysin va ogohlantirsin", "To'xtovsiz qayta o'qisin"], answer: 1, explain: "Birinchisida ma'lumot yo'qoladi, uchinchisida bitta xabar butun navbatni to'sib qo'yishi mumkin." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Baytlarni qo'lda o'qing"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="text" title="tahlil" code={`08        8 = 1 × 8 + 0   1-maydon, varint
92 08     18 + 8 × 128    = 1042
12        18 = 2 × 8 + 2  2-maydon, uzunlikli
0b        11 bayt
41 … 76   "Ali Valiyev"
20        32 = 4 × 8 + 0  4-maydon, varint
a0 d1 19  32 + 81 × 128 + 25 × 16384 = 420000`} />
              <CodeBlock lang="bash" title="sxemasiz tekshirish" code={`printf '\\x08\\x92\\x08\\x12\\x0b\\x41\\x6c\\x69\\x20\\x56\\x61\\x6c\\x69\\x79\\x65\\x76\\x20\\xa0\\xd1\\x19' |
  protoc --decode_raw`} output={`1: 1042
2: "Ali Valiyev"
4: 420000`} />
              <p>
                Sxemasiz ham tuzilish ko'rinadi, ma'no esa yo'q: 420000 summami yoki mijoz raqami, buni faqat <code>.proto</code> aytadi. Nomlar ko'rinmasligi himoya emas: shifrlash alohida ish.
              </p>
            </>
          }
        >
          <p>
            Log'da shu baytlar bor: <code>08 92 08 12 0b 41 6c 69 20 56 61 6c 69 79 65 76 20 a0 d1 19</code>. Qog'oz va kalkulyator bilan har maydonning raqami, turi va qiymatini toping. Eslatma: kalit = raqam × 8 + tur, varint'da 0x80 biti
            "davomi bor" degani.
          </p>
        </Exercise>
        <Exercise
          title="2. Yuborilmagan, null va bo'sh"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[9, 16, 32]} code={`package main

import (
	"encoding/json"
	"fmt"
)

// Field — PATCH uchun uch holat: yuborilmagan, null, qiymat.
type Field[T any] struct {
	Set   bool
	Value *T // Set bo'lsa va nil bo'lsa — null kelgan
}

// UnmarshalJSON faqat maydon matnda bo'lsa chaqiriladi, null uchun ham.
func (f *Field[T]) UnmarshalJSON(b []byte) error {
	f.Set = true
	return json.Unmarshal(b, &f.Value)
}

type Patch struct {
	Note Field[string] \`json:"note"\`
	Qty  Field[int]    \`json:"qty"\`
}

func main() {
	for _, body := range []string{\`{}\`, \`{"note": null}\`, \`{"note": "", "qty": 3}\`} {
		var p Patch
		if err := json.Unmarshal([]byte(body), &p); err != nil {
			panic(err)
		}
		switch {
		case !p.Note.Set:
			fmt.Println(body, "-> note ga tegmaymiz")
		case p.Note.Value == nil:
			fmt.Println(body, "-> note = NULL")
		default:
			fmt.Printf("%s -> note = %q\\n", body, *p.Note.Value)
		}
	}
}`} output={`{} -> note ga tegmaymiz
{"note": null} -> note = NULL
{"note": "", "qty": 3} -> note = ""`} />
              <p>
                Butun hiyla <code>UnmarshalJSON</code> ning chaqirilishida: kalit matnda bo'lmasa, metod umuman ishlamaydi va <code>Set</code> false bo'lib qoladi. <code>null</code> uchun esa chaqiriladi.
              </p>
            </>
          }
        >
          <p>
            <code>PATCH /orders/1042</code> buyurtmaning faqat yuborilgan maydonlarini o'zgartiradi. <code>{"{}"}</code> — izohga tegma, <code>{`{"note": null}`}</code> — izohni o'chir, <code>{`{"note": ""}`}</code> — bo'sh matn yoz. Uchala
            holatni ajratadigan umumiy <code>Field[T]</code> turini yozing.
          </p>
        </Exercise>
        <Exercise
          title="3. Kelajakdan kelgan xabarni o'qing"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="skip/wire.go" highlight={[25, 35, 44, 24]} code={`// Package skip — protobuf xabarini sxemasiz, maydonma-maydon o'qish.
package skip

import (
	"encoding/binary"
	"errors"
)

var ErrBroken = errors.New("skip: xabar buzilgan")

// Order — eski servis biladigan maydonlar. Yangi xabarda ko'prog'i bo'lishi mumkin.
type Order struct {
	ID       int64
	Customer string
	Total    int64
}

func Decode(b []byte) (o Order, err error) {
	for len(b) > 0 {
		key, n := binary.Uvarint(b)
		if n <= 0 {
			return o, ErrBroken
		}
		b = b[n:]
		num, kind := key>>3, key&7

		// Uzunlik faqat turga bog'liq, shuning uchun notanish maydondan ham sakrab o'tamiz
		var value uint64
		var data []byte
		switch kind {
		case 0: // varint
			if value, n = binary.Uvarint(b); n <= 0 {
				return o, ErrBroken
			}
		case 1, 5: // qat'iy 8 yoki 4 bayt
			if n = 8; kind == 5 {
				n = 4
			}
			if len(b) < n {
				return o, ErrBroken
			}
		case 2: // uzunlik va baytlar
			size, m := binary.Uvarint(b)
			if m <= 0 || size > uint64(len(b)-m) { // begona songa ishonmaymiz
				return o, ErrBroken
			}
			data = b[m : m+int(size)]
			n = m + int(size)
		default:
			return o, ErrBroken
		}
		b = b[n:]

		switch {
		case num == 1 && kind == 0:
			o.ID = int64(value)
		case num == 2 && kind == 2:
			o.Customer = string(data)
		case num == 4 && kind == 0:
			o.Total = int64(value)
		}
	}
	return o, nil
}`} />
              <CodeBlock lang="go" title="skip/wire_test.go" highlight={[18, 26, 33]} code={`package skip

import (
	"testing"

	"google.golang.org/protobuf/proto"
	"shop/shoppb"
)

func sample() []byte {
	b, _ := proto.Marshal(&shoppb.Order{
		Id: 1042, Customer: "Ali Valiyev", Total: 420000, PaidAt: 1798534800,
		Items: []*shoppb.Item{{Sku: "KB-1", Name: "Klaviatura", Price: 350000, Qty: 1}},
	})
	return b
}

func TestSkipsUnknownFields(t *testing.T) {
	got, err := Decode(sample())
	if want := (Order{1042, "Ali Valiyev", 420000}); err != nil || got != want {
		t.Errorf("%+v, %v", got, err)
	}
}

// Buzilgan yoki yovuz baytlar xato berishi mumkin, lekin panic bermasligi kerak.
func FuzzDecode(f *testing.F) {
	f.Add(sample())
	f.Add([]byte{0x12, 0xff, 0xff, 0xff, 0xff, 0x0f})
	f.Fuzz(func(t *testing.T, b []byte) {
		got, err := Decode(b)
		var want shoppb.Order
		if err == nil && proto.Unmarshal(b, &want) == nil && got.ID != want.Id {
			t.Errorf("% x: %d, kutubxona %d", b, got.ID, want.Id)
		}
	})
}`} output={`--- PASS: TestSkipsUnknownFields
--- PASS: FuzzDecode
    --- PASS: FuzzDecode/seed#0
    --- PASS: FuzzDecode/seed#1`} />
              <p>
                <code>go test -fuzz=FuzzDecode -fuzztime=10s ./skip</code> 1,9 million tasodifiy xabar sinadi va panic topmadi. Eng muhim qator — <code>size {">"} uint64(len(b)-m)</code>: uzunlikni <strong>xabar yuborgan odam</strong> yozgan. Unga
                ishonib xotira ajratsangiz yoki kessangiz, bitta 6 baytli xabar serverni yiqitadi.
              </p>
            </>
          }
        >
          <p>
            Protobuf xabarini kutubxonasiz o'qiydigan <code>Decode([]byte) (Order, error)</code> yozing. U faqat 1, 2 va 4-maydonlarni biladi, qolganlaridan sakrab o'tsin. Buzilgan baytlarda xato qaytarsin, lekin hech qachon panic bermasin. Buni
            fuzz test bilan isbotlang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Serializatsiya obyektni ko'rsatkichlarsiz, til va kompyuterdan mustaqil baytlarga aylantiradi.",
            "JSON nomlarni o'zi bilan olib yuradi, Protobuf raqam yuboradi va sxema talab qiladi.",
            "Borib-kelgan obyekt aynan o'sha emas: sana, katta son, to'plam va null ni tekshiring.",
            "Avval o'quvchilar, keyin yozuvchi yangilanadi. Notanish xabar chetga olinadi, tashlanmaydi.",
            "Protobuf raqami abadiy: o'chirilsa, reserved.",
            "Katta ma'lumot oqim bilan o'qiladi, begona ma'lumot hajm chegarasi bilan.",
            "pickle va unga o'xshashlar bilan begona baytlarni ochmang.",
            "Simdagi tur (DTO) va ichki tur alohida bo'lsin.",
          ]}
        />
        <p>
          Shu bilan 2-bo'lim "Dasturlash asoslari" tugadi. Keyingi bo'lim algoritmlar haqida: <Link href="/learn/3-1">3.1 Big O</Link>.
        </p>
      </Section>
    </>
  );
}
