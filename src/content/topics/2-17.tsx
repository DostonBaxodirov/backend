import Link from "next/link";
import {
  Callout,
  CodeBlock,
  CodeTabs,
  Compare,
  DoDont,
  Exercise,
  Interview,
  KeyPoints,
  LineChart,
  Quiz,
  Section,
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { Backtrack } from "@/components/viz/2-17-backtrack";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.17",
  summary: "Regular expression: matndan naqsh bo'yicha qidirish, tekshirish va almashtirish. Belgilar, guruhlar, ochko'zlik, ikki xil dvigatel, serverni to'xtatib qo'yadigan naqsh va undan himoya.",
  level: "o'rta",
  minutes: 55,
  prerequisites: ["2-16"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Mijoz telefonini yozdi: <code>+998 90 123-45-67</code>. Boshqasi <code>(90) 1234567</code> deb yozdi. Uchinchisi bitta raqamni tushirib qoldirdi. Buni oddiy <code>if</code> va
          sikl bilan tekshirsangiz, yigirma-o'ttiz qator kod chiqadi, yangi yozilish shakli paydo bo'lsa, yana o'zgaradi.
        </p>
        <p>
          <strong>Regular expression</strong> (regex) — matn qanday <strong>ko'rinishda</strong> bo'lishini aytadigan qisqa yozuv. "To'qqizta raqam, oldida 998 bo'lishi ham, bo'lmasligi ham
          mumkin" degan gap bitta qatorga sig'adi. Validatsiya, log tahlili, matnni almashtirish, routing — backend'da u hamma joyda.
        </p>
        <Callout type="warning">
          <p>
            Regex'ning ikki yuzi bor. Noto'g'ri yozilgan naqsh begona saytni o'zingizniki deb qabul qiladi. Yomon tuzilgani esa <strong>28 ta belgi</strong> bilan butun serverni 12 soniya to'xtatadi.
            Ikkalasini ham shu darsda o'lchab ko'ramiz va yechimini yozamiz.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: bozordagi tavsif">
        <Callout type="analogy">
          <p>
            Do'stingizni bozorga yubordingiz: "Qizil olma kerak, dog'siz, uchtadan beshtagacha". Siz aniq olmani ko'rsatmadingiz, <strong>tavsif</strong> berdingiz. Mos kelganini u o'zi topadi. Regex
            ham shunday tavsif.
          </p>
          <p>
            Endi labirintni tasavvur qiling. Bir odam bitta yo'lakdan oxirigacha boradi, tupik chiqsa, oxirgi ayrilishga <strong>qaytib</strong>, boshqasini sinaydi. Boshqa safar yuz kishi kiradi va har
            ayrilishda bo'linadi, hamma yo'l <strong>birga</strong> tekshiriladi. Birinchisi odatda tez topadi, lekin yomon labirintda umri o'tadi. Ikkinchisi sekinroq qadam tashlaydi, lekin
            vaqtini oldindan aytsa bo'ladi. Regex dvigatellari ham aynan shu ikki xil.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Alifbo</h3>
        <p>Oddiy harf o'zini bildiradi, bir nechta belgi esa maxsus:</p>
        <Compare
          head={["Yozuv", "Ma'nosi", "Misol"]}
          rows={[
            [".", "Istalgan bitta belgi (yangi qatordan boshqa)", "a.c → abc, a-c"],
            ["\\d \\w \\s", "Raqam; harf, raqam yoki _; bo'sh joy", "\\d\\d → 42"],
            ["[abc] [a-z]", "Ro'yxatdagi bitta belgi", "[A-Z] → K"],
            ["[^>]", "Ro'yxatda yo'q bitta belgi", "[^>] → > dan boshqa hammasi"],
            ["* + ?", "0+, 1+, 0 yoki 1 marta", "\\d+ → 350000"],
            ["{3} {3,8}", "Aniq 3 marta; 3 dan 8 gacha", "\\d{9}"],
            ["^ $", "Matn boshi va oxiri (belgi emas, joy)", "^\\d+$ → faqat raqam"],
            ["\\b", "So'z chegarasi (joy)", "\\bKB\\b"],
            ["a|b", "Yo u, yo bu", "GET|POST"],
            ["\\.", "Maxsus belgining o'zi", "shop\\.uz"],
          ]}
        />
        <h3>2. Qavslar</h3>
        <ul>
          <li><code>( )</code> guruhlaydi va mos kelgan qismni <strong>eslab qoladi</strong>.</li>
          <li><code>(?: )</code> faqat guruhlaydi. Qism kerak bo'lmasa, shuni yozing.</li>
          <li>
            <code>{"(?P<status>\\d{3})"}</code> nom beradi. JavaScript'da <code>P</code> yozilmaydi: <code>{"(?<status>\\d{3})"}</code>. Uchtadan ko'p guruh bo'lsa, nomsiz o'qib bo'lmaydi.
          </li>
        </ul>
        <h3>3. Ochko'z va dangasa</h3>
        <p>
          <code>+</code> va <code>*</code> sukut bo'yicha <strong>ochko'z</strong>: iloji boricha ko'p oladi. <code>{"<.+>"}</code> naqshi <code>{"<b>Qora</b>"}</code> da birinchi tegni emas,{" "}
          <strong>butun matnni</strong> topadi. Orqasiga <code>?</code> qo'shilsa, <strong>dangasa</strong> bo'ladi: <code>{"<.+?>"}</code> imkon qadar kam oladi. Uchinchi yo'l eng aniq:{" "}
          <code>{"<[^>]+>"}</code>, "yopilish belgisidan boshqa hammasi".
        </p>
        <h3>4. Uch xil ish</h3>
        <ul>
          <li><strong>Tekshirish:</strong> butun matn mosmi? <code>^</code> va <code>$</code> shart, aks holda ichidan bir parchasi topilsa ham "ha" chiqadi.</li>
          <li><strong>Qidirish:</strong> matn ichidan parchalarni olish.</li>
          <li><strong>Almashtirish:</strong> topilganini boshqa narsaga o'zgartirish.</li>
        </ul>
        <h3>5. Naqsh ham dastur</h3>
        <p>
          <Link href="/learn/2-16">2.16-darsdagi</Link> yo'l bu yerda ham bor: naqsh matni daraxtga, keyin buyruqlar ro'yxatiga yig'iladi. Uni bajaradigan dvigatel ikki xil bo'ladi:{" "}
          <strong>orqaga qaytadigan</strong> (JavaScript, Python, Java, PHP) va <strong>hamma yo'lni birga yuritadigan</strong> (Go, Rust, Google'ning RE2 kutubxonasi).
        </p>
      </Section>

      <Section id="vizual" title="Dvigatel nima qilyapti?">
        <p>
          Bu orqaga qaytadigan dvigatel. Avval <code>{"<.+>"}</code> bilan qadamlab boring: matn oxirigacha yutib yuborib, keyin orqaga qaytadi. So'ng <code>{"<.+?>"}</code> bilan solishtiring. Oxirida{" "}
          <code>^(\w+\s?)*$</code> ni oling va <code>Ali</code> dan <code>Ali!</code> ga, undan <code>Ali Vali!</code> ga o'ting. Tekshiruvlar soniga qarang.
        </p>
        <Backtrack />
        <p>
          Oxirgi naqsh "so'zlar, orasida bo'sh joy" deb o'ylab yozilgan. Muammo: <code>Ali</code> ni necha xil bo'lish mumkin? <code>Ali</code>, <code>Al+i</code>, <code>A+li</code>, <code>A+l+i</code>. Bo'sh joy{" "}
          <strong>shart emas</strong>, demak hammasi to'g'ri. Matn mos kelsa, birinchi yo'l yetadi. Oxirida <code>!</code> turgan bo'lsa, dvigatel rad etishdan oldin <strong>hamma bo'linishni</strong> sinab chiqadi.
        </p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Telefonni bir ko'rinishga keltirish</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[9, 10, 14]} code={`package main

import (
	"fmt"
	"regexp"
)

var (
	junk  = regexp.MustCompile(\`[\\s()-]+\`)
	phone = regexp.MustCompile(\`^(?:\\+?998)?(\\d{9})$\`)
)

func normalize(s string) (string, bool) {
	m := phone.FindStringSubmatch(junk.ReplaceAllString(s, ""))
	if m == nil {
		return "", false
	}
	return "+998" + m[1], true // m[0] — hammasi, m[1] — birinchi qavs
}

func main() {
	for _, s := range []string{"+998 90 123-45-67", "(90) 1234567", "90 123 45", "90 123 45 67 8"} {
		p, ok := normalize(s)
		fmt.Printf("%-18s %v %s\\n", s, ok, p)
	}
}`} output={`+998 90 123-45-67  true +998901234567
(90) 1234567       true +998901234567
90 123 45          false
90 123 45 67 8     false`} /> },
            { label: "JavaScript", content: <CodeBlock lang="js" title="phone.mjs" highlight={[1, 2, 5]} code={`const JUNK = /[\\s()-]+/g;
const PHONE = /^(?:\\+?998)?(\\d{9})$/;

function normalize(s) {
  const m = PHONE.exec(s.replace(JUNK, ""));
  return m ? "+998" + m[1] : null;
}

for (const s of ["+998 90 123-45-67", "(90) 1234567", "90 123 45", "90 123 45 67 8"]) {
  console.log(s.padEnd(18), normalize(s));
}`} output={`+998 90 123-45-67  +998901234567
(90) 1234567       +998901234567
90 123 45          null
90 123 45 67 8     null`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="phone.py" highlight={[3, 4, 7]} code={`import re

JUNK = re.compile(r"[\\s()-]+")
PHONE = re.compile(r"(?:\\+?998)?([0-9]{9})")  # \\d boshqa yozuvdagi raqamlarni ham oladi

def normalize(s):
    m = PHONE.fullmatch(JUNK.sub("", s))  # fullmatch: ^ va $ kerak emas
    return "+998" + m[1] if m else None

for s in ["+998 90 123-45-67", "(90) 1234567", "90 123 45", "90 123 45 67 8"]:
    print(s.ljust(18), normalize(s))`} output={`+998 90 123-45-67  +998901234567
(90) 1234567       +998901234567
90 123 45          None
90 123 45 67 8     None`} /> },
          ]}
        />
        <p>
          Bitta ulkan naqsh o'rniga ikki oddiy qadam: avval bo'sh joy, qavs va chiziqchalar olib tashlanadi, keyin qolgani tekshiriladi. Bazaga <strong>doim bir ko'rinishda</strong> yoziladi, aks holda bitta
          mijoz ikki marta ro'yxatdan o'tadi. Naqshlar funksiyadan tashqarida: bir marta yig'iladi.
        </p>

        <h3>2. Log qatorini bo'laklarga ajratish</h3>
        <p>Nginx jurnalidan qaysi yo'l sekin ekanini bilmoqchimiz. Mahsulot raqamlari farqli, shuning uchun ularni <code>{"{id}"}</code> ga almashtiramiz:</p>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[17, 18, 28, 32]} code={`package main

import (
	"fmt"
	"regexp"
	"strconv"
	"strings"
)

const log = \`10.0.0.7 - - [29/Dec/2026:12:01:05 +0500] "GET /api/products/1 HTTP/1.1" 200 512 0.020
10.0.0.9 - - [29/Dec/2026:12:01:05 +0500] "GET /api/products/77 HTTP/1.1" 200 498 0.310
10.0.0.7 - - [29/Dec/2026:12:01:06 +0500] "POST /orders HTTP/1.1" 201 64 0.045
10.0.0.3 - - [29/Dec/2026:12:01:06 +0500] "GET /api/products/5?ref=a%22b HTTP/1.1" 404 19 0.004
buzuq qator\`

var (
	line = regexp.MustCompile(\`^\\S+ \\S+ \\S+ \\[[^\\]]+\\] "(?P<method>[A-Z]+) (?P<path>[^ ?"]+)[^"]*" (?P<status>\\d{3}) \\d+ (?P<sec>[\\d.]+)$\`)
	id   = regexp.MustCompile(\`/\\d+\`)

	method, path = line.SubexpIndex("method"), line.SubexpIndex("path")
	status, sec  = line.SubexpIndex("status"), line.SubexpIndex("sec")
)

func main() {
	slowest := map[string]float64{}
	for row := range strings.Lines(log) {
		m := line.FindStringSubmatch(strings.TrimSpace(row))
		if m == nil {
			fmt.Printf("tushunarsiz qator: %q\\n", row)
			continue
		}
		route := m[method] + " " + id.ReplaceAllString(m[path], "/{id}")
		t, _ := strconv.ParseFloat(m[sec], 64)
		slowest[route] = max(slowest[route], t)
		fmt.Println(m[status], route, t)
	}
	fmt.Println("eng sekini:", slowest)
}`} output={`200 GET /api/products/{id} 0.02
200 GET /api/products/{id} 0.31
201 POST /orders 0.045
404 GET /api/products/{id} 0.004
tushunarsiz qator: "buzuq qator"
eng sekini: map[GET /api/products/{id}:0.31 POST /orders:0.045]`} /> },
            { label: "Terminal", content: <CodeBlock lang="bash" title="bir martalik savol uchun shu yetadi" code={`grep -oP '"[A-Z]+ \\K[^ ?"]+' access.log | sed -E 's#/[0-9]+#/{id}#g' | sort | uniq -c | sort -rn`} output={`      3 /api/products/{id}
      1 /orders`} /> },
          ]}
        />
        <p>
          Naqshda <code>.*</code> yo'q. Har bo'lak o'zining chegarasini biladi: <code>[^ ?"]+</code> — bo'sh joy, so'roq yoki qo'shtirnoqqacha. Shunday naqsh tez ishlaydi va kutilmagan joyni yutib yubormaydi. Mos
          kelmagan qatorni esa <strong>jim tashlab ketmang</strong>, sanab boring: log formati o'zgarganini shundan bilasiz.
        </p>

        <h3>3. Real loyiha: jurnalga shaxsiy ma'lumot tushmasin</h3>
        <p>
          Jurnalni ko'p odam va ko'p tizim o'qiydi. Unda mijoz telefoni yoki karta raqami turmasligi kerak. Har <code>log.Info</code> da ehtiyot bo'lishga ishonib bo'lmaydi, shuning uchun bitta joyda, jurnalning o'zida
          yashiramiz:
        </p>
        <CodeTabs
          tabs={[
            { label: "redact.go", content: <CodeBlock lang="go" title="redact/redact.go" highlight={[11, 12, 19, 47]} code={`// Package redact — matndagi telefon va karta raqamlarini jurnalga tushishidan oldin yashiradi.
package redact

import (
	"log/slog"
	"regexp"
	"strings"
)

var (
	phone = regexp.MustCompile(\`(\\+?\\b998)[ -]?(\\d{2})[ -]?\\d{3}[ -]?\\d{2}[ -]?(\\d{2})\\b\`)
	card  = regexp.MustCompile(\`\\b\\d{4}([ -]?\\d{4}){3}\\b\`)
)

// Text raqamlarni yashiradi, qolgan matnga tegmaydi.
func Text(s string) string {
	s = card.ReplaceAllStringFunc(s, func(m string) string {
		d := digits(m)
		if !luhn(d) {
			return m // 16 xonali buyurtma raqami bo'lishi mumkin
		}
		return "****" + d[12:]
	})
	return phone.ReplaceAllString(s, "$1 $2 *** ** $3")
}

func digits(s string) string {
	return strings.NewReplacer(" ", "", "-", "").Replace(s)
}

// luhn — karta raqamidagi nazorat yig'indisi. Buni regex bilan tekshirib bo'lmaydi.
func luhn(d string) bool {
	sum := 0
	for i := range len(d) {
		n := int(d[len(d)-1-i] - '0')
		if i%2 == 1 {
			if n *= 2; n > 9 {
				n -= 9
			}
		}
		sum += n
	}
	return sum%10 == 0
}

// Attr — slog.HandlerOptions.ReplaceAttr uchun: jurnalga ketayotgan har matnni tozalaydi.
func Attr(_ []string, a slog.Attr) slog.Attr {
	switch v := a.Value.Any().(type) {
	case string:
		a.Value = slog.StringValue(Text(v))
	case error:
		a.Value = slog.StringValue(Text(v.Error()))
	}
	return a
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="redact/redact_test.go" highlight={[11, 12, 14]} code={`package redact

import "testing"

func TestText(t *testing.T) {
	for _, tc := range []struct{ name, in, want string }{
		{"telefon", "tel +998901234567", "tel +998 90 *** ** 67"},
		{"probel bilan", "tel +998 90 123-45-67, uy 12", "tel +998 90 *** ** 67, uy 12"},
		{"plyussiz", "998901234567", "998 90 *** ** 67"},
		{"karta", "karta 4242 4242 4242 4242 bilan", "karta ****4242 bilan"},
		{"karta emas", "buyurtma 1234567890123456", "buyurtma 1234567890123456"},
		{"narx", "jami 420000 so'm", "jami 420000 so'm"},
		{"uzunroq son", "trek 99890123456789", "trek 99890123456789"},
		{"oldida raqam", "trek 1998901234567", "trek 1998901234567"},
		{"bo'sh", "", ""},
	} {
		t.Run(tc.name, func(t *testing.T) {
			if got := Text(tc.in); got != tc.want {
				t.Errorf("%q\\n  chiqdi %q\\n  kerak  %q", tc.in, got, tc.want)
			}
		})
	}
}`} output={`--- PASS: TestText
    --- PASS: TestText/telefon
    --- PASS: TestText/probel_bilan
    --- PASS: TestText/plyussiz
    --- PASS: TestText/karta
    --- PASS: TestText/karta_emas
    --- PASS: TestText/narx
    --- PASS: TestText/uzunroq_son
    --- PASS: TestText/oldida_raqam
    --- PASS: TestText/bo'sh`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[12]} code={`package main

import (
	"errors"
	"log/slog"
	"os"

	"shop/redact"
)

func main() {
	log := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{ReplaceAttr: redact.Attr}))
	log.Info("SMS yuborildi: +998 90 123-45-67", "order", 1042)
	log.Error("to'lov o'tmadi", "err", errors.New("bank: karta 4242-4242-4242-4242 rad etildi"))
}`} /> },
          ]}
        />
        <CodeBlock lang="json" title="natija (time maydoni qisqartirilgan)" code={`{"level":"INFO","msg":"SMS yuborildi: +998 90 *** ** 67","order":1042}
{"level":"ERROR","msg":"to'lov o'tmadi","err":"bank: karta ****4242 rad etildi"}`} />
        <p>
          E'tibor bering: regex 16 ta raqamni <strong>topadi</strong>, lekin bu karta ekanini <code>luhn</code> <strong>hal qiladi</strong>. Regex shaklni ko'radi, ma'noni emas. Testlarning yarmi "tegmasligi kerak" holatlari:
          bu yerda ortiqcha yashirish ham xato, chunki buyurtma raqamisiz jurnal foydasiz.
        </p>
        <Callout type="info">
          <p>
            Bu <strong>oxirgi to'siq</strong>, birinchisi emas. Boshqa ko'rinishda yozilgan raqam o'tib ketadi. Birinchi navbatda shaxsiy ma'lumotni jurnalga umuman bermang (<Link href="/learn/2-6">2.6</Link> dagi{" "}
            <code>Secret</code> turi kabi).
          </p>
        </Callout>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Har qo'shilgan belgi vaqtni ikki barobar oshiradi</h3>
        <p>
          <code>^(\w+\s?)*$</code> naqshi, matn — bir nechta <code>a</code> va oxirida <code>!</code>:
        </p>
        <LineChart
          title="Rad javobini kutish vaqti"
          source="O'z o'lchovimiz: Python 3.14, Node 24.14, Go 1.26, 3 marta medianasi, naqsh avval qizdirilgan (i5-12400)."
          unit="ms"
          xLabel="a harflari soni"
          x={[16, 18, 20, 22, 24, 26]}
          series={[
            { name: "Python", values: [3.3, 13.3, 53.4, 213, 858, 3431] },
            { name: "Node", values: [0.4, 1.4, 5.6, 22.4, 90, 359] },
            { name: "Go", values: [0.002, 0.002, 0.002, 0.002, 0.002, 0.002] },
          ]}
        />
        <p>
          Go'da 100 000 ta harf 8 ms oldi. Python esa shu o'sish bilan 40 ta harfga <strong>15 soatdan ko'p</strong> sarflagan bo'lardi. Endi 28 ta harf turli dvigatellarda:
        </p>
        <Compare
          head={["Dvigatel", "Vaqt", "Izoh"]}
          rows={[
            ["Go 1.26", "0,002 ms", "Hamma yo'l birga"],
            ["Ruby 4.0", "0,1 ms dan kam", "Sinalgan joylarni eslab qoladi"],
            ["Java 17", "0,2 ms", "Lekin naqshda \\1 bo'lsa, 9,9 s"],
            ["PHP 8.5", "1,7 ms", "Chegaraga yetib to'xtadi: javob emas, xato"],
            ["Node 24", "1,4 s", "Yangi jarayonda birinchi marta 12,4 s"],
            ["Python 3.14", "13,5 s", "Standart kutubxonada timeout yo'q"],
          ]}
        />
        <p>
          Node'dagi ikki xil son 2.16-darsdan tanish: V8 naqshni avval interpretatsiya qiladi, mashina kodiga keyingi safar yig'adi. PHP qatori ham tuzoq: <code>preg_match</code> 0 emas, <code>false</code> qaytaradi va{" "}
          <code>preg_last_error_msg()</code> "Backtrack limit exhausted" deydi. Tekshirmasangiz, xatoni "mos emas" deb o'qiysiz.
        </p>
        <h3>2. Oddiy ishga regex kerakmi?</h3>
        <Compare
          head={["Go'da vazifa", "Regex", "Oddiy funksiya"]}
          rows={[
            ["Ichida bormi?", "68 ns", "11 ns — strings.Contains"],
            ["Shu bilan boshlanadimi?", "40 ns", "0,5 ns — strings.HasPrefix"],
            ["Log qatoridan yo'lni olish", "954 ns", "94 ns — strings.Cut, Fields"],
          ]}
        />
        <p>
          Tezlikdan ham muhimi — o'qilishi: <code>strings.HasPrefix(path, "/api/")</code> izohsiz tushunarli. O'sha log naqshi Node'da 132, Python'da 367 ns. Ya'ni Go dvigateli <strong>odatdagi</strong> matnda
          sekinroq. U eng yomon holatdan himoya uchun shu narxni to'laydi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: ism maydoni serverni to'xtatdi (namunaviy, o'lchovi haqiqiy)">
          <p>
            Node servisida ro'yxatdan o'tish formasi ismni <code>^(\w+\s?)*$</code> bilan tekshiradi. Testlardan o'tgan, bir yil ishlagan. Bir kuni kimdir ism o'rniga uzun login va oxiriga undov belgisi yozdi.
          </p>
        </Callout>
        <SequenceDiagram
          title="Bitta so'rov hammani kutdirdi"
          actors={["Mijoz A", "Node", "Boshqalar"]}
          messages={[
            { from: "Mijoz A", to: "Node", label: "POST /register" },
            { from: "Boshqalar", to: "Node", label: "GET /health" },
            { from: "Node", to: "Boshqalar", label: "12 s jimlik", error: true },
            { from: "Boshqalar", to: "Node", label: "qayta ishga tushir" },
            { from: "Mijoz A", to: "Node", label: "yana urindi" },
          ]}
        />
        <p>
          Regex <Link href="/learn/1-14">event loop</Link> ichida ishlaydi va uni to'xtatib bo'lmaydi. O'lchovda odatda 2 ms da javob beradigan <code>/health</code> shu paytda 12 soniya kutdi. Kubernetes "tirik emas" deb jarayonni o'chiradi,
          mijoz esa tugmani yana bosadi. Yechim to'rt qavatli:
        </p>
        <ol>
          <li><strong>Uzunlik chegarasi</strong> regex'dan oldin. Ism 100 belgidan uzun bo'lmaydi. Bu yetarli emas (28 belgi ham ko'p edi), lekin boshqa hujumlarni to'sadi.</li>
          <li><strong>Naqshni tuzatish:</strong> bitta matnni bitta usulda bo'ladigan qilib yozish (3-mashq).</li>
          <li><strong>Chiziqli dvigatel:</strong> naqshni foydalanuvchi yoki admin yozadigan joyda faqat RE2 oilasi.</li>
          <li><strong>Test:</strong> har naqshga uzun va oxiri buzuq matn bilan vaqt chegarali test.</li>
        </ol>
        <p>
          Bu xavfning nomi bor: <strong>ReDoS</strong>. Katta kompaniyalar ham duch kelgan. 2016-yil 20-iyulda Stack Overflow 34 daqiqa ishlamadi: bitta xabardagi 20 000 ga yaqin bo'sh joy, uni qirqadigan naqsh esa <code>\s+$</code>{" "}
          ko'rinishida edi. 2019-yil 2-iyulda Cloudflare'da himoya qoidasidagi bitta naqsh butun dunyodagi serverlarining protsessorini to'ldirdi, yarim soatga yaqin saytlar ochilmadi.
        </p>
        <UseCases
          items={[
            { icon: "✅", title: "Validatsiya", body: "SKU, promokod, telefon, indeks. Qisqa, qat'iy shaklli matn: regex eng yaxshi joyida." },
            { icon: "📜", title: "Log tahlili", body: "Eski yoki begona format. O'z servisingizda esa darrov JSON yozing, keyin regex kerak bo'lmaydi." },
            { icon: "🔧", title: "Kodni ommaviy o'zgartirish", body: "Muharrirda \"topish va almashtirish\", grep, sed. Bir martalik ish, natijani ko'z bilan tekshirasiz." },
            { icon: "🧭", title: "Sozlamadagi qoidalar", body: "Nginx location, router, alert filtrlari. Naqsh kod kabi ko'rib chiqilsin va test qilinsin." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: ikki dvigatel, bitta dastur">
        <p>
          Go naqshdan chiqqan dasturni ko'rsata oladi (<code>regexp/syntax</code> paketi). Ochko'z va dangasa variantni solishtiring:
        </p>
        <CodeTabs
          tabs={[
            { label: "<.+>", content: <CodeBlock lang="text" title="ochko'z" highlight={[3]} code={`1*  rune1 "<" -> 2
2   anynotnl -> 3
3   alt -> 2, 4        // avval yana olishga urin
4   rune1 ">" -> 5
5   match`} /> },
            { label: "<.+?>", content: <CodeBlock lang="text" title="dangasa" highlight={[3]} code={`1*  rune1 "<" -> 2
2   anynotnl -> 3
3   alt -> 4, 2        // avval tugatishga urin
4   rune1 ">" -> 5
5   match`} /> },
          ]}
        />
        <p>
          Butun farq — <code>alt</code> buyrug'idagi ikki sonning <strong>o'rni</strong>. Endi shu dasturni bajaradigan ikkala dvigatelni yozamiz:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[34, 39, 51, 73]} code={`package main

import (
	"fmt"
	"regexp/syntax"
	"strings"
)

type engine struct {
	prog  *syntax.Prog
	text  string
	steps int // nechta belgi tekshirildi
}

// test: i-belgi shu buyruqqa mosmi?
func (e *engine) test(in *syntax.Inst, i int) bool {
	e.steps++
	return i < len(e.text) && in.MatchRune(rune(e.text[i]))
}

// edge: ^ va $ belgini yemaydi, faqat joyni tekshiradi.
func (e *engine) edge(in *syntax.Inst, i int) bool {
	before, after := rune(-1), rune(-1)
	if i > 0 {
		before = rune(e.text[i-1])
	}
	if i < len(e.text) {
		after = rune(e.text[i])
	}
	return syntax.EmptyOp(in.Arg)&^syntax.EmptyOpContext(before, after) == 0
}

// backtrack bitta yo'lni oxirigacha boradi. Bo'lmasa, oxirgi ayrilishga qaytadi.
func (e *engine) backtrack(pc uint32, i int) bool {
	in := &e.prog.Inst[pc]
	switch in.Op {
	case syntax.InstMatch:
		return true
	case syntax.InstAlt: // ayrilish: avval Out, keyin Arg
		return e.backtrack(in.Out, i) || e.backtrack(in.Arg, i)
	case syntax.InstEmptyWidth:
		return e.edge(in, i) && e.backtrack(in.Out, i)
	case syntax.InstCapture, syntax.InstNop:
		return e.backtrack(in.Out, i)
	default:
		return e.test(in, i) && e.backtrack(in.Out, i+1)
	}
}

// parallel hamma yo'lni birga yuritadi: bitta belgi, bitta to'plam.
func (e *engine) parallel() bool {
	now := e.add(map[uint32]bool{}, uint32(e.prog.Start), 0)
	for i := 0; len(now) > 0; i++ {
		next := map[uint32]bool{}
		for pc := range now {
			in := &e.prog.Inst[pc]
			switch in.Op {
			case syntax.InstMatch:
				return true
			case syntax.InstRune, syntax.InstRune1, syntax.InstRuneAny, syntax.InstRuneAnyNotNL:
				if e.test(in, i) {
					e.add(next, in.Out, i+1)
				}
			}
		}
		now = next
	}
	return false
}

// add buyruqni to'plamga bir marta qo'shadi. Butun sir shu yerda.
func (e *engine) add(set map[uint32]bool, pc uint32, i int) map[uint32]bool {
	if set[pc] {
		return set
	}
	set[pc] = true
	switch in := &e.prog.Inst[pc]; in.Op {
	case syntax.InstAlt:
		e.add(set, in.Out, i)
		e.add(set, in.Arg, i)
	case syntax.InstEmptyWidth:
		if e.edge(in, i) {
			e.add(set, in.Out, i)
		}
	case syntax.InstCapture, syntax.InstNop:
		e.add(set, in.Out, i)
	}
	return set
}

func main() {
	re, _ := syntax.Parse(\`^(\\w+\\s?)*$\`, syntax.Perl)
	prog, _ := syntax.Compile(re.Simplify())
	for _, n := range []int{4, 8, 12, 16, 20} {
		text := strings.Repeat("a", n) + "!"
		a, b := engine{prog: prog, text: text}, engine{prog: prog, text: text}
		fmt.Println(n, a.backtrack(uint32(prog.Start), 0), a.steps, b.parallel(), b.steps)
	}
}`} output={`4 false 46 false 9
8 false 766 false 17
12 false 12286 false 25
16 false 196606 false 33
20 false 3145726 false 41`} />
        <Callout type="senior" title="Farq qayerdan chiqadi?">
          <p>
            Dasturda 10 ta buyruq, matnda 21 ta belgi bor. Demak bor-yo'g'i 220 ga yaqin turli <strong>(buyruq, joy)</strong> juftligi mavjud. Orqaga qaytadigan dvigatel ularga uch million marta kiradi, chunki "bu yerda bo'lganman" deb
            eslab qolmaydi. Ikkinchisi <code>set[pc]</code> bilan har juftlikka bir marta kiradi.
          </p>
        </Callout>
        <Callout type="senior" title="Unda nega hamma Go kabi qilmaydi?">
          <p>
            Ikki sabab. Birinchisi, <strong>imkoniyatlar</strong>: <code>\1</code> ("birinchi qavsda nima topilgan bo'lsa, yana o'sha") natijani yo'lga bog'lab qo'yadi, yo'llarni birlashtirib bo'lmaydi. <code>(?=...)</code> (oldinga
            qarash) ham Go'da yo'q: <code>invalid or unsupported Perl syntax</code>. Ikkinchisi, <strong>oddiy holat</strong>: sxemada <code>{"<.+>"}</code> uchun 14 va 24 ta tekshiruv chiqqan edi, ko'pincha orqaga qaytadigani kam ishlaydi.
          </p>
          <p>
            Orada turgan yechimlar ham bor. Ruby va Java ba'zi naqshlarda sinalgan juftliklarni eslab qoladi. Node'da <code>--enable-experimental-regexp-engine-on-excessive-backtracks</code> bayrog'i ko'p qaytishda chiziqli dvigatelga
            o'tadi: 28 harf 1,4 s o'rniga 0,2 ms. Nomidagi "experimental" so'ziga e'tibor bering.
          </p>
        </Callout>
        <Callout type="senior" title="Sekinlik faqat eksponensial bo'lmaydi">
          <p>
            Zararsiz ko'ringan <code>/\s+$/</code> bilan matn oxirini tozalaymiz, bo'sh joylar esa matn o'rtasida. Har bo'sh joydan boshlab oxirigacha boradi va qaytadi: 10 000 ta uchun 30 ms, 20 000 ta uchun 122 ms, 40 000 ta uchun{" "}
            <strong>479 ms</strong>. Uzunlik ikki barobar, vaqt to'rt barobar. <code>trimEnd()</code> esa 0,003 ms. Stack Overflow ham o'sha naqshni oddiy matn funksiyasiga almashtirgan.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon regex, qachon boshqa narsa?">
        <Compare
          head={["Vazifa", "Vosita", "Nega"]}
          rows={[
            ["SKU, promokod, telefon", "Regex", "Qisqa, qat'iy shakl"],
            ["Ichida bormi, boshlanadimi", "strings.Contains, startsWith", "Tezroq va tushunarli"],
            ["URL", "url.Parse, new URL", "Host, port, login qismlarini to'g'ri ajratadi"],
            ["Email", "@ borligi va tasdiqlash xati", "Haqiqiyligini faqat xat isbotlaydi"],
            ["HTML, XML, JSON", "Parser", "Ichma-ich tuzilma: regex qavslarni sanay olmaydi"],
            ["CSV", "encoding/csv", "Qo'shtirnoq ichidagi vergul"],
            ["Sana", "time.Parse", "2026-02-31 shaklan to'g'ri, lekin bunday kun yo'q"],
            ["Formula, kichik til", "Parser (2.16)", "Amallar tartibi va aniq xato matni"],
          ]}
        />
        <Compare
          head={["", "Orqaga qaytadigan", "Birga yuritadigan (RE2)"]}
          rows={[
            ["Qayerda", "JavaScript, Python, Java, PHP, Ruby", "Go, Rust, RE2"],
            ["Odatdagi matn", "Tez", "O'rtacha"],
            ["Eng yomon matn", "Eksponensial bo'lishi mumkin", "Doim matn uzunligiga mutanosib"],
            ["\\1, (?=...)", "Bor", "Yo'q"],
            ["Begona odam yozgan naqsh", "Xavfli", "Xavfsizroq"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: bitta matn, ko'p bo'linish"
          goodLabel="Yaxshi: ajratuvchi shart"
          bad={<CodeBlock lang="js" code={`
            // ? tufayli bo'sh joy bo'lmasligi ham
            // mumkin: "aaaa" ni 8 xil bo'lsa bo'ladi
            const NAME = /^(\\w+\\s?)*$/;
          `} />}
          good={<CodeBlock lang="js" code={`
            // yangi so'z faqat bo'sh joydan keyin:
            // bitta matn — bitta bo'linish
            const NAME = /^\\w+(\\s\\w+)*$/;
          `} />}
        />
        <p>
          Belgisi: <strong>takror ichida takror</strong> va ular orasida majburiy ajratuvchi yo'q. <code>(a+)+</code>, <code>(.*)*</code>, <code>(\d+,?)+</code> ko'rsangiz, to'xtang.
        </p>
        <DoDont
          badLabel="Yomon: hamma qoida bitta naqshda"
          goodLabel="Yaxshi: har qoidaga o'z xabari"
          bad={<CodeBlock lang="js" code={`
            const OK = /^(?=.*\\d)(?=.*[a-z]).{8,}$/;
            if (!OK.test(password)) {
              throw new Error("Parol noto'g'ri");
            }
          `} />}
          good={<CodeBlock lang="js" code={`
            const errors = [];
            if (password.length < 8)
              errors.push("kamida 8 belgi");
            if (!/\\d/.test(password))
              errors.push("kamida bitta raqam");
          `} />}
        />
        <ul>
          <li>Tekshirishda langar qo'ying: <code>^...$</code>, Python'da <code>fullmatch</code>.</li>
          <li><code>.*</code> o'rniga nimani kutayotganingizni yozing: <code>[^"]*</code>, <code>[A-Z]+</code>, <code>{"\\d{3}"}</code>.</li>
          <li>Naqshni bir marta yig'ing. Go'da telefon naqshini har safar yig'ish 5 100 ns, tayyori 89 ns.</li>
          <li>Naqsh yoniga ikki ro'yxat yozing: mos kelishi kerak va <strong>kelmasligi</strong> kerak. Ikkinchisi muhimroq.</li>
          <li>Naqsh bir qatorga sig'masa, uni bo'laklarga ajrating yoki parser yozing.</li>
          <li>Foydalanuvchi matnini naqsh ichiga qo'shsangiz, avval <code>regexp.QuoteMeta</code> yoki <code>re.escape</code>.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Begona sayt ro'yxatdan o'tib ketdi">
          <p>To'lovdan keyin faqat o'z saytimizga qaytarmoqchi edik. Naqshda ikki xato bor: nuqta ekranlanmagan va oxiri ochiq.</p>
        </Callout>
        <CodeBlock lang="js" title="url.mjs" highlight={[1, 4]} code={`const naive = /^https:\\/\\/shop.uz/;

for (const u of ["https://shop.uz/pay", "https://shop.uz.evil.example", "https://shop-uz.example"]) {
  console.log(naive.test(u), new URL(u).hostname === "shop.uz", u);
}`} output={`true true https://shop.uz/pay
true false https://shop.uz.evil.example
true false https://shop-uz.example`} />
        <p>
          Bu tekshiruvning o'zi darvoza edi, u esa hammani o'tkazdi. <strong>Yechim:</strong> manzilni kutubxona bilan ajratib, <code>hostname</code> ni aniq tenglik bilan solishtiring.
        </p>
        <Callout type="danger" title="$ matn oxiri emas ekan">
          <p>Python, Java va PHP'da <code>$</code> oxirgi yangi qator belgisidan <strong>oldin</strong> ham mos keladi:</p>
        </Callout>
        <CodeBlock lang="python" title="newline.py" highlight={[4, 5]} code={`import re

order_id = "1042\\n"
print(bool(re.match(r"^\\d+$", order_id)), bool(re.fullmatch(r"\\d+", order_id)))
print(bool(re.fullmatch(r"\\d+", "١٠٤٢")), bool(re.fullmatch(r"[0-9]+", "١٠٤٢")))`} output={`True False
True False`} />
        <p>
          Shu qiymat fayl nomiga yoki HTTP sarlavhaga tushsa, qator ikkiga bo'linadi. Ruby'da undan ham xavfli: <code>^</code> va <code>$</code> doim <strong>har qatorga</strong> tegishli, ikkinchi qatorda nima bo'lsa ham o'tadi.{" "}
          <strong>Yechim:</strong> Python'da <code>fullmatch</code>, Java'da <code>matches()</code>, PHP va Ruby'da <code>\A...\z</code>. Go va JavaScript'da bu muammo yo'q. Ikkinchi qatorga ham qarang: Python'da <code>\d</code>{" "}
          arabcha raqamlarni ham oladi.
        </p>
        <Callout type="warning" title="Bir xil matn, har safar boshqa javob">
          <p>
            JavaScript'da <code>g</code> bayrog'i bor naqsh oxirgi joyini (<code>lastIndex</code>) <strong>eslab qoladi</strong>. U modul darajasida tursa, har ikkinchi mijozning promokodi rad etiladi:
          </p>
        </Callout>
        <CodeBlock lang="js" title="state.mjs" highlight={[1]} code={`const promo = /^[A-Z]+\\d+$/g;

console.log(promo.test("SALE50"), promo.test("SALE50"), promo.test("SALE50"));`} output={`true false true`} />
        <p><strong>Yechim:</strong> <code>test</code> uchun <code>g</code> kerak emas. U faqat <code>matchAll</code> va <code>replace</code> uchun.</p>
        <Callout type="warning" title="O'zbekcha ism sig'madi">
          <p>
            <code>\w</code> JavaScript va Go'da faqat inglizcha harflar. Kirill ham, to'g'ri yozilgan <code>Oʻ</code> ham unga kirmaydi:
          </p>
        </Callout>
        <CodeBlock lang="js" title="names.mjs" highlight={[1, 2]} code={`const ascii = /^\\w+$/;
const letters = /^[\\p{L}'‘’ -]+$/u;

for (const s of ["Ali", "G‘ofur", "Oʻktam", "Дилшод", "Ali_7", "<b>"]) {
  console.log(ascii.test(s), letters.test(s), s);
}`} output={`true true Ali
false true G‘ofur
false true Oʻktam
false true Дилшод
true false Ali_7
false false <b>`} />
        <p>
          <code>{"\\p{L}"}</code> — istalgan yozuvdagi harf, JavaScript'da <code>u</code> bayrog'i bilan. Apostrofning bir necha turi borligiga ham e'tibor bering: telefon klaviaturasi va Word har xilini qo'yadi. Ism uchun qat'iy qoida
          kerakmi, buni ham o'ylang: uzunlik va boshqaruv belgilarini tekshirish ko'pincha yetadi.
        </p>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Greedy va lazy farqi nima?", a: <p>Greedy (<code>+</code>, <code>*</code>) iloji boricha ko'p oladi, keyin kerak bo'lsa qaytaradi. Lazy (<code>+?</code>) kam olib, yetmasa qo'shadi. Ikkalasi ham bir xil matnlarga mos keladi, topgan parchasi farq qiladi. Aniqroq yo'l — inkor sinfi: <code>{"[^>]+"}</code>, u ortiqcha qaytishni ham kamaytiradi.</p> },
            { q: "ReDoS nima va qanday oldini olasiz?", a: <p>Orqaga qaytadigan dvigatelda ba'zi naqshlar rad javobidan oldin eksponensial ko'p yo'lni sinaydi, qisqa matn protsessorni band qiladi. Himoya: kirish uzunligini cheklash, takror ichidagi takrorni majburiy ajratuvchi bilan yozish, begona naqshlar uchun RE2 kabi chiziqli dvigatel, timeout bor tillarda uni qo'yish va uzun buzuq matnli testlar.</p> },
            { q: "Nega Go'da lookahead va backreference yo'q?", a: <p>Go dvigateli vaqt matn uzunligiga chiziqli bo'lishini kafolatlaydi. Backreference bilan bunday kafolat berib bo'lmaydi: holat faqat joyga emas, avval topilgan matnga ham bog'liq. Lookahead'ni ham RE2 oilasi soddalik uchun qo'shmagan. Odatda o'rniga ikkita alohida tekshiruv yoziladi.</p> },
            { q: "Email'ni regex bilan qanday tekshirasiz?", a: <p>To'liq standartni qamrab oladigan naqsh juda uzun va baribir manzil borligini isbotlamaydi. Ichida <code>@</code> borligi va uzunligini tekshiraman yoki kutubxona ishlataman (Go'da <code>net/mail</code>), keyin tasdiqlash xati yuboraman. Juda qat'iy naqsh haqiqiy mijozlarni ham rad etadi.</p> },
            { q: "HTML'ni nega regex bilan tahlil qilib bo'lmaydi?", a: <p>Teglar ichma-ich keladi, klassik regex esa chuqurlikni sanay olmaydi. Bundan tashqari izohlar, atribut ichidagi <code>&gt;</code>, yopilmagan teglar bor. Bitta aniq sahifadan bitta qiymat olishga yetishi mumkin, tozalash (XSS himoyasi) uchun esa hech qachon: parser va ruxsat ro'yxati kerak.</p> },
            { q: "^\\d+$ Python'da xavfsizmi?", a: <p>To'liq emas. <code>$</code> oxirgi yangi qatordan oldin ham mos keladi, <code>\d</code> esa boshqa yozuvlardagi raqamlarni ham oladi. <code>re.fullmatch(r"[0-9]+", s)</code> yozaman. Umuman, <code>$</code> ma'nosi tillarda farq qilishini bilish kerak: Ruby'da u har qator oxiri.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "\"<b>Qora</b>\" matnida <.+> nimani topadi?", options: ["<b>", "<b>Qora</b>", "Qora"], answer: 1, explain: "+ ochko'z: oxirgi > gacha oladi. Birinchi teg uchun <[^>]+> yozing." },
            { q: "\\d{9} naqshi \"tel: 9012345678\" (10 raqam) matnida topiladimi?", options: ["Yo'q, 10 ta raqam", "Ha, birinchi 9 tasi", "Xato beradi"], answer: 1, explain: "Langar yo'q, demak matn ichidan mos parcha yetarli. To'liq tekshirish uchun ^ va $ kerak." },
            { q: "Qaysi naqsh orqaga qaytadigan dvigatelda xavfli?", options: ["^[A-Z]{3,8}\\d{2}$", "^(\\d+,?)+$", "^[^,]+,[^,]+$"], answer: 1, explain: "Takror ichida takror, vergul esa shart emas: bitta sonni juda ko'p usulda bo'lish mumkin." },
            { q: "Go servisida admin qidiruv uchun o'z regex'ini yozadi. ReDoS xavfi bormi?", options: ["Ha, eksponensial", "Yo'q, vaqt matn uzunligiga chiziqli", "Faqat lookahead bilan"], answer: 1, explain: "Go dvigateli yo'llarni birga yuritadi. Matn va naqsh uzunligini baribir cheklang." },
            { q: "const R = /^\\d+$/g; R.test(\"42\") ikki marta chaqirildi. Natija?", options: ["true, true", "true, false", "false, true"], answer: 1, explain: "g bayrog'i lastIndex'ni saqlaydi, ikkinchi chaqiruv matn oxiridan boshlaydi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. SKU naqshi"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="python" title="sku.py" highlight={[3, 6]} code={`import re

SKU = re.compile(r"[A-Z]{2}-[1-9][0-9]{0,5}")

good = ["KB-1", "KB-1042", "GL-999999"]
bad = ["kb-1", "KB1", "KB-", "KBX-1", "KB-007", "KB-1\\n", "KB-1 yoki KB-2"]

print([s for s in good if not SKU.fullmatch(s)], [s for s in bad if SKU.fullmatch(s)])`} output={`[] []`} />
              <p>
                Ikkala ro'yxat ham bo'sh: yaxshilardan hech biri rad etilmadi, yomonlardan hech biri o'tmadi. Birinchi raqam <code>[1-9]</code>, shuning uchun <code>KB-007</code> yo'q: aks holda <code>KB-7</code> va{" "}
                <code>KB-007</code> bitta mahsulotning ikki nomi bo'lib qolardi. <code>fullmatch</code> o'rniga <code>search</code> yozib ko'ring, qaysi yomonlar o'tib ketadi?
              </p>
            </>
          }
        >
          <p>
            Mahsulot kodi: ikki katta lotin harfi, chiziqcha, 1 dan 999999 gacha son, oldida nolsiz. Naqshni va ikki ro'yxatni yozing: <code>KB-1</code>, <code>KB-1042</code> mos; <code>kb-1</code>, <code>KB1</code>,{" "}
            <code>KBX-1</code>, <code>KB-007</code>, oxirida yangi qatori bor <code>KB-1</code> mos emas.
          </p>
        </Exercise>
        <Exercise
          title="2. SMS shabloni"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="sms/sms.go" highlight={[9, 14, 18]} code={`// Package sms — "Salom, {name}!" ko'rinishidagi xabar shablonlari.
package sms

import (
	"fmt"
	"regexp"
)

var hole = regexp.MustCompile(\`\\{([a-z_]+)\\}\`)

// Render bo'sh joylarni to'ldiradi. Qiymati yo'q nom qolsa, xato qaytaradi.
func Render(tpl string, vars map[string]string) (string, error) {
	var missing []string
	out := hole.ReplaceAllStringFunc(tpl, func(m string) string {
		name := m[1 : len(m)-1]
		v, ok := vars[name]
		if !ok {
			missing = append(missing, name)
		}
		return v
	})
	if missing != nil {
		return "", fmt.Errorf("sms: qiymat yo'q: %v", missing)
	}
	return out, nil
}`} />
              <CodeBlock lang="go" title="sms/sms_test.go" highlight={[6]} code={`package sms

import "testing"

func TestRender(t *testing.T) {
	vars := map[string]string{"name": "Ali $1 {id}", "id": "1042"}
	got, err := Render("Salom, {name}! Buyurtma {id} yo'lda.", vars)
	if want := "Salom, Ali $1 {id}! Buyurtma 1042 yo'lda."; err != nil || got != want {
		t.Errorf("%q, %v", got, err)
	}
	if _, err := Render("Kod: {code}, {kod}", vars); err == nil || err.Error() != "sms: qiymat yo'q: [code kod]" {
		t.Error(err)
	}
}`} output={`--- PASS: TestRender`} />
              <p>
                Mijozning ismi <code>{"Ali $1 {id}"}</code> bo'lsa-chi? <code>ReplaceAllString</code> qiymat ichidagi <code>$1</code> ni guruh deb o'qirdi, har nom uchun alohida almashtirish esa ism ichidagi <code>{"{id}"}</code> ni ham
                to'ldirib yuborardi. <code>ReplaceAllStringFunc</code> matnni bir marta o'tadi va qaytarilgan qiymatga boshqa qaramaydi.
              </p>
            </>
          }
        >
          <p>
            <code>{"Salom, {name}! Buyurtma {id} yo'lda."}</code> ko'rinishidagi shablonni to'ldiradigan <code>Render(tpl, vars)</code> yozing. Qiymati berilmagan nom qolsa, SMS ketmasin: hamma yetishmayotgan nomlar bitta xatoda
            qaytsin. Qiymat ichida <code>$1</code> yoki <code>{"{id}"}</code> bo'lsa ham buzilmasin.
          </p>
        </Exercise>
        <Exercise
          title="3. Xavfli naqshni tuzating va isbotlang"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="js" title="safe.mjs" highlight={[2, 9, 16]} code={`const old = /^(\\w+\\s?)*$/;
const safe = /^(\\w+(\\s\\w+)*\\s?)?$/; // so'zlar orasida probel shart

// Uch belgidan yasaladigan 8 tagacha uzunlikdagi hamma matn
let texts = [""], count = 0, diff = 0;
for (let n = 0; n <= 8; n++) {
  for (const t of texts) {
    count++;
    if (old.test(t) !== safe.test(t)) diff++;
  }
  texts = texts.flatMap((t) => ["a", " ", "!"].map((c) => t + c));
}
console.log(count, "matn, farq:", diff);

const t = performance.now();
safe.test("a".repeat(100_000) + "!");
console.log("100 000 belgi 50 ms ga sig'di:", performance.now() - t < 50);`} output={`9841 matn, farq: 0
100 000 belgi 50 ms ga sig'di: true`} />
              <p>
                G'oya: birinchi so'z, keyin har yangi so'z <strong>majburiy</strong> bo'sh joy bilan. Oxirgi <code>\s?</code> va tashqi <code>?</code> eski xulqni saqlaydi: oxiridagi bitta bo'sh joy va bo'sh matn ham o'tardi. Bular
                kerakmi? Ehtimol yo'q, lekin buni <strong>alohida</strong> o'zgartirish sifatida qiling.
              </p>
              <p>
                Tekshiruv usuli naqshdan qimmatroq: kichik alifbodan yasalgan <strong>hamma</strong> qisqa matnni sinash. Regex qayta yozilganda "ko'rinishidan bir xil" degan gapga ishonmang.
              </p>
            </>
          }
        >
          <p>
            <code>^(\w+\s?)*$</code> ni xuddi shu matnlarni qabul qiladigan, lekin tez rad etadigan naqshga almashtiring. Ikkisi bir xil ekanini <code>a</code>, bo'sh joy va <code>!</code> dan yasalgan, uzunligi 8 gacha bo'lgan barcha
            matnlarda tekshiring. Keyin 100 000 ta <code>a</code> va <code>!</code> bilan vaqtini o'lchang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Regex matnning shaklini tekshiradi, ma'nosini emas. Ma'noni kod hal qiladi.",
            "Tekshirishda langar shart: ^ va $, Python'da fullmatch.",
            "+ va * ochko'z. .* o'rniga aniq sinf yozing: [^\"]*.",
            "Takror ichida takror va majburiy ajratuvchi yo'q — xavfli naqsh.",
            "Go dvigateli doim chiziqli. JavaScript, Python va Java'da eksponensial bo'lishi mumkin.",
            "URL, HTML, JSON, sana uchun tayyor parser bor.",
            "Mos kelmasligi kerak bo'lgan matnlar ro'yxati — eng foydali test.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-18">2.18 Paket menejerlari</Link>.</p>
      </Section>
    </>
  );
}
