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
  UseCases,
} from "@/components/lesson";
import { Loops } from "@/components/viz/3-2-loops";
import { RecursionTree } from "@/components/viz/3-2-recursion";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "3.2",
  summary: "Kodga qarab uning vaqt murakkabligini hisoblash: ketma-ket va ichma-ich sikllar, ikkilanib o'sish, ikki ko'rsatkich, rekursiya daraxti, master teorema va kutubxona amallarining yashirin narxi.",
  level: "o'rta",
  minutes: 55,
  prerequisites: ["3-1"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          <Link href="/learn/3-1">3.1</Link> da darajalarni tanidik: O(n), O(n log n), O(n²). Endi amaliy savol: oldingizda yangi kod turibdi. U qaysi daraja?
        </p>
        <p>
          Ko'pchilik "ikkita sikl ichma-ich, demak n²" deydi. Bu qoida juda ko'p xato beradi. Mana beshta funksiya, hammasida ikkitadan ichma-ich sikl bor. n = 2 048 da ichki qator shuncha marta bajariladi:
        </p>
        <ul>
          <li>birinchisida <strong>4 194 304</strong> marta,</li>
          <li>uchinchisida <strong>15 937</strong> marta,</li>
          <li>beshinchisida atigi <strong>4 095</strong> marta.</li>
        </ul>
        <p>
          Teskarisi ham bo'ladi: siklsiz ko'ringan uch qator rekursiya 331 million chaqiruv qiladi, bittagina <code>+=</code> esa hisobotni 2 soniyaga cho'zadi. Bu darsdan keyin kodni ishga tushirmay turib, qaysi biri qaysi ekanini ayta olasiz.
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: kuryerning ish kuni">
        <Callout type="analogy">
          <p>Kuryerning necha qadam yurishini hisoblayapmiz.</p>
          <ul>
            <li><strong>Avval</strong> bitta ko'chani, <strong>keyin</strong> boshqasini aylanadi. Qadamlar <strong>qo'shiladi</strong>.</li>
            <li><strong>Har</strong> uyda <strong>har</strong> qavatga chiqadi. Qadamlar <strong>ko'paytiriladi</strong>.</li>
            <li>Uy raqami 1 dan 1 000 gacha, u o'rtadan so'raydi: "yuqoridami, pastdami?" Har savolda ko'chaning yarmi tushib qoladi. 10 ta savol yetadi: <strong>log n</strong>.</li>
            <li>Ko'cha bo'ylab orqaga qaytmasdan yuradi, lekin har uyda har xil muddat to'xtaydi. To'xtashlar ko'p ko'rinadi, ammo ko'cha bitta: jami <strong>n</strong>.</li>
          </ul>
          <p>Oxirgisi eng ayyori. Kodda u ichma-ich sikl bo'lib ko'rinadi, aslida O(n).</p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. To'rtta asosiy qoida</h3>
        <Compare
          head={["Kodda", "Qoida", "Misol"]}
          rows={[
            ["Ketma-ket ishlar", "Qo'shamiz, kattasi qoladi", "O(n) + O(n log n) = O(n log n)"],
            ["Ichma-ich, bog'lanmagan", "Ko'paytiramiz", "n mijoz × m mahsulot = O(n · m)"],
            ["if / else", "Qimmat shoxini olamiz", "O(1) yoki O(n) — eng yomoni O(n)"],
            ["Funksiya chaqiruvi", "Uning o'z narxini qo'yamiz", "sikl ichida sort: n × O(n log n)"],
          ]}
        />
        <h3>2. Ichki sikl tashqisiga bog'liq bo'lsa</h3>
        <p>
          Ko'paytirish faqat ichki sikl <strong>har safar bir xil</strong> uzunlikda bo'lsa to'g'ri. Aks holda har aylanishdagi ishni yozib, <strong>yig'indini</strong> topamiz:
        </p>
        <ul>
          <li><code>j = i + 1 … n</code>: (n − 1) + (n − 2) + … + 0 = n(n − 1) / 2 → <strong>O(n²)</strong>.</li>
          <li><code>j += i</code>: n + n/2 + n/3 + … + 1 ≈ n · ln n → <strong>O(n log n)</strong>. Bu <em>garmonik yig'indi</em>.</li>
          <li><code>i *= 2</code>, ichida <code>j {"<"} i</code>: 1 + 2 + 4 + … + n {"<"} 2n → <strong>O(n)</strong>. Bu <em>geometrik yig'indi</em>: oxirgi had qolgan hammasidan katta.</li>
        </ul>
        <h3>3. Qayerdan log chiqadi?</h3>
        <p>
          Masala har qadamda <strong>doimiy marta</strong> kichraysa: ikkiga, uchga, o'nga. 1 000 000 ni necha marta ikkiga bo'lsangiz 1 qoladi? 20 marta. Asosi (2 yoki 10) muhim emas: ular bir-biridan doimiy ko'paytuvchiga farq qiladi. <code>i -= 1000</code> esa
          log emas: u ayiradi, bo'lmaydi, shuning uchun O(n).
        </p>
        <h3>4. Orqaga qaytmaydigan ko'rsatkich</h3>
        <p>
          Ichki <code>while</code> har safar necha marta aylanishini aytib bo'lmasa, boshqa savol bering: <strong>butun dastur davomida jami necha marta aylanishi mumkin?</strong> Ko'rsatkich faqat oldinga yursa va n dan oshmasa, javob n. Tashqi sikl ham n bo'lsa,
          jami 2n: <strong>O(n)</strong>.
        </p>
        <h3>5. Rekursiya: qavatlab sanash</h3>
        <p>
          Rekursiyani daraxt deb chizing. Har tugun — bitta chaqiruv. Umumiy vaqt = <strong>hamma tugunlardagi ish yig'indisi</strong>. Ikki narsaga qarang: har chaqiruv nechta yangisini tug'diradi va masala qancha kichrayadi.
        </p>
        <ul>
          <li>n − 1 ga kamayib, bitta chaqiruv: n qavat, oddiy sikl kabi <strong>O(n)</strong>.</li>
          <li>n − 1 ga kamayib, ikkita chaqiruv: har qavat ikki barobar keng, n qavat → <strong>O(2ⁿ)</strong>.</li>
          <li>n / 2 ga bo'linib, ikkita chaqiruv: atigi log n qavat. Natija ichki ishga bog'liq, buni pastdagi rasmda ko'ramiz.</li>
        </ul>
      </Section>

      <Section id="vizual" title="Kodning rasmi">
        <p>
          Har satr tashqi siklning bitta aylanishi, har yashil katak ichki qatorning bitta bajarilishi. Shaklga qarab darajani taxmin qiling, keyin pastdagi izohni o'qing.
        </p>
        <Loops />
        <p>Endi rekursiya. Chaqiruvlar qavatma-qavat joylashgan, chiziq uzunligi — shu qavatdagi jami ish:</p>
        <RecursionTree />
        <p>
          Uch xil shakl chiqadi: tepasi og'ir, teng va pasti og'ir. Senior nigohida shu shaklni bitta qoidaga aylantiramiz.
        </p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Beshta "ichma-ich sikl"</h3>
        <CodeBlock lang="go" title="main.go" highlight={[18, 27, 35, 45]} code={`package main

import "fmt"

// Hammasida ikkitadan sikl bor. Ichki qator jami necha marta bajariladi?

func square(n int) (steps int) {
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			steps++
		}
	}
	return steps
}

func triangle(n int) (steps int) {
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ { // boshi i ga bog'liq
			steps++
		}
	}
	return steps
}

func harmonic(n int) (steps int) {
	for i := 1; i <= n; i++ {
		for j := i; j <= n; j += i { // qadami i ga bog'liq
			steps++
		}
	}
	return steps
}

func logTimes(n int) (steps int) {
	for i := 1; i <= n; i *= 2 { // tashqi sikl ikki barobar o'sadi
		for j := 0; j < n; j++ {
			steps++
		}
	}
	return steps
}

func geometric(n int) (steps int) {
	for i := 1; i <= n; i *= 2 {
		for j := 0; j < i; j++ { // oxiri i ga bog'liq
			steps++
		}
	}
	return steps
}

func main() {
	fmt.Println("            n=1024   n=2048  nisbat")
	for _, f := range []struct {
		name string
		run  func(int) int
	}{{"square", square}, {"triangle", triangle}, {"harmonic", harmonic}, {"logTimes", logTimes}, {"geometric", geometric}} {
		a, b := f.run(1024), f.run(2048)
		fmt.Printf("%-9s %8d %8d   x%.2f\\n", f.name, a, b, float64(b)/float64(a))
	}
}`} output={`            n=1024   n=2048  nisbat
square     1048576  4194304   x4.00
triangle    523776  2096128   x4.00
harmonic      7262    15937   x2.19
logTimes     11264    24576   x2.18
geometric     2047     4095   x2.00`} />
        <p>
          Oxirgi ustun darajani fosh qiladi. <code>x4</code> — kvadrat, <code>x2</code> — chiziqli, 2 dan sal ko'pi — n log n. <code>logTimes</code> va <code>geometric</code> orasidagi farq bitta harfda: ichki sikl <code>n</code> gacha yoki <code>i</code> gacha.
        </p>

        <h3>2. Uch qatorli portlash</h3>
        <p>Fibonachchi sonlari — rekursiyani tushunish uchun qulay misol. Chaqiruvlarni sanaymiz:</p>
        <CodeBlock lang="go" title="main.go" highlight={[12, 20]} code={`package main

import "fmt"

var calls int

func slow(n int) int {
	calls++
	if n < 2 {
		return n
	}
	return slow(n-1) + slow(n-2) // ikki shox, chuqurligi n
}

func fast(n int, known map[int]int) int {
	calls++
	if n < 2 {
		return n
	}
	if v, ok := known[n]; ok {
		return v
	}
	known[n] = fast(n-1, known) + fast(n-2, known)
	return known[n]
}

func main() {
	for _, n := range []int{10, 20, 30, 40} {
		calls = 0
		slow(n)
		a := calls
		calls = 0
		fast(n, map[int]int{})
		fmt.Printf("n = %d: %d va %d chaqiruv\\n", n, a, calls)
	}
}`} output={`n = 10: 177 va 19 chaqiruv
n = 20: 21891 va 39 chaqiruv
n = 30: 2692537 va 59 chaqiruv
n = 40: 331160281 va 79 chaqiruv`} />
        <p>
          n atigi 10 taga oshsa, ish 123 barobar oshadi. Sababi: <code>slow(38)</code> ikki marta, <code>slow(37)</code> uch marta hisoblanadi va hokazo. Natijani eslab qolsak (<strong>memoization</strong>), har son bir marta hisoblanadi: 2n − 1 chaqiruv, O(n).
          Aniqrog'i, sekin varianti 2ⁿ emas, 1,618ⁿ bo'lib o'sadi: ikkinchi shox qisqaroq. O(2ⁿ) — to'g'ri, lekin qo'polroq chegara.
        </p>

        <h3>3. Bitta belgi ichidagi sikl</h3>
        <p>
          40 000 qatorli CSV yig'amiz. Uchala tilda ham bir xil <code>+=</code>. Uning ichida nima bor?
        </p>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="Go: har += yangi matn" highlight={[3, 9]} code={`s := ""
for _, line := range lines {
    s += line // eski matn butunlay nusxalanadi
}

// to'g'risi
var w strings.Builder
for _, line := range lines {
    w.WriteString(line)
}`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="Python: obyekt maydonida" highlight={[6]} code={`class Report:
    def __init__(self):
        self.text = ""

    def add(self, line):
        self.text += line  # har safar to'liq nusxa


# to'g'risi: ro'yxatga yig'ib, oxirida bir marta
text = "".join(lines)`} /> },
            { label: "JavaScript", content: <CodeBlock lang="js" title="Node: nusxa ko'chirilmaydi" highlight={[3]} code={`let s = "";
for (const line of lines) {
  s += line; // V8 bo'laklarni bog'lab qo'yadi, oxirida birlashtiradi
}`} /> },
          ]}
        />
        <Compare
          head={["Qatorlar", "10 000", "20 000", "40 000", "Daraja"]}
          rows={[
            ["Go, +=", "119 ms", "478 ms", "2 117 ms", "O(n²)"],
            ["Go, strings.Builder", "0,15 ms", "0,39 ms", "1,3 ms", "O(n)"],
            ["Python, self.text +=", "69 ms", "234 ms", "934 ms", "O(n²)"],
            ["Python, oddiy o'zgaruvchi +=", "0,35 ms", "0,69 ms", "1,2 ms", "O(n)"],
            ["Node, +=", "0,48 ms", "0,56 ms", "1,2 ms", "O(n)"],
          ]}
        />
        <p>
          Go'da matn o'zgarmas, shuning uchun k-qadamda oldingi k ta qator qayta ko'chiriladi: 1 + 2 + … + n, yana o'sha uchburchak. Python (CPython) mahalliy o'zgaruvchida matnni joyida uzaytira oladi, obyekt maydonida esa yo'q: bir xil belgi, 700
          barobardan ko'p farq. Bu tilning va'dasi emas, ichki yaxshilanish, unga tayanmang.
        </p>
        <p>Xulosa: qatorni sanashdan oldin <strong>ichidagi amal narxini</strong> biling. Ko'p uchraydiganlari:</p>
        <Compare
          head={["Amal", "Go", "JavaScript", "Python"]}
          rows={[
            ["Oxiriga qo'shish", "append — O(1)*", "push — O(1)*", "append — O(1)*"],
            ["Boshidan olish", "s = s[1:] — O(1)", "shift — O(n)", "pop(0) — O(n)"],
            ["Bo'lagini olish", "s[a:b] — O(1), umumiy xotira", "slice — O(k)", "s[a:b] — O(k)"],
            ["Bormi?", "slices.Contains — O(n)", "includes — O(n)", "in list — O(n)"],
            ["Kalit bo'yicha", "map — O(1)**", "Map, Set — O(1)**", "dict, set — O(1)**"],
            ["Tartiblash", "O(n log n)", "O(n log n)", "O(n log n)"],
          ]}
        />
        <p>
          * amortizatsiyalangan: ba'zan qimmat, o'rtacha arzon (3.4). ** o'rtacha holatda. k — bo'lak uzunligi.
        </p>
        <p>
          <code>shift</code> qatori ayniqsa ayyor. Node 24 da navbatni to'liq bo'shatdik: 10 000 elementda 0,6 ms, 20 000 da <strong>23 ms</strong>, 40 000 da 95 ms, 80 000 da 382 ms. Kichik massivda V8 elementlarni surmaydigan qisqa yo'l topadi, kattasida esa har <code>shift</code> hammasini
          suradi. Kichik sinovda buni ko'rib bo'lmaydi, jadvalda ko'rinadi.
        </p>

        <h3>4. Real loyiha: buyurtmalarni eksport qilish</h3>
        <p>
          Hamma buyurtmani 1 000 tadan sahifalab o'qiymiz. Ikki funksiya ham bitta siklga o'xshaydi, SQL so'rovlari ham deyarli bir xil:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[18, 30, 35]} code={`package main

import (
	"context"
	"fmt"
	"log"
	"os"
	"time"

	"github.com/jackc/pgx/v5"
)

const page = 1000

// byOffset: "k-sahifani ber". Baza oldingi hamma qatorni o'qib, tashlab yuboradi.
func byOffset(ctx context.Context, db *pgx.Conn, limit int64) (rows int, err error) {
	for skip := int64(0); skip < limit; skip += page {
		n, _, err := read(ctx, db, \`SELECT id FROM orders WHERE id <= $1 ORDER BY id LIMIT $2 OFFSET $3\`, limit, page, skip)
		if err != nil {
			return rows, err
		}
		rows += n
	}
	return rows, nil
}

// byKey: "shu id dan keyingilarini ber". Indeks to'g'ri joyga olib boradi.
func byKey(ctx context.Context, db *pgx.Conn, limit int64) (rows int, err error) {
	for last := int64(0); ; {
		n, id, err := read(ctx, db, \`SELECT id FROM orders WHERE id <= $1 AND id > $3 ORDER BY id LIMIT $2\`, limit, page, last)
		if err != nil || n == 0 {
			return rows, err
		}
		rows += n
		last = id
	}
}

func read(ctx context.Context, db *pgx.Conn, sql string, args ...any) (n int, last int64, err error) {
	rows, err := db.Query(ctx, sql, args...)
	if err != nil {
		return 0, 0, err
	}
	_, err = pgx.ForEachRow(rows, []any{&last}, func() error {
		n++
		return nil
	})
	return n, last, err
}

func main() {
	ctx := context.Background()
	db, err := pgx.Connect(ctx, os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close(ctx)

	for _, n := range []int64{50_000, 100_000, 200_000, 400_000} {
		start := time.Now()
		a, err := byOffset(ctx, db, n)
		if err != nil {
			log.Fatal(err)
		}
		offset := time.Since(start)

		start = time.Now()
		b, err := byKey(ctx, db, n)
		if err != nil || a != b {
			log.Fatal(a, b, err)
		}
		key := time.Since(start)
		fmt.Printf("%d qator: OFFSET %5d ms, kalit %3d ms\\n", a, offset.Milliseconds(), key.Milliseconds())
	}
}`} />
        <CodeBlock lang="text" title="PostgreSQL 17, indeks bor" code={`50000 qator: OFFSET    67 ms, kalit   9 ms
100000 qator: OFFSET   227 ms, kalit  16 ms
200000 qator: OFFSET   867 ms, kalit  34 ms
400000 qator: OFFSET  3440 ms, kalit  68 ms`} />
        <p>
          <code>OFFSET 399000</code> bazaga "399 000 qatorni o'tkazib yubor" deydi. Baza ularni <strong>o'qib, tashlab yuboradi</strong>. Birinchi sahifa 1 000 qator, ikkinchisi 2 000, uchinchisi 3 000… Yana uchburchak: O(n²), faqat ikkinchi sikl baza
          ichida. <code>EXPLAIN ANALYZE</code> buni ochiq ko'rsatadi:
        </p>
        <CodeTabs
          tabs={[
            { label: "OFFSET 399000", content: <CodeBlock lang="text" title="oxirgi sahifa (qisqartirilgan)" highlight={[2]} code={`Limit  (actual rows=1000)
  ->  Index Only Scan using orders_pkey  (actual rows=400000)
        Buffers: shared hit=1096
Execution Time: 22.369 ms`} /> },
            { label: "id > 399000", content: <CodeBlock lang="text" title="oxirgi sahifa (qisqartirilgan)" highlight={[2, 3]} code={`Limit  (actual rows=1000)
  ->  Index Only Scan using orders_pkey  (actual rows=1000)
        Index Cond: (id > 399000)
        Buffers: shared hit=9
Execution Time: 0.107 ms`} /> },
          ]}
        />
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <LineChart
          title="Hamma buyurtmani sahifalab o'qish"
          source="O'z o'lchovimiz: PostgreSQL 17 (Docker, o'sha kompyuterda), 400 000 qator, sahifa 1 000, 3 marta medianasi, i5-12400."
          unit="ms"
          xLabel="qatorlar soni, ming"
          x={[50, 100, 200, 400]}
          series={[
            { name: "OFFSET, O(n²)", values: [63, 227, 862, 3391] },
            { name: "id > oxirgisi, O(n)", values: [9, 17, 34, 70] },
          ]}
        />
        <p>
          Bu raqamlardan oldinga qarash mumkin. 4 million qatorda n yana 10 barobar: OFFSET 100 barobar, ya'ni <strong>5,6 daqiqa</strong> atrofida, kalit bilan esa 0,7 soniya. Bu hisob, o'lchov emas. Aynan shunday bashorat uchun vaqt murakkabligini
          hisoblaymiz.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlatiladi?">
        <Callout type="production" title="Namunaviy senariy: har oy uzayadigan tungi eksport">
          <p>
            Buxgalteriya uchun tunda hamma buyurtma faylga chiqariladi. Birinchi oylarda vazifa bir necha soniyada tugardi. Bir yildan keyin u ertalabgacha cho'zilib, ish vaqtidagi so'rovlarga xalaqit bera boshladi. Kodga hech kim tegmagan.
          </p>
          <p>
            Dasturchi har sahifa vaqtini logga chiqardi: birinchi sahifa 1 ms dan kam, oxirgisi esa yuzlab ms. <strong>Bir xil hajmdagi ish har xil vaqt olyapti</strong> — bu ichki siklning tashqisiga bog'liqligi belgisi.
          </p>
          <p>
            Yechim uchta edi: kalit bo'yicha sahifalash; faylni xotirada <code>+=</code> bilan emas, oqim bilan yozish; faqat kecha o'zgargan qatorlarni olish. Uchinchisi eng kuchlisi: u n ni "hamma buyurtma"dan "bir kunlik buyurtma"ga tushiradi.
          </p>
        </Callout>
        <Callout type="info" title="Kalit bo'yicha sahifalashning narxi">
          <p>
            "57-sahifaga o't" tugmasini qilib bo'lmaydi, faqat "keyingisi" bor. Saralash ustuni takrorlansa (masalan sana), unga <code>id</code> ni ham qo'shish kerak: <code>WHERE (created_at, id) {">"} ($1, $2)</code>. Foydasi esa tezlik bilan tugamaydi: o'qish
            paytida yangi qator qo'shilsa, OFFSET qatorni takrorlashi yoki o'tkazib yuborishi mumkin, kalit esa yo'q.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🔍", title: "Kod ko'rigi", body: "Ichki chaqiruvlar narxini yozib chiqing. Sikl ichida sort, find yoki so'rov bo'lsa, ko'paytiring." },
            { icon: "🌳", title: "Daraxt bilan ishlash", body: "Kategoriyalar, izohlar, papkalar: har tugunga bir marta kirilsa O(n). Har tugunda ostini qayta yig'sangiz, chuqurlikka ko'payadi." },
            { icon: "🕐", title: "Vaqt oynasi", body: "Oxirgi 60 soniyadagi so'rovlarni sanash: ikki ko'rsatkich bilan O(n), har safar qayta sanasa O(n · k)." },
            { icon: "🧮", title: "Resurs hisobi", body: "Vazifa bugun 10 daqiqa, ma'lumot yiliga ikki barobar oshadi. O(n) bo'lsa keyingi yil 20, O(n²) bo'lsa 40 daqiqa." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: master teorema va chegaralar">
        <Callout type="senior" title="Bitta taqqoslash bilan javob">
          <p>
            Ko'p algoritmlar shunday tuzilgan: <code>T(n) = a · T(n/b) + nᵈ</code>. Ya'ni a ta bola, har biri b barobar kichik, o'zining ishi nᵈ. Rasmdagi uch shaklni <strong>a</strong> va <strong>bᵈ</strong> ni solishtirib topasiz:
          </p>
        </Callout>
        <Compare
          head={["Shart", "Shakl", "Natija", "Misol"]}
          rows={[
            ["a < bᵈ", "Ildiz og'ir", "O(nᵈ)", "a=1, b=2, d=1: quickselect o'rtacha, O(n)"],
            ["a = bᵈ", "Qavatlar teng", "O(nᵈ · log n)", "a=2, b=2, d=1: merge sort, O(n log n)"],
            ["a > bᵈ", "Barglar og'ir", "O(n^(log_b a))", "a=3, b=2, d=1: Karatsuba, O(n^1,58)"],
          ]}
        />
        <p>
          Bu nazariya emas, amaliyot: Go'ning <code>math/big</code> paketi katta sonlarni Karatsuba bilan ko'paytiradi, lekin faqat 40 ta mashina so'zidan uzun bo'lsa. Kichigida oddiy O(n²) usul tezroq. Teorema fib kabi <code>n − 1</code> ga kamayadigan rekursiyaga{" "}
          <strong>to'g'ri kelmaydi</strong>, u yerda daraxtni o'zingiz sanaysiz.
        </p>
        <Callout type="senior" title="Nega tartiblash O(n log n) dan tez bo'lmaydi?">
          <p>
            n ta elementning <code>n!</code> xil tartibi bor. Bitta solishtirish "ha" yoki "yo'q" beradi, ya'ni variantlarni eng yaxshi holatda ikkiga bo'ladi. Demak, kamida <code>log₂(n!)</code> ta solishtirish kerak, bu esa <strong>n log n</strong> tartibida. 10 ta
            element uchun kamida 22 ta. Bu algoritmning emas, <strong>masalaning</strong> chegarasi: solishtirib tartiblaydigan hech kim undan o'tolmaydi. Raqamlarni katakchalarga taqsimlaydigan (counting, radix) usullar o'tadi, chunki ular solishtirmaydi.
          </p>
        </Callout>
        <Callout type="senior" title="n — sonning qiymatimi yoki uzunligimi?">
          <p>
            Son tubligini √n gacha bo'lib tekshirish "O(√n), tez" ko'rinadi. Lekin 8 baytga sig'adigan 10¹⁸ uchun bu 1 milliard qadam. Kirish atigi 8 bayt edi. Foydalanuvchi yuborgan <strong>son</strong> siklning chegarasi bo'lsa (<code>?limit=2000000000</code>), kichik so'rov
            katta ishni boshlaydi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Taqqoslash: shakldan darajaga">
        <Compare
          head={["Kodda nima ko'rasiz", "Odatda", "Nimaga e'tibor berish kerak"]}
          rows={[
            ["Bitta sikl, ichida oddiy amal", "O(n)", "Amal rostdan oddiymi? += , includes, so'rov"],
            ["Ikki ichma-ich, bir xil chegara", "O(n²)", "Chegaralar har xil bo'lsa O(n · m)"],
            ["i *= 2 yoki n /= 2", "O(log n)", "Ichida i gacha sikl bo'lsa, jami O(n)"],
            ["Ichki while, ko'rsatkich qaytmaydi", "O(n)", "Ko'rsatkich qayta nolga tushmasin"],
            ["Avval sort, keyin bitta sikl", "O(n log n)", "Ma'lumot tayyor tartiblangan bo'lsa O(n)"],
            ["Rekursiya, ikkiga bo'lib", "O(n) yoki O(n log n)", "Har chaqiruvdagi ish: 1 yoki n"],
            ["Rekursiya, n − 1 va ikki shox", "O(2ⁿ)", "Takror hisob bo'lsa, memoization"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <h3>Narxni ko'rinadigan qiling</h3>
        <DoDont
          badLabel="Yomon: har qo'shishda qayta tartiblash"
          goodLabel="Yaxshi: yig'ib, bir marta tartiblash"
          bad={<CodeBlock lang="go" code={`for _, o := range orders {
    top = append(top, o)
    slices.SortFunc(top, byTotal)
}
// n marta O(n log n)
// jami O(n² log n)`} />}
          good={<CodeBlock lang="go" code={`top = append(top, orders...)
slices.SortFunc(top, byTotal)
// jami O(n log n)`} />}
        />
        <h3>Sahifalashda davom etish nuqtasini bering</h3>
        <DoDont
          badLabel="Yomon: qancha tashlab yuborish"
          goodLabel="Yaxshi: qayerdan davom etish"
          bad={<CodeBlock lang="sql" code={`SELECT id, total
FROM orders
ORDER BY id
LIMIT 1000 OFFSET 399000;
-- 400 000 qator o'qildi`} />}
          good={<CodeBlock lang="sql" code={`SELECT id, total
FROM orders
WHERE id > 399000
ORDER BY id
LIMIT 1000;
-- 1 000 qator o'qildi`} />}
        />
        <ul>
          <li>Funksiya izohiga darajasini yozing: <code>{"// O(n log k), k — fayllar soni"}</code>. O'zgaruvchini ham ayting.</li>
          <li>Ishonchingiz komil bo'lmasa, sanagich qo'yib, n va 2n da solishtiring. Bir daqiqalik ish.</li>
          <li>Avval darajani tuzating, keyin mayda tezlashtirishni o'ylang.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Har log ko'ringan joyda n log n deyish">
          <p>
            <code>for i := 1; i {"<="} n; i *= 2</code> ichida <code>i</code> gacha sikl bo'lsa, jami 2n. Yig'indini yozing: 1 + 2 + 4 + … + n. Har qavatda ish <strong>bir xil</strong> bo'lsagina log ga ko'paytiriladi.
          </p>
        </Callout>
        <Callout type="warning" title="Rekursiyada bo'lak nusxasini unutish">
          <p>
            Python'da <code>def total(xs): return xs[0] + total(xs[1:])</code> chiziqli ko'rinadi. Lekin <code>xs[1:]</code> har chaqiruvda qolgan hammasini ko'chiradi: n + (n − 1) + … = O(n²). Go'da <code>xs[1:]</code> nusxa olmaydi, o'sha kod O(n). Ro'yxat emas, indeks uzating.
          </p>
        </Callout>
        <Callout type="warning" title="Rekursiya sekin deb o'ylash">
          <p>
            Rekursiyaning o'zi darajani yomonlashtirmaydi. Daraxtni aylanib chiqish rekursiya bilan ham, sikl bilan ham O(n). Muammo <strong>bir xil savolga qayta-qayta javob berishda</strong>. Boshqa masala — stek chuqurligi (<Link href="/learn/2-1">2.1</Link>).
          </p>
        </Callout>
        <Callout type="danger" title="Baza yoki tarmoq ichidagi siklni ko'rmaslik">
          <p>
            Dasturda bitta sikl bor, lekin har so'rov bazada n qatorni o'qiydi. Jami O(n²), protsessor esa boshqa serverda band bo'ladi va ilova profilida hech narsa ko'rinmaydi. Sikl ichidagi har so'rov uchun <code>EXPLAIN</code> qiling va qancha qator{" "}
            <strong>o'qilganiga</strong> qarang, qaytganiga emas.
          </p>
        </Callout>
        <Callout type="warning" title="O'rtachani kafolat deb qabul qilish">
          <p>
            Map O(1), quicksort O(n log n) — o'rtacha. Baholaganda qaysi holatni aytayotganingizni qo'shing: "o'rtacha O(n), eng yomonda O(n²)". Foydalanuvchi ma'lumotiga bog'liq joyda eng yomoni muhim.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Ichma-ich ikki sikl har doim O(n²) mi?", a: <p>Yo'q. Ichki qator jami necha marta bajarilishini sanash kerak. Tashqisi ikki barobar o'sib, ichkisi i gacha yursa, 1 + 2 + 4 + … + n, ya'ni O(n). Ikki ko'rsatkichda ichki while jami n marta aylanadi, bu ham O(n). Chegaralar boshqa-boshqa bo'lsa, O(n · m).</p> },
            { q: "Merge sort nega O(n log n)?", a: <p>T(n) = 2T(n/2) + n. Har qavatda chaqiruvlar ikki barobar ko'payadi, hajmi ikki barobar kamayadi, shuning uchun qavatdagi ish doim n. n ni 1 gacha ikkiga bo'lish uchun log₂n qavat kerak. Jami n · log n. Ma'lumot tartibiga bog'liq emas, eng yomon holat ham shu.</p> },
            { q: "Master teoremani tushuntiring.", a: <p>T(n) = a·T(n/b) + nᵈ uchun a va bᵈ solishtiriladi. a kichik bo'lsa ildizdagi ish hal qiladi: O(nᵈ). Teng bo'lsa har qavatda bir xil ish: O(nᵈ log n). a katta bo'lsa barglar hal qiladi: n ning log_b a darajasi. n − 1 ga kamayadigan rekursiyaga qo'llanmaydi.</p> },
            { q: "Sliding window ichida while bor. Nega O(n)?", a: <p>Chap ko'rsatkich faqat oldinga yuradi va n dan oshmaydi. Demak while tanasi butun ish davomida ko'pi bilan n marta bajariladi, tashqi sikl ham n marta. Jami 2n. Har aylanishni alohida emas, umumiy sonni baholaymiz.</p> },
            { q: "OFFSET bilan sahifalash nega sekinlashadi va o'rniga nima qilasiz?", a: <p>Baza OFFSET dagi qatorlarni baribir o'qib, tashlab yuboradi, hammasini aylanib chiqish O(n²/sahifa). O'rniga oxirgi ko'rilgan kalitdan davom etaman: WHERE id {">"} oxirgisi, indeks bo'yicha har sahifa O(log n + sahifa). Kamchiligi: ixtiyoriy sahifaga sakrab bo'lmaydi.</p> },
            { q: "Rekursiv fib ning murakkabligi qanday va uni qanday tuzatasiz?", a: <p>Har chaqiruv ikkita yangisini tug'diradi, chuqurlik n: O(2ⁿ), aniqrog'i Θ(1,618ⁿ). Farqli savollar esa atigi n ta. Natijani eslab qolsam yoki pastdan yuqoriga sikl bilan hisoblasam, O(n) bo'ladi. Sikl bilan O(1) xotira yetadi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "for i in 0..n: a(i), keyin alohida for j in 0..m: b(j). Daraja?", options: ["O(n · m)", "O(n + m)", "O(n²)"], answer: 1, explain: "Ketma-ket ishlar qo'shiladi." },
            { q: "for i := n; i > 1; i /= 3 { … } ichida O(1) ish. Daraja?", options: ["O(n/3)", "O(log n)", "O(√n)"], answer: 1, explain: "Har qadamda uch barobar kichrayadi. Log asosi ahamiyatsiz." },
            { q: "for i := 1; i <= n; i *= 2 { for j := 0; j < i; j++ { … } }. Daraja?", options: ["O(n)", "O(n log n)", "O(n²)"], answer: 0, explain: "1 + 2 + 4 + … + n = 2n − 1. Oxirgi had qolgan hammasidan katta." },
            { q: "T(n) = 2T(n/2) + 1. Daraja?", options: ["O(log n)", "O(n)", "O(n log n)"], answer: 1, explain: "a = 2, bᵈ = 1: barglar og'ir. Barglar n ta, masalan daraxtni aylanib chiqish." },
            { q: "n marta: ro'yxatga element qo'shiladi va ro'yxat qayta tartiblanadi. Jami?", options: ["O(n log n)", "O(n² log n)", "O(n + log n)"], answer: 1, explain: "Tartiblash narxi har aylanishda to'lanadi. Yig'ib, bir marta tartiblash O(n log n)." },
            { q: "Eksportning birinchi sahifasi 1 ms, 400-sahifasi 22 ms. Eng ehtimolli sabab?", options: ["Tarmoq sekin", "OFFSET oldingi qatorlarni qayta o'qiyapti", "Indeks yo'q"], answer: 1, explain: "Bir xil hajmdagi sahifa tobora qimmatlashyapti: uchburchak shakli. Bizning misolda indeks bor edi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Oltita parcha"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[16, 24, 32, 40, 52]} code={`package main

import "fmt"

func a(n int) (s int) {
	for i := 0; i < n; i++ {
		s++
	}
	for i := 0; i < n; i++ {
		s++
	}
	return s
}

func b(n int) (s int) {
	for i := n; i > 0; i /= 2 {
		s++
	}
	return s
}

func c(n int) (s int) {
	for i := 0; i < n; i++ {
		for j := 0; j < 10; j++ {
			s++
		}
	}
	return s
}

func d(n int) (s int) {
	for i := 0; i*i < n; i++ {
		s++
	}
	return s
}

func e(n int) (s int) {
	for left, right := 0, 0; right < n; right++ {
		for left < right-5 {
			left++
			s++
		}
	}
	return s
}

func f(n int) (s int) {
	if n <= 1 {
		return 1
	}
	return f(n/2) + f(n/2) + 1
}

func main() {
	for i, run := range []func(int) int{a, b, c, d, e, f} {
		x, y := run(1024), run(2048)
		fmt.Printf("%c: %5d %5d  x%.1f\\n", 'a'+i, x, y, float64(y)/float64(x))
	}
}`} output={`a:  2048  4096  x2.0
b:    11    12  x1.1
c: 10240 20480  x2.0
d:    32    46  x1.4
e:  1018  2042  x2.0
f:  2047  4095  x2.0`} />
              <ul>
                <li><strong>a</strong> — O(n): ketma-ket ikki sikl qo'shiladi.</li>
                <li><strong>b</strong> — O(log n): ikki barobar n atigi bitta qadam qo'shdi.</li>
                <li><strong>c</strong> — O(n): 10 doimiy son, n ga bog'liq emas.</li>
                <li><strong>d</strong> — O(√n): i² n ga yetguncha. √2 ≈ 1,4.</li>
                <li><strong>e</strong> — O(n): left hech qachon orqaga qaytmaydi.</li>
                <li><strong>f</strong> — O(n): ikki shox, log n qavat, 2n − 1 tugun.</li>
              </ul>
            </>
          }
        >
          <p>Har parchaning darajasini yozing. Keyin sanagich qo'yib, n va 2n da tekshiring.</p>
          <CodeBlock lang="go" title="ichida faqat O(1) ish bor" code={`// a: ketma-ket ikki sikl
for i := 0; i < n; i++ { … }
for i := 0; i < n; i++ { … }

// b
for i := n; i > 0; i /= 2 { … }

// c
for i := 0; i < n; i++ { for j := 0; j < 10; j++ { … } }

// d
for i := 0; i*i < n; i++ { … }

// e
for left, right := 0, 0; right < n; right++ { for left < right-5 { left++ } }

// f
func f(n int) int { if n <= 1 { return 1 }; return f(n/2) + f(n/2) + 1 }`} />
        </Exercise>
        <Exercise
          title="2. Kategoriyalar hisoboti"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[23, 31, 19]} code={`package main

import "fmt"

type Category struct {
	Name     string
	Own      int // to'g'ridan-to'g'ri shu kategoriyadagi mahsulotlar
	Children []*Category
}

var visits int

func total(c *Category) int {
	visits++
	sum := c.Own
	for _, child := range c.Children {
		sum += total(child)
	}
	return sum
}

// slow: har kategoriya uchun butun ostini qaytadan yig'adi.
func slow(c *Category, report map[string]int) {
	report[c.Name] = total(c)
	for _, child := range c.Children {
		slow(child, report)
	}
}

// fast: bola o'z yig'indisini qaytaradi, ota uni qayta hisoblamaydi. O(n).
func fast(c *Category, report map[string]int) int {
	visits++
	sum := c.Own
	for _, child := range c.Children {
		sum += fast(child, report)
	}
	report[c.Name] = sum
	return sum
}

// tree: har tugunda width ta bola, depth qavat.
func tree(name string, width, depth int) *Category {
	c := &Category{Name: name, Own: 1}
	if depth > 1 {
		for i := range width {
			c.Children = append(c.Children, tree(fmt.Sprint(name, "/", i), width, depth-1))
		}
	}
	return c
}

func main() {
	for _, shape := range [][2]int{{10, 4}, {2, 10}, {1, 1000}} {
		root := tree("", shape[0], shape[1])
		a, b := map[string]int{}, map[string]int{}

		visits = 0
		slow(root, a)
		first := visits
		visits = 0
		fast(root, b)
		fmt.Printf("%4d kategoriya, %4d qavat: %6d va %4d tashrif, bir xil: %t\\n",
			len(b), shape[1], first, visits, fmt.Sprint(a) == fmt.Sprint(b))
	}
}`} output={`1111 kategoriya,    4 qavat:   4321 va 1111 tashrif, bir xil: true
1023 kategoriya,   10 qavat:   9217 va 1023 tashrif, bir xil: true
1000 kategoriya, 1000 qavat: 500500 va 1000 tashrif, bir xil: true`} />
              <p>
                Sekin variantda har kategoriyaga <strong>o'zi va hamma ota-bobosi</strong> uchun kiriladi, ya'ni O(n · chuqurlik). Oddiy katalogda chuqurlik 4 ta, farq ham 4 barobar: balki chidasa bo'lar. Zanjirdek cho'zilgan daraxtda esa O(n²). Tezida bola o'z yig'indisini
                qaytaradi va hech kim qayta hisoblamaydi.
              </p>
              <p>Bazada ham shunday tanlov bor: har kategoriyaga alohida rekursiv so'rov yoki hammasini bir marta o'qib, xotirada yig'ish.</p>
            </>
          }
        >
          <p>
            Do'kon katalogi daraxt: "Elektronika → Klaviaturalar → Mexanik". Har kategoriya yonida <strong>ostidagi hammasi bilan birga</strong> mahsulotlar soni chiqishi kerak. Avval har kategoriya uchun alohida yig'adigan variantni yozib, tashriflarini sanang.
            Keyin har tugunga bir marta kiradigan qilib qayta yozing.
          </p>
        </Exercise>
        <Exercise
          title="3. 1 024 ta log faylni birlashtirish"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[12, 27, 44]} code={`package main

import (
	"fmt"
	"math/rand/v2"
	"slices"
)

var copied int

// merge2 ikki tartibli ro'yxatni birlashtiradi: O(len(a) + len(b)).
func merge2(a, b []int) []int {
	out := make([]int, 0, len(a)+len(b))
	for len(a) > 0 && len(b) > 0 {
		if a[0] <= b[0] {
			out, a = append(out, a[0]), a[1:]
		} else {
			out, b = append(out, b[0]), b[1:]
		}
	}
	out = append(append(out, a...), b...)
	copied += len(out)
	return out
}

// oneByOne: natijaga fayllarni ketma-ket qo'shamiz. O(n × k)
func oneByOne(files [][]int) []int {
	var out []int
	for _, f := range files {
		out = merge2(out, f)
	}
	return out
}

// pairwise: ro'yxatni ikkiga bo'lamiz, ikki natijani birlashtiramiz. O(n log k)
func pairwise(files [][]int) []int {
	switch len(files) {
	case 0:
		return nil
	case 1:
		return files[0]
	}
	mid := len(files) / 2
	return merge2(pairwise(files[:mid]), pairwise(files[mid:]))
}

func main() {
	for _, k := range []int{4, 64, 1024} {
		files := make([][]int, k)
		for i := range files {
			for range 100 {
				files[i] = append(files[i], rand.IntN(1_000_000))
			}
			slices.Sort(files[i])
		}
		copied = 0
		a := oneByOne(files)
		first := copied
		copied = 0
		b := pairwise(files)
		fmt.Printf("%4d fayl: %8d va %7d nusxa, to'g'ri: %t\\n", k, first, copied, slices.IsSorted(a) && slices.Equal(a, b))
	}
}`} output={`   4 fayl:     1000 va     800 nusxa, to'g'ri: true
  64 fayl:   208000 va   38400 nusxa, to'g'ri: true
1024 fayl: 52480000 va 1024000 nusxa, to'g'ri: true`} />
              <p>
                <code>oneByOne</code> da birinchi fayl qatorlari k marta ko'chiriladi, ikkinchisi k − 1 marta: yana uchburchak, <strong>O(n · k)</strong>. <code>pairwise</code> da har qator har qavatda bir marta ko'chadi, qavatlar log₂k ta: <strong>O(n log k)</strong>. 1 024
                faylda log₂1024 = 10, shuning uchun aynan 102 400 × 10 = 1 024 000.
              </p>
              <p>
                Master teorema bilan: T(k) = 2T(k/2) + (shu bo'lakdagi qatorlar), qavatlar teng. Xotiraga sig'maydigan fayllar uchun odatda heap ishlatiladi, u ham O(n log k), lekin bir vaqtda har fayldan bitta qator ushlab turadi (3.10).
              </p>
            </>
          }
        >
          <p>
            Har server o'z log faylini vaqt bo'yicha tartiblab beradi. k ta fayl bor, jami n qator. Ularni bitta tartibli ro'yxatga birlashtiring. Avval natijaga bittadan qo'shib boring va nusxalangan elementlarni sanang, keyin ishni O(n log k) ga tushiring. Hammasini
            qo'shib, qaytadan <code>sort</code> qilish yechim emas.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Sikllarni emas, ichki qator jami necha marta bajarilishini sanang.",
            "Ketma-ket — qo'shish, bog'lanmagan ichma-ich — ko'paytirish, bog'langan — yig'indi.",
            "1 + 2 + 3 + … + n — kvadrat, 1 + 2 + 4 + … + n — chiziqli.",
            "Orqaga qaytmaydigan ko'rsatkich ichma-ich while ni O(n) qiladi.",
            "Rekursiya: daraxtni chizing, qavatlardagi ishni qo'shing. a va bᵈ ni solishtiring.",
            "+=, slice, includes, OFFSET ichida yashirin sikl bor. Uning narxini bilib oling.",
            "Shubha bo'lsa, sanagich qo'yib, n va 2n ni solishtiring.",
          ]}
        />
        <p>
          Vaqtni hisoblashni o'rgandik. Ko'pincha uni xotira evaziga kamaytirdik, endi o'sha narxni ham hisoblaymiz: <Link href="/learn/3-3">3.3 Xotira murakkabligi</Link>.
        </p>
      </Section>
    </>
  );
}
