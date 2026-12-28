import Link from "next/link";
import {
  BarChart,
  Callout,
  CodeBlock,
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
import { LanguagePicker } from "@/components/viz/1-19-language-picker";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.19",
  summary: "Loyihaga til qanday tanlanadi: to'siqlar, vaznli mezonlar, o'lchov va egalik narxi. O'nta tilning raqamlari bitta joyda va nega ko'pincha jamoa tezlikdan muhimroq.",
  level: "o'rta",
  minutes: 35,
  prerequisites: ["1-8", "1-9"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Yangi loyiha. Bir dasturchi "Rust eng tezi" deydi, ikkinchisi "hamma Go'ga o'tyapti", uchinchisi o'zi yoqtirgan tilni himoya qiladi. Bir soatdan keyin eng <strong>baland</strong>{" "}
          gapirgan yutadi. Natijasi bilan esa jamoa besh-o'n yil yashaydi.
        </p>
        <p>
          Oldingi o'n darsda har tilni alohida ko'rdik. Endi savolni teskari qo'yamiz: "qaysi til zo'r?" emas, <strong>"bizning vaziyatga qaysi biri mos va buni qanday isbotlaymiz?"</strong>
        </p>
        <Callout type="info">
          <p>Darsdan keyin qo'lingizda uch qadamli usul bo'ladi: to'siqlar, vaznli jadval, kichik sinov. U framework yoki baza tanlashda ham ishlaydi.</p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: mashina tanlash">
        <Callout type="analogy">
          <p>
            "Eng yaxshi mashina qaysi?" degan savolga javob yo'q. Beshta bolali oilaga sport mashina yaramaydi, qancha tez bo'lsa ham. Yuk tashuvchi esa o'rindiq charmini so'ramaydi.
            Yana savollar bor: shahringizda ustasi bormi, ehtiyot qismi topiladimi, kim haydaydi?
          </p>
          <p>
            Sig'im — <strong>to'siq</strong> (sig'masa, gap tamom). Tezlik va qulaylik — <strong>mezon</strong>. Usta va ehtiyot qism — ekotizim. Haydovchi — jamoangiz. Sotib olish narxi
            esa yillik xarajatning faqat boshi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Uch qadamli usul">
        <h3>1. To'siqlar: "ha" yoki "yo'q"</h3>
        <p>
          Avval muhokamasiz shartlar. Kerakli kutubxona yoki SDK bormi? Kod qayerda ishlaydi (masalan, faqat PHP bor hosting)? Xavfsizlik talabi yoki muddat ruxsat beradimi? Bitta
          to'siqdan o'tmagan til ro'yxatdan <strong>chiqadi</strong>, balli qancha bo'lishidan qat'i nazar.
        </p>
        <h3>2. Mezonlar: har birining vazni bor</h3>
        <Compare
          head={["Mezon", "Beriladigan savol"]}
          rows={[
            ["Jamoa", "Kim yozadi va kechasi soat 3 da kim tuzatadi?"],
            ["Ekotizim", "Baza, to'lov, monitoring uchun yetuk kutubxona bormi?"],
            ["Yuklama turi", "Vaqt kutishga ketadimi yoki hisobga?"],
            ["Yollash", "Bir yilda shu tilda ikki odam topa olamizmi?"],
            ["Ishlatish narxi", "Xotira, start, serverlar soni qancha?"],
            ["Umri", "Eski kod yangi versiyada ishlaydimi, kim qo'llab-quvvatlaydi?"],
          ]}
        />
        <h3>3. Kichik sinov</h3>
        <p>
          Jadvaldagi eng yaqin ikki nomzodda bir-ikki kunlik namuna (<strong>PoC</strong>) yozing. Eng <strong>xavfli</strong> joyni oling: to'lov SDK'si, og'ir hisobot, 10 000 ulanish.
          Oddiy "Hello World" hech narsani isbotlamaydi.
        </p>
        <p>
          Qaror <Link href="/learn/1-8">ADR</Link> da yoziladi: nima tanlandi, nima rad etildi va qaysi holatda qayta ko'ramiz.
        </p>
      </Section>

      <Section id="vizual" title="Vaznlar o'zgarsa, g'olib ham o'zgaradi">
        <FlowDiagram
          title="Qaror yo'li"
          height={300}
          interval={2500}
          nodes={[
            { id: "a", label: "10 ta til", icon: "📚", x: 12, y: 28 },
            { id: "b", label: "To'siqlar", icon: "🚧", x: 46, y: 28 },
            { id: "c", label: "Vaznli jadval", icon: "⚖️", x: 82, y: 28 },
            { id: "d", label: "Kichik sinov", icon: "🧪", x: 82, y: 80 },
            { id: "e", label: "ADR", icon: "📝", x: 46, y: 80 },
          ]}
          steps={[
            { from: "a", to: "b", label: "hammasi", note: "Boshida hech kimni sevimliligi uchun qoldirmaymiz yoki chiqarmaymiz." },
            { from: "b", to: "c", label: "3–4 ta", note: "SDK'si yo'q, muddatga sig'maydigan tillar shu yerda tushib qoladi." },
            { from: "c", to: "d", label: "2 ta", note: "Vaznlar balldan oldin kelishiladi. Aks holda ular sevimli tilga moslab qo'yiladi." },
            { from: "d", to: "e", label: "1 ta", note: "Eng xavfli qism haqiqatda yozib ko'riladi va o'lchanadi." },
          ]}
        />
        <p>
          Endi sinab ko'ring. Ballar darslardagi o'lchovlarga tayangan, lekin baribir <strong>bizning bahomiz</strong>: o'z jadvalingizda ularni o'zingiz qo'ying. Avval jamoasiz natijani,
          keyin tajriba qo'shilganini solishtiring.
        </p>
        <LanguagePicker />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Tezlik farqi haqiqatda qayerda ko'rinadi?</h3>
        <p>
          Bir xil ish: 100 ta mahsulotni JSON qilib qaytarish. Uch tilda yozdik, har biriga bitta yadro. <code>ms</code> — bazani kutish o'rnida:
        </p>
        <CodeBlock lang="python" title="app.py (Go va Node nusxasi ham shu ishni qiladi)" code={`
          @app.get("/list")
          async def l(ms: int = 0) -> list[P]:
              if ms:
                  await asyncio.sleep(ms / 1000)
              return [P(id=f"kb-{i}", name=f"Klaviatura {i}", price=350000 + i) for i in range(100)]
        `} highlight={[4]} />
        <Compare
          head={["Bitta so'rov, mediana", "Go", "Node.js", "Python"]}
          rows={[
            ["Faqat til ishi", "0,04 ms", "0,05 ms", "0,28 ms"],
            ["20 ms kutish bilan", "20,4 ms", "20,5 ms", "20,9 ms"],
          ]}
        />
        <p>
          Birinchi qatorda Python <strong>7 barobar</strong> sekin. Ikkinchisida farq <strong>2–3 foiz</strong>, foydalanuvchi uni sezmaydi. Odatdagi API ikkinchi qatorda yashaydi.
        </p>

        <h3>2. Bitta indeks va o'nta til</h3>
        <CodeBlock lang="sql" title="PostgreSQL 17, 1 million buyurtma" code={`
          SELECT * FROM orders WHERE customer_id = 77;   -- indekssiz

          CREATE INDEX ON orders (customer_id);
          SELECT * FROM orders WHERE customer_id = 77;   -- indeks bilan
        `} output={`indekssiz:     25 ms
indeks bilan:  0,08 ms`} highlight={[3]} />
        <p>
          300 barobar farq bitta qator bilan. Tilni almashtirish oylar oladi, indeks (bazadagi qidiruv ko'rsatkichi) esa soniyalar. "Til sekin" degan gapdan oldin so'rovlarga qarang.
        </p>

        <h3>3. Qaror jadvali: kod bilan</h3>
        <p>
          Jadvalni Excel'da ham qilsa bo'ladi. Muhimi oxirgi funksiya: u vaznni ikki barobar oshirib, <strong>qaror mustahkammi</strong> yoki tasodifmi, shuni tekshiradi.
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[28, 33, 44, 49]} code={`package main

import (
	"cmp"
	"fmt"
	"maps"
	"slices"
)

type Option struct {
	Name   string
	Blocks string         // to'siq: bo'lsa, ball hisoblanmaydi
	Score  map[string]int // 1 — yomon, 5 — a'lo
}

type Result struct {
	Name  string
	Total float64
}

func rank(options []Option, weights map[string]int) []Result {
	sum := 0
	for _, w := range weights {
		sum += w
	}
	var out []Result
	for _, o := range options {
		if o.Blocks != "" {
			continue
		}
		points := 0
		for name, w := range weights {
			points += w * o.Score[name]
		}
		out = append(out, Result{o.Name, float64(points) / float64(sum)})
	}
	slices.SortFunc(out, func(a, b Result) int {
		return cmp.Or(cmp.Compare(b.Total, a.Total), cmp.Compare(a.Name, b.Name))
	})
	return out
}

// flips — vazni ikki barobar o'zgarsa, g'olib almashadigan mezonlar.
func flips(options []Option, weights map[string]int) []string {
	winner := rank(options, weights)[0].Name
	var out []string
	for _, name := range slices.Sorted(maps.Keys(weights)) {
		w := maps.Clone(weights)
		w[name] *= 2
		if now := rank(options, w)[0].Name; now != winner {
			out = append(out, fmt.Sprintf("%s ×2 → %s", name, now))
		}
	}
	return out
}

func main() {
	weights := map[string]int{"jamoa": 5, "ekotizim": 3, "kechikish": 2, "xotira": 1}
	options := []Option{
		{Name: "Go", Score: map[string]int{"jamoa": 3, "ekotizim": 4, "kechikish": 5, "xotira": 5}},
		{Name: "Node.js", Score: map[string]int{"jamoa": 5, "ekotizim": 5, "kechikish": 3, "xotira": 3}},
		{Name: "Elixir", Score: map[string]int{"jamoa": 1, "ekotizim": 3, "kechikish": 5, "xotira": 2}},
		{Name: "Rust", Blocks: "muddat 6 hafta, jamoada hech kim bilmaydi"},
	}

	for _, o := range options {
		if o.Blocks != "" {
			fmt.Printf("%s chiqdi: %s\\n", o.Name, o.Blocks)
		}
	}
	for _, r := range rank(options, weights) {
		fmt.Printf("%-8s %.2f\\n", r.Name, r.Total)
	}
	fmt.Println("g'olib almashadi:", flips(options, weights))

	weights["jamoa"] = 2 // jamoa noldan yig'iladi deb faraz qilsak
	weights["kechikish"] = 4
	fmt.Println("yangi vaznlar:", rank(options, weights)[0].Name)
	fmt.Println("g'olib almashadi:", flips(options, weights))
}`} output={`Rust chiqdi: muddat 6 hafta, jamoada hech kim bilmaydi
Node.js  4.45
Go       3.82
Elixir   2.36
g'olib almashadi: []
yangi vaznlar: Go
g'olib almashadi: [jamoa ×2 → Node.js]`} />
        <p>
          Birinchi vaziyatda Node.js har qanday vaznda birinchi: bahslashish shart emas. Ikkinchisida Go yutdi, lekin jamoa muhimroq desak, natija almashadi. Demak, muhokamani butun
          jadvalga emas, <strong>shu bitta savolga</strong> qaratish kerak.
        </p>
      </Section>

      <Section id="raqamlar" title="O'nta til bitta jadvalda">
        <h3>Kichik servisning xotirasi</h3>
        <BarChart
          title="Mahsulot servisi, xotira"
          source="1.9–1.18 darslardagi o'z o'lchovlarimiz, Linux, i5-12400, process RSS. Taqqoslash teng emas: Go, Rust va Node'da yengil, Java, Ruby va Elixir'da to'liq framework. C# — JIT; Native AOT bilan 25 MB. PHP'ning hisobi boshqa usulda (4 worker'li konteyner 31 MB), shuning uchun kiritilmadi."
          unit="MB"
          data={[
            { label: "Rust (axum)", value: 4.3 },
            { label: "Go (net/http)", value: 8.6 },
            { label: "Python (FastAPI)", value: 58 },
            { label: "C# (ASP.NET)", value: 72 },
            { label: "Node.js (Fastify)", value: 90 },
            { label: "Ruby (Rails)", value: 98 },
            { label: "Kotlin (Ktor)", value: 138 },
            { label: "Elixir (Phoenix)", value: 164 },
            { label: "Java (Spring)", value: 205 },
          ]}
        />
        <h3>Start va sof hisob</h3>
        <Compare
          head={["Til", "Start", "5 mln qator yig'indisi"]}
          rows={[
            ["Rust", "~0,01 s", "3,3 ms"],
            ["Go", "~0,01 s", "3,5 ms"],
            ["Node.js", "0,13 s", "7,3 ms"],
            ["PHP (JIT bilan)", "har so'rovda", "9,5 ms"],
            ["C#", "0,12 s (AOT 0,03 s)", "3,5 ms"],
            ["Elixir", "0,6 s", "22 ms"],
            ["Ruby (YJIT bilan)", "1,1 s", "104 ms"],
            ["Python (sikl / NumPy)", "0,67 s", "164 / 9,6 ms"],
            ["Kotlin", "0,24 s", "Java bilan bir JVM"],
            ["Java", "0,93 s (AOT cache 0,40 s)", "3,6 ms (qizigach)"],
          ]}
        />
        <p>
          Python qatoriga qarang: sikl eng sekin, NumPy bilan esa Node darajasida. <strong>Kutubxona tildan muhim</strong> bo'lishi mumkin. SHA-256 ishida ham o'lchangan tillar bitta oqimda
          519–672 ms oralig'ida chiqdi.
        </p>
        <h3>Yuklama katta bo'lsa-chi?</h3>
        <BarChart
          title="Bitta yadro soniyasiga nechta so'rov bajaradi"
          source="O'z o'lchovimiz: 100 ta mahsulotli JSON, kutishsiz, 32 ta parallel client, server bitta yadroda, i5-12400; 3 marta o'lchov medianasi. Go 1.26 net/http, Node 24 + Fastify, Python 3.14 + FastAPI (uvloop'siz)."
          unit="so'rov/s"
          data={[{ label: "Go", value: 33094 }, { label: "Node.js", value: 28772 }, { label: "Python", value: 3887 }]}
        />
        <p>
          Bu yerda farq real: sof JSON ishida Python'ga 8–9 barobar ko'p yadro kerak. Soniyasiga 50 so'rovda buning ahamiyati yo'q, 50 000 da esa bu <strong>server hisobi</strong>. Til tezligi
          odatda kechikish emas, xarajat masalasi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: 6 haftada yetkazish xizmati (namunaviy)">
          <p>
            Beshta dasturchi, hammasi TypeScript biladi, ikkitasi Go'ni o'rganyapti. Kerak: buyurtma API, to'lov, kuryer xaritasi. Kutilayotgan yuklama — soniyasiga 80 so'rov, 2000 ochiq
            ulanish.
          </p>
          <p>
            <strong>To'siq:</strong> to'lov tizimi SDK'si faqat Java, PHP va Node uchun bor. HTTP API'si ham bor, shuning uchun bu to'siq emas, <strong>qo'shimcha ish</strong> bo'lib chiqdi.
            Rust muddat sababli tushib qoldi.
          </p>
          <p>
            <strong>Sinov:</strong> Node'da 2000 WebSocket bilan bir kunlik namuna yozildi, bitta kichik server yetdi.
          </p>
          <p>
            <strong>Qaror:</strong> hammasi Node.js. ADR'da qayta ko'rish sharti ham yozildi: "ochiq ulanish 50 000 dan oshsa yoki xarita servisi server hisobining uchdan biriga yetsa, uni
            alohida Go servisiga ajratamiz". Shart <strong>raqam bilan</strong> yozilgani uchun bir yildan keyin bahs bo'lmadi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🛒", title: "Biznes tizimi", body: "Jamoa bilgan to'liq framework: Rails, Laravel, Spring, ASP.NET, NestJS." },
            { icon: "🔧", title: "Infratuzilma va CLI", body: "Bitta fayl, kam xotira: Go, ba'zan Rust." },
            { icon: "🧠", title: "Ma'lumot va ML", body: "Python. Og'ir qismi ichkarida C, C++ yoki Rust." },
            { icon: "💬", title: "Doimiy ulanishlar", body: "Elixir, Go, Node yoki virtual thread'li Java." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: ko'rinmas narxlar">
        <Callout type="senior" title="Ikkinchi til qancha turadi?">
          <p>
            Yangi til — yangi CI, asosiy image, log va trace kutubxonasi, xavfsizlik yangilanishlari, on-call bilimi. Buni <strong>har tilga</strong> to'laysiz, unda bitta servis bo'lsa ham.
            Shuning uchun ko'p kompaniya ruxsat etilgan 2–3 tilni belgilab qo'yadi. Qoida oddiy: bilgan yagona odam ketsa, servisni kim oladi?
          </p>
        </Callout>
        <Callout type="senior" title="Qaytarib bo'ladimi?">
          <p>
            Kichik servis tilini bir oyda almashtirish mumkin, unga uzoq bahs kerak emas. 300 ming qatorlik asosiy tizim tili esa deyarli abadiy: bu yerda sinovga ikki hafta sarflash arzon.
            Muhokama vaqti <strong>qarorni qaytarish narxiga</strong> mos bo'lsin.
          </p>
        </Callout>
        <Callout type="senior" title="Qayta yozish o'rniga ajratish">
          <p>
            "Hammasini yangi tilda yozamiz" loyihalari ko'pincha cho'ziladi: eski tizim ham shu payt o'zgarib boradi. Xavfsizroq yo'l — bitta qismni API ortida ajratib, trafikni bosqichma-bosqich
            o'tkazish. Bu <strong>strangler fig</strong> usuli deyiladi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Har til bir qatorda">
        <Compare
          head={["Til", "Eng kuchli joyi", "Avval o'ylab ko'ring, agar"]}
          rows={[
            [<Link key="go" href="/learn/1-9">Go</Link>, "Tarmoq servislari, oddiy deploy", "Murakkab biznes modeliga boy turlar kerak"],
            [<Link key="java" href="/learn/1-10">Java</Link>, "Katta va uzoq yashaydigan tizim", "Xotira juda cheklangan"],
            [<Link key="kotlin" href="/learn/1-11">Kotlin</Link>, "JVM ustida qisqaroq va xavfsizroq kod", "Jamoa JVM'ni bilmaydi"],
            [<Link key="cs" href="/learn/1-12">C#</Link>, "Yaxlit platforma, tez runtime", "Jamoa va vositalar butunlay boshqa dunyodan"],
            [<Link key="py" href="/learn/1-13">Python</Link>, "Ma'lumot, ML, tez yozish", "Protsessor ishi ko'p, kutubxona yo'q"],
            [<Link key="js" href="/learn/1-14">Node.js</Link>, "Frontend bilan bitta til, ko'p kutish", "So'rov ichida og'ir hisob bor"],
            [<Link key="php" href="/learn/1-15">PHP</Link>, "Sayt, do'kon, arzon hosting", "Doimiy ulanishlar kerak"],
            [<Link key="rb" href="/learn/1-16">Ruby</Link>, "Yangi mahsulotni tez chiqarish", "Hisob og'ir yoki yollash qiyin"],
            [<Link key="rs" href="/learn/1-17">Rust</Link>, "Xotira va kechikish nazorati", "Muddat qisqa, talab o'zgaruvchan"],
            [<Link key="ex" href="/learn/1-18">Elixir</Link>, "Jonli ulanishlar, tiklanish", "Tez yollash kerak"],
          ]}
        />
        <h3>Shuningdek: nimaga ishonmaslik kerak</h3>
        <Compare
          head={["Dalil", "Muammosi", "O'rniga"]}
          rows={[
            ["\"Benchmark'da birinchi\"", "Sizning ishingiz emas", "O'z eng xavfli yo'lingizni o'lchang"],
            ["\"Katta kompaniya ishlatadi\"", "Ularda yuzlab platforma muhandisi bor", "Sizga o'xshash hajmdagi jamoa tajribasi"],
            ["\"Hozir trendda\"", "Trend 3 yil, kod 10 yil yashaydi", "Relizlar va moslik tarixi"],
            ["\"Bir haftada o'rganamiz\"", "Sintaksis — ha, tuzoqlar — yo'q", "O'rganishni muddatga qo'shing"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: qaror sababsiz"
          goodLabel="Yaxshi: sabab, rad etilgani va shart"
          bad={<CodeBlock lang="text" code={`
            Qaror: Go ishlatamiz.
            Sabab: tez va zamonaviy.
          `} />}
          good={<CodeBlock lang="text" code={`
            Qaror: Node.js (TypeScript).
            Sabab: 5 kishidan 5 tasi biladi,
              2000 ulanish sinovdan o'tdi.
            Rad etildi: Go — 2 kishi, +3 hafta.
            Qayta ko'ramiz: 50 000 ulanishda.
          `} />}
        />
        <DoDont
          badLabel="Yomon: vazn balldan keyin"
          goodLabel="Yaxshi: vazn oldin, muzlatilgan"
          bad={<CodeBlock lang="text" code={`
            1. Hamma tilga ball qo'ydik
            2. Sevimlimiz 2-chi chiqdi
            3. "Tezlik muhimroq edi-ku" —
               vazn 2 dan 5 ga
          `} />}
          good={<CodeBlock lang="text" code={`
            1. Vaznlarni kelishdik va yozdik
            2. Har kim alohida ball qo'ydi
            3. Faqat katta farq chiqqan
               joylarni muhokama qildik
          `} />}
        />
        <ul>
          <li>Sukut bo'yicha — jamoa allaqachon yaxshi biladigan til. Boshqasi o'zini <strong>isbotlasin</strong>.</li>
          <li>Kompaniyada qo'llanadigan tillar ro'yxatini qisqa tuting, istisno uchun ADR so'rang.</li>
          <li>Nomzod 3–4 tadan, mezon 5–7 tadan oshmasin.</li>
          <li>Sinovga oldindan muddat qo'ying, masalan ikki kun, va kodini tashlab yuborishga tayyor turing.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Sekinlikni o'lchamasdan tilni ayblash">
          <p>
            Sahifa 2 soniya ochiladi, jamoa Python'dan Go'ga o'tadi, olti oydan keyin sahifa 1,9 soniya. Vaqt indekssiz so'rovda edi. <strong>Yechim:</strong> avval trace yoki profil, til
            ulushi ko'rinsin, keyin qaror.
          </p>
        </Callout>
        <Callout type="warning" title="Rezyume uchun tanlash">
          <p>
            Dasturchi yangi tilni o'rganmoqchi, bu yaxshi niyat. Lekin asosiy to'lov servisi mashq maydoni emas. <strong>Yechim:</strong> ichki vosita yoki kichik, qaytarib bo'ladigan servis
            bering.
          </p>
        </Callout>
        <Callout type="warning" title="Har servisga alohida til">
          <p>
            Mikroservislar bunga ruxsat beradi, lekin talab qilmaydi. 8 servis va 5 til — har yangilanish besh marta. <strong>Yechim:</strong> bitta asosiy til, bittasi maxsus ish uchun.
          </p>
        </Callout>
        <Callout type="warning" title="Noto'g'ri benchmark">
          <p>
            Debug rejimidagi Rust, qizimagan JVM, OPcache'siz PHP: uchalasini ham oldingi darslarda ko'rdik va natija bir necha barobar o'zgardi. <strong>Yechim:</strong> production sozlamasi,
            qizitish, kamida uch marta takror va yozib qo'yilgan sharoit.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Yangi servisga tilni qanday tanlaysiz?", a: <p>Avval muhokamasiz to'siqlarni tekshiraman: SDK, muhit, muddat. Keyin 5–7 mezonni vaznlab, nomzodlarni solishtiraman, jamoa tajribasi odatda eng og'iri. Eng xavfli qismni kichik namunada o'lchayman va qarorni qayta ko'rish sharti bilan ADR'ga yozaman.</p> },
            { q: "Til tezligi qachon haqiqatan muhim?", a: <p>Vaqtning ko'pi protsessorda o'tsa: kodlash, siqish, katta hisob, juda ko'p mayda so'rov. Yoki nusxalar soni ko'p bo'lib, server hisobi sezilsa. Oddiy API bazani kutadi, unda so'rov va indeks tildan ko'proq ta'sir qiladi.</p> },
            { q: "Jamoa Go'ni bilmaydi, lekin loyiha unga mos. Nima qilasiz?", a: <p>O'rganish narxini muddatga qo'shib hisoblayman va hozirgi til haqiqatan yetmasligini o'lchayman. Yetmasa, kichik, qaytarib bo'ladigan servisdan boshlayman, kamida ikki kishi o'rganadi va tajribali odam review qiladi.</p> },
            { q: "Mikroservislarda har jamoa o'z tilini tanlasinmi?", a: <p>Chegaralangan erkinlik ma'qul: qo'llab-quvvatlanadigan 2–3 til, tayyor shablon, kuzatuv va xavfsizlik vositalari bilan. Undan tashqari til uchun egasi va sababi yozilgan ADR kerak.</p> },
            { q: "Eski tizimni yangi tilga ko'chirish taklif qilindi. Nimani so'raysiz?", a: <p>Qaysi o'lchanadigan muammo hal bo'ladi, xarajat necha oyda qaytadi, eski til ichida yechish mumkinmi? Zarur bo'lsa, bittada emas, bo'laklab ko'chiraman va har qadamda natijani solishtiraman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "API javobi 60 ms: 55 ms baza, 5 ms Python kodi. Til ishi 10 barobar tezlashsa, javob qancha bo'ladi?", options: ["6 ms", "Taxminan 55,5 ms", "30 ms"], answer: 1, explain: "Faqat 5 ms qisqaradi: 55 + 0,5. Avval baza so'rovini ko'ring." },
            { q: "Kerakli SDK faqat Java'da bor va muqobili yo'q. Bu nima?", options: ["Vazni katta mezon", "To'siq", "E'tiborga olinmaydi"], answer: 1, explain: "Muqobil yo'l bo'lmasa, qolgan tillar ballidan qat'i nazar chiqadi." },
            { q: "Jadvalda Go 4,1 va Node 4,0. Bitta mezon vazni o'zgarsa, g'olib almashadi. To'g'ri xulosa?", options: ["Go aniq yutdi", "Farq ishonchsiz: o'sha mezonni muhokama qilib, sinov o'tkazamiz", "Jadval foydasiz"], answer: 1, explain: "Jadval javob emas, bahsni kerakli savolga qaratadigan asbob." },
            { q: "Sinov (PoC) uchun nimani yozish kerak?", options: ["Hello World", "Eng oson sahifani", "Eng xavfli qismni"], answer: 2, explain: "Maqsad — loyihani yiqitishi mumkin bo'lgan narsani erta bilish." },
            { q: "Beshinchi tilni qo'shishning eng ko'p unutiladigan narxi?", options: ["Kompilyator yuklab olish", "CI, kuzatuv, yangilanish va on-call bilimi", "Yangi klaviatura"], answer: 1, explain: "Bu narx har oy to'lanadi, unda bitta kichik servis bo'lsa ham." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Ko'chirish o'zini oqlaydimi?"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[7, 8, 11]} code={`package main

import "fmt"

// payback — ko'chirish xarajati necha oyda qaytadi. false — hech qachon.
func payback(hours, hourCost, savedPerMonth, extraPerMonth float64) (float64, bool) {
	net := savedPerMonth - extraPerMonth
	if net <= 0 {
		return 0, false
	}
	return hours * hourCost / net, true
}

func report(name string, months float64, ok bool) {
	if !ok {
		fmt.Printf("%s: o'zini oqlamaydi\\n", name)
		return
	}
	fmt.Printf("%s: %.1f oy\\n", name, months)
}

func main() {
	m, ok := payback(400, 20, 150, 50) // kichik servis
	report("2 serverli API", m, ok)

	m, ok = payback(400, 20, 4200, 200) // yuzlab nusxa
	report("60 serverli proxy", m, ok)

	m, ok = payback(100, 20, 80, 100) // ikkinchi tilni qo'llash narxi yutuqdan katta
	report("ichki hisobot", m, ok)
}`} output={`2 serverli API: 80.0 oy
60 serverli proxy: 2.0 oy
ichki hisobot: o'zini oqlamaydi`} />
              <p>
                Bir xil texnik yutuq, uch xil javob. Kichik servisni ko'chirish 80 oyda qaytadi, ungacha tizimning o'zi o'zgarib ketadi. Raqamlar shartli, o'z raqamlaringizni qo'ying.
              </p>
            </>
          }
        >
          <p>
            Funksiya yozing: ish soati, soat narxi, oyiga tejaladigan pul va ikkinchi tilni qo'llab turish narxi berilsa, xarajat necha oyda qaytishini aytsin. Hech qachon qaytmasa, buni{" "}
            <strong>alohida</strong> bildirsin. Sinang: 400 soat × $20 uchun oyiga $150 − $50 va $4200 − $200; 100 soat × $20 uchun $80 − $100.
          </p>
        </Exercise>
        <Exercise
          title="2. ADR yozing"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="text" title="adr/0007-hisobot-servisi-tili.md" code={`
                # 7. Hisobot servisi Python'da

                Holat: qabul qilindi

                ## Vaziyat
                Asosiy tizim PHP'da (6 kishi). Kechasi 20 mln qatordan Excel hisobot kerak.
                Hozirgi PHP skripti 40 daqiqa ishlaydi, ertalabgacha ulgurmay qolyapti.

                ## Ko'rilgan variantlar
                - PHP'da qolish: so'rovlarni bazada guruhlash. 40 dan 15 daqiqaga tushdi.
                - Python + Polars: sinovda 3 daqiqa. 2 kishi biladi.
                - Go: tez, lekin jamoada biladigan yo'q, Excel kodi ko'proq.

                ## Qaror
                Python, faqat shu servis. Asosiy tizim PHP'da qoladi.

                ## Oqibatlari
                - Ikkinchi til: CI, image va yangilanish egasi — ma'lumotlar jamoasi.
                - Servis bazadan faqat o'qiydi.

                ## Qayta ko'rish sharti
                Biladigan odam 1 taga tushsa yoki hisobot 10 daqiqadan oshsa.
              `} />
              <p>
                Raqamlar namunaviy. Diqqat qiling: birinchi variant <strong>tilni almashtirmaslik</strong>. U ro'yxatda bo'lmasa, qaror oldindan qabul qilingan bo'ladi.
              </p>
            </>
          }
        >
          <p>
            Jamoa PHP'da ishlaydi. Kechki hisobot sekin, kimdir uni boshqa tilda yozishni taklif qildi. Bir sahifalik ADR yozing: vaziyat, kamida uch variant, qaror, oqibatlar va qayta ko'rish
            sharti raqam bilan.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "\"Eng yaxshi til\" yo'q, vaziyatga mosi bor.",
            "Tartib: to'siqlar, vaznli jadval, eng xavfli joyda kichik sinov, ADR.",
            "Oddiy API'da til farqi kutish ichida yo'qoladi: 7 barobar 2–3 foizga aylandi.",
            "Til tezligi ko'p hollarda kechikish emas, server hisobi masalasi.",
            "Jamoa biladigan til — sukutdagi tanlov, boshqasi o'zini isbotlashi kerak.",
            "Har yangi til doimiy xarajat: CI, kuzatuv, yangilanish, on-call.",
            "Qayta ko'rish shartini raqam bilan yozing.",
          ]}
        />
        <p>
          Shu bilan "Backend asoslari" bo'limi tugadi. Keyingi dars: <Link href="/learn/2-1">2.1 Protsedurali paradigma</Link>.
        </p>
      </Section>
    </>
  );
}
