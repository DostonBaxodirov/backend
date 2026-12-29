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
import { Escape } from "@/components/viz/2-14-escape";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.14",
  summary: "Qiymat stekda yashaydimi yoki heap'da, buni kim hal qiladi va narxi qancha. Escape analysis, ajratishlarni kamaytirish, xotira ushlanib qolishi va konteyner nega OOM bilan o'ladi.",
  level: "o'rta",
  minutes: 50,
  prerequisites: ["2-1", "2-11"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Servis har tuni soat uchlarda yiqiladi. Log'da xato yo'q, oxirgi qator oddiy so'rov. Konteyner holatida bitta raqam: <strong>exit code 137</strong>. Dastur xotirani to'ldirgan va
          Linux uni o'ldirgan.
        </p>
        <p>
          Yana bir holat: ikki funksiya bir xil natija beradi, biri 19 nanosekund, ikkinchisi 110. Farqi — ikkinchisi har chaqiruvda <strong>xotira so'raydi</strong>. Ikkala savolning javobi
          bir joyda: qiymat qayerda yashaydi va qachon o'ladi?
        </p>
        <Callout type="info">
          <p>
            Dastur xotirasida ikkita asosiy joy bor. <strong>Stack</strong> (stek) — funksiyalarning vaqtinchalik joyi, o'zi ochilib, o'zi yopiladi. <strong>Heap</strong> (uyum) — uzoq
            yashaydigan narsalar joyi, uni kimdir tozalashi kerak. Stekning o'zi bilan <Link href="/learn/2-1">2.1 darsda</Link> tanishganmiz, bu yerda asosiy qahramon — heap.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: ish stoli va ombor">
        <Callout type="analogy">
          <p>
            Usta ish boshlaganda oldiga <strong>stol</strong> qo'yiladi. Asboblar qo'l ostida, joyini qidirish kerak emas. Ish tugadi — stol bir harakatda yig'ishtiriladi, ustidagi hamma narsa
            bilan.
          </p>
          <p>
            Ertaga ham kerak bo'ladigan narsa stolda qolmaydi, u <strong>omborga</strong> boradi. Omborda bo'sh javon topish, yozib qo'yish kerak. Keyin kimdir aylanib, keraksizini chiqarib
            tashlashi ham kerak, aks holda ombor to'ladi.
          </p>
          <p>
            Stol — <strong>stack</strong>, ombor — <strong>heap</strong>. Savol doim bitta: bu narsa ish tugagandan keyin ham <strong>kerakmi</strong>?
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Stek nega arzon?</h3>
        <p>
          Funksiya chaqirilganda stekda unga <strong>freym</strong> ochiladi: parametrlar va mahalliy o'zgaruvchilar uchun joy. Buning uchun bitta ko'rsatkich siljiydi, xolos. Funksiya
          tugaganda u qaytib siljiydi va hamma narsa bir zumda bo'shaydi. Qidirish ham, tozalash ham yo'q.
        </p>
        <p>
          Muhim: stek <strong>tezroq xotira emas</strong>. Ikkalasi ham o'sha operativ xotira. Arzon bo'lgani — joy ajratish usuli va hozirgina ishlatilgan joy protsessor keshida turgani.
        </p>
        <h3>2. Heap nega qimmat?</h3>
        <ul>
          <li>Mos o'lchamdagi bo'sh joyni topish kerak.</li>
          <li>Kim ishlatayotganini bilish kerak, aks holda qachon bo'shatishni hech kim bilmaydi.</li>
          <li>Bo'shatish ishi bor: qo'lda yoki <Link href="/learn/2-15">garbage collector</Link> (GC) bilan.</li>
        </ul>
        <h3>3. Kim hal qiladi?</h3>
        <Compare
          head={["Til", "Qayerga joylashni", "Bo'shatishni"]}
          rows={[
            ["C", "Siz: malloc yoki oddiy o'zgaruvchi", "Siz: free"],
            ["Rust", "Siz: Box, Vec yoki oddiy o'zgaruvchi", "Kompilyator, egasi tugaganda"],
            ["Go", "Kompilyator (escape analysis)", "GC"],
            ["Java, C#", "Obyektlar heap'da (C# struct bundan mustasno)", "GC"],
            ["Python, JavaScript", "Deyarli hamma narsa heap'da", "GC (Python'da avval havola sanog'i)"],
          ]}
        />
        <h3>4. Escape analysis</h3>
        <p>
          Go'da <code>new</code> yoki <code>&</code> yozish "heap" degani emas. Kompilyator har qiymat uchun savol beradi: <strong>u funksiyadan uzoqroq yashashi mumkinmi?</strong> Yo'q bo'lsa,
          stekda qoladi. Ha yoki <strong>noma'lum</strong> bo'lsa, heap'ga "qochadi" (escape). Shubhada kompilyator xavfsiz tomonni tanlaydi.
        </p>
      </Section>

      <Section id="vizual" title="Stack yoki heap?">
        <p>
          Sakkizta kichik funksiya. Har birida bitta qiymat qayerda yashashini taxmin qiling, keyin "Funksiya tugadi" ni bosib, nima qolganini ko'ring. Javoblar Go kompilyatoridan olingan.
        </p>
        <Escape />
        <p>Heap'dan joy so'ralganda ichkarida nima bo'ladi? Go buni bir necha qavat bilan tezlashtiradi:</p>
        <FlowDiagram
          title="Go'da kichik obyektning yo'li"
          height={300}
          interval={2600}
          nodes={[
            { id: "k", label: "Kod", icon: "⚙️", x: 12, y: 24 },
            { id: "c", label: "mcache", icon: "🧺", x: 48, y: 24 },
            { id: "m", label: "mcentral", icon: "🗃️", x: 86, y: 24 },
            { id: "o", label: "Linux", icon: "🐧", x: 86, y: 80 },
          ]}
          steps={[
            { from: "k", to: "c", label: "30 bayt", note: "Goroutine joy so'radi. Har protsessorning o'z savati bor, shuning uchun qulf kerak emas." },
            { from: "c", to: "k", label: "32 lik katak", note: "Ko'pincha ish shu yerda tugaydi. O'lchamlar sinflarga bo'lingan: 30 bayt so'rasangiz, 32 lik katak olasiz." },
            { from: "c", to: "m", label: "savat bo'sh", note: "Savatda mos katak tugasa, umumiy zaxiradan bir dasta olinadi. Bu yerda qulf bor." },
            { from: "m", to: "o", label: "mmap", note: "Umumiy zaxira ham tugasa, Linux'dan katta bo'lak so'raladi. Eng qimmati, lekin kam bo'ladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Kompilyatordan so'rang</h3>
        <CodeBlock lang="go" title="main.go" highlight={[7, 12, 19]} code={`package main

type Order struct{ ID, Total int }

func byValue() Order {
	o := Order{ID: 7, Total: 420_000}
	return o // nusxa qaytdi, freym yopildi
}

func byPointer() *Order {
	o := Order{ID: 7, Total: 420_000}
	return &o // o freymdan uzoqroq yashashi kerak
}

func total(o *Order) int { return o.Total }

func passDown() int {
	o := Order{ID: 7, Total: 420_000}
	return total(&o) // pastga berish xavfsiz: freym hali ochiq
}

func main() {
	println(byValue().Total, byPointer().Total, passDown())
}`} />
        <CodeBlock lang="bash" title="terminal" code={`go build -gcflags=-m .`} output={`./main.go:11:2: moved to heap: o
./main.go:15:12: o does not escape`} />
        <p>
          Uchta deyarli bir xil funksiya, faqat bittasi heap ishlatdi. <code>passDown</code> ham manzil oldi, lekin uni <strong>pastga</strong> berdi. Oddiy qoida: ko'rsatkichni pastga berish
          odatda bepul, yuqoriga qaytarish odatda heap. (Chiqishdan inlining haqidagi qatorlar olib tashlangan.)
        </p>

        <h3>2. Qo'lda boshqarish: C'dagi ikki klassik xato</h3>
        <CodeTabs
          tabs={[
            { label: "Bo'shatilganini o'qish", content: <CodeBlock lang="c" title="dangling.c" highlight={[7, 10, 12]} code={`#include <stdio.h>
#include <stdlib.h>

typedef struct { int id, total; } Order;

int main(void) {
    Order *o = malloc(sizeof *o); // heap'dan joy so'radik
    o->id = 7;
    o->total = 420000;
    free(o); // qaytardik

    printf("%d\\n", o->total); // lekin yana o'qiyapmiz
}`} /> },
            { label: "Bo'shatishni unutish", content: <CodeBlock lang="c" title="leak.c" highlight={[5, 7]} code={`#include <stdlib.h>
#include <string.h>

int handle(const char *body) {
    char *copy = malloc(strlen(body) + 1);
    strcpy(copy, body);
    if (copy[0] != '{') return 400; // shu yo'lda free unutildi
    free(copy);
    return 200;
}

int main(void) {
    for (int i = 0; i < 1000; i++) handle("buzuq so'rov");
}`} /> },
          ]}
        />
        <CodeBlock lang="text" title="gcc -g -fsanitize=address (qisqartirilgan)" code={`ERROR: AddressSanitizer: heap-use-after-free
READ of size 4 … in main dangling.c:12

ERROR: LeakSanitizer: detected memory leaks
Direct leak of 13000 byte(s) in 1000 object(s) allocated from: handle leak.c:5`} />
        <p>
          Birinchisi oddiy yig'ishda <strong>yiqilmadi</strong>, 420000 o'rniga 5 yoki 6 chiqardi. Shu joyga boshqa ma'lumot tushsa, begona narsani o'qiysiz: ko'p xavfsizlik zaifliklari
          shundan. Ikkinchisi har xato so'rovda 13 bayt yo'qotadi. GC'li tillarda birinchisi bo'lmaydi, ikkinchisi esa <strong>boshqa ko'rinishda</strong> bor, pastda ko'ramiz.
        </p>

        <h3>3. Real loyiha: eksportni yengillashtirish</h3>
        <p>
          Hisobot million buyurtmani CSV qiladi. Har qator uchun <code>Sprintf</code> bir necha marta xotira so'raydi. Muqobili — natijani <strong>chaqiruvchining buferiga</strong> yozish:
        </p>
        <CodeBlock lang="go" title="export_test.go" highlight={[11, 16, 33, 42]} code={`package export

import (
	"fmt"
	"strconv"
	"testing"
)

type Order struct{ ID, Total int }

func rowSprintf(o Order) string {
	return fmt.Sprintf("%d,%d\\n", o.ID, o.Total)
}

// appendRow natijani chaqiruvchining buferiga yozadi, o'zi hech narsa ajratmaydi.
func appendRow(buf []byte, o Order) []byte {
	buf = strconv.AppendInt(buf, int64(o.ID), 10)
	buf = append(buf, ',')
	buf = strconv.AppendInt(buf, int64(o.Total), 10)
	return append(buf, '\\n')
}

func TestSame(t *testing.T) {
	o := Order{ID: 1_234_567, Total: 420_000}
	if a, b := rowSprintf(o), string(appendRow(nil, o)); a != b {
		t.Fatalf("%q != %q", a, b)
	}
}

func BenchmarkRow(b *testing.B) {
	o := Order{ID: 1_234_567, Total: 420_000}
	b.Run("sprintf", func(b *testing.B) {
		b.ReportAllocs()
		for b.Loop() {
			rowSprintf(o)
		}
	})
	b.Run("append", func(b *testing.B) {
		b.ReportAllocs()
		buf := make([]byte, 0, 64)
		for b.Loop() {
			buf = appendRow(buf[:0], o)
		}
	})
}`} />
        <Compare
          head={["go test -bench Row", "Vaqt", "Xotira", "Ajratishlar"]}
          rows={[
            ["rowSprintf", "113 ns", "32 bayt", "3 ta"],
            ["appendRow", "19 ns", "0", "0"],
          ]}
        />
        <p>
          Million qatorda bu 3 million ajratish va GC uchun shuncha ish. <code>append…(buf, …)</code> uslubi standart kutubxonada ham bor: <code>strconv.AppendInt</code>,{" "}
          <code>time.AppendFormat</code>. Lekin birinchi variant <strong>o'qishga osonroq</strong>. Ikkinchisini faqat o'lchov issiq joy deb ko'rsatgan yerda yozing.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Bitta qiymatning narxi</h3>
        <LineChart
          title="Joy ajratish va nollash"
          source="O'z o'lchovimiz: Go 1.26, i5-12400, 3 marta medianasi. Heap narxiga GC ulushi ham kiradi."
          unit="ns"
          xLabel="Qiymat hajmi, bayt"
          x={["16", "64", "256", "1024", "4096"]}
          series={[
            { name: "Heap", values: [24.8, 32.1, 45.8, 120.6, 501.7] },
            { name: "Stack", values: [1.1, 2, 5.3, 17.3, 27.4] },
          ]}
        />
        <p>
          Kichik qiymatda farq 15–25 barobar. Lekin raqamning o'zi 25 <strong>nanosekund</strong>: so'roviga o'nta ajratish hech narsani o'zgartirmaydi, million aylanadigan siklda esa seziladi.
        </p>
        <h3>2. Slice'ni oldindan o'lchash</h3>
        <CodeBlock lang="go" title="grow.go" highlight={[10]} code={`package main

import "fmt"

func main() {
	var orders []int
	was := -1
	for i := range 2000 {
		orders = append(orders, i)
		if cap(orders) != was {
			was = cap(orders)
			fmt.Print(was, " ")
		}
	}
	fmt.Println()
}`} output={`4 8 16 32 64 128 256 512 848 1280 1792 2560`} />
        <p>
          Joy tugasa, <code>append</code> kattaroq massiv ajratib, hammasini <strong>ko'chiradi</strong>. Hajmi oldindan ma'lum bo'lsa, buni bir marta qiling. 100 000 ta son:
        </p>
        <Compare
          head={["", "Vaqt", "Jami ajratildi", "Necha marta"]}
          rows={[
            ["var s []int", "0,87 ms", "4,1 MB", "28"],
            ["make([]int, 0, n)", "0,17 ms", "0,8 MB", "1"],
          ]}
        />
        <h3>3. Yonma-yon yoki sochilgan</h3>
        <Compare
          head={["1 mln buyurtma yig'indisi", "Vaqt"]}
          rows={[
            ["[]Order: qiymatlar yonma-yon", "1,5 ms"],
            ["[]*Order: tartib bilan yaratilgan", "1,7 ms"],
            ["[]*Order: xotirada aralashgan", "7,8 ms"],
          ]}
        />
        <p>
          Protsessor xotirani 64 baytlik bo'laklarda oladi va keyingisini oldindan taxmin qiladi. Ko'rsatkichlar har tomonga sakrasa, taxmin ishlamaydi. Uzoq ishlagan serverda obyektlar
          aynan uchinchi qatordagidek sochilib ketadi.
        </p>
        <h3>4. Goroutine stegi o'sadi</h3>
        <p>
          Linux oqimiga odatda 8 MB gacha stek ajratiladi (<code>ulimit -s</code>). Goroutine esa <strong>2 KB</strong> dan boshlanadi: biz 10 000 tasini o'lchadik, bo'sh turgani 2,1 KB,
          4 qavat chuqur ketgani 7,6 KB, 100 qavatlisi 64 KB (har qavatda 512 baytlik massiv). Sig'masa, Go kattaroq stek ochib, eskisini ko'chiradi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: 8 bayt, 1 megabayt (namunaviy)">
          <p>
            Do'kon hamkorlardan buyurtma qabul qiladi. Takroriy so'rovni bilish uchun har so'rovning <strong>8 baytli raqami</strong> xotirada saqlanadi. Hisob oddiy: 100 000 ta raqam — 1 MB
            ham emas. Konteyner esa 512 MB chegaraga bir necha soatda yetadi va 137 bilan o'ladi. Sabab bitta qatorda:
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[22, 29, 25]} code={`package main

import (
	"bytes"
	"fmt"
	"runtime"
)

func heapMB() int {
	var m runtime.MemStats
	runtime.GC()
	runtime.ReadMemStats(&m)
	return int(m.HeapAlloc >> 20)
}

// body — 1 MB lik so'rov, boshida 8 baytli buyurtma raqami.
func body() []byte { return append([]byte("ORD-0007"), make([]byte, 1<<20)...) }

func main() {
	var ids [][]byte
	for range 500 {
		ids = append(ids, body()[:8]) // bizga faqat 8 bayt kerak
	}
	fmt.Println("kesilgan:", heapMB(), "MB")
	runtime.KeepAlive(ids) // shu yergacha ids tirik

	ids = nil
	for range 500 {
		ids = append(ids, bytes.Clone(body()[:8]))
	}
	fmt.Println("nusxa:", heapMB(), "MB")
	runtime.KeepAlive(ids)
}`} output={`kesilgan: 504 MB
nusxa: 0 MB`} />
        <Callout type="production" title="Nima bo'ldi?">
          <p>
            Slice — bu ko'rsatkich, uzunlik va sig'im. <code>body[:8]</code> yangi 8 bayt emas, <strong>o'sha 1 MB ga qaragan darcha</strong>. Darcha tirik ekan, butun bino turadi.{" "}
            <code>bytes.Clone</code> kerakli 8 baytni alohida oladi (matn uchun <code>strings.Clone</code>).
          </p>
          <ul>
            <li><strong>Topish:</strong> <code>pprof</code> heap profili. "Kim ushlab turibdi" emas, "<strong>kim ajratgan</strong>" ni ko'rsatadi: body o'qiydigan qator birinchi turgan edi.</li>
            <li><strong>Himoya:</strong> eslab qolinadigan raqamlarga muddat va son chegarasi, aks holda nusxa ham bir kun to'ladi.</li>
            <li><strong>Kuzatuv:</strong> xotira grafigi arra tishidek bo'lsa, sog'lom. Zinapoyadek faqat ko'tarilsa, nimadir ushlanib qolyapti.</li>
          </ul>
        </Callout>
        <p>Bu faqat Go muammosi emas. Node ham matnni kesganda ko'pincha nusxa olmaydi:</p>
        <CodeBlock lang="js" title="ids.mjs (node --expose-gc)" highlight={[5, 9]} code={`const mb = () => { globalThis.gc(); return Math.round(process.memoryUsage().heapUsed / 2 ** 20); };
const body = (i) => JSON.stringify({ id: \`ORD-\${String(i).padStart(12, "0")}\`, note: "x".repeat(2 ** 20) });

let ids = [];
for (let i = 0; i < 300; i++) ids.push(body(i).slice(7, 23));
console.log("slice:", mb(), "MB", ids[7]);

ids = [];
for (let i = 0; i < 300; i++) ids.push(Buffer.from(body(i).slice(7, 23)).toString());
console.log("nusxa:", mb(), "MB", ids[7]);`} />
        <CodeBlock lang="text" title="natija, 300 ta so'rov" code={`slice: 304 MB ORD-000000000007
nusxa: 5 MB ORD-000000000007`} />
        <UseCases
          items={[
            { icon: "📤", title: "Katta eksport", body: "Hamma qatorni yig'ib emas, bittalab yozing. Xotira qatorlar soniga bog'liq bo'lmaydi." },
            { icon: "🧵", title: "Ko'p ulanish", body: "100 000 WebSocket'da har biriga 4 KB bufer — 400 MB. Shu hisobni oldindan qiling." },
            { icon: "🗂️", title: "Xotiradagi kesh", body: "Chegarasiz kesh — sekin oqish. Son yoki hajm bo'yicha chegara qo'ying." },
            { icon: "🖼️", title: "Rasm ishlash", body: "24 megapikselli rasm diskda 5 MB, ochilganda 96 MB: har nuqtaga 4 bayt. Bir vaqtdagi ishlar sonini cheklang." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: jarayon xotirasi">
        <Callout type="senior" title="Heap bo'shadi, konteyner esa yo'q">
          <p>
            300 MB ajratib, bo'shatdik. Go: "heap — 0 MB". Linux: "jarayon — 303 MB". Ikkalasi ham rost: bo'shagan joyni Go darrov qaytarmaydi, tez orada yana kerak bo'lishi mumkin. Bizning
            sinovda 9 soniyadan keyin ham o'zgarish yo'q edi, qaytarish fonda, asta-sekin bo'ladi.
          </p>
          <p>
            Shuning uchun ikkita raqamni ajrating: <strong>heap</strong> — dastur ishlatayotgani, <strong>RSS</strong> — operatsion tizim bergani. Konteyner chegarasi ikkinchisiga qaraydi.
          </p>
        </Callout>
        <Callout type="senior" title="137 qayerdan keladi?">
          <p>
            64 MB chegarali konteynerda xotirani 10 MB dan band qilib bordik. "60 MB band" dan keyin jimlik: xabar ham, panic ham, <code>defer</code> ham yo'q. Yadro <code>SIGKILL</code>{" "}
            yuborgan (128 + 9 = 137), uni ushlab bo'lmaydi. <code>docker inspect</code> da <code>OOMKilled: true</code> turadi.
          </p>
          <p>
            Demak OOM'ni dastur logidan emas, <strong>tashqaridan</strong> qidirasiz: konteyner holati, Kubernetes hodisalari, <code>dmesg</code>.
          </p>
        </Callout>
        <Callout type="senior" title="Go — ko'rinish doirasi emas, oxirgi ishlatish">
          <p>
            Yuqoridagi o'lchovni birinchi yozganimizda natija 0 MB chiqdi. Sababi: <code>ids</code> dan keyin foydalanilmagan, kompilyator buni ko'rgan va GC uni funksiya tugamasdan
            tozalagan. <code>runtime.KeepAlive</code> "shu yergacha kerak" deydi. Oddiy kodda u kerak emas, xotirani o'lchaganda va C kutubxonalari bilan ishlaganda kerak.
          </p>
        </Callout>
        <Callout type="senior" title="Inlining manzarani o'zgartiradi">
          <p>
            Kompilyator kichik funksiyani chaqirilgan joyiga ko'chirsa, "yuqoriga qaytgan" ko'rsatkich endi yuqoriga chiqmagan bo'ladi va heap kerak bo'lmaydi. Shuning uchun{" "}
            <code>NewOrder()</code> kabi konstruktordan qo'rqmang. Taxmin emas, <code>-gcflags=-m</code> va <code>-benchmem</code> hal qiladi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qiymatmi yoki ko'rsatkich?">
        <Compare
          head={["Vaziyat", "Tanlov", "Sababi"]}
          rows={[
            ["Kichik, o'zgarmas struct (4–5 maydongacha)", "Qiymat", "Nusxa arzon, heap kerak emas"],
            ["Metod obyektni o'zgartiradi", "Ko'rsatkich", "Nusxadagi o'zgarish yo'qoladi"],
            ["Ichida qulf yoki ulanish bor", "Ko'rsatkich", "Nusxa olish xato bo'ladi"],
            ["Katta struct ko'p joyga uzatiladi", "Ko'rsatkich", "Har safar yuzlab bayt ko'chirilmaydi"],
            ["Million elementli ro'yxat", "[]Order", "Yonma-yon turadi, ajratish bitta"],
            ["\"Yo'q\" degan holat kerak", "Ko'rsatkich yoki (T, bool)", "nil bilan aytiladi"],
          ]}
        />
        <p>
          Ko'p uchraydigan fikr: "ko'rsatkich tezroq, chunki nusxa olinmaydi". Yuqoridagi grafikka qarang: 64 baytni stekda tayyorlash 2 ns, heap'da 32 ns. Kichik qiymat uchun ko'rsatkich
          qaytarish ko'pincha <strong>sekinroq</strong>.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: bosqichma-bosqich o'sish"
          goodLabel="Yaxshi: hajmi ma'lum"
          bad={<CodeBlock lang="go" code={`
            var ids []int64
            for _, o := range orders {
              ids = append(ids, o.ID)
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            ids := make([]int64, 0, len(orders))
            for _, o := range orders {
              ids = append(ids, o.ID)
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: butun faylni xotiraga"
          goodLabel="Yaxshi: oqim, chegarasi bilan"
          bad={<CodeBlock lang="go" code={`
            // 2 GB fayl kelsa-chi?
            data, err := io.ReadAll(r.Body)
            save(data)
          `} />}
          good={<CodeBlock lang="go" code={`
            body := http.MaxBytesReader(w, r.Body, 10<<20)
            _, err := io.Copy(file, body)
            // 32 KB bufer yetadi
          `} />}
        />
        <ul>
          <li>Avval o'lchang: <code>-benchmem</code>, <code>pprof</code>. Ajratishlarni ko'zga qarab kamaytirish kodni buzadi, tezlik esa o'zgarmaydi.</li>
          <li>Uzoq yashaydigan joyga (map, kesh, global) katta narsaning bo'lagini qo'ysangiz, nusxasini qo'ying.</li>
          <li>Xotiradagi har qanday to'plamga savol: "u qachon <strong>kichrayadi</strong>?"</li>
          <li>Konteyner chegarasini o'lchov bilan qo'ying: eng yuqori yuklamadagi RSS va ustiga zaxira.</li>
          <li>C va C++ da testlarni <code>-fsanitize=address</code> bilan ishlating.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Bo'shatilgan map kichraymaydi">
          <p>Million savat o'chirildi, xotira esa o'zgarmadi:</p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[24, 30]} code={`package main

import (
	"fmt"
	"math"
	"runtime"
)

func heapMB() int {
	var m runtime.MemStats
	runtime.GC()
	runtime.ReadMemStats(&m)
	return int(math.Round(float64(m.HeapAlloc) / (1 << 20)))
}

func main() {
	carts := map[int][8]int{}
	for i := range 1_000_000 {
		carts[i] = [8]int{i}
	}
	fmt.Println("to'la:", len(carts), "ta,", heapMB(), "MB")

	for i := range 1_000_000 {
		delete(carts, i)
	}
	fmt.Println("bo'shatildi:", len(carts), "ta,", heapMB(), "MB")

	runtime.KeepAlive(carts)

	carts = map[int][8]int{}
	fmt.Println("yangi map:", len(carts), "ta,", heapMB(), "MB")
	runtime.KeepAlive(carts)
}`} output={`to'la: 1000000 ta, 160 MB
bo'shatildi: 0 ta, 160 MB
yangi map: 0 ta, 0 MB`} />
        <p>
          <code>delete</code> katakni bo'shatadi, lekin jadvalning o'zi qoladi. Bir marta cho'qqiga chiqqan map shu hajmda qolaveradi. <strong>Yechim:</strong> vaqti-vaqti bilan tiriklarini
          yangi map'ga ko'chiring yoki katta qiymatlarni ko'rsatkich qilib saqlang: shunda hech bo'lmasa ular bo'shaydi.
        </p>
        <Callout type="warning" title="Hamma joyga * qo'yish">
          <p>
            "Tezroq bo'lsin" deb har struct ko'rsatkich bilan uzatiladi. Natija: ko'proq heap, ko'proq GC ishi va <code>nil</code> xavfi. <strong>Yechim:</strong> sukut bo'yicha qiymat.
            Ko'rsatkichga sabab kerak: o'zgartirish, qulf, katta hajm.
          </p>
        </Callout>
        <Callout type="warning" title="Hisobot uchun hamma narsani yig'ish">
          <p>
            <code>SELECT * FROM orders</code> natijasi slice'ga yig'iladi, keyin CSV yoziladi. Testda 100 qator, production'da 5 million. <strong>Yechim:</strong> <code>rows.Next()</code>{" "}
            ichida bittalab yozing.
          </p>
        </Callout>
        <Callout type="warning" title="Cheksiz parallel ish">
          <p>
            Har so'rovga 50 MB lik ish va goroutine. Bittasi yaxshi, 20 tasi birga kelsa, 1 GB. <strong>Yechim:</strong> bir vaqtdagi ishlar sonini cheklang (<Link href="/learn/1-7">1.7 dars</Link>)
            va chegarani xotiradan hisoblang.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Stack va heap farqi nima?", a: <p>Stack funksiya freymlari uchun: joy ko'rsatkichni siljitish bilan ajratiladi va funksiya tugashi bilan bo'shaydi. Heap freymdan uzoq yashaydigan yoki hajmi katta va noma'lum qiymatlar uchun: joy topish kerak, bo'shatishni esa dasturchi, kompilyator yoki GC bajaradi. Xotiraning o'zi bir xil, farqi boshqarishda.</p> },
            { q: "Go'da o'zgaruvchi qayerga joylashini nima hal qiladi?", a: <p>Kompilyatorning escape analysis'i. Qiymat funksiyadan uzoqroq yashashi mumkin bo'lsa, juda katta bo'lsa yoki taqdiri noma'lum bo'lsa (interface, closure, goroutine), heap'ga boradi. new yoki & ning o'zi hal qilmaydi. Javobni -gcflags=-m ko'rsatadi.</p> },
            { q: "GC'li tilda xotira oqishi bo'ladimi?", a: <p>Bo'ladi, faqat boshqacha: xotira yo'qolmaydi, keraksiz narsaga havola qolib ketadi. Misollar: chegarasiz kesh yoki map, katta massivning kichik bo'lagi, olib tashlanmagan listener, to'xtamagan goroutine. GC uchun ularning hammasi "kerak".</p> },
            { q: "Konteyner 137 bilan tugadi. Nima qilasiz?", a: <p>OOMKilled ekanini tekshiraman: SIGKILL bo'lgani uchun ilova logida iz qolmaydi. Keyin RSS grafigi shakliga qarayman: zinapoya bo'lsa oqish, keskin sakrash bo'lsa bitta katta so'rov. Heap profilini oraliq bilan ikki marta olib, farqini solishtiraman. Chegarani oshirish — vaqtinchalik chora.</p> },
            { q: "Heap 50 MB, RSS 300 MB. Bu oqishmi?", a: <p>Shart emas. Runtime bo'shagan sahifalarni tizimga darrov qaytarmaydi, stack'lar, kod va cgo ham RSS'ga kiradi. Heap barqaror bo'lsa, RSS cho'qqidan keyin sekin tushadi yoki shu darajada qoladi. Heap'ning o'zi o'sib borsa, oqish deb qarayman.</p> },
            { q: "Ajratishlarni qanday kamaytirasiz?", a: <p>Avval profil bilan issiq joyni topaman. Keyin: slice va map hajmini oldindan berish, buferni qayta ishlatish (append uslubi, sync.Pool), kichik struct'ni qiymat qilib uzatish, siklda Sprintf va matn yig'ishdan qochish. Har qadamdan keyin -benchmem bilan solishtiraman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Go: funksiya ichida o := Order{…}, keyin read(&o) chaqirildi, read manzilni saqlamaydi. o qayerda?", options: ["Heap, chunki & bor", "Stack"], answer: 1, explain: "Manzil pastga berildi va hech qayerda qolmadi. Freym read tugaguncha ochiq." },
            { q: "1 MB lik body'dan ids = append(ids, body[:8]) qilindi. Har raqam uchun qancha xotira ushlab turiladi?", options: ["8 bayt", "24 bayt", "1 MB dan ortiq"], answer: 2, explain: "Slice o'sha massivga qaraydi. Massiv butunligicha tirik qoladi." },
            { q: "Konteyner exit code 137. Log'da nima bo'ladi?", options: ["panic: out of memory", "Hech narsa", "Stack trace"], answer: 1, explain: "SIGKILL ushlanmaydi. Izini konteyner holatidan qidiring." },
            { q: "100 000 element append qilinadi, hajmi oldindan ma'lum. Eng foydali o'zgarish?", options: ["make([]T, 0, n)", "Elementlarni ko'rsatkich qilish", "sync.Pool"], answer: 0, explain: "28 ta ajratish o'rniga bitta, o'lchovda 5 barobar tez." },
            { q: "Million elementli map'dan hammasi delete qilindi. Xotira?", options: ["Darrov bo'shaydi", "Jadval hajmi saqlanib qoladi"], answer: 1, explain: "O'lchovda 160 MB joyida qoldi. Yangi map kerak." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Bir xil ikki funksiya"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[15, 19]} code={`package main

import (
	"fmt"
	"testing"

	"shop/find"
)

func main() {
	orders := make([]find.Order, 1000)
	for i := range orders {
		orders[i] = find.Order{ID: i, Total: 60_000}
	}
	a := testing.AllocsPerRun(100, func() { find.A(orders, 999) })
	b := testing.AllocsPerRun(100, func() { find.B(orders, 999) })
	fmt.Println("ajratishlar: A =", a, "B =", b)

	find.A(orders, 7).Total = 1
	find.B(orders, 8).Total = 1
	fmt.Println("ro'yxat o'zgardimi: A:", orders[7].Total == 1, "B:", orders[8].Total == 1)
}`} output={`ajratishlar: A = 0 B = 1000
ro'yxat o'zgardimi: A: true B: false`} />
              <p>
                <code>B</code> da <code>o</code> — elementning <strong>nusxasi</strong> va uning manzili tashqariga chiqishi mumkin. Go 1.22 dan beri sikl o'zgaruvchisi har aylanishda yangi,
                shuning uchun har aylanishda yangi heap obyekti: 1000 ta. Ustiga xato ham bor: qaytgan ko'rsatkich nusxani o'zgartiradi, ro'yxatni emas.
              </p>
              <p><code>A</code> esa mavjud elementning manzilini beradi, hech narsa ajratmaydi.</p>
            </>
          }
        >
          <p>
            Ikkala funksiya ham buyurtmani topib, ko'rsatkich qaytaradi. 1000 ta elementdan oxirgisini qidirsak, har biri nechta ajratish qiladi? Yana bir farqi bor, u undan ham muhim. Toping.
          </p>
          <CodeBlock lang="go" title="find.go" highlight={[9]} code={`package find

type Order struct{ ID, Total int }

// A: ro'yxatdagi elementning o'ziga ko'rsatkich.
func A(orders []Order, id int) *Order {
	for i := range orders {
		if orders[i].ID == id {
			return &orders[i]
		}
	}
	return nil
}

// B: sikl o'zgaruvchisiga ko'rsatkich.
func B(orders []Order, id int) *Order {
	for _, o := range orders {
		if o.ID == id {
			return &o
		}
	}
	return nil
}`} />
        </Exercise>
        <Exercise
          title="2. Oxirgi uch qator"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[27, 35, 41]} code={`package main

import (
	"fmt"
	"iter"
	"runtime"
	"strings"
)

// lines — 200 000 qatorli log oqimi, bittalab beradi.
func lines() iter.Seq[string] {
	return func(yield func(string) bool) {
		for i := range 200_000 {
			if !yield(fmt.Sprintf("%06d %s", i, strings.Repeat("x", 500))) {
				return
			}
		}
	}
}

// lastSlow hammasini yig'ib, oxirini kesadi.
func lastSlow(seq iter.Seq[string], n int) []string {
	var all []string
	for l := range seq {
		all = append(all, l)
	}
	return all[len(all)-n:]
}

// last faqat n ta joy ishlatadi: yangi qator eng eskisining o'rniga yoziladi.
func last(seq iter.Seq[string], n int) []string {
	ring := make([]string, n)
	count := 0
	for l := range seq {
		ring[count%n] = l
		count++
	}
	if count < n {
		return ring[:count]
	}
	return append(ring[count%n:], ring[:count%n]...)
}

func report(name string, got []string) {
	var m runtime.MemStats
	runtime.GC()
	runtime.ReadMemStats(&m)
	fmt.Printf("%s: %s…%s, ushlab turibdi: %d MB\\n", name, got[0][:6], got[2][:6], m.HeapAlloc>>20)
	runtime.KeepAlive(got)
}

func main() {
	report("lastSlow", lastSlow(lines(), 3))
	report("last", last(lines(), 3))
}`} output={`lastSlow: 199997…199999, ushlab turibdi: 101 MB
last: 199997…199999, ushlab turibdi: 0 MB`} />
              <p>
                <code>lastSlow</code> uchta qator qaytardi, lekin 200 000 qatorning hammasi tirik: qaytgan slice o'sha katta massivga qarab turibdi. Halqali buferda esa har qanday uzunlikdagi
                log uchun uchta joy yetadi.
              </p>
            </>
          }
        >
          <p>
            Log oqimi (<code>iter.Seq[string]</code>) dan oxirgi <code>n</code> ta qatorni qaytaring. Birinchi keladigan yechim — hammasini yig'ib, oxirini kesish. Uning xotirasini o'lchang,
            keyin faqat <code>n</code> ta joy ishlatadigan variantini yozing.
          </p>
        </Exercise>
        <Exercise
          title="3. Aralashib ketgan cheklar"
          level="qiyin"
          solution={
            <>
              <p>
                <code>buf.Bytes()</code> nusxa emas, buferning ichiga qaragan slice. <code>defer</code> buferni pool'ga qaytardi, ikkinchi chaqiruv <strong>o'sha buferni</strong> olib, ustidan
                yozdi. Birinchi chek egasi begona chekni ko'rdi.
              </p>
              <CodeBlock lang="go" title="main.go" highlight={[16]} code={`package main

import (
	"bytes"
	"fmt"
	"sync"
)

var pool = sync.Pool{New: func() any { return new(bytes.Buffer) }}

func receipt(id, total int) []byte {
	buf := pool.Get().(*bytes.Buffer)
	defer pool.Put(buf)
	buf.Reset()
	fmt.Fprintf(buf, "buyurtma %d: %d", id, total)
	return bytes.Clone(buf.Bytes()) // javob endi mustaqil
}

func main() {
	first := receipt(7, 420_000)
	second := receipt(8, 999_999)
	fmt.Printf("%s\\n%s\\n", first, second)
}`} output={`buyurtma 7: 420000
buyurtma 8: 999999`} />
              <p>
                Nusxa olsak, pool'ning foydasi kamayadi: baribir bitta ajratish bor. Yana yaxshisi — natijani qaytarmay, to'g'ri <code>io.Writer</code> ga yozish va shundan keyin{" "}
                <code>Put</code> qilish. Qoida: <strong>pool'ga qaytarilgan narsaga hech kim qarab turmasin</strong>. Bu C'dagi "bo'shatilganini o'qish" xatosining GC'li tildagi ko'rinishi.
              </p>
            </>
          }
        >
          <p>
            <code>sync.Pool</code> — ishlatib bo'lingan buferlarni qayta berib turadigan joy. Quyidagi kod sinovda ishladi, production'da esa xaridorlar bir-birining chekini ko'ra boshladi.
            Nega? Tuzating.
          </p>
          <CodeBlock lang="go" title="main.go" highlight={[13, 16]} code={`package main

import (
	"bytes"
	"fmt"
	"sync"
)

var pool = sync.Pool{New: func() any { return new(bytes.Buffer) }}

func receipt(id, total int) []byte {
	buf := pool.Get().(*bytes.Buffer)
	defer pool.Put(buf)
	buf.Reset()
	fmt.Fprintf(buf, "buyurtma %d: %d", id, total)
	return buf.Bytes() // buferning o'zi, nusxasi emas
}

func main() {
	first := receipt(7, 420_000)
	second := receipt(8, 999_999)
	fmt.Printf("%s\\n%s\\n", first, second)
}`} output={`buyurtma 8: 999999
buyurtma 8: 999999`} />
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Stack freym bilan yopiladi, heap'dagi narsa esa kerak bo'lguncha turadi va tozalashni talab qiladi.",
            "Go'da joyni kompilyator tanlaydi: qiymat funksiyadan uzoqroq yashashi mumkinmi?",
            "Ko'rsatkichni pastga berish odatda bepul, yuqoriga qaytarish odatda heap.",
            "Kichik struct'ni qiymat qilib uzating, slice va map hajmini oldindan bering.",
            "Slice — darcha: kichik bo'lak butun massivni ushlab turadi. Uzoq saqlansa, nusxa oling.",
            "GC oqishdan to'liq qutqarmaydi: chegarasiz kesh, kichraymaydigan map, unutilgan havola.",
            "137 — yadro o'ldirgan. RSS va heap boshqa-boshqa raqamlar.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-15">2.15 Garbage collection</Link>.</p>
      </Section>
    </>
  );
}
