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
import { Mix } from "@/components/viz/2-12-mix";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.12",
  summary: "Tillar turlarni o'zicha aylantirganda nima bo'ladi: JavaScript, PHP, Python, Go, C va SQL misolida yashirin konversiya, uning narxi va undan himoyalanish usullari.",
  level: "o'rta",
  minutes: 45,
  prerequisites: ["2-11"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Savatda bitta klaviatura bor. Xaridor yana <strong>ikkita</strong> qo'shdi va 4 200 000 so'mlik chek oldi: <strong>12 ta</strong> klaviatura uchun. Server xato bermadi, log toza.
          Dastur 1 va "2" ni qo'shgan, til esa "yordam berib" ularni ulab yuborgan.
        </p>
        <p>
          <Link href="/learn/2-11">O'tgan darsda</Link> tur <strong>qachon</strong> tekshirilishini ko'rdik. Bu darsning savoli boshqa: turlar mos kelmasa, til{" "}
          <strong>nima qiladi</strong>? To'xtaydimi yoki o'zicha aylantirib, davom etadimi?
        </p>
        <Callout type="info">
          <p>
            Yashirin aylantirish <strong>implicit conversion</strong> yoki <strong>coercion</strong> deyiladi: siz so'ramagansiz, til o'zi qildi. Ko'p aylantiradigan tilni{" "}
            <strong>zaif</strong> (weak), kam aylantiradiganini <strong>kuchli</strong> (strong) tiplangan deyishadi. Bu atamalarning rasmiy ta'rifi yo'q, shuning uchun bahsda "bu til
            kuchli" emas, "bu til falon holatda nima qiladi" deb gapiring.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: ikki kassir">
        <Callout type="analogy">
          <p>
            Do'konda ikki kassir bor. Siz 20 dollar uzatdingiz, narx esa so'mda. <strong>Birinchi kassir</strong> pulni qaytaradi: "Avval almashtirib keling." Noqulay, lekin aniq.{" "}
            <strong>Ikkinchi kassir</strong> o'z bilgan kursi bilan hisoblab, qaytim beradi. Tez va xushmuomala. Qaysi kurs bilan hisoblaganini esa aytmaydi.
          </p>
          <p>
            Ikkinchi kassir ko'pincha to'g'ri hisoblaydi. Muammo ham shunda: xato qilgan kuni siz buni <strong>sezmaysiz</strong>. Kuchli tiplash — birinchi kassir, zaif tiplash — ikkinchisi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Ikki o'q, to'rt katak</h3>
        <p>Statik/dinamik va kuchli/zaif — bir-biridan mustaqil o'lchovlar:</p>
        <Compare
          head={["", "Kuchli: rad etadi", "Zaif: aylantiradi"]}
          rows={[
            ["Statik: oldindan tekshiradi", "Go, Rust, Java, C#", "C (qisman C++)"],
            ["Dinamik: ishlaganda tekshiradi", "Python, Ruby, Elixir", "JavaScript, PHP"],
          ]}
        />
        <p>
          C ni ko'ring: turlar kompilyatsiyada tekshiriladi, lekin ishorali va ishorasiz, katta va kichik sonlar bir-biriga jimgina aylanadi. Python'da esa hech narsa oldindan tekshirilmaydi, ammo{" "}
          <code>1 + "2"</code> qat'iy xato.
        </p>
        <h3>2. Aylantirishning uch xili</h3>
        <ul>
          <li>
            <strong>Yo'qotishsiz yashirin.</strong> Java'da <code>int</code> → <code>long</code>, Python'da <code>1 + 0.5</code>. Deyarli hamma tilda bor va odatda zararsiz.
          </li>
          <li>
            <strong>Ma'noni o'zgartiradigan yashirin.</strong> Matn songa, son matnga, "yo'q" nolga. Asosiy xavf shu yerda.
          </li>
          <li>
            <strong>Aniq</strong> (explicit): <code>int("2")</code>, <code>strconv.Atoi(s)</code>. Siz so'radingiz, xato bo'lsa javobini ham olasiz.
          </li>
        </ul>
        <h3>3. Matn qayerdan keladi?</h3>
        <p>
          Backend'ga keladigan narsalarning ko'pi matn: URL parametri, forma, header, cookie, muhit o'zgaruvchisi, CSV. <code>?qty=2</code> dagi 2 — <strong>son emas</strong>, bitta belgi.
          Shuning uchun yashirin konversiya aynan backend'da ko'p uchraydi: u har so'rovda ishlaydi.
        </p>
        <h3>4. Nega xato uzoqda chiqadi?</h3>
        <p>
          Kuchli tilda xato <strong>aralashgan joyda</strong> chiqadi. Zaif tilda noto'g'ri qiymat yuraveradi: savatga, bazaga, chekka. Uni topganingizda, iz sovib qolgan bo'ladi.
        </p>
      </Section>

      <Section id="vizual" title="Bitta ifoda, beshta javob">
        <p>
          Ifodani tanlang va avval taxmin qiling. Chap tomonda — til ifodani <strong>qanday ko'rgani</strong>, o'ngda — natija. E'tibor bering: bitta tilning o'zi ham goh aylantiradi, goh rad
          etadi.
        </p>
        <Mix />
        <p>Endi boshidagi voqea. Noto'g'ri qiymat to'rt joydan o'tdi va hech kim uni to'xtatmadi:</p>
        <FlowDiagram
          title={"\"2\" ning yo'li"}
          height={300}
          interval={2600}
          nodes={[
            { id: "b", label: "Brauzer", icon: "🛒", x: 12, y: 24 },
            { id: "s", label: "Savat kodi", icon: "⚙️", x: 48, y: 24 },
            { id: "d", label: "Baza", icon: "🗄️", x: 86, y: 24 },
            { id: "o", label: "Ombor", icon: "📦", x: 86, y: 80 },
          ]}
          steps={[
            { from: "b", to: "s", label: "qty=2", note: "URL'da hamma narsa matn. Server \"2\" ni oldi." },
            { from: "s", to: "d", label: "\"12\"", note: "1 + \"2\" = \"12\". Xato shu yerda tug'ildi, lekin hech kim qichqirmadi." },
            { from: "d", to: "o", label: "12", note: "Ustun turi int. Baza \"12\" matnini bemalol 12 soniga aylantirdi: bu to'g'ri son-ku. Endi iz ham yo'qoldi." },
            { from: "o", to: "b", label: "12 quti", note: "Xatoni birinchi bo'lib xaridor ko'rdi. Tekshirish kerak bo'lgan joy esa birinchi qadam edi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bir so'rov, uch til</h3>
        <CodeTabs
          tabs={[
            { label: "JavaScript", content: <CodeBlock lang="js" title="cart.mjs" highlight={[4, 11]} code={`const cart = new Map([["kb-1", 1]]); // savatda bitta klaviatura

function add(id, qty) {
  cart.set(id, cart.get(id) + qty);
}

const url = new URL("http://shop/cart?id=kb-1&qty=2");
add(url.searchParams.get("id"), url.searchParams.get("qty"));

const qty = cart.get("kb-1");
console.log(qty, "ta, jami", qty * 350_000);`} output={`12 ta, jami 4200000`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="cart.py" highlight={[7]} code={`from urllib.parse import parse_qs

cart = {"kb-1": 1}


def add(id, qty):
    cart[id] = cart[id] + qty


query = parse_qs("id=kb-1&qty=2")
try:
    add(query["id"][0], query["qty"][0])
except TypeError as e:
    print("TypeError:", e)
print(cart)`} output={`TypeError: unsupported operand type(s) for +: 'int' and 'str'
{'kb-1': 1}`} /> },
            { label: "Go", content: <CodeBlock lang="go" title="main.go" highlight={[14]} code={`package main

import (
	"fmt"
	"net/url"
)

var cart = map[string]int{"kb-1": 1}

func add(id string, qty int) { cart[id] += qty }

func main() {
	q, _ := url.ParseQuery("id=kb-1&qty=2")
	add(q.Get("id"), q.Get("qty"))
	fmt.Println(cart)
}`} output={`# shop/add
add/main.go:14:19: cannot use q.Get("qty") (value of type string) as int value in argument to add`} /> },
          ]}
        />
        <p>
          JavaScript'dagi oxirgi qatorga qarang: <code>qty</code> — matn <code>"12"</code>, lekin <code>*</code> uni <strong>yana songa</strong> aylantirdi. Natija haqiqiy hisobga o'xshaydi. Birinchi
          konversiya xato qildi, ikkinchisi uning izini yashirdi.
        </p>
        <p>Python so'rovni 500 bilan to'xtatdi, savat esa buzilmadi. Go'da kod umuman yig'ilmadi va dasturchi aylantirishni yozishga majbur.</p>

        <h3>2. JavaScript qoidalari to'rtta</h3>
        <CodeBlock lang="js" title="rules.mjs" highlight={[2, 4, 6, 9]} code={`// 1. + : bir tomon matn bo'lsa, ulaydi
console.log(1 + "2", [1, 2] + [3], [] + {});
// 2. - * / < : songa aylantiradi
console.log("3" * "4", "5" - 2, "" * 1, "abc" * 1);
// 3. == : turlar har xil bo'lsa, ko'pincha songa aylantiradi
console.log("" == 0, "0" == false, "" == "0");
console.log(null == 0, null >= 0);
// 4. if : bo'sh matn, 0, null, undefined, NaN — yolg'on, qolgani rost
console.log(Boolean("0"), Boolean("false"), Boolean([]));`} output={`12 1,23 [object Object]
12 3 0 NaN
true true false
false true
true true true`} />
        <p>
          Yodlash shart emas, <strong>chiqish yo'lini</strong> biling: chegarada songa o'giring va har doim <code>===</code> yozing. Uchinchi qatorda <code>""</code> ham, <code>"0"</code> ham 0 va
          false'ga "teng", o'zaro esa teng emas. Bunday tenglikka tayanib bo'lmaydi.
        </p>

        <h3>3. Aniq aylantirish ham har xil</h3>
        <p>"Chegarada songa o'giring" deyish oson. Qaysi funksiya bilan? Bir xil matnlar, to'rtta funksiya:</p>
        <Compare
          head={["Matn", "JS Number()", "JS parseInt()", "Python int()", "Go Atoi()"]}
          rows={[
            ["\"\" (bo'sh)", "0", "NaN", "xato", "xato"],
            ["\" 12 \"", "12", "12", "12", "xato"],
            ["\"12abc\"", "NaN", "12", "xato", "xato"],
            ["\"1e3\"", "1000", "1", "xato", "xato"],
            ["\"0x1F\"", "31", "0", "xato", "xato"],
            ["\"1_000\"", "NaN", "1", "1000", "xato"],
            ["\"12.7\"", "12.7", "12", "xato", "xato"],
            ["\"٣\" (arabcha 3)", "NaN", "NaN", "3", "xato"],
          ]}
        />
        <p>
          Birinchi qator eng xavflisi: bo'sh maydon <code>Number()</code> da <strong>0 so'm</strong> bo'ladi. Go'ning <code>Atoi</code> si eng qattiq. Lekin Go'da ham aniq aylantirishning o'z
          tuzog'i bor, bu safar sonlar orasida:
        </p>
        <CodeBlock lang="go" title="narrow.go" highlight={[9, 10]} code={`package main

import "fmt"

func main() {
	views := 3_000_000_000
	price := 349_999.99

	fmt.Println(int32(views)) // sig'madi
	fmt.Println(int(price))   // kesildi, yaxlitlanmadi
	fmt.Println(uint8(views)) // eng quyi 8 bit qoldi
}`} output={`-1294967296
349999
0`} />
        <p>
          Siz <code>int32(…)</code> deb yozdingiz, Go esa "o'zi biladi" deb jim bajardi. Demak kuchli tiplash <strong>so'ralmagan</strong> aylantirishdan himoya qiladi, noto'g'ri so'rovdan emas.
        </p>

        <h3>4. Real loyiha: sozlamalarni o'qish</h3>
        <p>
          Muhit o'zgaruvchilari doim matn. Ularni kod bo'ylab o'qisangiz, har joyda o'z konversiyasi paydo bo'ladi. Yaxshisi — start paytida bitta joyda:
        </p>
        <CodeTabs
          tabs={[
            { label: "config.go", content: <CodeBlock lang="go" title="config/config.go" highlight={[17, 21, 22, 27, 30]} code={`package config

import (
	"errors"
	"fmt"
	"strconv"
	"time"
)

type Config struct {
	Port    int
	Debug   bool
	Timeout time.Duration
}

// Load hamma sozlamani bir marta o'qiydi va hamma xatoni birdan aytadi.
func Load(getenv func(string) string) (Config, error) {
	var errs []error
	c := Config{
		Port:    read(&errs, getenv, "PORT", strconv.Atoi),
		Debug:   read(&errs, getenv, "DEBUG", strconv.ParseBool),
		Timeout: read(&errs, getenv, "TIMEOUT", time.ParseDuration),
	}
	if len(errs) == 0 && (c.Port < 1 || c.Port > 65535) {
		errs = append(errs, fmt.Errorf("PORT: %d oraliqdan tashqarida", c.Port))
	}
	return c, errors.Join(errs...)
}

func read[T any](errs *[]error, getenv func(string) string, key string, parse func(string) (T, error)) T {
	v, err := parse(getenv(key))
	if err != nil {
		*errs = append(*errs, fmt.Errorf("%s: %q tushunarsiz", key, getenv(key)))
	}
	return v
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="config/config_test.go" highlight={[25, 26]} code={`package config

import (
	"testing"
	"time"
)

func env(port, debug, timeout string) func(string) string {
	m := map[string]string{"PORT": port, "DEBUG": debug, "TIMEOUT": timeout}
	return func(key string) string { return m[key] }
}

func TestLoad(t *testing.T) {
	got, err := Load(env("8080", "false", "3s"))
	want := Config{Port: 8080, Debug: false, Timeout: 3 * time.Second}
	if err != nil || got != want {
		t.Fatalf("got %+v, %v", got, err)
	}
}

func TestLoadRejects(t *testing.T) {
	for name, get := range map[string]func(string) string{
		"port matn":      env("8080a", "false", "3s"),
		"port katta":     env("80800", "false", "3s"),
		"debug noma'lum": env("8080", "yo'q", "3s"),
		"birligi yo'q":   env("8080", "false", "3000"),
		"bo'sh":          env("", "", ""),
	} {
		if c, err := Load(get); err == nil {
			t.Errorf("%s: xato kutilgan edi, keldi: %+v", name, c)
		}
	}
}`} output={`--- PASS: TestLoad
--- PASS: TestLoadRejects`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[13, 15]} code={`package main

import (
	"fmt"
	"os"

	"shop/config"
)

func main() {
	os.Setenv("PORT", "8080a")
	os.Setenv("DEBUG", "false")
	os.Setenv("TIMEOUT", "3000") // 3000 nima: soniyami, millisoniyami?

	c, err := config.Load(os.Getenv)
	if err != nil {
		fmt.Printf("server ko'tarilmadi:\\n%v\\n", err)
		return // real dasturda: os.Exit(1)
	}
	fmt.Println(c)
}`} output={`server ko'tarilmadi:
PORT: "8080a" tushunarsiz
TIMEOUT: "3000" tushunarsiz`} /> },
          ]}
        />
        <p>
          Uchta foydasi bor. Xato birinchi so'rovda emas, <strong>start paytida</strong> chiqadi. Hamma xato birdan ko'rinadi. Ichkarida esa <code>c.Timeout</code> — aniq vaqt, "3000 nima
          edi?" degan savol qolmaydi: <code>ParseDuration</code> birligi yo'q sonni qabul qilmaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Yashirin konversiya bazada qancha turadi?</h3>
        <p>
          PostgreSQL'da million qatorli <code>orders</code> jadvali, <code>id bigint</code> bo'yicha indeks bor. Bitta buyurtmani topamiz. Farqi faqat parametr turida:
        </p>
        <BarChart
          title="WHERE id = $1, bitta qator"
          source="O'z o'lchovimiz: PostgreSQL 17, 1 mln qator, hammasi xotirada, 20 marta medianasi (EXPLAIN ANALYZE, i5-12400). Parallel — 2 ta qo'shimcha worker."
          unit="ms"
          data={[
            { label: "$1 — bigint", value: 0.011 },
            { label: "$1 — numeric, parallel", value: 26.4 },
            { label: "$1 — numeric", value: 61.5 },
          ]}
        />
        <p>Besh ming martadan ortiq farq. Sababi rejada ko'rinib turibdi:</p>
        <CodeBlock lang="text" title="EXPLAIN, $1 — numeric" highlight={[2]} code={`Seq Scan on orders (actual rows=1 loops=1)
  Filter: ((id)::numeric = '500000'::numeric)
  Rows Removed by Filter: 999999`} />
        <p>
          Baza ikki tomonni bir turga keltirdi va <strong>ustunni</strong> aylantirdi: <code>(id)::numeric</code>. Indeksda esa <code>id</code> turibdi, uning aylantirilgani emas. Shuning uchun
          million qatorning hammasi o'qildi. Natija to'g'ri, xato yo'q, faqat sekin. <Link href="/learn/2-5">2.5 darsdagi</Link> <code>date(ustun)</code> bilan bir xil kasallik, faqat bu
          safar funksiyani siz yozmagansiz.
        </p>
        <h3>Matn va son bo'lsa-chi?</h3>
        <CodeBlock lang="sql" title="phone — text ustun" highlight={[1]} code={`SELECT count(*) FROM orders WHERE phone = 998900500000;`} output={`ERROR:  operator does not exist: text = bigint
HINT:  No operator matches the given name and argument types. You might need to add explicit type casts.`} />
        <p>
          PostgreSQL bu yerda rad etadi. MySQL esa hujjatida yozilishicha, matn ustunini songa aylantirib solishtiradi va bunda uning indeksidan foydalana olmaydi (buni o'zimiz sinamadik).
          Bir xil so'rov: bir bazada darrov xato, boshqasida bir necha oydan keyin sekinlik.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: baza protsessori 100% (namunaviy)">
          <p>
            Reliz kuni kechqurun baza protsessori to'lib qoldi. Yangi SQL yo'q, yuklama oddiy, jadval 40 mln qator. Sekin so'rovlar ro'yxatida eng sodda so'rov birinchi turibdi:{" "}
            <code>SELECT … WHERE id = $1</code>.
          </p>
          <p>
            Jamoa uni konsolda sinadi: <code>id = 500000</code> bir zumda ishladi. Chunki konsolda yozilgan son <code>integer</code>, ilova esa boshqasini yuborgan. Relizda ID maydoni "pul
            bilan bir xil bo'lsin" deb <code>Decimal</code> turiga o'tkazilgan va drayver parametrni <code>numeric</code> deb jo'natgan.
          </p>
          <ul>
            <li><strong>Topish:</strong> <code>auto_explain</code> ilovadan kelgan haqiqiy rejani log'ga yozdi. Unda <code>(id)::numeric</code> turgan edi.</li>
            <li><strong>Tuzatish:</strong> ID turi kodda ham butun son bo'ldi. Bazada hech narsa o'zgarmadi.</li>
            <li><strong>Oldini olish:</strong> asosiy so'rovlar uchun test: reja ichida <code>Seq Scan</code> bo'lsa, yiqiladi.</li>
          </ul>
        </Callout>
        <UseCases
          items={[
            { icon: "🔎", title: "Query parametrlari", body: "page, limit, qty — hammasi matn. Framework sxemasi bilan songa o'giring va oraliqni tekshiring." },
            { icon: "📇", title: "CSV va telefon", body: "Telefon, pochta indeksi, shtrix-kod — raqamlardan iborat matn. Songa aylansa, boshidagi 0 va + yo'qoladi." },
            { icon: "🔢", title: "Katta ID'lar", body: "JSON'da bigint ID JavaScript'da yaxlitlanadi (1.14). API ularni matn qilib bersin." },
            { icon: "🧮", title: "Ustunlar turi", body: "JOIN qilinadigan ustunlar bir xil turda bo'lsin: user_id bir jadvalda text, boshqasida bigint bo'lmasin." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: baytlar darajasida">
        <Callout type="senior" title="C'da zaif degani boshqacha">
          <p>
            JavaScript qiymatni <strong>aylantiradi</strong>: yangi qiymat yasaydi. C esa xotiradagi o'sha baytlarni boshqa tur deb <strong>o'qishga</strong> ham ruxsat beradi:
          </p>
        </Callout>
        <CodeBlock lang="c" title="mem.c" highlight={[7, 12, 15]} code={`#include <stdio.h>
#include <string.h>

int main(void) {
    unsigned int stock = 3;
    int change = -1;
    if (change < stock) puts("-1 kichik");
    else puts("-1 katta yoki teng");

    float price = 350000.0f;
    int bits;
    memcpy(&bits, &price, sizeof bits); // o'sha 4 bayt, endi "butun son"
    printf("%d\\n", bits);

    char *p = "25000" + 2; // matn + son: manzilni siljitadi
    puts(p);
}`} output={`-1 katta yoki teng
1219159552
000`} />
        <ul>
          <li><strong>−1 &lt; 3 yolg'on chiqdi.</strong> Turlar aralashganda C −1 ni ishorasiz songa aylantiradi va u 4 milliarddan oshadi. Ombor tekshiruvi teskari ishlaydi.</li>
          <li><strong>350 000 o'rniga 1 219 159 552.</strong> Baytlar o'zgarmadi, ularni o'qish usuli o'zgardi (<code>memcpy</code> — buning ruxsat etilgan yo'li).</li>
          <li><strong>"25000" + 2.</strong> Bu qo'shish emas, manzilni ikki belgi oldinga surish.</li>
        </ul>
        <p>
          <code>gcc -Wall -Wextra</code> faqat birinchisiga ogohlantirish beradi. Go'da bunday o'qish uchun <code>unsafe</code> paketini ataylab ulash kerak.
        </p>
        <Callout type="senior" title="Tillar kuchliroq tomonga yuradi">
          <p>
            Python 2 da <code>1 {"<"} "a"</code> ishlagan, Python 3 da bu <code>TypeError</code>. PHP 7 da <code>0 == "kb-1"</code> rost edi, PHP 8 da yolg'on. TypeScript{" "}
            <code>"3" * 4</code> ni umuman o'tkazmaydi. Teskari yo'nalishda yurgan tilni topish qiyin: qulaylik yozayotganda bir soniya tejaydi, xato esa kunlab qidiriladi.
          </p>
        </Callout>
        <Callout type="senior" title="Lekin nol konversiya ham yaxshi emas">
          <p>
            Go'da <code>int</code> va <code>int64</code> ni qo'shish uchun ham aylantirish yozasiz. Har qatorda <code>int64(…)</code> turgan kodda haqiqatan xavfli bittasi ko'zga tashlanmaydi.
            Bunday kod turlar noto'g'ri tanlanganidan darak beradi: qiymatni boshidan bitta turda oling.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Kim qayerda nima qiladi?">
        <Compare
          head={["Holat", "Xavf", "Himoya"]}
          rows={[
            ["JS: + matn bilan", "Qo'shish o'rniga ulash", "Chegarada parse, TypeScript"],
            ["JS, PHP: ==", "Har xil qiymatlar \"teng\"", "Faqat ==="],
            ["PHP: funksiya argumenti", "\"350000\" jim songa aylanadi", "strict_types=1 (1.15)"],
            ["Python: if qiymat", "0, \"\" va None bir xil yolg'on", "if x is None"],
            ["Go: int32(x)", "Katta son jim kesiladi", "Oraliqni oldin tekshirish"],
            ["C: int va unsigned", "Manfiy son ulkan musbatga aylanadi", "-Wall -Wextra -Werror"],
            ["SQL: ustun va parametr", "Indeks ishlamaydi", "Turlar bir xil bo'lsin"],
          ]}
        />
        <p>
          Python qatori alohida e'tiborga loyiq. <code>if not discount:</code> yozilsa, "chegirma berilmagan" va "chegirma 0" bir xil ko'rinadi. Kuchli tiplangan tilda ham shart ichidagi
          konversiya qoladi.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: ishlatilgan joyda aylantirish"
          goodLabel="Yaxshi: chegarada bir marta"
          bad={<CodeBlock lang="ts" code={`
            // bo'sh qty → 0, " 2" → 2, "2e1" → 20
            total += price * Number(req.query.qty);
            // boshqa faylda yana:
            if (+req.query.qty > stock) return no();
          `} />}
          good={<CodeBlock lang="ts" code={`
            const qty = parseQty(req.query.qty);
            if (qty === undefined) return bad("qty");
            // bundan keyin qty: number
            total += price * qty;
          `} />}
        />
        <DoDont
          badLabel="Yomon: ustunni aylantirish"
          goodLabel="Yaxshi: parametrni aylantirish"
          bad={<CodeBlock lang="sql" code={`
            -- indeks ishlamaydi
            SELECT total FROM orders
            WHERE id::text = $1;
          `} />}
          good={<CodeBlock lang="sql" code={`
            -- indeks ishlaydi
            SELECT total FROM orders
            WHERE id = $1::bigint;
          `} />}
        />
        <ul>
          <li><code>==</code> ni linter bilan taqiqlang (ESLint'da <code>eqeqeq</code>). Yagona keng tarqalgan istisno: <code>x == null</code>, u null va undefined'ni birga tutadi.</li>
          <li>Raqamlardan iborat, lekin hisoblanmaydigan narsa — <strong>matn</strong>: telefon, karta raqami, pochta indeksi, mahsulot kodi.</li>
          <li>Kompilyator ogohlantirishlarini xatoga aylantiring: C'da <code>-Werror</code>, CI'da <code>go vet</code> va <code>tsc --strict</code>.</li>
          <li>Kichikroq turga o'tkazishdan oldin oraliqni tekshiring.</li>
          <li>"Yo'q" va "nol" ni alohida saqlang: <code>null</code> narx — xato, 0 narx — sovg'a.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title={"\"false\" — rost"}>
          <p>Production'da <code>DEBUG=false</code> qo'yildi. Debug sahifasi esa ochiq qoldi:</p>
        </Callout>
        <CodeBlock lang="js" title="debug.mjs" highlight={[3]} code={`const env = { DEBUG: "false" }; // muhit o'zgaruvchisi doim matn

if (env.DEBUG) console.log("debug yoqildi!");
console.log(env.DEBUG === "true");`} output={`debug yoqildi!
false`} />
        <p>
          Bo'sh bo'lmagan har qanday matn — rost. Python'da ham xuddi shunday: <code>bool("false")</code> — <code>True</code>. <strong>Yechim:</strong> aniq qiymatlar ro'yxati,
          noma'lumiga xato. Go'da <code>ParseBool</code> shuni qiladi.
        </p>
        <Callout type="warning" title="YAML o'zicha tushundi">
          <p>Sozlama faylida to'rtta qator, to'rttasi ham kutilgandek emas:</p>
        </Callout>
        <CodeBlock lang="python" title="conf.py" highlight={[4, 5, 7, 10]} code={`import yaml  # PyYAML 6, YAML 1.1 qoidalari

print(yaml.safe_load("""
country: NO
version: 1.10
code: 010
ports: 22:22
"""))
print(yaml.safe_load("""
country: "NO"
version: "1.10"
code: "010"
ports: "22:22"
"""))`} output={`{'country': False, 'version': 1.1, 'code': 8, 'ports': 1342}
{'country': 'NO', 'version': '1.10', 'code': '010', 'ports': '22:22'}`} />
        <p>
          Norvegiya kodi <code>False</code> bo'ldi, 1.10 versiya 1.1 ga aylandi, <code>010</code> sakkizlik son, <code>22:22</code> esa oltmishlik son deb o'qildi. Bu YAML 1.1 qoidalari,
          yangi 1.2 da ko'pi olib tashlangan, lekin eski kutubxonalar keng ishlatiladi. <strong>Yechim:</strong> matn bo'lishi kerak bo'lgan qiymatni doim qo'shtirnoqqa oling.
        </p>
        <Callout type="warning" title="Baza turga ishonmaydi">
          <p>SQLite'da ustun turi sukut bo'yicha <strong>tavsiya</strong>, qoida emas:</p>
        </Callout>
        <CodeBlock lang="python" title="lite.py" highlight={[4, 5]} code={`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE loose (price INTEGER)")
db.execute("CREATE TABLE tight (price INTEGER) STRICT")

for value in ["350000", "arzon"]:
    for table in ["loose", "tight"]:
        try:
            db.execute(f"INSERT INTO {table} VALUES (?)", [value])
        except sqlite3.IntegrityError as e:
            print(f"{table}: {value!r} rad etildi: {e}")

print(db.execute("SELECT price, typeof(price) FROM loose").fetchall())
print(db.execute("SELECT sum(price) FROM loose").fetchone())`} output={`tight: 'arzon' rad etildi: cannot store TEXT value in INTEGER column tight.price
[(350000, 'integer'), ('arzon', 'text')]
(350000.0,)`} />
        <p>
          <code>INTEGER</code> ustunga "arzon" so'zi tushdi, yig'indida esa u 0 deb hisoblandi. <strong>Yechim:</strong> yangi jadvallarni <code>STRICT</code> bilan yarating.
        </p>
        <Callout type="warning" title="Konversiyani xato deb o'ylamaslik">
          <p>
            Testda <code>add("kb-1", 2)</code> chaqirilgan, production'da esa <code>add("kb-1", "2")</code>. Test yashil. <strong>Yechim:</strong> hech bo'lmasa bitta test haqiqiy HTTP so'rov
            bilan boshlansin, shunda qiymat o'zi qanday kelsa, shunday kiradi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Kuchli va zaif tiplash nima? Statik va dinamikdan farqi?", a: <p>Statik/dinamik — tur qachon tekshirilishi. Kuchli/zaif — turlar mos kelmasa til nima qilishi: rad etadimi yoki yashirin aylantiradimi. Ular mustaqil: Python dinamik va kuchli, C statik va zaif. Atamaning rasmiy ta'rifi yo'q, shuning uchun aniq xulq bilan tushuntiraman.</p> },
            { q: "JavaScript'da 1 + \"2\" va \"3\" * \"4\" nega har xil ishlaydi?", a: <p>+ ikki vazifani bajaradi: bir tomoni matn bo'lsa, ulaydi. Ko'paytirish faqat sonlar uchun, shuning uchun ikkala tomon songa aylanadi. Natijada "12" matni va 12 soni chiqadi.</p> },
            { q: "WHERE id = $1 indeks bo'la turib sekin ishlayapti. Nimaga qaraysiz?", a: <p>Haqiqiy rejaga va parametr turiga. Parametr ustundan kengroq turda kelsa (bigint ustun, numeric parametr), baza ustunni aylantiradi va indeks ishlamaydi. Filter qatorida (id)::numeric ko'rinadi. Parametr turini to'g'rilayman yoki uni ustun turiga aniq o'giraman.</p> },
            { q: "Python kuchli tiplangan bo'lsa, True + 1 nega 2?", a: <p>Python'da bool — int'ning avlodi, True qiymati 1. Bu matn va son aralashishi emas. Lekin misol yaxshi: kuchli til ham ba'zi aylantirishlarga ruxsat beradi, if ichida esa har qanday qiymat rost yoki yolg'onga aylanadi.</p> },
            { q: "Aniq (explicit) konversiya doim xavfsizmi?", a: <p>Yo'q. Go'da int32(3_000_000_000) jim manfiy songa aylanadi, JavaScript'da Number("") nol beradi, parseInt("12abc") esa 12. Aylantirishdan oldin format va oraliqni tekshirish kerak.</p> },
            { q: "Telefon raqamini qaysi turda saqlaysiz?", a: <p>Matnda. Uni qo'shmaymiz va ko'paytirmaymiz, boshidagi nol va + belgisi muhim, uzunligi ham davlatga bog'liq. Kirishda bitta ko'rinishga (E.164: +998…) keltirib, keyin saqlayman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Python qaysi katakda?", options: ["Statik va kuchli", "Dinamik va kuchli", "Dinamik va zaif"], answer: 1, explain: "Tekshiruv ishlaganda bo'ladi, lekin 1 + \"2\" ni aylantirmaydi, TypeError beradi." },
            { q: "Formadagi narx maydoni bo'sh qoldi. JavaScript: Number(\"\") nima beradi?", options: ["NaN", "0", "TypeError"], answer: 1, explain: "Bo'sh matn nolga aylanadi va tovar bepul bo'lib qoladi. Avval formatni tekshiring." },
            { q: "bigint ustunga numeric parametr keldi. PostgreSQL nima qiladi?", options: ["Xato beradi", "Parametrni bigint qiladi", "Ustunni numeric qilib, hammasini o'qiydi"], answer: 2, explain: "Numeric kengroq tur, shuning uchun ustun aylantiriladi. Indeks esa aylantirilmagan qiymatlar uchun." },
            { q: "DEBUG=false muhitda if (process.env.DEBUG) bajariladimi?", options: ["Ha", "Yo'q"], answer: 0, explain: "Qiymat — \"false\" matni, bo'sh emas, demak rost." },
            { q: "Go: var n int = 3_000_000_000; int32(n) nima beradi?", options: ["Kompilyatsiya xatosi", "panic", "Manfiy son, jimgina"], answer: 2, explain: "Yuqori bitlar tashlab yuboriladi: -1294967296. Oraliqni o'zingiz tekshirasiz." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Til nima deydi?"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="js" title="guess.mjs" highlight={[1, 3]} code={`console.log("5" + 1 - 1); //    a
console.log("5" - 1 + 1); //    b
console.log("10" < "9"); //     c
console.log("10" < 9); //       d
console.log([] == false); //    e
console.log(Boolean([])); //    f`} output={`50
5
true
false
true
true`} />
              <ul>
                <li><strong>a, b:</strong> "5" + 1 = "51", undan 1 ayrilsa 50. Tartib almashsa, 5. Qo'shish va ayirish endi o'rin almasha olmaydi.</li>
                <li><strong>c, d:</strong> ikkalasi ham matn bo'lsa, harfma-harf solishtiriladi: "1" "9" dan oldin. Bittasi son bo'lsa, songa aylanadi.</li>
                <li><strong>e, f:</strong> bo'sh massiv false'ga "teng", lekin shartda rost.</li>
              </ul>
            </>
          }
        >
          <p>Ishga tushirmasdan natijalarni yozing: <code>"5" + 1 - 1</code>, <code>"5" - 1 + 1</code>, <code>"10" {"<"} "9"</code>, <code>"10" {"<"} 9</code>, <code>[] == false</code>, <code>Boolean([])</code>.</p>
        </Exercise>
        <Exercise
          title="2. Qat'iy parseQty"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="ts" title="qty.ts" highlight={[2, 3, 7]} code={`export function parseQty(raw: unknown): number | undefined {
  if (typeof raw !== "string" || !/^[1-9]\\d?$/.test(raw)) return undefined;
  return Number(raw); // endi aylantirish xavfsiz: faqat 1..99
}

const good = ["1", "2", "99"];
const bad = ["", " 2", "02", "2.0", "2e0", "0x2", "-1", "0", "100", "abc", "٢", 2, null, ["2"]];

console.log(good.map(parseQty));
console.log("o'tib ketgani:", bad.filter((x) => parseQty(x) !== undefined).length);
console.log("Number() o'tkazgani:", bad.filter((x) => Number(x) >= 1 && Number(x) <= 99));`} output={`[ 1, 2, 99 ]
o'tib ketgani: 0
Number() o'tkazgani: [ ' 2', '02', '2.0', '2e0', '0x2', 2, [ '2' ] ]`} />
              <p>
                Oxirgi qator nima uchun oddiy <code>Number()</code> va oraliq tekshiruvi yetmasligini ko'rsatadi. Hatto <code>["2"]</code> massivi ham o'tib ketdi: <code>?qty=2</code>{" "}
                ikki marta yozilsa, ko'p framework'lar massiv beradi.
              </p>
            </>
          }
        >
          <p>
            Savat uchun <code>parseQty(raw: unknown)</code> yozing: faqat <code>"1"</code> dan <code>"99"</code> gacha bo'lgan oddiy yozuvni qabul qilsin, qolganiga <code>undefined</code>{" "}
            qaytarsin. Kamida o'nta yomon qiymat bilan sinang va ularning nechtasini <code>Number()</code> o'tkazib yuborishini ko'ring.
          </p>
        </Exercise>
        <Exercise
          title="3. Ikki xil client, bitta pul"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[13, 15, 21]} code={`package main

import (
	"encoding/json"
	"fmt"
	"strconv"
	"strings"
)

type Som int64

// UnmarshalJSON eski client'lar uchun matnni ham qabul qiladi: 350000 yoki "350000".
func (s *Som) UnmarshalJSON(b []byte) error {
	text := string(b)
	if strings.HasPrefix(text, \`"\`) {
		if err := json.Unmarshal(b, &text); err != nil {
			return err
		}
	}
	n, err := strconv.ParseInt(text, 10, 64)
	if err != nil || n < 0 || text != strconv.FormatInt(n, 10) {
		return fmt.Errorf("summa noto'g'ri: %s", b)
	}
	*s = Som(n)
	return nil
}

func main() {
	for _, body := range []string{
		\`{"total":350000}\`, \`{"total":"350000"}\`,
		\`{"total":"3.5e5"}\`, \`{"total":349999.99}\`, \`{"total":" 5"}\`, \`{"total":""}\`, \`{"total":null}\`,
	} {
		var o struct {
			Total Som \`json:"total"\`
		}
		err := json.Unmarshal([]byte(body), &o)
		fmt.Println(body, "→", o.Total, err)
	}
}`} output={`{"total":350000} → 350000 <nil>
{"total":"350000"} → 350000 <nil>
{"total":"3.5e5"} → 0 summa noto'g'ri: "3.5e5"
{"total":349999.99} → 0 summa noto'g'ri: 349999.99
{"total":" 5"} → 0 summa noto'g'ri: " 5"
{"total":""} → 0 summa noto'g'ri: ""
{"total":null} → 0 summa noto'g'ri: null`} />
              <p>
                Bu ham aylantirish, lekin <strong>sizniki</strong>: bitta joyda, ikki aniq ko'rinish uchun, qolganiga xato bilan. <code>FormatInt</code> bilan qayta solishtirish{" "}
                <code>"+5"</code> va <code>"007"</code> kabi yozuvlarni ham to'xtatadi.
              </p>
            </>
          }
        >
          <p>
            Eski mobil ilova summani matn (<code>"350000"</code>), yangisi son (<code>350000</code>) qilib yuboradi. Go'da ikkalasini ham qabul qiladigan <code>Som</code> turini yozing. Kasr,
            manfiy, bo'sh, <code>null</code>, bo'shliqli va <code>3.5e5</code> ko'rinishlar rad etilsin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Statik/dinamik — qachon tekshiriladi, kuchli/zaif — mos kelmasa nima bo'ladi.",
            "Bu ikki quti emas, shkala: Python ham, Go ham ba'zi narsani aylantiradi.",
            "Yashirin konversiya xatoni to'xtatmaydi, uni uzoqroqqa olib boradi.",
            "HTTP, muhit va CSV'dan hamma narsa matn bo'lib keladi: chegarada qat'iy parse qiling.",
            "Aniq aylantirish ham tekshiruv talab qiladi: Number(\"\") — 0, int32 — kesiladi.",
            "SQL'da ustun va parametr turi bir xil bo'lsin, aks holda indeks ishlamaydi.",
            "Hisoblanmaydigan raqamlar — matn: telefon, indeks, kod.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-13">2.13 Xatolarni boshqarish</Link>.</p>
      </Section>
    </>
  );
}
