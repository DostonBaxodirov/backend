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
import { Duplicates } from "@/components/viz/3-1-duplicates";
import { GrowthTable } from "@/components/viz/3-1-growth";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "3.1",
  summary: "Ma'lumot ko'payganda kod qancha sekinlashishini oldindan aytish: O(1) dan O(2ⁿ) gacha, ta'rifi, eng yomon va o'rtacha holat, yashirin sikllar va Big O aldaydigan joylar.",
  level: "boshlang'ich",
  minutes: 45,
  prerequisites: ["2-1"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konda mijoz "To'lash" tugmasini ikki marta bosib yuboradi va bazada bir xil buyurtma paydo bo'ladi. Siz takrorlarni topadigan funksiya yozdingiz. 100 ta buyurtmada u 3 mikrosoniya ishladi. Zo'r.
        </p>
        <p>
          Bir yildan keyin buyurtmalar 100 000 ta bo'ldi. Ma'lumot <strong>1 000 barobar</strong> oshdi. Funksiya ham 1 000 barobar sekinlashdimi? Yo'q, qariyb <strong>480 000 barobar</strong>: 1,4 soniya. Yonidagi boshqa yechim esa o'sha
          ishni 2,4 millisoniyada qiladi.
        </p>
        <p>
          Kodni ishga tushirmasdan ham buni oldindan ko'rish mumkin. Buning uchun "necha soniya?" emas, boshqa savol beriladi: <strong>ma'lumot ko'payganda ish qanday o'sadi?</strong> Javobni yozish tili — <strong>Big O</strong>.
        </p>
        <p>
          Soniya kompyuterga, tilga, kunning vaqtiga bog'liq. O'sish shakli esa algoritmning o'ziga tegishli. Shuning uchun Big O kod ko'rigida, arxitektura suhbatida va deyarli har intervyuda ishlatiladi.
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: to'ydagi salomlashish">
        <Callout type="analogy">
          <p>To'yga <strong>n</strong> ta mehmon keldi. Salomlashishning uch yo'li bor:</p>
          <ul>
            <li>Boshlovchi mikrofonda bir marta "Assalomu alaykum!" deydi. 10 mehmon bo'ladimi, 1 000 mehmonmi, bitta gap. Bu <strong>O(1)</strong>.</li>
            <li>Kuyovning otasi har mehmonning qo'lini oladi. Mehmon ikki barobar ko'p bo'lsa, ish ham ikki barobar. Bu <strong>O(n)</strong>.</li>
            <li>Har mehmon har mehmon bilan ko'rishadi. 10 kishida 45 ta qo'l siqish, 1 000 kishida 499 500 ta. Bu <strong>O(n²)</strong>.</li>
          </ul>
          <p>
            Uchinchi to'yda odamlar tezroq qo'l siqsa ham foydasi kam: muammo tezlikda emas, <strong>tartibda</strong>. Kichik davrada esa hamma bilan ko'rishish mutlaqo normal. Buni ham eslab qoling, darsning oxirida kerak bo'ladi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Soniya emas, qadam sanaymiz</h3>
        <p>
          <strong>n</strong> — kirish hajmi: buyurtmalar soni, matn uzunligi, foydalanuvchilar soni. <strong>Qadam</strong> — bitta oddiy amal: solishtirish, qo'shish, massivdan bitta element olish. Har juftni solishtiradigan funksiya
          n ta buyurtmada <code>n(n − 1) / 2</code> qadam qiladi. Salomlashish bilan bir xil son.
        </p>
        <h3>2. Keraksizini tashlaymiz</h3>
        <p>
          Faraz qiling, sanab chiqdik va <code>3n² + 50n + 1000</code> chiqdi. n = 1 000 da birinchi had yig'indining 98 foizi, qolgani sezilmaydi. Shuning uchun ikki soddalashtirish qilinadi:
        </p>
        <ul>
          <li><strong>Kichik hadlar tashlanadi:</strong> <code>50n</code> va <code>1000</code> katta n da yo'qolib ketadi.</li>
          <li><strong>Ko'paytuvchi tashlanadi:</strong> <code>3</code> kompyuter va tilga bog'liq, o'sish shaklini o'zgartirmaydi.</li>
        </ul>
        <p>Qoldi: <code>O(n²)</code>. "O" — order, ya'ni o'sish tartibi.</p>
        <LineChart
          title="Ta'rif rasmda: 66 dan boshlab 4n² doim yuqorida"
          source="Hisoblangan qiymatlar, o'lchov emas."
          unit="qadam"
          xLabel="n"
          x={[0, 20, 40, 60, 80, 100, 120]}
          series={[
            { name: "3n² + 50n + 1000", values: [1000, 3200, 7800, 14800, 24200, 36000, 50200] },
            { name: "4n²", values: [0, 1600, 6400, 14400, 25600, 40000, 57600] },
          ]}
        />
        <Callout type="info" title="Rasmiy ta'rif">
          <p>
            <code>f(n) = O(g(n))</code> degani: shunday <code>c</code> va <code>n₀</code> sonlari borki, hamma <code>n ≥ n₀</code> uchun <code>f(n) ≤ c · g(n)</code>. Bizning misolda <code>c = 4</code>, <code>n₀ = 66</code>. Oddiy qilib aytganda:
            katta n da funksiya g(n) ning bir necha barobaridan oshib ketmaydi.
          </p>
        </Callout>
        <h3>3. Tez-tez uchraydigan darajalar</h3>
        <Compare
          head={["Daraja", "n ikki barobar oshsa", "1 soniyada n", "Misol"]}
          rows={[
            ["O(1)", "O'zgarmaydi", "Farqi yo'q", "Massiv elementi, map'dan olish (o'rtacha)"],
            ["O(log n)", "+1 qadam", "Amalda cheksiz", "Ikkiga bo'lib qidirish, baza indeksi"],
            ["O(n)", "×2", "1 milliard", "Bitta sikl, yig'indi"],
            ["O(n log n)", "×2 dan sal ko'p", "≈ 40 million", "Tartiblash"],
            ["O(n²)", "×4", "≈ 31 600", "Har juftni solishtirish"],
            ["O(n³)", "×8", "1 000", "Uchta ichma-ich sikl"],
            ["O(2ⁿ)", "Kvadratga oshadi", "29", "Hamma to'plamni sinash"],
            ["O(n!)", "Tasavvurdan tashqari", "12", "Hamma tartibni sinash"],
          ]}
        />
        <p>
          Uchinchi ustun sekundiga 1 milliard qadam deb hisoblangan. Bu taxminiy, lekin foydali o'lchov: "bizda n nechta?" degan savolga javobingiz bo'lsa, qaysi daraja yaramasligini darrov aytasiz.
        </p>
        <h3>4. Eng yaxshi, o'rtacha va eng yomon holat</h3>
        <p>
          Ro'yxatdan mahsulot qidiramiz. U birinchi tursa, 1 qadam. Oxirida tursa yoki umuman bo'lmasa, n qadam. O'rtacha n/2, ya'ni baribir <code>O(n)</code>. Odatda <strong>eng yomon holat</strong> aytiladi: server aynan o'sha kuni ham ishlashi kerak.
        </p>
        <p>Yana ikki belgini uchratasiz:</p>
        <ul>
          <li><strong>O</strong> — yuqori chegara: bundan tez o'smaydi.</li>
          <li><strong>Ω</strong> (omega) — quyi chegara: bundan sekin o'smaydi.</li>
          <li><strong>Θ</strong> (teta) — ikkalasi birga: aynan shunday o'sadi.</li>
        </ul>
        <p>
          Qat'iy aytganda, bitta sikl uchun "O(n²)" ham yolg'on emas, chunki u yuqori chegara. Lekin hamkasbingiz "bu O(n)" desa, odatda Θ(n) ni nazarda tutadi. Intervyuda eng aniq chegarani ayting.
        </p>
        <h3>5. O'zgaruvchi bitta bo'lmasligi mumkin</h3>
        <p>
          O'zimizda n ta, ta'minotchida m ta mahsulot bor. Ichma-ich sikl <code>O(n · m)</code>, ketma-ket ikkita sikl esa <code>O(n + m)</code>. "Hammasi O(n)" deyish bu yerda ma'noni yo'qotadi: avval <strong>n nima</strong> ekanini ayting.
        </p>
      </Section>

      <Section id="vizual" title="O'sishni ko'ramiz">
        <p>n ni bosqichma-bosqich oshiring. Qaysi daraja qachon qizaradi? Keyin tez kompyuterni yoqing: u nimani qutqardi, nimani yo'q?</p>
        <GrowthTable />
        <p>Endi takror buyurtmani topadigan ikki usulni yonma-yon ishga tushiramiz:</p>
        <Duplicates />
        <p>
          Chapdagi usul har safar boshidan solishtiradi. O'ngdagi ko'rganini <strong>eslab qoladi</strong> va buning uchun xotira to'laydi. Vaqtni xotiraga almashtirish — eng ko'p ishlatiladigan usullardan biri.
        </p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bitta savol, uch xil o'sish</h3>
        <p>Uchala funksiya ham to'g'ri javob beradi. Farqi faqat qadamlar sonida, shuning uchun ularni sanaymiz:</p>
        <CodeBlock lang="go" title="main.go" highlight={[15, 28, 49]} code={`package main

import (
	"fmt"
	"math/rand/v2"
	"slices"
)

// Uchala funksiya bitta savolga javob beradi: ro'yxatda takror raqam bormi?
// Yo'lda nechta qadam qilganini ham sanaydi.

// pairs: har birini qolgan hammasi bilan solishtiramiz.
func pairs(ids []int) (steps int, found bool) {
	for i := range ids {
		for j := i + 1; j < len(ids); j++ {
			steps++
			if ids[i] == ids[j] {
				return steps, true
			}
		}
	}
	return steps, false
}

// sorted: tartiblasak, takrorlar yonma-yon turadi.
func sorted(ids []int) (steps int, found bool) {
	s := slices.Clone(ids)
	slices.SortFunc(s, func(a, b int) int {
		steps++
		return a - b
	})
	for i := 1; i < len(s); i++ {
		steps++
		if s[i] == s[i-1] {
			return steps, true
		}
	}
	return steps, false
}

// seen: ko'rganlarimizni map'da eslab qolamiz.
func seen(ids []int) (steps int, found bool) {
	was := make(map[int]bool, len(ids))
	for _, id := range ids {
		steps++
		if was[id] {
			return steps, true
		}
		was[id] = true
	}
	return steps, false
}

func main() {
	rng := rand.New(rand.NewPCG(1, 2))
	fmt.Println("     n       pairs   sorted    seen")
	for _, n := range []int{10, 100, 1_000, 10_000} {
		ids := rng.Perm(n) // takror yo'q: eng yomon holat
		a, _ := pairs(ids)
		b, _ := sorted(ids)
		c, _ := seen(ids)
		fmt.Printf("%6d %11d %8d %7d\\n", n, a, b, c)
	}
}`} output={`     n       pairs   sorted    seen
    10          45       35      10
   100        4950      742     100
  1000      499500    11372    1000
 10000    49995000   149023   10000`} />
        <p>
          Ustunlarni pastga qarab o'qing. n 10 barobar oshganda <code>seen</code> 10 barobar, <code>pairs</code> 100 barobar, <code>sorted</code> esa 13–21 barobar oshdi. Bu mos ravishda O(n), O(n²) va O(n log n).
        </p>

        <h3>2. Ko'rinmaydigan sikl</h3>
        <p>
          Amalda ichma-ich ikkita <code>for</code> kam uchraydi. Ikkinchi sikl ko'pincha chiroyli metod ichida yashirinadi. Vazifa: ta'minotchi ro'yxatidan bizda yo'q mahsulotlarni topish.
        </p>
        <CodeTabs
          tabs={[
            { label: "JavaScript", content: <CodeBlock lang="js" title="new.mjs" highlight={[5, 9]} code={`const ours = ["KB-1", "GL-2", "MS-3"];
const theirs = ["GL-2", "NB-4", "KB-1", "KR-5"];

// Bitta sikl ko'rinadi. Ikkinchisi includes ichida: O(n × m)
const slow = theirs.filter((sku) => !ours.includes(sku));

// Set.has ro'yxatni aylanib chiqmaydi: O(n + m)
const known = new Set(ours);
const fast = theirs.filter((sku) => !known.has(sku));

console.log(slow, fast);`} output={`[ 'NB-4', 'KR-5' ] [ 'NB-4', 'KR-5' ]`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="new.py" highlight={[5, 8]} code={`ours = ["KB-1", "GL-2", "MS-3"]
theirs = ["GL-2", "NB-4", "KB-1", "KR-5"]

# "in" ro'yxatda sikl, set'da esa bitta qidiruv
slow = [sku for sku in theirs if sku not in ours]  # O(n × m)

known = set(ours)
fast = [sku for sku in theirs if sku not in known]  # O(n + m)

print(slow, fast)`} output={`['NB-4', 'KR-5'] ['NB-4', 'KR-5']`} /> },
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[14, 25]} code={`package main

import (
	"fmt"
	"slices"
)

func main() {
	ours := []string{"KB-1", "GL-2", "MS-3"}
	theirs := []string{"GL-2", "NB-4", "KB-1", "KR-5"}

	var slow []string
	for _, sku := range theirs {
		if !slices.Contains(ours, sku) { // ichida sikl bor: O(n × m)
			slow = append(slow, sku)
		}
	}

	known := make(map[string]bool, len(ours))
	for _, sku := range ours {
		known[sku] = true
	}
	var fast []string
	for _, sku := range theirs {
		if !known[sku] { // o'rtacha O(1), jami O(n + m)
			fast = append(fast, sku)
		}
	}
	fmt.Println(slow, fast)
}`} output={`[NB-4 KR-5] [NB-4 KR-5]`} /> },
          ]}
        />
        <p>
          Shubhali nomlar: <code>includes</code>, <code>indexOf</code>, <code>find</code>, Python'da ro'yxat ustida <code>in</code>, <code>slices.Contains</code>. Ular o'zi zararsiz. Sikl ichida tursa, ko'paytiring.
        </p>

        <h3>3. Notanish kodning darajasini o'lchash</h3>
        <p>
          Kutubxona ichida nima borligini bilmaysizmi? n ni <strong>ikki barobar</strong> oshirib, vaqt necha barobar oshganiga qarang: ×2 — chiziqli, ×4 — kvadrat, ×8 — kub.
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[12, 21]} code={`package main

import (
	"fmt"
	"math/rand/v2"
	"slices"
	"time"
)

func hasDup(ids []int) bool {
	for i := range ids {
		if slices.Contains(ids[i+1:], ids[i]) { // ko'rinmaydigan sikl
			return true
		}
	}
	return false
}

func main() {
	var prev time.Duration
	for n := 10_000; n <= 160_000; n *= 2 {
		ids := rand.Perm(n)
		start := time.Now()
		hasDup(ids)
		took := time.Since(start)
		if prev > 0 {
			fmt.Printf("n = %6d %9s  x%.1f\\n", n, took.Round(time.Millisecond), float64(took)/float64(prev))
		}
		prev = took
	}
}`} output={`n =  20000      51ms  x3.4
n =  40000     203ms  x4.0
n =  80000     812ms  x4.0
n = 160000    3.272s  x4.0`} />
        <p>
          Funksiyada bitta <code>for</code> ko'rinadi, o'lchov esa kvadratni fosh qildi. Birinchi qator 3,4: kichik n da boshqa xarajatlar aralashadi, shuning uchun bir nechta qadam qiling. Sizda soniyalar boshqacha, nisbat esa shunga yaqin chiqadi.
        </p>

        <h3>4. Real loyiha: narxlarni solishtirish</h3>
        <p>
          Har kecha ta'minotchining narxlari o'zimizniki bilan solishtiriladi va o'zgarganlari yangilanadi. Kod sodda, eng muhimi — uni kimdir keyin bilmasdan sekinlashtirib qo'ymasin. Buni test qo'riqlaydi:
        </p>
        <CodeTabs
          tabs={[
            { label: "catalog.go", content: <CodeBlock lang="go" title="catalog/catalog.go" highlight={[14, 18]} code={`// Package catalog — ta'minotchi narxlarini o'zimizniki bilan solishtirish.
package catalog

type Product struct {
	SKU   string
	Price int64
}

type Change struct {
	SKU      string
	Old, New int64
}

// Diff narxi o'zgargan mahsulotlarni qaytaradi. O(n + m): har ro'yxat bir marta o'qiladi.
func Diff(ours, theirs []Product) []Change {
	price := make(map[string]int64, len(ours))
	for _, p := range ours {
		price[p.SKU] = p.Price
	}

	var changes []Change
	for _, p := range theirs {
		if old, ok := price[p.SKU]; ok && old != p.Price {
			changes = append(changes, Change{p.SKU, old, p.Price})
		}
	}
	return changes
}`} /> },
            { label: "catalog_test.go", content: <CodeBlock lang="go" title="catalog/catalog_test.go" highlight={[13, 48, 63, 67]} code={`package catalog

import (
	"fmt"
	"math"
	"math/rand/v2"
	"slices"
	"testing"
	"time"
)

// diffPairs — eski yechim, O(n × m). Endi u namuna: sekin, lekin shubhasiz to'g'ri.
func diffPairs(ours, theirs []Product) []Change {
	var changes []Change
	for _, t := range theirs {
		for _, o := range ours {
			if o.SKU == t.SKU {
				if o.Price != t.Price {
					changes = append(changes, Change{o.SKU, o.Price, t.Price})
				}
				break
			}
		}
	}
	return changes
}

func lists(n int) (ours, theirs []Product) {
	for _, i := range rand.Perm(n) {
		ours = append(ours, Product{fmt.Sprintf("SKU-%06d", i), 1000})
	}
	for _, i := range rand.Perm(n) {
		theirs = append(theirs, Product{fmt.Sprintf("SKU-%06d", i+n/10), int64(1000 + i%2)})
	}
	return ours, theirs
}

func TestDiffMatchesPairs(t *testing.T) {
	for range 200 {
		ours, theirs := lists(rand.IntN(40))
		if got, want := Diff(ours, theirs), diffPairs(ours, theirs); !slices.Equal(got, want) {
			t.Fatalf("%v, kutilgan %v", got, want)
		}
	}
}

// exponent: n to'rt barobar oshganda vaqt 4^k barobar oshsa, k ni qaytaradi.
func exponent(n int, diff func(a, b []Product) []Change) float64 {
	fastest := func(n int) float64 {
		ours, theirs := lists(n)
		best := math.Inf(1)
		for range 10 { // eng tezi: begona yuklama vaqtni faqat oshiradi
			start := time.Now()
			diff(ours, theirs)
			best = min(best, time.Since(start).Seconds())
		}
		return best
	}
	return math.Log2(fastest(4*n)/fastest(n)) / 2
}

func TestDiffGrowsLinearly(t *testing.T) {
	const limit = 1.35 // band kompyuterda Diff 0.9–1.2, diffPairs 1.5–2.0 chiqdi
	if k := exponent(1000, Diff); k > limit {
		t.Errorf("Diff n^%.1f bo'lib o'syapti, n^1 kutilgan", k)
	}
	if k := exponent(1000, diffPairs); k < limit {
		t.Errorf("test kvadratni ko'rmayapti: n^%.1f", k)
	}
}`} output={`--- PASS: TestDiffMatchesPairs
--- PASS: TestDiffGrowsLinearly`} /> },
          ]}
        />
        <p>
          Test soniyani emas, <strong>o'sish darajasini</strong> tekshiradi, shuning uchun sekin CI serverida ham ishlaydi. Eski kvadrat yechim tashlab yuborilmadi: u to'g'ri javobni beradigan etalon va testning o'zi ishlayotganiga dalil. Chegarani
          taxminan qo'ymadik: 6 ta yadro band paytda 20 martadan o'lchaganda <code>Diff</code> 0,93–1,23, eski yechim 1,49–2,00 oralig'ida chiqdi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <LineChart
          title="Takror buyurtmani topish vaqti (takror yo'q)"
          source="O'z o'lchovimiz: Go 1.26, tasodifiy tartibdagi int raqamlar, 3 marta medianasi, i5-12400."
          unit="ms"
          xLabel="buyurtmalar soni"
          x={[1000, 2000, 4000, 8000]}
          series={[
            { name: "Juftlar, O(n²)", values: [0.141, 0.558, 2.234, 9.154] },
            { name: "Tartiblash, O(n log n)", values: [0.015, 0.054, 0.165, 0.388] },
            { name: "Map, O(n)", values: [0.019, 0.04, 0.074, 0.122] },
          ]}
        />
        <p>
          100 000 buyurtmada farq grafikka sig'maydi: 1,43 soniya, 6,6 ms va 2,4 ms. Endi grafikning chap burchagini, ya'ni <strong>kichik n</strong> ni kattalashtiramiz (✓ — eng tezi):
        </p>
        <Compare
          head={["n", "Juftlar, O(n²)", "Tartiblash", "Map, O(n)"]}
          rows={[
            ["8", "0,04 µs ✓", "0,08 µs", "0,11 µs"],
            ["32", "0,30 µs ✓", "0,36 µs", "0,75 µs"],
            ["64", "0,87 µs ✓", "0,97 µs", "1,98 µs"],
            ["100", "2,98 µs", "0,90 µs ✓", "1,81 µs"],
            ["10 000", "14 813 µs", "507 µs", "178 µs ✓"],
          ]}
        />
        <p>
          64 ta elementgacha "eng yomon" algoritm g'olib. Map xotira ajratadi va hash hisoblaydi, ya'ni uning <strong>tashlab yuborilgan ko'paytuvchisi</strong> katta. Big O noto'g'ri emas: u katta n haqida gapiradi, kichik n haqida jim turadi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlatiladi?">
        <Callout type="production" title="Namunaviy senariy: tungi import nega kunduzi ham sezildi?">
          <p>
            Do'kon admin paneli Node'da yozilgan. Ta'minotchi ro'yxati yuklansa, yangi mahsulotlar <code>filter</code> va <code>includes</code> bilan topiladi. Ro'yxat 2 000 ta bo'lganda bu 5 ms olgan. Keyin yangi ta'minotchi 40 000 ta mahsulot
            bilan keldi.
          </p>
          <p>
            Ro'yxat 20 barobar oshdi, vaqt esa <strong>1,7 soniya</strong> bo'ldi (shu kodni o'lchadik: Node 24, i5-12400). Bu vaqtda <Link href="/learn/1-14">event loop</Link> band, ya'ni o'sha jarayondagi hamma mijoz kutadi. Protsessor grafigida qisqa
            tishlar, log'larda esa hech qanday xato yo'q.
          </p>
          <p>
            Tuzatish bitta qator: <code>new Set(ours)</code>. O'sha ro'yxatda <strong>3,9 ms</strong>. Jamoa yana ikki ish qildi: yuklanadigan qatorlar soniga chegara qo'ydi va test ma'lumotini production hajmiga yaqinlashtirdi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "👀", title: "Kod ko'rigi", body: "\"Bu yerda n nima va u qancha bo'lishi mumkin?\" — bitta savol ko'p muammoni production'gacha to'xtatadi." },
            { icon: "🗄️", title: "Baza so'rovi", body: "Indekssiz qidiruv O(n), B-tree indeks bilan O(log n). 1 million qatorda 25 ms va 0,08 ms (1.19 dagi o'lchov)." },
            { icon: "📈", title: "O'sishni rejalash", body: "Mijozlar 3 barobar oshsa, O(n) qism 3 barobar, O(n²) qism 9 barobar resurs so'raydi." },
            { icon: "🛑", title: "Chegara tanlash", body: "Sahifa hajmi, fayl hajmi, ro'yxat uzunligi: chegara n ni kichik ushlab turadi va eng yomon holatni ma'lum qiladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: Big O nimani aytmaydi">
        <Callout type="senior" title="1. Ko'paytuvchi va protsessor keshi">
          <p>
            Yonma-yon yotgan 64 ta sonni ketma-ket solishtirish protsessor uchun eng qulay ish. Map esa xotira bo'ylab sakraydi. Shuning uchun tayyor kutubxonalar ham aralash ishlaydi: Go'ning <code>slices.Sort</code> funksiyasi 12 ta elementgacha
            O(n²) li oddiy qo'yib tartiblashga (insertion sort) o'tadi.
          </p>
          <p>
            Matnli kalit qidirishni ham o'lchadik: 4 ta elementda oddiy ro'yxat 11 ns, map 13 ns; 8 tada deyarli teng; 1 024 tada 864 ns ga qarshi 9 ns. To'rtta status uchun map qurish shart emas.
          </p>
        </Callout>
        <Callout type="senior" title="2. O'rtacha va eng yomon holat orasidagi jar">
          <p>
            Birinchi elementni tayanch qilib oladigan sodda quicksort o'rtacha O(n log n), eng yomon holatda O(n²). 10 000 ta tasodifiy sonda 147 728 solishtirish qildi. <strong>Allaqachon tartiblangan</strong> 10 000 ta sonda esa 49 995 000. Eng yomon
            holat g'alati ma'lumot emas, juda oddiy ma'lumot bo'lib chiqdi. Go'niki shu ikki holatda 139 862 va 10 011 qadam qildi: u tartibni payqaydi.
          </p>
          <p>
            Map ham shunday: "O(1)" — o'rtacha. Hamma kalit bitta joyga tushsa, O(n) bo'ladi. Kirishni begona odam tanlaydigan joyda eng yomon holatni hisobga oling: u tasodifan emas, <strong>ataylab</strong> yuzaga keltirilishi mumkin.
          </p>
        </Callout>
        <Callout type="senior" title="3. Qadamlar teng emas">
          <p>
            Xotiradagi solishtirish 1 ns atrofida, bazaga so'rov esa 1 ms atrofida: million barobar farq. 20 ta elementli sikl ichidagi baza so'rovi "atigi O(n)", lekin 20 ms. Shuning uchun nima sanalayotganini ayting: solishtirishmi, tarmoq
            so'rovimi, diskdan o'qishmi (<Link href="/learn/1-16">N+1 muammosi</Link>).
          </p>
        </Callout>
        <p>
          Big O xotiraga ham qo'llanadi (3.3) va "odatda O(1), ba'zan O(n)" degan amallar uchun alohida usul bor (3.4). Ro'yxatga element qo'shish aynan shunday: <Link href="/learn/2-14">2.14</Link> da uning o'sishini ko'rgan edik.
        </p>
      </Section>

      <Section id="taqqoslash" title="Taqqoslash">
        <p>Takrorni topishning to'rt yo'li. Eng yaxshisi yo'q, vaziyatga mosi bor:</p>
        <Compare
          head={["Usul", "Vaqt", "Qo'shimcha xotira", "Qachon"]}
          rows={[
            ["Har juft", "O(n²)", "O(1)", "n o'nlab va hech qachon oshmaydi"],
            ["Tartiblash", "O(n log n)", "O(1) yoki nusxa uchun O(n)", "Tartib baribir kerak yoki ma'lumot tayyor tartiblangan"],
            ["Map yoki Set", "O(n) o'rtacha", "O(n)", "Odatiy tanlov"],
            ["Bazada UNIQUE indeks", "Har yozuvga O(log n)", "Indeks hajmi", "Takror umuman paydo bo'lmasin"],
          ]}
        />
        <p>
          Oxirgi qatorga e'tibor bering: ba'zan eng yaxshi algoritm — masalani <strong>yo'q qilish</strong>. Takror buyurtmani tunda qidirgandan ko'ra, bazaga yozdirmagan ma'qul.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <h3>Bog'lash uchun avval indeks quring</h3>
        <DoDont
          badLabel="Yomon: har buyurtma uchun qidirish, O(n · m)"
          goodLabel="Yaxshi: bitta lug'at, O(n + m)"
          bad={<CodeBlock lang="js" code={`const rows = orders.map((o) => ({
  ...o,
  customer: customers.find(
    (c) => c.id === o.customerId,
  ),
}));`} />}
          good={<CodeBlock lang="js" code={`const byId = new Map(
  customers.map((c) => [c.id, c]),
);

const rows = orders.map((o) => ({
  ...o,
  customer: byId.get(o.customerId),
}));`} />}
        />
        <h3>n ni cheklang</h3>
        <DoDont
          badLabel="Yomon: n ni mijoz tanlaydi"
          goodLabel="Yaxshi: eng yomon holat oldindan ma'lum"
          bad={<CodeBlock lang="go" code={`// "odatda 10 tacha bo'ladi"
skus := strings.Split(q, ",")
bundle := bestBundle(skus) // O(n³)`} />}
          good={<CodeBlock lang="go" code={`skus := strings.Split(q, ",")
if len(skus) > 50 {
    http.Error(w, "ko'pi bilan 50 ta", 400)
    return
}
bundle := bestBundle(skus) // 125 000 qadamgacha`} />}
        />
        <ul>
          <li>Sekin algoritmni ataylab qoldirsangiz, sababini yozing: <code>{"// O(n²), lekin n ≤ 12 (oylar)"}</code>.</li>
          <li>Avval o'lchang, keyin tezlashtiring: dasturning 90 foiz vaqti boshqa joyda ketayotgan bo'lishi mumkin.</li>
          <li>Test ma'lumoti hajmi production'ga yaqin bo'lsin. 10 ta yozuvda hamma algoritm tez.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Ikkita sikl ko'rinsa, darrov n² deyish">
          <p>
            Ketma-ket ikki sikl — <code>O(n) + O(n) = O(n)</code>. Ichma-ich sikl ham har doim kvadrat emas: "har buyurtmaning har mahsuloti" jami mahsulotlar soniga teng, ya'ni <code>O(jami mahsulot)</code>. Sikllarni emas, ichki qator <strong>jami necha
            marta</strong> bajarilishini sanang.
          </p>
        </Callout>
        <Callout type="warning" title="O(1) ni 'tez' deb tushunish">
          <p>
            O(1) — "n ga bog'liq emas" degani, tez degani emas. Tarmoqdan 200 ms da keladigan javob ham O(1). 10 ta elementni aylanib chiqish O(n), lekin nanosoniyalar.
          </p>
        </Callout>
        <Callout type="danger" title="Begona odam tanlaydigan n">
          <p>
            Ommaviy endpoint ichida O(n²) bo'lsa va ro'yxat uzunligi cheklanmagan bo'lsa, bitta katta so'rov butun yadroni soniyalab band qiladi. Bir nechta shunday so'rov xizmatni to'xtatadi. Himoya: uzunlik chegarasi, timeout va foydalanuvchi boshiga so'rovlar
            limiti. Xuddi shu xavf regex'da ham bor edi (<Link href="/learn/2-17">ReDoS</Link>).
          </p>
        </Callout>
        <Callout type="warning" title="Kichik sinovdan katta xulosa">
          <p>
            "100 ta yozuvda 3 µs, demak 100 000 tada 3 ms" — bu hisob faqat O(n) uchun to'g'ri. Bizning juftlar funksiyamiz 3 ms emas, 1 428 ms oldi. Bitta nuqtadan o'sishni bilib bo'lmaydi, kamida uch xil n da o'lchang.
          </p>
        </Callout>
        <Callout type="warning" title="Kerak bo'lmagan joyda optimallash">
          <p>
            Yetti kunlik ro'yxat uchun murakkab tuzilma yozish kodni qiyinlashtiradi, foyda bermaydi. O'lchovda 64 tagacha oddiy usul hatto tezroq edi. Big O n <strong>o'sadigan</strong> joyda kerak.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Big O nima?", a: <p>Kirish hajmi oshganda algoritm ishi (vaqti yoki xotirasi) qanday tezlikda o'sishining yuqori chegarasi. Doimiy ko'paytuvchi va kichik hadlar tashlanadi, chunki katta n da shaklni eng tez o'sadigan had belgilaydi. U soniyani emas, o'sishni aytadi.</p> },
            { q: "O, Θ va Ω farqi nima?", a: <p>O — yuqori, Ω — quyi chegara, Θ — ikkalasi bir xil bo'lgan aniq o'sish. Bu eng yomon yoki eng yaxshi holat bilan bir narsa emas: masalan, "eng yomon holat Θ(n²)" deyish mumkin. Kundalik gapda O ko'pincha Θ ma'nosida ishlatiladi.</p> },
            { q: "O(n) algoritm O(n²) dan sekin bo'lishi mumkinmi?", a: <p>Ha, kichik n da. Tashlab yuborilgan ko'paytuvchi katta bo'lsa (xotira ajratish, hash hisoblash), kesishish nuqtasigacha kvadrat usul yutadi. Bizning o'lchovda takror qidirishda bu nuqta 64 va 100 orasida edi. Shu sabab kutubxonalar kichik bo'laklarda insertion sort ishlatadi.</p> },
            { q: "Hash map'dan qidirish rostdan ham O(1) mi?", a: <p>O'rtacha holatda, yaxshi hash funksiya bilan. Eng yomonda hamma kalit bir joyga tushib, O(n) bo'ladi. Yana kalit uzunligi bor: k belgili matnni hash qilish O(k). Odatda k kichik va cheklangan, shuning uchun hisobga olinmaydi.</p> },
            { q: "Kodni ko'rmasdan uning darajasini qanday aniqlaysiz?", a: <p>n ni ikki barobardan oshirib, vaqt nisbatini kuzataman: ×2 — O(n), ×4 — O(n²), deyarli o'zgarmasa — O(1) yoki O(log n). Kichik n shovqinini chetlab o'tish uchun bir nechta nuqta olaman va har birida eng tez natijani tanlayman.</p> },
            { q: "Production'da endpoint asta-sekin sekinlashib boryapti, kod o'zgarmagan. Nimadan boshlaysiz?", a: <p>Kod emas, n o'zgargan bo'lishi mumkin: jadval, ro'yxat yoki fayl hajmi. Javob vaqtini ma'lumot hajmi bilan yonma-yon qo'yaman, profil olaman, indekssiz so'rov va sikl ichidagi qidiruvlarni tekshiraman. Keyin darajani pasaytiraman (indeks, map) yoki n ni cheklayman (sahifalash).</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Hisob-kitob 5n + 200 qadam chiqdi. Big O?", options: ["O(5n)", "O(n)", "O(n + 200)"], answer: 1, explain: "Ko'paytuvchi ham, kichik had ham tashlanadi." },
            { q: "n 1 000 dan 2 000 ga oshdi, vaqt 10 ms dan 40 ms ga. Eng ehtimolli daraja?", options: ["O(n)", "O(n log n)", "O(n²)"], answer: 2, explain: "Ikki barobar n to'rt barobar vaqt berdi: 2² = 4." },
            { q: "JS: list.filter(x => !other.includes(x)). list da n, other da m element. Daraja?", options: ["O(n)", "O(n + m)", "O(n · m)"], answer: 2, explain: "includes har safar other ni aylanib chiqadi. Set bilan O(n + m) bo'ladi." },
            { q: "n doim 7 ta (hafta kunlari). Ichma-ich ikki siklni map bilan almashtirish kerakmi?", options: ["Ha, O(n²) har doim yomon", "Yo'q, n o'smaydi, sodda kod yaxshiroq"], answer: 1, explain: "49 qadam. Big O o'sadigan n uchun muhim." },
            { q: "100 barobar tez server oldingiz. O(n²) ish o'sha vaqtda qancha ko'p elementni eplaydi?", options: ["100 barobar", "10 barobar", "2 barobar"], answer: 1, explain: "n² 100 barobar oshishi uchun n 10 barobar oshadi. O(2ⁿ) da esa atigi 6–7 ta qo'shimcha element." },
            { q: "Bitta endpoint O(1), lekin 300 ms javob beradi. Bu ziddiyatmi?", options: ["Ha, O(1) tez bo'lishi shart", "Yo'q, O(1) faqat n ga bog'liq emasligini bildiradi"], answer: 1, explain: "Big O doimiy narx haqida gapirmaydi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Bashorat qiling"
          level="boshlang'ich"
          solution={
            <>
              <p>
                <strong>A:</strong> n ikki barobar oshganda vaqt 4 barobar oshyapti, demak O(n²). 4 000 dan 100 000 gacha 25 barobar, 25² = 625. 2,23 × 625 ≈ <strong>1,4 s</strong>. Haqiqiy o'lchov: 1,43 s.
              </p>
              <p>
                <strong>B:</strong> vaqt deyarli 2 barobar oshyapti: O(n). 0,074 × 25 ≈ <strong>1,8 ms</strong>. Haqiqiy o'lchov: 2,35 ms. Xato chorak atrofida: katta map protsessor keshiga sig'may qoladi, bu narxni Big O ko'rmaydi. Lekin javob bir necha millisoniya
                ekanini to'g'ri aytdi.
              </p>
              <p>
                100 000 uchun B ni tanlaysiz. n doim 50 dan kichik bo'lsa, ikkalasi ham to'g'ri keladi va soddasini olasiz.
              </p>
            </>
          }
        >
          <p>Ikki funksiya o'lchandi:</p>
          <Compare
            head={["n", "A", "B"]}
            rows={[
              ["1 000", "0,14 ms", "0,019 ms"],
              ["2 000", "0,56 ms", "0,040 ms"],
              ["4 000", "2,23 ms", "0,074 ms"],
            ]}
          />
          <p>Har birining darajasini toping va n = 100 000 da qancha vaqt ketishini ayting. Kompyutersiz.</p>
        </Exercise>
        <Exercise
          title="2. Sovg'a kartasi"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[14, 17]} code={`package main

import "fmt"

type Product struct {
	Name  string
	Price int
}

// Pair narxlari yig'indisi aynan sum bo'lgan ikki mahsulotni topadi. O(n) vaqt, O(n) xotira.
func Pair(products []Product, sum int) (a, b Product, ok bool) {
	seen := make(map[int]Product, len(products))
	for _, p := range products {
		if other, ok := seen[sum-p.Price]; ok {
			return other, p, true
		}
		seen[p.Price] = p // tekshirgandan keyin: mahsulot o'ziga juft bo'lmasin
	}
	return a, b, false
}

func main() {
	shop := []Product{{"Sichqoncha", 120_000}, {"Klaviatura", 350_000}, {"Quloqchin", 205_000}, {"Gilamcha", 60_000}}
	fmt.Println(Pair(shop, 410_000))
	fmt.Println(Pair(shop, 240_000)) // 120 000 × 2, lekin sichqoncha bitta
}`} output={`{Klaviatura 350000} {Gilamcha 60000} true
{ 0} { 0} false`} />
              <p>
                Hiyla — savolni teskari qo'yish. "Qaysi ikkitasi 410 000 beradi?" o'rniga har mahsulotda "menga <strong>yetishmayotgan</strong> narx oldin uchraganmi?" deb so'raymiz. Bu savolga map o'rtacha O(1) da javob beradi, jami O(n).
              </p>
              <p>
                Tekshirish yozishdan oldin turishi shart. Aks holda 240 000 uchun bitta sichqoncha o'ziga juft bo'lib qoladi.
              </p>
            </>
          }
        >
          <p>
            Mijozda 410 000 so'mlik karta bor va uni aynan ikki mahsulotga, qoldiqsiz sarflamoqchi. Narxlari yig'indisi kartaga teng bo'lgan juftni O(n) da toping. Avval juftlar bilan O(n²) yechimini yozing, keyin tezlashtiring. Bitta mahsulotni ikki marta
            olib bo'lmaydi.
          </p>
        </Exercise>
        <Exercise
          title="3. Kuryer ikki joyda"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="slots/slots.go" highlight={[13, 14, 17]} code={`// Package slots — kuryerning band vaqtlari.
package slots

import (
	"cmp"
	"slices"
)

type Slot struct{ From, To int } // daqiqa; To ning o'zi kirmaydi

// Overlap ikki buyurtma vaqti ustma-ust tushganini aytadi. O(n log n).
func Overlap(slots []Slot) bool {
	s := slices.Clone(slots) // chaqiruvchining tartibini buzmaymiz
	slices.SortFunc(s, func(a, b Slot) int { return cmp.Compare(a.From, b.From) })

	for i := 1; i < len(s); i++ {
		if s[i].From < s[i-1].To {
			return true
		}
	}
	return false
}`} />
              <CodeBlock lang="go" title="slots/slots_test.go" highlight={[8, 27, 34]} code={`package slots

import (
	"math/rand/v2"
	"testing"
)

func overlapPairs(slots []Slot) bool {
	for i, a := range slots {
		for _, b := range slots[i+1:] {
			if a.From < b.To && b.From < a.To {
				return true
			}
		}
	}
	return false
}

func TestOverlap(t *testing.T) {
	count := map[bool]int{}
	for range 20_000 {
		slots := make([]Slot, rand.IntN(6))
		for i := range slots {
			from := rand.IntN(40)
			slots[i] = Slot{from, from + 1 + rand.IntN(8)}
		}
		want := overlapPairs(slots)
		if got := Overlap(slots); got != want {
			t.Fatalf("%v: %v, kutilgan %v", slots, got, want)
		}
		count[want]++
	}
	if min(count[true], count[false]) < 1000 {
		t.Errorf("bir tomonlama sinov: %v", count)
	}
}`} output={`--- PASS: TestOverlap`} />
              <p>
                Boshlanish vaqti bo'yicha tartiblasak, faqat <strong>qo'shnilarni</strong> solishtirish yetadi. Isboti: s[i] o'zidan oldingi biror s[k] bilan kesishsa, ular orasidagi s[k+1] ham s[i] dan kech boshlanmaydi, demak u s[k] tugamasdan boshlangan. Ya'ni
                qo'shni juft ham kesishadi va biz uni ko'ramiz.
              </p>
              <p>
                Tartiblash O(n log n), aylanib chiqish O(n), jami <code>O(n log n)</code>: katta had yutadi. Sekin yechim yana etalon bo'lib xizmat qildi: 20 000 tasodifiy jadvalda natija bir xil.
              </p>
            </>
          }
        >
          <p>
            Kuryerga kun uchun yetkazishlar berilgan: har biri boshlanish va tugash daqiqasi. Ikkitasi ustma-ust tushadimi? Har juftni solishtirmasdan aniqlang. 10:00 da tugagan va 10:00 da boshlangan yetkazishlar ziddiyat emas. Yechimni sekin variant bilan
            tasodifiy ma'lumotda solishtiring.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Big O soniyani emas, n oshganda ish qanday o'sishini aytadi.",
            "Ko'paytuvchi va kichik hadlar tashlanadi: 3n² + 50n + 1000 — O(n²).",
            "Tekshirish usuli: n ikki barobar oshsa, vaqt ×2 — O(n), ×4 — O(n²).",
            "includes, find, in, Contains sikl ichida tursa, bu yashirin ichma-ich sikl.",
            "Set yoki map vaqtni xotiraga almashtiradi: O(n²) dan O(n) ga.",
            "Kichik n da oddiy O(n²) yutishi mumkin. n o'smasa, soddasini tanlang.",
            "n ni begona odam tanlasa, unga chegara qo'ying va eng yomon holatni hisoblang.",
          ]}
        />
        <p>
          Bu darsda darajalarni tanidik. Keyingi darsda ularni kodning o'ziga qarab hisoblashni o'rganamiz: <Link href="/learn/3-2">3.2 Vaqt murakkabligi</Link>.
        </p>
      </Section>
    </>
  );
}
