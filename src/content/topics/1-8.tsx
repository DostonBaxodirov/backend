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
import { ErrorBudget } from "@/components/viz/1-8-error-budget";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.8",
  summary: "Funksional talab tizim nima qilishini, nofunksional talab qanchalik yaxshi qilishini aytadi. \"Tez va ishonchli\" degan gapni o'lchanadigan raqamga aylantiramiz.",
  level: "boshlang'ich",
  minutes: 30,
  prerequisites: ["1-5", "1-6", "1-7"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konga qidiruv qo'shildi. Vazifada "nom bo'yicha topsin" deyilgan edi, topadi. Bir oydan keyin buyurtmachi norozi: "Bu
          ishlamaydi". Tekshirsangiz, to'g'ri topyapti, faqat aksiya kuni <strong>8 soniyada</strong>.
        </p>
        <p>
          Ikkala tomon ham haq. Talabda qidiruv <strong>nima qilishi</strong> yozilgan, <strong>qanchalik tez va qancha odamga</strong>{" "}
          ishlashi esa yozilmagan. Bunday aytilmagan talab ko'pincha eng qimmatiga tushadi, chunki u arxitekturani belgilaydi.
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: lift">
        <Callout type="analogy">
          <p><strong>Funksional:</strong> tugmani bossang, lift kerakli qavatga boradi.</p>
          <p>
            <strong>Nofunksional:</strong> 8 kishini ko'taradi, 30 soniyada keladi, chiroq o'chsa eshik ochiladi, yiliga ko'pi bilan
            bir kun ta'mirda turadi.
          </p>
          <p>
            5 qavatli uy va 50 qavatli bino liftining vazifasi bir xil. Lekin narxi, motori va shaxtalar soni butunlay boshqa. Farqni
            nofunksional talab yaratdi. Va shaxtani bino qurilgandan keyin kengaytirib bo'lmaydi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Ikki savol</h3>
        <Compare
          head={["", "Funksional", "Nofunksional"]}
          rows={[
            ["Savol", "Tizim nima qiladi?", "Qanchalik yaxshi qiladi?"],
            ["Misol", "Promokod chegirma beradi", "Narx hisobi 95% holatda 100 ms ichida"],
            ["Tekshirish", "Ha yoki yo'q", "O'lchov va chegara"],
            ["Qayerda yashaydi", "Odatda bitta modulda", "Butun tizim bo'ylab"],
            ["Unutilsa", "Funksiya yo'q, darrov ko'rinadi", "Yuklama yoki nosozlik kuni bilinadi"],
          ]}
        />
        <p>Nofunksional talab <strong>sifat atributi</strong> ham deyiladi (inglizcha NFR, quality attribute).</p>
        <h3>2. Asosiy turlari</h3>
        <Compare
          head={["Tur", "Savol", "O'lchov misoli"]}
          rows={[
            ["Tezlik", "Qancha kutiladi?", "p95 kechikish, ms"],
            ["O'tkazuvchanlik", "Qancha ish ko'taradi?", "So'rov/soniya, cho'qqi paytida"],
            ["Mavjudlik", "Qancha vaqt ishlab turadi?", "Oyiga 99.9%"],
            ["Ma'lumot saqlanishi", "Halokatda nima yo'qoladi?", "RPO, RTO (pastda)"],
            ["Xavfsizlik", "Kim nimaga kira oladi?", "Kirish jurnali 1 yil saqlanadi"],
            ["Kuzatiluvchanlik", "Muammoni qachon bilamiz?", "Alert 5 daqiqa ichida"],
            ["O'zgartirish osonligi", "Yangilash qancha oladi?", "Tuzatish bir kunda production'da"],
            ["Narx", "Bunga qancha to'laymiz?", "Oylik infratuzilma chegarasi"],
          ]}
        />
        <h3>3. Noaniq gapni raqamga aylantirish</h3>
        <p>Yaxshi nofunksional talabda to'rt narsa bor: <strong>qaysi amal, qaysi sharoitda, qaysi o'lchov, qaysi chegara</strong>.</p>
        <Compare
          head={["Aytilgan", "O'lchanadigan"]}
          rows={[
            ["\"Qidiruv tez bo'lsin\"", "300 so'rov/s da qidiruv javobining p95 i 300 ms, p99 i 500 ms dan oshmasin"],
            ["\"Doim ishlasin\"", "Buyurtma berish oyiga 99.9% muvaffaqiyatli, server tomonda o'lchanadi"],
            ["\"Ma'lumot yo'qolmasin\"", "Baza to'liq yo'qolsa, ko'pi bilan 5 daqiqalik ma'lumot ketadi, 1 soatda tiklanadi"],
            ["\"Ko'p odam ko'tarsin\"", "Aksiya kuni 1000 so'rov/s, odatdagidan 5 barobar"],
          ]}
        />
        <h3>4. p95 nima va nega o'rtacha emas?</h3>
        <p>
          <strong>p95 = 300 ms</strong> — 100 ta so'rovdan 95 tasi 300 ms ichida tugadi, 5 tasi undan sekin. O'rtacha qiymat esa sekin
          so'rovlarni tezlari orasida yashiradi. Pastdagi kodda buni haqiqiy raqamda ko'ramiz.
        </p>
        <h3>5. RPO va RTO</h3>
        <ul>
          <li><strong>RPO</strong> (recovery point objective) — qancha vaqtlik ma'lumotni yo'qotishga rozimiz. Kuniga bir marta zaxira olinsa, RPO 24 soatgacha.</li>
          <li><strong>RTO</strong> (recovery time objective) — qancha vaqtda qayta ishga tushamiz.</li>
        </ul>
      </Section>

      <Section id="slo" title="SLI, SLO, SLA va xato byudjeti">
        <Compare
          head={["Atama", "Nima", "Misol"]}
          rows={[
            ["SLI", "O'lchovning o'zi", "Muvaffaqiyatli buyurtmalar ulushi: 99.94%"],
            ["SLO", "Ichki maqsad", "Oyiga kamida 99.9%"],
            ["SLA", "Mijoz bilan shartnoma, buzilsa oqibati bor", "99.5% dan tushsa, pulning bir qismi qaytadi"],
          ]}
        />
        <p>SLA odatda SLO'dan yumshoqroq: shartnoma buzilishidan oldin o'zimiz sezib ulgurishimiz kerak.</p>
        <p>
          100% ni hech kim va'da qila olmaydi. 99.9% deyish "oyiga 43 daqiqa ishlamaslikka haqqimiz bor" deyish bilan bir xil. Shu 43
          daqiqa — <strong>xato byudjeti</strong>. U qolsa, yangi narsalarni dadil chiqarasiz. Tugasa, avval ishonchlilikni tuzatasiz.
        </p>
        <ErrorBudget />
        <p>99.99% ni tanlab ko'ring: oyiga 4 daqiqa. Odam uyg'onib, kompyuterini ochgunicha byudjet tugaydi. Bunday maqsad avtomatik tiklanishni talab qiladi, narxi ham shunga yarasha.</p>
      </Section>

      <Section id="vizual" title="Bitta talab arxitekturani qanday o'zgartiradi">
        <p>Vazifa bir xil: "buyurtma berish". Har qadamda faqat nofunksional talab qo'shiladi:</p>
        <FlowDiagram
          title="Talab qo'shilgan sari tizim o'sadi"
          height={320}
          interval={3000}
          nodes={[
            { id: "c", label: "Xaridor", icon: "📱", x: 10, y: 50 },
            { id: "lb", label: "Balancer", icon: "🔀", x: 32, y: 50 },
            { id: "a", label: "2+ nusxa API", icon: "⚙️", x: 56, y: 50 },
            { id: "r", label: "Kesh", icon: "⚡", x: 89, y: 15 },
            { id: "d", label: "Baza", icon: "🗄️", x: 89, y: 50 },
            { id: "q", label: "Navbat", icon: "📬", x: 89, y: 85 },
          ]}
          steps={[
            { from: "a", to: "d", label: "INSERT", note: "Faqat funksional talab: bitta API va bitta baza yetadi." },
            { from: "c", to: "lb", label: "99.9%", note: "\"Bitta server o'chsa ham ishlasin\" — balancer va kamida ikki nusxa kerak bo'ldi (1.6)." },
            { from: "lb", to: "a", label: "5× yuklama", note: "\"Aksiya kunini ko'tarsin\" — nusxalar soni o'zgaruvchan, demak API stateless." },
            { from: "a", to: "r", label: "p95 100 ms", note: "\"Katalog tez ochilsin\" — ko'p so'raladigan ma'lumot keshlanadi. Evaziga narx bir oz eski bo'lishi mumkin." },
            { from: "a", to: "q", label: "ajratish", note: "\"Pochta o'chsa ham buyurtma olinsin\" — xat navbatga o'tdi (1.7)." },
          ]}
        />
        <p>Har quti yangi xarajat va yangi nosozlik nuqtasi. Shuning uchun talabni "har ehtimolga qarshi" oshirib yozish ham xato.</p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Talabni tekshiradigan dastur</h3>
        <p>
          Talab raqam bo'lsa, uni test qilsa bo'ladi. Bu dastur 50 ta parallel client bilan 1000 ta so'rov yuboradi, foizlarni hisoblaydi
          va talab buzilsa, <code>exit 1</code> qaytaradi: CI shu yerda to'xtaydi.
        </p>
        <CodeTabs
          tabs={[
            { label: "Tekshiruvchi", content: <CodeBlock title="slo/main.go" highlight={[16, 17, 63, 65]} code={`package main

import (
    "fmt"
    "io"
    "net/http"
    "os"
    "slices"
    "sync"
    "time"
)

const (
    total   = 1000
    workers = 50
    maxP95  = 300 * time.Millisecond // talab: 95% so'rov 300 ms ichida
    maxP99  = 500 * time.Millisecond // talab: 99% so'rov 500 ms ichida
)

func main() {
    client := &http.Client{
        Timeout:   5 * time.Second,
        Transport: &http.Transport{MaxIdleConnsPerHost: workers},
    }
    took := make([]time.Duration, total)
    failed := make([]bool, total)

    jobs := make(chan int)
    var wg sync.WaitGroup
    for range workers {
        wg.Go(func() {
            for i := range jobs {
                start := time.Now()
                res, err := client.Get(os.Args[1])
                if err == nil {
                    io.Copy(io.Discard, res.Body)
                    res.Body.Close()
                }
                took[i] = time.Since(start)
                failed[i] = err != nil || res.StatusCode >= 500
            }
        })
    }
    for i := range total {
        jobs <- i
    }
    close(jobs)
    wg.Wait()

    var sum time.Duration
    errs := 0
    for i, t := range took {
        sum += t
        if failed[i] {
            errs++
        }
    }
    slices.Sort(took)
    pct := func(p int) time.Duration { return took[total*p/100-1].Round(time.Millisecond) }

    fmt.Println("o'rtacha:", (sum / total).Round(time.Millisecond))
    fmt.Println("p50:", pct(50), " p95:", pct(95), " p99:", pct(99), " xato:", errs)
    if pct(95) > maxP95 || pct(99) > maxP99 || errs > 0 {
        fmt.Println("TALAB BAJARILMADI")
        os.Exit(1)
    }
    fmt.Println("talab bajarildi")
}`} /> },
            { label: "Sinaladigan qidiruv", content: <CodeBlock title="shop/main.go" highlight={[15]} code={`package main

import (
    "fmt"
    "log"
    "net/http"
    "sync/atomic"
    "time"
)

func main() {
    var n atomic.Int64
    http.HandleFunc("GET /search", func(w http.ResponseWriter, r *http.Request) {
        time.Sleep(20 * time.Millisecond)
        if n.Add(1)%25 == 0 { // har 25-so'rov sekin: masalan, keshda yo'q
            time.Sleep(800 * time.Millisecond)
        }
        fmt.Fprintln(w, "3 ta mahsulot")
    })
    log.Fatal(http.ListenAndServe(":18080", nil))
}`} /> },
          ]}
        />
        <CodeBlock
          lang="bash"
          title="har 25-so'rov sekin"
          code={`go run ./slo http://localhost:18080/search`}
          output={`o'rtacha: 53ms
p50: 21ms  p95: 23ms  p99: 822ms  xato: 0
TALAB BAJARILMADI
exit status 1`}
        />
        <p>
          Natijaga diqqat qiling: o'rtacha <strong>53 ms</strong>, p95 <strong>23 ms</strong>. Ikkalasi ham a'lo! Lekin har 100 kishidan 4 tasi
          0,8 soniya kutdi, buni faqat p99 ko'rsatdi. Sekin so'rovlarni 200 tadan bittaga tushirgach:
        </p>
        <CodeBlock lang="bash" title="har 200-so'rov sekin" code={`go run ./slo http://localhost:18080/search`} output={`o'rtacha: 25ms
p50: 21ms  p95: 22ms  p99: 23ms  xato: 0
talab bajarildi`} />
        <Callout type="info">
          <p>Sekin so'rovlar hali ham bor (0,5%), lekin kelishilgan chegaradan pastda. Talab "hech qachon sekin bo'lmasin" emas, "qancha holatda mumkin" ni aytadi. Haqiqiy yuklama sinovi uchun k6, Gatling, wrk kabi tayyor vositalar bor.</p>
        </Callout>

        <h3>2. Foizni vaqtga aylantirish</h3>
        <CodeBlock title="budget/main.go" highlight={[12, 16]} code={`package main

import (
    "fmt"
    "math"
    "time"
)

func main() {
    const month = 30 * 24 * time.Hour
    for _, slo := range []float64{99, 99.9, 99.95, 99.99} {
        down := time.Duration(float64(month) * (100 - slo) / 100)
        fmt.Printf("%.2f%% -> oyiga %v\\n", slo, down.Round(time.Second))
    }
    // Buyurtma 5 ta servisga ketma-ket bog'liq, har biri 99.9%
    fmt.Printf("zanjir: %.2f%%\\n", math.Pow(0.999, 5)*100)
}`} output={`99.00% -> oyiga 7h12m0s
99.90% -> oyiga 43m12s
99.95% -> oyiga 21m36s
99.99% -> oyiga 4m19s
zanjir: 99.50%`} />
        <p>
          Oxirgi qator muhim: beshta servisning har biri 99.9% bo'lsa ham, hammasiga bog'liq buyurtma 99.5% bo'ladi (nosozliklar bir-biridan
          mustaqil deb olsak). Zanjir uzaygan sari va'da zaiflashadi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda: yuklama aytilmagan talab — yarim talab">
        <p>"p95 100 ms" degan gap yuklamasiz ma'nosiz. Bir xil kod, faqat so'rovlar soni oshib boryapti:</p>
        <LineChart
          title="Yuklama sig'imga yaqinlashganda kechikish"
          source="O'z o'lchovimiz: Go 1.26 modeli, bir vaqtda 10 ta ish, har biri 10–31 ms, so'rovlar tasodifiy oraliqda (Poisson) keladi. Nazariy sig'im taxminan 490 so'rov/s. 12 soniyalik 3 ta o'lchov medianasi."
          unit="ms"
          xLabel="So'rov/soniya"
          x={[100, 200, 300, 400, 440, 470]}
          series={[
            { name: "p50", values: [21, 21, 21, 24, 28, 42] },
            { name: "p95", values: [30, 30, 31, 37, 49, 91] },
          ]}
        />
        <p>
          300 gacha deyarli tekis, keyin burilish: 470 da p95 uch barobar. Sig'imdan oshsa, navbat to'xtovsiz o'sadi. Shuning uchun
          tizim to'liq band holatda emas, <strong>zaxira bilan</strong> rejalashtiriladi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: aksiya oldidan (namunaviy)">
          <p>
            Marketing: "Juma kuni katta aksiya". Jamoa savol beradi: necha kishi kutilyapti? 200 000 kishi, ko'pi birinchi soatda. Har biri
            taxminan 15 ta so'rov yuborsa: 200 000 × 15 / 3600 ≈ <strong>830 so'rov/s</strong>, birinchi daqiqalar uchun 3 barobar
            zaxira — 2500.
          </p>
          <p>
            <strong>Kelishuv:</strong> buyurtma berish hamma narsadan ustun, 99.9%. Tavsiyalar va sharhlar kerak bo'lsa o'chiriladi.
            Bir hafta oldin 2500 so'rov/s da sinov o'tkaziladi.
          </p>
          <p>
            <strong>Natija:</strong> sinovda baza 1400 da tiqilib qoldi va katalog keshga olindi. Muammo aksiya kuni emas, bir hafta oldin
            topildi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🏦", title: "Bank o'tkazmasi", body: "To'g'rilik va izlanuvchanlik birinchi. 2 soniya kutish mumkin, ikki marta yechish — yo'q." },
            { icon: "🎮", title: "Onlayn o'yin", body: "Kechikish birinchi. Bitta yo'qolgan kadr unutiladi, 300 ms tutilish esa yo'q." },
            { icon: "📊", title: "Ichki hisobot", body: "Bir soat ishlamasa ham bo'ladi. 99.99% uchun to'lash — isrof." },
            { icon: "🏥", title: "Tibbiy yozuvlar", body: "Maxfiylik va kirish jurnali qonun talabi bo'lishi mumkin: bu yerda kelishib bo'lmaydi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: talablar bir-biri bilan urishadi">
        <Callout type="senior">
          <p>Hammasini birdan maksimal qilib bo'lmaydi. Odatdagi to'qnashuvlar:</p>
          <ul>
            <li><strong>Tezlik va yangilik:</strong> kesh tez, lekin eski ma'lumot ko'rsatishi mumkin.</li>
            <li><strong>Mavjudlik va izchillik:</strong> aloqa uzilganda yo javob bermaysiz, yo eskirgan javob berasiz.</li>
            <li><strong>Xavfsizlik va qulaylik:</strong> har safar ikkinchi tasdiq himoya qiladi, lekin xaridorni charchatadi.</li>
            <li><strong>Hammasi va narx:</strong> har qo'shimcha "to'qqiz" ko'proq nusxa, avtomatlashtirish va navbatchilik demak.</li>
          </ul>
          <p>
            Shuning uchun "qaysi biri muhim?" emas, <strong>"qaysi birini qurbon qilamiz?"</strong> deb so'rang. Qaror va sababini qisqa
            hujjatga yozing (<strong>ADR</strong>, architecture decision record): bir yildan keyin "nega bunday?" degan savolga javob bo'ladi.
          </p>
          <p>Va raqamni o'lchash joyini ham kelishing: server logidagi 20 ms foydalanuvchida 170 ms bo'lishini <Link href="/learn/1-4">1.4-darsda</Link> ko'rgan edik.</p>
        </Callout>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: tekshirib bo'lmaydi"
          goodLabel="Yaxshi: amal, sharoit, o'lchov, chegara"
          bad={<CodeBlock lang="text" title="talab" code={`
            Qidiruv tez va ishonchli
            bo'lishi kerak.
          `} />}
          good={<CodeBlock lang="yaml" title="talab" code={`
            amal: GET /search
            yuklama: 300 so'rov/s
            kechikish:
              p95: 300ms
              p99: 500ms
            xato: "< 0.1%"
            joyi: load balancer
            davr: 30 kun
          `} />}
        />
        <DoDont
          badLabel="Yomon: o'rtachaga alert"
          goodLabel="Yaxshi: foydalanuvchi sezadigan foizga"
          bad={<CodeBlock lang="text" title="alert" code={`
            o'rtacha kechikish > 300 ms
          `} />}
          good={<CodeBlock lang="text" title="alert" code={`
            p99 > 500 ms, 10 daqiqa davomida
            yoki xato ulushi > 1%
          `} />}
        />
        <ul>
          <li>Har amal uchun alohida raqam: qidiruv va yillik hisobotga bir xil talab qo'yilmaydi.</li>
          <li>Boshlash uchun 3–5 ta talab yetadi. Elliktasini hech kim kuzatmaydi.</li>
          <li>Hozirgi holatni o'lchab, shundan boshlang. Osmondan olingan raqam yo bajarilmaydi, yo foydasiz.</li>
          <li>Zaxiradan tiklashni rejada qoldirmay, vaqti-vaqti bilan sinang: RTO shundagina haqiqiy bo'ladi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Nofunksionalni keyin qo'shamiz">
          <p>Tugmani keyin qo'shish oson. Lekin xotirada holat saqlaydigan servisni ko'paytirish yoki barcha jadvallarga kirish jurnalini qo'shish — qayta qurish. Hammasini hozir yozmang, lekin <strong>so'rab qo'ying</strong>.</p>
        </Callout>
        <Callout type="warning" title="Foizlarning o'rtachasini olish">
          <p>Ikki serverning p99 i 100 va 900 ms bo'lsa, umumiysi 500 emas. Foizlarni qo'shib yoki o'rtalab bo'lmaydi: xom o'lchovlar yoki histogrammalar birlashtirilib, qayta hisoblanadi.</p>
        </Callout>
        <Callout type="danger" title="Zaxira bor, demak xavfsizmiz">
          <p>Hech qachon tiklab ko'rilmagan zaxira — taxmin. Fayl buzuq, kalit yo'qolgan yoki tiklash 14 soat olishi halokat kuni ma'lum bo'ladi.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Funksional va nofunksional talab farqi nima?", a: <p>Funksional talab xulqni belgilaydi: kirish, qoida, natija. Nofunksional talab sifatni belgilaydi: tezlik, mavjudlik, xavfsizlik, narx. Birinchisi ha/yo'q bilan, ikkinchisi o'lchov va chegara bilan tekshiriladi, va aynan u ko'pincha arxitekturani belgilaydi.</p> },
            { q: "Tizim dizayni intervyusini nimadan boshlaysiz?", a: <p>Talablardan. Asosiy 3–4 ta funksiyani ajrataman, keyin foydalanuvchi soni, o'qish/yozish nisbati, kechikish, mavjudlik, ma'lumot yo'qolishi va izchillikni so'rayman. Shundan so'ng taxminiy yuklamani hisoblayman va chizishni boshlayman.</p> },
            { q: "SLI, SLO, SLA ni farqlang.", a: <p>SLI — o'lchangan ko'rsatkich, SLO — unga qo'yilgan ichki maqsad, SLA — mijoz bilan shartnoma va buzilganda oqibati. SLO odatda SLA'dan qattiqroq, oradagi farq ogohlanish uchun joy qoldiradi.</p> },
            { q: "Nega o'rtacha emas, p99?", a: <p>O'rtacha sekin so'rovlarni yashiradi. Bitta sahifa 10 ta so'rov yuborsa, har biri 1% ehtimol bilan sekin bo'lganda, sahifaning sekin bo'lish ehtimoli taxminan 10%. Ya'ni p99 ko'p foydalanuvchiga tegadi.</p> },
            { q: "Buyurtmachi 100% ishlab turish so'rayapti. Nima deysiz?", a: <p>Bunga kafolat yo'qligini va har daraja narxini ko'rsataman: 99.9% — oyiga 43 daqiqa, 99.99% — 4 daqiqa. Bir soat to'xtash biznesga qancha turishini so'rayman. Ko'pincha hamma tizim emas, faqat to'lov yo'li yuqori daraja talab qilishi ma'lum bo'ladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Qaysi biri nofunksional talab?", options: ["Xaridor buyurtmani bekor qila oladi", "Bekor qilish so'rovi p95 da 200 ms ichida javob oladi", "Bekor qilinganda pul qaytadi", "Admin buyurtmalar ro'yxatini ko'radi"], answer: 1, explain: "Qolganlari tizim nima qilishini aytadi, bu esa qanchalik tez qilishini." },
            { q: "p95 = 300 ms nimani anglatadi?", options: ["O'rtacha vaqt 300 ms", "So'rovlarning 95% i 300 ms ichida tugagan", "Eng sekin so'rov 300 ms", "95 ta so'rov yuborilgan"], answer: 1, explain: "Qolgan 5% undan sekin, qanchalik sekinligini esa p95 aytmaydi." },
            { q: "Zaxira har 6 soatda olinadi. Baza butunlay yo'qoldi. Eng ko'pi bilan qancha ma'lumot ketadi?", options: ["Hech qancha", "6 soatlik", "24 soatlik", "Aytib bo'lmaydi"], answer: 1, explain: "Eng yomoni — keyingi zaxiradan sal oldin yo'qolishi. Ya'ni RPO 6 soat (zaxira yaroqli bo'lsa)." },
            { q: "SLO 99.9%, oy o'rtasida 40 daqiqa to'xtash bo'ldi. To'g'ri qadam?", options: ["Davom etaveramiz, hali buzilmadi", "Xavfli o'zgarishlarni kamaytirib, ishonchlilikka e'tibor beramiz", "SLO ni 99% ga tushiramiz"], answer: 1, explain: "Byudjet 43 daqiqa edi, 3 daqiqa qoldi. Maqsadni natijaga moslab o'zgartirish esa uni ma'nosiz qiladi." },
            { q: "API 3 ta servisga ketma-ket bog'liq, har biri 99.9%. Taxminiy umumiy mavjudlik?", options: ["99.9%", "99.7%", "97%", "100%"], answer: 1, explain: "0.999³ ≈ 0.997. Zanjirdagi har halqa va'dani kamaytiradi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Talabni o'lchanadigan qiling"
          level="boshlang'ich"
          solution={
            <>
              <p>Namuna (raqamlar buyurtmachi bilan kelishiladi):</p>
              <ol>
                <li>Mahsulot rasmi mobil tarmoqda p75 da 1 soniya ichida ko'rinadi, client tomonda o'lchanadi.</li>
                <li>Parollar maxsus sekin hash bilan saqlanadi. Login'ga 1 daqiqada 5 tadan ko'p urinish bloklanadi. Admin amallari jurnalda 1 yil turadi.</li>
                <li>Yangi dasturchi loyihani 30 daqiqada ishga tushiradi. Tuzatish birlashtirilgandan 1 soat ichida production'da.</li>
              </ol>
            </>
          }
        >
          <p>Uch gapni qayta yozing: (1) "Rasmlar tez ochilsin", (2) "Tizim xavfsiz bo'lsin", (3) "Kodni qo'llab-quvvatlash oson bo'lsin".</p>
        </Exercise>
        <Exercise
          title="2. Yuklamani hisoblang"
          level="o'rta"
          solution={
            <ol>
              <li>Kunlik so'rov: 50 000 × 20 = 1 000 000.</li>
              <li>O'rtacha: 1 000 000 / 86 400 ≈ 12 so'rov/s.</li>
              <li>Cho'qqi soat: 1 000 000 × 20% / 3600 ≈ 56 so'rov/s.</li>
              <li>3 barobar zaxira: ≈ 170 so'rov/s.</li>
              <li>Buyurtma: 50 000 × 2% = 1000 ta/kun. Bittasi 2 KB bo'lsa, yiliga ≈ 730 MB.</li>
            </ol>
          }
        >
          <p>
            Do'konga kuniga 50 000 kishi kiradi, har biri 20 ta so'rov yuboradi. So'rovlarning 20% i bitta cho'qqi soatga to'g'ri keladi. 2%
            kishi buyurtma beradi, bitta buyurtma 2 KB. O'rtacha va cho'qqi yuklamani, 3 barobar zaxirani va yillik hajmni toping.
          </p>
          <p>Natijaga qarab ayting: bu do'konga murakkab arxitektura kerakmi?</p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Funksional — nima qiladi, nofunksional — qanchalik yaxshi qiladi.",
            "Arxitekturani ko'pincha nofunksional talab belgilaydi, uni keyin qo'shish qimmat.",
            "Yaxshi talab: amal, sharoit, o'lchov, chegara.",
            "O'rtachaga ishonmang, p95 va p99 ga qarang, yuklamani ham yozing.",
            "SLI — o'lchov, SLO — maqsad, SLA — shartnoma. 99.9% — oyiga 43 daqiqa.",
            "RPO — qancha ma'lumot, RTO — qancha vaqt yo'qotamiz.",
            "Talablar to'qnashadi: nimani qurbon qilishni ongli tanlang va yozib qo'ying.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-9">1.9 Go</Link>.</p>
      </Section>
    </>
  );
}
