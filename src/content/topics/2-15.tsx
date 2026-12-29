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
  LineChart,
  Quiz,
  Section,
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { Mark } from "@/components/viz/2-15-mark";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.15",
  summary: "Garbage collector keraksiz xotirani qanday topadi: ildizlar, belgilash va tozalash, havola sanog'i, avlodlar. Uning narxi, pauzalari, sozlash va GC'ga ish tashlamaydigan kod.",
  level: "o'rta",
  minutes: 50,
  prerequisites: ["2-14"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          <Link href="/learn/2-14">O'tgan darsda</Link> heap'ga chiqqan narsani kimdir tozalashi kerakligini ko'rdik. C'da buni dasturchi qiladi va ikki xil xato qiladi: erta bo'shatadi yoki
          umuman unutadi. <strong>Garbage collector</strong> (GC, axlat yig'uvchi) bu ishni o'z zimmasiga oladi.
        </p>
        <p>
          Bepul emas. GC protsessor vaqtini oladi, qo'shimcha xotira so'raydi va ba'zan dasturni <strong>to'xtatib turadi</strong>. Ko'pincha buni sezmaysiz. Sezgan kuningiz esa grafikda
          tushunarsiz narsa bo'ladi: hech narsa o'zgarmagan, lekin har ikki daqiqada bir necha so'rov 10 barobar sekin.
        </p>
        <Callout type="info">
          <p>
            GC'ni <strong>sozlash</strong> kamdan-kam kerak bo'ladi. Uni <strong>tushunish</strong> esa tez-tez: xotira nega o'smoqda, konteyner chegarasi qancha bo'lsin, kesh nega hamma narsani
            sekinlatdi.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: kutubxona javonlari">
        <Callout type="analogy">
          <p>
            Kutubxonada minglab kitob bor, ba'zilari hech kimga kerak emas. Kutubxonachi keraksizini <strong>qidirmaydi</strong>: u kerakligini topadi. O'quvchilar qo'lidagi kitoblarga
            belgi qo'yadi, o'sha kitoblarda tilga olinganlariga ham, ularda tilga olinganlariga ham. Oxirida belgisi yo'q hamma kitob chiqarib tashlanadi.
          </p>
          <p>
            Boshqa kutubxonada har kitobga <strong>varaqcha</strong> yopishtirilgan: "meni nechta odam o'qiyapti". Nolga tushdimi, shu zahoti olib ketiladi. Tez va sodda. Faqat bir muammo: ikki
            eski kitob bir-birini tilga olsa, ularning varaqchasi hech qachon nol bo'lmaydi.
          </p>
          <p>
            Birinchisi — <strong>belgilash va tozalash</strong> (mark-sweep), ikkinchisi — <strong>havola sanog'i</strong> (reference counting).
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. "Keraksiz" nima degani?</h3>
        <p>
          GC kelajakni bilmaydi. U sodda qoida ishlatadi: dastur yetib borolmaydigan obyekt keraksiz. Yo'l <strong>ildizlardan</strong> boshlanadi: global o'zgaruvchilar va barcha
          stack'lardagi o'zgaruvchilar. Ulardan ko'rsatkichlar bo'ylab yetib bo'ladigan hamma narsa tirik.
        </p>
        <p>
          Shundan muhim xulosa: <strong>yetib bo'ladigan, lekin hech qachon ishlatilmaydigan</strong> narsa GC uchun tirik. GC'li tildagi oqish aynan shu.
        </p>
        <h3>2. Ikki asosiy usul</h3>
        <Compare
          head={["", "Belgilash va tozalash", "Havola sanog'i"]}
          rows={[
            ["Qachon bo'shaydi", "Keyingi GC siklida", "Sanoq nol bo'lgan zahoti"],
            ["Halqa", "Muammo emas", "O'zi hal qila olmaydi"],
            ["Narxi qayerda", "Vaqti-vaqti bilan, birdan", "Har bir o'zlashtirishda, oz-ozdan"],
            ["Qayerda", "Go, Java, .NET, JavaScript, Ruby", "Python, PHP (ustiga halqa qidiruvchi)"],
          ]}
        />
        <h3>3. Uch rang</h3>
        <p>
          Zamonaviy GC dastur bilan <strong>bir vaqtda</strong> ishlaydi, shuning uchun qayerda to'xtaganini bilishi kerak. Oq — hali ko'rilmagan, kulrang — topilgan, ichi ko'rilmagan, qora —
          to'liq ko'rilgan. Kulrang tugaganda, oq qolganlar keraksiz.
        </p>
        <p>
          Xavf bor: GC ishlayotganda dastur havolani ko'chirib, tirik obyektni qora orqasiga "yashirib" qo'yishi mumkin. Buning oldini <strong>write barrier</strong> oladi: belgilash
          paytida har ko'rsatkich yozilganda GC'ga xabar beradigan bir necha buyruq.
        </p>
        <h3>4. Avlodlar</h3>
        <p>
          Ko'p dasturlarda obyektlarning aksari <strong>yosh o'ladi</strong>: so'rov keldi, javob ketdi, hammasi keraksiz. Shuning uchun Java, .NET, V8 va Python heap'ni avlodlarga bo'ladi:
          yoshlarini tez-tez va arzon tozalaydi, omon qolganlarini kattalar bo'limiga o'tkazadi. Go avlod ishlatmaydi: undagi qisqa umrli qiymatlarning ko'pi{" "}
          <Link href="/learn/2-14">stekda qoladi</Link> va GC'gacha yetmaydi.
        </p>
      </Section>

      <Section id="vizual" title="Nima keraksiz?">
        <p>
          Chapda ildizlar, o'ngda obyektlar. O'zgaruvchilarni "unuting" va ikki usulni solishtiring. Asosiy tajriba: <code>lastOrder</code> ni unutib, avval sanoq, keyin belgilash bilan
          tozalang.
        </p>
        <Mark />
        <p>Go'da bitta sikl so'rovlar bilan yonma-yon shunday o'tadi. Vaqtlar haqiqiy, 225 MB tirik ma'lumotli dasturdan:</p>
        <SequenceDiagram
          title="Bitta GC sikli"
          actors={["So'rovlar", "GC"]}
          messages={[
            { from: "So'rovlar", to: "GC", label: "heap chegaraga yetdi" },
            { from: "GC", to: "So'rovlar", label: "hammaga pauza: 0,017 ms", error: true },
            { from: "GC", to: "So'rovlar", label: "belgilash: 19 ms", reply: true },
            { from: "So'rovlar", to: "GC", label: "ko'p ajratgan yordam beradi" },
            { from: "GC", to: "So'rovlar", label: "hammaga pauza: 0,012 ms", error: true },
            { from: "GC", to: "So'rovlar", label: "tozalash, oz-ozdan", reply: true },
          ]}
        />
        <p>
          To'liq pauza 0,03 ms, lekin sikl bepul emas: 19 ms davomida yadrolarning bir qismi GC'da. "Yordam" (GC assist) esa juda tez xotira so'rayotgan goroutine'ni sekinlatadi, aks holda u
          GC'dan o'zib ketardi.
        </p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. GC 60 qatorda</h3>
        <CodeBlock lang="go" title="main.go" highlight={[27, 31, 37]} code={`package main

import (
	"fmt"
	"slices"
)

type Object struct {
	Name   string
	Refs   []*Object
	marked bool
}

type Heap struct {
	roots, objects []*Object
}

func (h *Heap) New(name string, refs ...*Object) *Object {
	o := &Object{Name: name, Refs: refs}
	h.objects = append(h.objects, o)
	return o
}

// Collect keraksizlarning nomini qaytaradi.
func (h *Heap) Collect() (freed []string) {
	// 1. Belgilash: ildizlardan boshlab hamma yetib boriladiganlar
	work := slices.Clone(h.roots)
	for len(work) > 0 {
		o := work[len(work)-1]
		work = work[:len(work)-1]
		if !o.marked { // halqada ikkinchi marta kirmaymiz
			o.marked = true
			work = append(work, o.Refs...)
		}
	}
	// 2. Tozalash: belgisi yo'q hamma narsa keraksiz
	h.objects = slices.DeleteFunc(h.objects, func(o *Object) bool {
		dead := !o.marked
		if dead {
			freed = append(freed, o.Name)
		}
		o.marked = false
		return dead
	})
	return freed
}

func main() {
	var h Heap
	keyboard := h.New("klaviatura")
	cart := h.New("savat", keyboard, h.New("gilamcha"))
	customer := h.New("xaridor")
	order := h.New("buyurtma", customer)
	customer.Refs = append(customer.Refs, order) // halqa

	h.roots = []*Object{cart, order}
	fmt.Println(h.Collect())

	h.roots = []*Object{keyboard} // savat ham, buyurtma ham unutildi
	fmt.Println(h.Collect())
}`} output={`[]
[gilamcha savat xaridor buyurtma]`} />
        <p>
          Haqiqiysi ham shu ikki qadamdan iborat. Farqi — dasturni to'xtatmasdan, bir necha yadroda va millionlab obyektda bajarishi. Belgilash <strong>tiriklar</strong> soniga bog'liq:
          keraksizlarga GC umuman tegmaydi. Bu fikr keyingi hamma maslahatlarning asosi.
        </p>

        <h3>2. Python: sanoq va halqa</h3>
        <CodeBlock lang="python" title="cycle.py" highlight={[17, 21, 26]} code={`import gc
import weakref


class Order:
    pass


class Customer:
    pass


def make(cycle):
    order, customer = Order(), Customer()
    order.customer = customer
    if cycle:
        customer.last_order = order  # endi ular bir-birini ushlab turadi
    return weakref.ref(order)  # kuzatamiz, lekin ushlab turmaymiz


gc.disable()  # faqat havola sanog'i ishlasin
plain, looped = make(cycle=False), make(cycle=True)
print("halqasiz tirikmi:", plain() is not None)
print("halqali tirikmi: ", looped() is not None)

gc.collect()  # halqa qidiruvchini qo'lda ishga tushiramiz
print("halqali tirikmi: ", looped() is not None)`} output={`halqasiz tirikmi: False
halqali tirikmi:  True
halqali tirikmi:  False`} />
        <p>
          Halqasiz buyurtma funksiya tugashi bilan bo'shadi, hech qanday GC kerak bo'lmadi. Halqalisi <code>gc.collect()</code> ni kutdi. Oddiy dasturda GC yoniq va buni o'zi qiladi, lekin
          katta obyektlar halqada qolsa, ular <strong>kechroq</strong> bo'shaydi. <code>weakref</code> — kuzatadigan, lekin ushlab turmaydigan havola.
        </p>

        <h3>3. Real loyiha: konteynerda Go servisi</h3>
        <p>
          Go sukut bo'yicha konteyner xotirasi chegarasini <strong>bilmaydi</strong>. Heap ikki barobar o'sishini kutadi va chegaradan o'tib, <Link href="/learn/2-14">137 bilan o'lishi</Link>{" "}
          mumkin. Start paytida chegarani aytamiz va metrikalarni ochamiz:
        </p>
        <CodeTabs
          tabs={[
            { label: "memory.go", content: <CodeBlock lang="go" title="memory/memory.go" highlight={[16, 32, 33, 40, 43]} code={`package memory

import (
	"fmt"
	"io"
	"math"
	"os"
	"runtime/debug"
	"runtime/metrics"
	"strconv"
	"strings"
)

// LimitFromCgroup GC chegarasini konteyner xotirasining 90% iga qo'yadi.
// Qolgan 10% — stack'lar, kod va C kutubxonalari uchun.
func LimitFromCgroup(path string) (int64, error) {
	if os.Getenv("GOMEMLIMIT") != "" {
		return debug.SetMemoryLimit(-1), nil // operator qo'ygan bo'lsa, tegmaymiz
	}
	b, err := os.ReadFile(path)
	if err != nil {
		return 0, fmt.Errorf("cgroup: %w", err)
	}
	text := strings.TrimSpace(string(b))
	if text == "max" { // chegara qo'yilmagan
		return math.MaxInt64, nil
	}
	total, err := strconv.ParseInt(text, 10, 64)
	if err != nil {
		return 0, fmt.Errorf("cgroup: %w", err)
	}
	limit := total / 10 * 9
	debug.SetMemoryLimit(limit)
	return limit, nil
}

// WriteMetrics Prometheus matn formatida yozadi.
func WriteMetrics(w io.Writer) {
	s := []metrics.Sample{
		{Name: "/gc/heap/live:bytes"},
		{Name: "/gc/gomemlimit:bytes"},
		{Name: "/gc/cycles/total:gc-cycles"},
		{Name: "/cpu/classes/gc/total:cpu-seconds"},
		{Name: "/cpu/classes/total:cpu-seconds"},
	}
	metrics.Read(s)
	fmt.Fprintf(w, "app_heap_live_bytes %d\\n", s[0].Value.Uint64())
	fmt.Fprintf(w, "app_memory_limit_bytes %d\\n", s[1].Value.Uint64())
	fmt.Fprintf(w, "app_gc_cycles_total %d\\n", s[2].Value.Uint64())
	fmt.Fprintf(w, "app_gc_cpu_seconds_total %g\\n", s[3].Value.Float64())
	fmt.Fprintf(w, "app_cpu_seconds_total %g\\n", s[4].Value.Float64())
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="memory/memory_test.go" highlight={[18, 25]} code={`package memory

import (
	"bytes"
	"math"
	"os"
	"path/filepath"
	"runtime/debug"
	"strings"
	"testing"
)

func TestLimitFromCgroup(t *testing.T) {
	t.Setenv("GOMEMLIMIT", "")
	old := debug.SetMemoryLimit(-1)
	defer debug.SetMemoryLimit(old)

	for text, want := range map[string]int64{"536870912\\n": 483183819, "max\\n": math.MaxInt64} {
		path := filepath.Join(t.TempDir(), "memory.max")
		os.WriteFile(path, []byte(text), 0o600)
		if got, err := LimitFromCgroup(path); err != nil || got != want {
			t.Errorf("%q: %d, %v", text, got, err)
		}
	}
	if _, err := LimitFromCgroup("/yoq"); err == nil {
		t.Error("fayl yo'q: xato kutilgan edi")
	}
}

func TestWriteMetrics(t *testing.T) {
	var b bytes.Buffer
	WriteMetrics(&b)
	if strings.Count(b.String(), "\\n") != 5 {
		t.Fatal(b.String())
	}
}`} output={`--- PASS: TestLimitFromCgroup
--- PASS: TestWriteMetrics`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[12, 17]} code={`package main

import (
	"fmt"
	"os"
	"runtime"

	"shop/memory"
)

func main() {
	limit, err := memory.LimitFromCgroup("/sys/fs/cgroup/memory.max")
	fmt.Println(limit>>20, "MB", err)

	orders := make([]int64, 10_000_000) // 80 MB tirik ma'lumot
	runtime.GC()
	memory.WriteMetrics(os.Stdout)
	runtime.KeepAlive(orders)
}`} /> },
          ]}
        />
        <CodeBlock lang="text" title="docker run --memory 512m" code={`460 MB <nil>
app_heap_live_bytes 80268096
app_memory_limit_bytes 483183819
app_gc_cycles_total 2
app_gc_cpu_seconds_total 0.001557175
app_cpu_seconds_total 0.016275576`} />
        <p>
          Ikki metrikaga ogohlantirish qo'ying: tirik heap chegaraning 70% idan oshsa va GC ulushi (<code>gc_cpu / cpu</code>) odatdagidan bir necha barobar ko'tarilsa. Birinchisi
          ikkinchisidan oldin xabar beradi. Kodni qisqaroq xohlasangiz, <code>GOMEMLIMIT</code> muhit o'zgaruvchisini deploy faylida qo'yish ham yetadi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Xotira evaziga protsessor</h3>
        <p>
          <code>GOGC</code> — keyingi GC'gacha heap necha foiz o'sishi mumkinligi. Bir xil ish, 225 MB tirik ma'lumot:
        </p>
        <Compare
          head={["GOGC", "Vaqt", "GC sikllari", "Xotira"]}
          rows={[
            ["25", "2,16 s", "62", "312 MB"],
            ["50", "1,56 s", "31", "400 MB"],
            ["100 (sukut)", "1,35 s", "18", "503 MB"],
            ["200", "1,25 s", "9", "721 MB"],
            ["400", "1,31 s", "4", "1 242 MB"],
          ]}
        />
        <p>
          Sukutdagi qiymat yomon emas. 100 dan 200 ga o'tish 7% vaqt berdi va 220 MB xotira oldi. Teskari tomonga borish ancha qimmat.
        </p>
        <h3>2. O'lim spirali</h3>
        <p>
          Endi xotiraga qattiq chegara qo'yamiz va uni tirik ma'lumotga (225 MB) yaqinlashtiramiz:
        </p>
        <LineChart
          title="Xotira chegarasi va o'sha ishning vaqti"
          source="O'z o'lchovimiz: Go 1.26, 4 yadro, GOGC=off, GOMEMLIMIT o'zgaradi, 3 marta medianasi (i5-12400)."
          unit="s"
          xLabel="GOMEMLIMIT, MB"
          x={[230, 300, 400, 800]}
          series={[{ name: "Ish vaqti", values: [5.36, 3.05, 1.74, 1.27] }]}
        />
        <p>
          800 MB da 9 ta sikl, 230 MB da <strong>209 ta</strong>. Bo'sh joy yo'q, shuning uchun GC tugashi bilan yana boshlanadi. Mingdan bitta eng sekin amal 0,4 ms dan 27 ms ga chiqdi.
          Dastur yiqilmaydi, u <strong>sudraladi</strong>. Bu yiqilishdan yomonroq bo'lishi mumkin, chunki sog'liq tekshiruvi "ishlayapti" deydi.
        </p>
        <h3>3. Java: qaysi GC, qanday pauza?</h3>
        <BarChart
          title="Eng uzun pauza"
          source="O'z o'lchovimiz: JDK 17, 1 GB heap, 4 yadro, 5 mln tirik obyekt, 3 marta medianasi. JVM'ning yangi versiyalarida natija boshqacha."
          unit="ms"
          data={[
            { label: "Serial", value: 133.2 },
            { label: "Parallel", value: 109.5 },
            { label: "G1 (sukut)", value: 17.5 },
            { label: "ZGC", value: 0.014 },
          ]}
        />
        <p>
          ZGC g'olibmi? Shoshilmang. Shu sinovda ZGC bilan ish 3 barobar uzoq davom etdi (1,54 s va 0,53 s) va bitta amal baribir <strong>155 ms</strong> kutdi. Log'da sababi yozilgan:{" "}
          <code>Allocation Stall</code>. Dastur GC tozalaganidan tezroq xotira so'ragan. Pauza qisqa bo'lishi uchun GC'ga <strong>bo'sh joy</strong> kerak, 1 GB unga kamlik qildi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: foydali kesh sekinlatdi (namunaviy)">
          <p>
            Katalog servisida 5 million mahsulot narxi xotirada turadi: <code>map[int]*Price</code>. Baza yengillashdi, o'rtacha javob tezlashdi. Lekin p99 yomonlashdi va grafikda har daqiqada
            bir necha marta tishcha paydo bo'ldi.
          </p>
          <p>
            Sababi: GC har siklda <strong>5 million ko'rsatkichni</strong> aylanib chiqadi. Kesh o'zgarmaydi, axlat ham emas, lekin har safar qayta tekshiriladi. So'rovlar esa shu paytda
            yadrolarni GC bilan bo'lishadi.
          </p>
          <ul>
            <li><strong>Topish:</strong> <code>GODEBUG=gctrace=1</code> dagi belgilash vaqti kesh to'lgan sari o'sgan, <code>pprof</code> da <code>gcDrain</code> birinchi.</li>
            <li><strong>Yechim:</strong> qiymatlar ko'rsatkichsiz struct bo'ldi. Go ichida ko'rsatkich yo'q map'ga umuman <strong>kirmaydi</strong>. O'lchovi 3-mashqda: 69 ms o'rniga 0,7 ms.</li>
            <li><strong>Muqobil:</strong> keshni jarayondan tashqariga, Redis'ga chiqarish. Unda GC yo'q, lekin har o'qishga tarmoq qo'shiladi.</li>
          </ul>
        </Callout>
        <UseCases
          items={[
            { icon: "🌐", title: "Oddiy HTTP servis", body: "Qisqa umrli obyektlar, kichik tirik heap. Sukutdagi sozlama yetadi, faqat xotira chegarasini bering." },
            { icon: "📦", title: "Paketli ish (batch)", body: "Pauza muhim emas, umumiy vaqt muhim. Ko'proq xotira bering: GOGC=200–400, Java'da Parallel GC." },
            { icon: "⚡", title: "Qat'iy kechikish", body: "Savdo, o'yin serveri: kam ajratish, buferlarni qayta ishlatish, ZGC yoki GC'siz til." },
            { icon: "⏱️", title: "Qisqa vazifa (CLI, lambda)", body: "Bir soniya yashaydigan dasturda GC ishga tushmasa ham bo'ladi: GOGC=off va xotira chegarasi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: tiriklar qimmat, o'liklar tekin">
        <Callout type="senior" title="Yosh avlod nega arzon?">
          <p>
            V8 yosh avlodni <strong>nusxalab</strong> tozalaydi: tiriklarni yangi joyga ko'chiradi, eskisini butunligicha bo'sh deb e'lon qiladi. Demak narx faqat omon qolganlarga bog'liq. 10
            million obyekt yaratamiz, farqi nechtasi tirik qolishida:
          </p>
        </Callout>
        <CodeBlock lang="js" title="young.mjs" highlight={[6, 15]} code={`import { PerformanceObserver, constants } from "node:perf_hooks";

const gc = { minor: 0, minorMs: 0, major: 0 };
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (e.detail.kind === constants.NODE_PERFORMANCE_GC_MINOR) {
      gc.minor++;
      gc.minorMs += e.duration;
    } else gc.major++;
  }
}).observe({ entryTypes: ["gc"] });

const keep = Number(process.argv[2]); // oxirgi nechta obyekt tirik qoladi
const ring = new Array(keep);
for (let i = 0; i < 10_000_000; i++) ring[i % keep] = { price: i, qty: 2 };
await new Promise((r) => setTimeout(r, 50));
console.log(\`tirik: \${keep}, yosh avlod: \${gc.minor} marta, jami \${gc.minorMs.toFixed(0)} ms, katta: \${gc.major}\`);`} />
        <CodeBlock lang="text" title="node young.mjs 1000 / node young.mjs 1000000" code={`tirik: 1000, yosh avlod: 138 marta, jami 9 ms, katta: 0
tirik: 1000000, yosh avlod: 9 marta, jami 46 ms, katta: 0`} />
        <p>
          138 marta tozalash 9 ms, 9 marta tozalash 46 ms. Shuning uchun "o'rtacha umr" eng yomoni: so'rovdan uzoqroq, doimiydan qisqaroq yashaydigan obyekt bir necha marta ko'chiriladi,
          keyin kattalar bo'limiga tushib, tez orada o'ladi. Bir necha soniyalik keshlar aynan shunday.
        </p>
        <Callout type="senior" title="Finalizer'ga suyanmang">
          <p>
            <code>__del__</code>, Java'dagi <code>finalize</code>, Go'dagi <code>runtime.AddCleanup</code> obyekt o'lganda chaqiriladi. <strong>Qachon</strong> — noma'lum, balki hech qachon.
            Fayl, ulanish va qulfni ular bilan yopmang: xotira bo'sh bo'lsa, GC shoshilmaydi, ochiq fayllar esa tugab qoladi. Buning uchun <Link href="/learn/2-13">defer, with, using</Link> bor.
          </p>
        </Callout>
        <Callout type="senior" title="GC'lar ham o'zgaradi">
          <p>
            Go 1.26 da sukut bo'yicha yangi algoritm yoqilgan (Green Tea): u kichik obyektlarni bittalab emas, yonma-yon turgan bo'laklab ko'radi, protsessor keshiga qulayroq. Java'da G1 va
            ZGC har versiyada yaxshilanadi. Xulosa: til versiyasini yangilash ko'pincha eng arzon GC sozlamasi, eski maqoladagi bayroqlarni esa ko'chirmang.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Tillar bo'yicha">
        <Compare
          head={["Til", "Usul", "Nimaga e'tibor berish"]}
          rows={[
            ["Go", "Yonma-yon belgilash, avlodsiz, ko'chirmaydi", "GOMEMLIMIT, ajratishlar soni"],
            ["Java", "Avlodli, ko'chiradi; G1, ZGC, Parallel", "Heap hajmi, konteynerda qaysi GC tanlangani (1.10)"],
            ["C# / .NET", "Uch avlod, katta obyektlar alohida", "Server GC va Workstation GC farqi"],
            ["Node (V8)", "Yosh avlod nusxalash, kattasi belgilash", "--max-old-space-size, konteyner chegarasi"],
            ["Python", "Havola sanog'i va halqa qidiruvchi", "Halqalar, uzoq yashovchi worker'lar"],
            ["Elixir", "Har process'ning o'z kichik heap'i (1.18)", "Bitta ulkan process"],
          ]}
        />
        <p>
          GC'siz yo'llar ham bor: <Link href="/learn/1-17">Rust</Link> egalik bilan, C qo'lda. Ular pauzani yo'q qiladi, evaziga yozish vaqtini oladi. Ko'p backend uchun GC narxi baza kutish
          vaqtidan ancha kichik.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: chegara tirik ma'lumotga teng"
          goodLabel="Yaxshi: nafas olishga joy bor"
          bad={<CodeBlock lang="yaml" code={`
            # tirik heap 450 MB
            resources:
              limits:
                memory: 512Mi
            env:
              - name: GOMEMLIMIT
                value: 500MiB
          `} />}
          good={<CodeBlock lang="yaml" code={`
            # tirik heap 450 MB
            resources:
              limits:
                memory: 1Gi
            env:
              - name: GOMEMLIMIT
                value: 900MiB
          `} />}
        />
        <DoDont
          badLabel="Yomon: qo'lda chaqirish"
          goodLabel="Yaxshi: kamroq ajratish"
          bad={<CodeBlock lang="go" code={`
            func handler(w http.ResponseWriter, r *http.Request) {
              // ...
              runtime.GC() // "tozalab qo'yay"
              // har so'rovda to'liq sikl
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            // hajmi ma'lum, bitta ajratish
            rows := make([]Row, 0, limit)
            // yoki natijani to'g'ri w ga yozish
          `} />}
        />
        <ul>
          <li>Tartib: avval o'lchov (GC ulushi, tirik heap), keyin ajratishlarni kamaytirish, oxirida sozlamalar.</li>
          <li>Konteyner xotirasini tirik heap'ning kamida ikki barobari qilib boshlang va o'lchab kamaytiring.</li>
          <li>Xotirada katta kesh kerak bo'lsa, ko'rsatkichsiz qiymatlar tanlang.</li>
          <li>Keraksiz bo'lgan katta narsaga havolani uzoq yashaydigan strukturada qoldirmang.</li>
          <li>p99 dagi tishchalarni GC sikllari bilan bitta grafikka qo'ying. Mos kelmasa, sabab boshqa joyda.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title={"\"GC bor, xotira oqmaydi\""}>
          <p>
            Chegarasiz map, unutilgan listener, abadiy kutayotgan goroutine: hammasiga ildizdan yo'l bor. GC ularga tegmaydi va to'g'ri qiladi. <strong>Yechim:</strong> har uzoq yashaydigan
            to'plamga chegara yoki muddat, har goroutine'ga to'xtash yo'li.
          </p>
        </Callout>
        <Callout type="warning" title="Chegarani ko'tarib, sababni yashirish">
          <p>
            Xotira har kuni 50 MB ga o'sadi. Chegara 1 GB dan 2 GB ga ko'tarildi, muammo ikki hafta "yo'qoldi". <strong>Yechim:</strong> tirik heap grafigi GC'dan keyin ham o'ssa, bu oqish.
            Ikki profil oling (ertalab va kechqurun) va farqini solishtiring.
          </p>
        </Callout>
        <Callout type="warning" title="Node: heap chegarasi va konteyner boshqa-boshqa">
          <p>
            <code>--max-old-space-size=4096</code>, konteyner esa 2 GB. V8 "hali joy bor" deb GC'ni kechiktiradi, yadro esa jarayonni o'ldiradi. <strong>Yechim:</strong> bu qiymatni
            konteynerning 70–75% idan oshirmang: buferlar va boshqa xotira heap'dan tashqarida.
          </p>
        </Callout>
        <Callout type="warning" title="Finalizer'da yopilgan fayl">
          <p>
            Test'da ishladi, chunki GC tez-tez bo'lgan. Production'da "too many open files". <strong>Yechim:</strong> resurs ochilgan joyda yopilsin, GC faqat xotira uchun.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "GC obyekt keraksizligini qanday biladi?", a: <p>Ildizlardan (stack'lar, globallar) boshlab ko'rsatkichlar bo'ylab yuradi. Yetib borilganlari tirik, qolgani keraksiz. Kelajakda ishlatiladimi, buni bilmaydi, shuning uchun havola qolgan, lekin ishlatilmaydigan obyektlar oqish bo'lib qoladi.</p> },
            { q: "Mark-sweep va reference counting farqi?", a: <p>Sanoq usuli obyektni darrov bo'shatadi, narxi har o'zlashtirishga tarqalgan, lekin halqalarni o'zi topa olmaydi. Belgilash usulida halqa muammo emas, narxi esa sikllarga yig'iladi va tiriklar soniga bog'liq. Python birinchisini ishlatadi va ustiga halqa qidiruvchi qo'shgan.</p> },
            { q: "Generational GC g'oyasi nima?", a: <p>Obyektlarning ko'pi yosh o'ladi degan kuzatuv. Yosh avlod kichik va tez-tez tozalanadi, narxi faqat omon qolganlarga bog'liq. Bir necha marta omon qolganlar kam tekshiriladigan katta avlodga o'tadi. Kattadan yoshga qaragan havolalarni write barrier eslab qoladi.</p> },
            { q: "GOGC va GOMEMLIMIT nima qiladi?", a: <p>GOGC heap tirik qismiga nisbatan qancha o'sganda keyingi sikl boshlanishini belgilaydi: katta bo'lsa GC kam, xotira ko'p. GOMEMLIMIT umumiy xotiraga yumshoq chegara: yaqinlashsa, GC tezlashadi. Uni tirik ma'lumotga juda yaqin qo'ysak, GC to'xtovsiz ishlab, dastur sudraladi.</p> },
            { q: "p99 da davriy tishchalar bor. GC ekanini qanday tekshirasiz?", a: <p>GC log'i yoki metrikasini (gctrace, -Xlog:gc, --trace-gc) kechikish grafigi bilan ustma-ust qo'yaman. Vaqtlari mos kelsa, pauza, assist yoki allocation stall ekanini ajrataman. Keyin ajratish profilini olaman. Mos kelmasa, boshqa davriy ishlarni qidiraman: cron, kesh yangilanishi, checkpoint.</p> },
            { q: "Go'da katta xotiradagi kesh nega GC'ni sekinlatadi va nima qilasiz?", a: <p>Belgilash narxi tirik ko'rsatkichlar soniga bog'liq, kesh esa doim tirik. Kalit va qiymatlarni ko'rsatkichsiz qilaman (son, massiv, bitta katta []byte ichidagi joy), shunda GC map ichiga kirmaydi. Yoki keshni Redis kabi alohida jarayonga chiqaraman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "A va B bir-biriga qaraydi, dasturdan ularga yo'l yo'q. Belgilash usulidagi GC nima qiladi?", options: ["Ikkalasini bo'shatadi", "Sanoq nol emas, qoldiradi", "Faqat A ni bo'shatadi"], answer: 0, explain: "Ildizdan yetib bo'lmaydi, demak keraksiz. Halqa faqat havola sanog'iga xalaqit beradi." },
            { q: "GC belgilash narxi asosan nimaga bog'liq?", options: ["O'lik obyektlar soniga", "Tirik obyektlar soniga", "Kod hajmiga"], answer: 1, explain: "GC tiriklarni aylanib chiqadi, o'liklarga tegmaydi." },
            { q: "Tirik heap 450 MB, GOMEMLIMIT 470 MB. Nima kutasiz?", options: ["Darrov panic", "GC deyarli to'xtovsiz ishlaydi", "Hech narsa o'zgarmaydi"], answer: 1, explain: "Chegara yumshoq: dastur yiqilmaydi, lekin protsessor GC'ga ketadi." },
            { q: "GOGC=200 ga o'tkazildi (100 edi). Odatda nima bo'ladi?", options: ["Xotira ko'payadi, GC kamayadi", "Xotira kamayadi, GC ko'payadi", "Pauzalar yo'qoladi"], answer: 0, explain: "Heap uch barobargacha o'sguncha kutadi. O'lchovda 18 sikl 9 taga tushdi, xotira 503 dan 721 MB ga chiqdi." },
            { q: "Ochiq faylni qayerda yopish kerak?", options: ["Finalizer yoki __del__ da", "Ochilgan joyda: defer, with", "GC o'zi yopadi"], answer: 1, explain: "Finalizer qachon chaqirilishi noma'lum, fayllar esa cheklangan." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. GC jurnalini o'qing"
          level="boshlang'ich"
          solution={
            <>
              <ul>
                <li><strong>Pauza:</strong> 0,017 + 0,009 = 0,026 ms. Muammo emas.</li>
                <li><strong>Belgilash:</strong> 19 ms, so'rovlar bilan yonma-yon.</li>
                <li><strong>Heap:</strong> boshlanganda 448, tugaganda 485, tirik qismi 261 MB.</li>
                <li><strong>Chegara (goal):</strong> 526 MB. Bu oldingi sikldagi tirik qism × 2: 263 × 2 (<code>GOGC=100</code> — tirik qism yana 100% o'sguncha).</li>
                <li><strong>Oraliq:</strong> 77 ms, demak soniyasiga 13 ta sikl. Protsessorning 7% i shunga ketgan.</li>
              </ul>
              <p>
                448 − 263 (oldingi tirik qism) = 185 MB ni 77 ms da ajratgan: soniyasiga <strong>2,4 GB</strong>. Yaxshilash kerak bo'lsa, ish shu yerdan boshlanadi, <code>GOGC</code> dan emas.
              </p>
            </>
          }
        >
          <p>
            Servisni <code>GODEBUG=gctrace=1</code> bilan ishga tushirdik. Ikki qatordan toping: pauza qancha, belgilash qancha, tirik heap qancha, necha millisekundda bir marta GC bo'lyapti va
            dastur soniyasiga taxminan necha gigabayt ajratyapti?
          </p>
          <CodeBlock lang="text" title="gctrace (qisqartirilgan)" code={`gc 20 @1.359s 7%: 0.018+20+0.010 ms clock, 444->483->263 MB, 521 MB goal, 4 P
gc 21 @1.436s 7%: 0.017+19+0.009 ms clock, 448->485->261 MB, 526 MB goal, 4 P`} />
        </Exercise>
        <Exercise
          title="2. Ushlab turmaydigan kesh"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[18, 25, 30, 31]} code={`package main

import (
	"fmt"
	"runtime"
	"sync"
	"weak"
)

type Image struct {
	Name string
	data [5 << 20]byte
}

// Cache rasmni ushlab turmaydi: kimdir ishlatayotgan bo'lsa, o'shani qaytaradi.
type Cache struct {
	mu    sync.Mutex
	items map[string]weak.Pointer[Image]
	loads int
}

func (c *Cache) Get(name string) *Image {
	c.mu.Lock()
	defer c.mu.Unlock()
	if img := c.items[name].Value(); img != nil {
		return img
	}
	c.loads++
	img := &Image{Name: name} // haqiqatda diskdan o'qiladi
	c.items[name] = weak.Make(img)
	runtime.AddCleanup(img, c.forget, name) // rasm o'lgach, kaliti ham ketsin
	return img
}

func (c *Cache) forget(name string) {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.items[name].Value() == nil { // orada yangisi yuklangan bo'lishi mumkin
		delete(c.items, name)
	}
}

func main() {
	c := &Cache{items: map[string]weak.Pointer[Image]{}}

	a, b := c.Get("kb-1.jpg"), c.Get("kb-1.jpg")
	fmt.Println("bitta rasmmi:", a == b, "yuklash:", c.loads)
	runtime.KeepAlive(a)

	runtime.GC() // endi a va b kerak emas
	c.Get("kb-1.jpg")
	fmt.Println("GC dan keyin yuklash:", c.loads)
}`} output={`bitta rasmmi: true yuklash: 1
GC dan keyin yuklash: 2`} />
              <p>
                <code>weak.Pointer</code> obyektni kuzatadi, lekin tirik ushlamaydi: GC uni bo'shatsa, <code>Value()</code> <code>nil</code> qaytaradi. <code>forget</code> dagi tekshiruvga
                e'tibor bering: tozalash kechroq chaqiriladi, bu orada o'sha nomga yangi rasm yuklangan bo'lishi mumkin.
              </p>
              <p>
                Bunday kesh faqat <strong>bir vaqtda</strong> ishlatilayotgan obyektni takrorlamaslik uchun. Tezlik uchun kesh kerak bo'lsa, hajmi cheklangan oddiy LRU yaxshiroq: GC qachon
                o'chirishini siz emas, u hal qiladi.
              </p>
            </>
          }
        >
          <p>
            5 MB lik rasmlar bir vaqtda ko'p so'rovda kerak. Bir xil rasm xotirada ikki marta turmasin, lekin hech kim ishlatmayotgan bo'lsa, kesh uni ushlab ham turmasin. Go'ning{" "}
            <code>weak</code> paketi bilan <code>Cache.Get(name)</code> yozing.
          </p>
        </Exercise>
        <Exercise
          title="3. GC ko'rmaydigan kesh"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[10, 15, 24]} code={`package main

import (
	"fmt"
	"runtime"
	"time"
)

type Text struct {
	SKU   string // matn ichida ham ko'rsatkich bor
	Total int64
}

type Flat struct {
	SKU   [8]byte
	Total int64
}

// gcTime beshta to'liq GC ning eng tezini qaytaradi.
func gcTime() time.Duration {
	best := time.Hour
	for range 5 {
		start := time.Now()
		runtime.GC()
		best = min(best, time.Since(start))
	}
	return best.Round(100 * time.Microsecond)
}

func measure[V any](name string, value func(i int) V) {
	m := make(map[int]V, 5_000_000)
	for i := range 5_000_000 {
		m[i] = value(i)
	}
	fmt.Println(name, gcTime())
	runtime.KeepAlive(m)
}

func main() {
	measure("map[int]*Text:", func(i int) *Text { return &Text{SKU: "kb-1", Total: int64(i)} })
	measure("map[int]Text: ", func(i int) Text { return Text{SKU: "kb-1", Total: int64(i)} })
	measure("map[int]Flat: ", func(i int) Flat { return Flat{SKU: [8]byte{'k', 'b', '-', '1'}, Total: int64(i)} })
}`} />
              <CodeBlock lang="text" title="natija (3 marta ishga tushirildi, farqi 1–2 ms)" code={`map[int]*Text: 69.4ms
map[int]Text:  10.1ms
map[int]Flat:  700µs`} />
              <p>
                Ikkinchi qadam ko'pincha yetarli deb o'ylanadi. Lekin <code>string</code> ning ichida ham <strong>ko'rsatkich</strong> bor, GC baribir map ichiga kiradi. Kod uzunligi cheklangan
                bo'lsa, <code>[8]byte</code> uni butunlay yo'qotadi va GC bu map'ni ochmaydi ham.
              </p>
              <p>
                Narxi: 8 belgidan uzun kod sig'maydi va o'qish noqulayroq. Shuning uchun bu usul faqat millionlab yozuvli, uzoq yashaydigan kesh uchun.
              </p>
            </>
          }
        >
          <p>
            Xotirada 5 million mahsulot: <code>map[int]*Text</code>, ichida <code>SKU string</code> va <code>Total</code>. To'liq GC vaqtini o'lchang. Keyin ikki qadamda kamaytiring: avval
            ko'rsatkichni, keyin yana bir yashirin ko'rsatkichni olib tashlang. U qayerda?
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "GC keraksizni emas, kerakligini topadi: ildizdan yetib bo'lsa, tirik.",
            "Havola sanog'i darrov bo'shatadi, lekin halqani ko'rmaydi. Belgilash ko'radi.",
            "Narx tiriklar soniga bog'liq: qisqa umrli obyekt arzon, katta doimiy kesh qimmat.",
            "GC'ga bo'sh joy kerak. Chegara tirik heap'ga yaqin bo'lsa, dastur sudraladi.",
            "Qisqa pauza — tez dastur degani emas: assist va allocation stall ham bor.",
            "Avval ajratishlarni kamaytiring, keyin sozlang.",
            "Fayl va ulanishlarni GC'ga qoldirmang.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-16">2.16 Kompilyatsiya, interpretatsiya, JIT</Link>.</p>
      </Section>
    </>
  );
}
