import Link from "next/link";
import {
  Callout,
  CodeBlock,
  Compare,
  DoDont,
  Exercise,
  FlowDiagram,
  Interview,
  KeyPoints,
  LineChart,
  Quiz,
  Section,
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { WhoWaits } from "@/components/viz/1-7-who-waits";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.7",
  summary: "Sinxron ishda natijani kutib turasiz, asinxron ishda kutmay davom etasiz. Qaysi ishni foydalanuvchi kutishi kerak, qaysi birini fonga olish mumkin va buning narxi qanday.",
  level: "boshlang'ich",
  minutes: 35,
  prerequisites: ["1-4", "1-6"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Xaridor "Buyurtma berish" ni bosdi. Server buyurtmani saqlaydi, pulni yechadi, xat yuboradi, statistikaga yozadi. Bir kuni pochta
          xizmati sekinlashdi va <strong>do'konda hech kim buyurtma bera olmay qoldi</strong>. Xat yetib bormasa ham bo'lardi-ku!
        </p>
        <p>Muammo pochtada emas, bizda: xaridorni unga kerak bo'lmagan ishni kutishga majbur qildik. Bu dars — kim nimani kutishi haqida.</p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: kafe">
        <Callout type="analogy">
          <p>
            <strong>Sinxron:</strong> kassir kofeni o'zi tayyorlab, qo'lingizga bermaguncha keyingi mijozni chaqirmaydi. Navbat eshikkacha.
          </p>
          <p>
            <strong>Asinxron:</strong> kassir buyurtmani yozib, raqam beradi va keyingi mijozga o'tadi. Kofeni barista tayyorlaydi, raqamingiz
            ekranda chiqadi.
          </p>
          <p>
            Kassir — API, chek raqami — ish ID'si, cheklar qatori — navbat (queue), barista — worker, ekran — holatni bilish yo'li. Kofe
            tezroq tayyor bo'lmadi! Faqat kassa bo'shadi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Ikki xil chaqiruv</h3>
        <ul>
          <li><strong>Sinxron:</strong> ishni boshlab, natijasini kutasiz. Oddiy, xato darrov ko'rinadi.</li>
          <li><strong>Asinxron:</strong> ishni topshirib, davom etasiz. Natija keyin keladi: signal, so'rab bilish yoki xabar orqali.</li>
        </ul>
        <h3>2. "Asinxron" so'zi uch xil joyda uchraydi</h3>
        <Compare
          head={["Daraja", "Nimani anglatadi", "Xaridor kutadimi?"]}
          rows={[
            ["Bitta dastur ichida", "Bazani kutayotgan payt boshqa so'rovga xizmat qilish (goroutine, async/await)", "Ha, o'z javobini kutadi"],
            ["Bitta so'rov ichida", "Mustaqil ishlarni birga boshlab, hammasini kutish", "Ha, lekin kamroq"],
            ["Tizimlar orasida", "Ishni navbatga qo'yib, darrov javob berish", "Yo'q"],
          ]}
        />
        <p>
          Ko'p chalkashlik shundan: <code>await</code> yozilgani foydalanuvchi kutmaydi degani emas. U faqat <strong>server</strong> bekor
          turmasligini bildiradi.
        </p>
        <h3>3. Concurrent va parallel</h3>
        <p>
          <strong>Concurrent</strong> — bir nechta ish navbatma-navbat oldinga siljiydi: bitta oshpaz sho'rva qaynaguncha salat to'g'raydi.{" "}
          <strong>Parallel</strong> — ishlar aynan bir paytda bajariladi: ikki oshpaz. Kutish ko'p bo'lsa, birinchisi yetadi.
          Hisob-kitob ko'p bo'lsa, ikkinchisi, ya'ni bir nechta protsessor yadrosi kerak.
        </p>
        <h3>4. Nimani kutish kerak?</h3>
        <p>Savol: <strong>"bu ish bajarilmasa, foydalanuvchiga bergan javobim yolg'on bo'ladimi?"</strong></p>
        <Compare
          head={["Ish", "Qaror", "Sababi"]}
          rows={[
            ["Buyurtmani saqlash", "Kutiladi", "\"Qabul qilindi\" deyish uchun saqlangan bo'lishi shart"],
            ["Tasdiqlash xati", "Fonda", "Bir daqiqa kech kelsa ham, buyurtma to'g'ri"],
            ["Katta hisobot", "Fonda, holati bilan", "Daqiqalab ulanishni ochiq tutib bo'lmaydi"],
            ["Statistika", "Fonda", "Xaridorga aloqasi yo'q"],
          ]}
        />
      </Section>

      <Section id="vizual" title="Sinab ko'ring">
        <WhoWaits />
        <p>Pochtani "O'chiq" qilib, uch tartibni solishtiring. Parallel qilish tezlikka yordam beradi, <strong>ishonchlilikka emas</strong>.</p>
        <FlowDiagram
          title="Xat navbat orqali yuboriladi"
          height={300}
          interval={2600}
          nodes={[
            { id: "c", label: "Xaridor", icon: "📱", x: 10, y: 28 },
            { id: "a", label: "API", icon: "⚙️", x: 42, y: 28 },
            { id: "q", label: "Navbat", icon: "📬", x: 74, y: 28 },
            { id: "w", label: "Worker", icon: "👷", x: 74, y: 80 },
            { id: "m", label: "Pochta", icon: "✉️", x: 42, y: 80 },
          ]}
          steps={[
            { from: "c", to: "a", label: "buyurtma", note: "API buyurtmani saqlaydi. Bu qism sinxron." },
            { from: "a", to: "q", label: "xat yubor", note: "Xatning o'zi emas, \"o-1 uchun xat yubor\" degan topshiriq qo'yiladi." },
            { from: "a", to: "c", label: "201", note: "Xaridor javob oldi. Xat hali yuborilmagan." },
            { from: "q", to: "w", label: "topshiriq", note: "Worker — fonda ishlaydigan dastur. O'z tezligida bittadan oladi." },
            { from: "w", to: "m", label: "yuborish", kind: "error", note: "Pochta javob bermadi. Xaridor buni sezmaydi." },
            { from: "w", to: "q", label: "qayta", note: "Topshiriq navbatga qaytdi: birozdan keyin yana uriniladi." },
            { from: "w", to: "m", label: "yuborish", note: "Ikkinchi urinish o'tdi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bitta so'rov ichida: birga kutish</h3>
        <p>Mahsulot sahifasiga uchta mustaqil ma'lumot kerak. Har biri 100 ms:</p>
        <CodeBlock title="parallel/main.go" highlight={[28, 30]} code={`package main

import (
    "fmt"
    "sync"
    "time"
)

// fetch boshqa servisga so'rov o'rnida: 100 ms kutadi.
func fetch(name string) string {
    time.Sleep(100 * time.Millisecond)
    return name + " tayyor"
}

func main() {
    names := []string{"mahsulot", "qoldiq", "sharhlar"}
    out := make([]string, len(names))

    start := time.Now()
    for i, n := range names { // sinxron: keyingisi oldingisini kutadi
        out[i] = fetch(n)
    }
    fmt.Println("ketma-ket:", time.Since(start).Round(10*time.Millisecond))

    start = time.Now()
    var wg sync.WaitGroup
    for i, n := range names { // uchalasi birga kutadi
        wg.Go(func() { out[i] = fetch(n) })
    }
    wg.Wait()
    fmt.Println("birga:", time.Since(start).Round(10*time.Millisecond), out)
}`} output={`ketma-ket: 300ms
birga: 100ms [mahsulot tayyor qoldiq tayyor sharhlar tayyor]`} />
        <p>
          Har goroutine <code>out</code> ning o'z katagiga yozadi, shuning uchun qulf kerak emas. Biri ikkinchisining natijasiga muhtoj
          bo'lsa, bunday qilib bo'lmaydi.
        </p>

        <h3>2. Uzoq ish: 202 va holat manzili</h3>
        <p>
          Hisobot 2 soniya (real hayotda daqiqalar) tayyorlanadi. Server <code>202 Accepted</code> qaytaradi: "qabul qildim, hali tayyor
          emas", va holatni qayerdan bilishni aytadi.
        </p>
        <SequenceDiagram
          title="Qabul qilish, keyin so'rab turish"
          actors={["Client", "API", "Worker"]}
          messages={[
            { from: "Client", to: "API", label: "POST /reports" },
            { from: "API", to: "Worker", label: "navbatga" },
            { from: "API", to: "Client", label: "202 + Location", reply: true },
            { from: "Client", to: "API", label: "GET /reports/{id}" },
            { from: "API", to: "Client", label: "bajarilmoqda", reply: true },
            { from: "Worker", to: "API", label: "tayyor" },
            { from: "Client", to: "API", label: "GET /reports/{id}" },
            { from: "API", to: "Client", label: "tayyor", reply: true },
          ]}
        />
        <CodeBlock title="reports/main.go" highlight={[15, 29, 31, 33]} code={`package main

import (
    "crypto/rand"
    "fmt"
    "log"
    "net/http"
    "sync"
    "time"
)

var (
    mu     sync.Mutex
    status = map[string]string{} // ish raqami -> holati
    queue  = make(chan string, 2) // navbatda ko'pi bilan 2 ta ish
)

func setStatus(id, s string) {
    mu.Lock()
    defer mu.Unlock()
    status[id] = s
}

// create ishni bajarmaydi: navbatga qo'yib, darrov javob beradi.
func create(w http.ResponseWriter, r *http.Request) {
    id := rand.Text()[:8]
    setStatus(id, "navbatda")
    select {
    case queue <- id:
        w.Header().Set("Location", "/reports/"+id)
        w.WriteHeader(http.StatusAccepted) // 202: qabul qildim, hali tayyor emas
        fmt.Fprintln(w, id)
    default: // navbat to'la: yolg'on va'da bermaymiz
        mu.Lock()
        delete(status, id)
        mu.Unlock()
        w.Header().Set("Retry-After", "5")
        http.Error(w, "band, birozdan keyin urinib ko'ring", http.StatusServiceUnavailable)
    }
}

func show(w http.ResponseWriter, r *http.Request) {
    mu.Lock()
    s, ok := status[r.PathValue("id")]
    mu.Unlock()
    if !ok {
        http.NotFound(w, r)
        return
    }
    fmt.Fprintln(w, s)
}

// worker fonda navbatdan bittadan ish oladi.
func worker() {
    for id := range queue {
        setStatus(id, "bajarilmoqda")
        time.Sleep(2 * time.Second) // og'ir hisobot o'rnida
        setStatus(id, "tayyor")
    }
}

func main() {
    go worker()
    http.HandleFunc("POST /reports", create)
    http.HandleFunc("GET /reports/{id}", show)
    log.Fatal(http.ListenAndServe(":18080", nil))
}`} />
        <CodeBlock
          lang="bash"
          title="sinaymiz"
          code={`
            curl -i -X POST localhost:18080/reports
            curl localhost:18080/reports/JBUPEMWX
            # darrov yana uchta so'rov: bittasi bajarilyapti, navbatda joy 2 ta
            curl -w '%{http_code}\\n' -X POST localhost:18080/reports
          `}
          output={`HTTP/1.1 202 Accepted
Location: /reports/JBUPEMWX

JBUPEMWX
bajarilmoqda

JEVUS7ZR
202
MOYQLCHE
202
band, birozdan keyin urinib ko'ring
503`}
        />
        <p>
          Uchinchisi rad etildi va bu <strong>yaxshi</strong>. Cheksiz navbat muammoni yashiradi: xotira to'ladi, ishlar soatlab kutadi.
          "Hozir ololmayman" deyish <strong>backpressure</strong> deyiladi.
        </p>
        <Callout type="warning" title="Bu navbat faqat xotirada">
          <p>
            Serverni o'chirib yoqdik: o'sha manzil <code>404</code> qaytardi, ish izsiz yo'qoldi. <Link href="/learn/1-6">1.6-darsdagi</Link>{" "}
            qoida shu yerda ham ishlaydi: yo'qolsa bo'lmaydigan ish tashqi joyda — bazadagi jadvalda yoki RabbitMQ, Kafka kabi
            tizimda tursin.
          </p>
        </Callout>

        <h3>3. Node.js: bitta oqimni band qilib qo'ymang</h3>
        <p>
          Node.js JavaScript kodingizni bitta asosiy oqimda bajaradi (<strong>event loop</strong>). Kutish paytida u bo'sh, hisob-kitobda esa band.
          Bir so'rov 1 soniya ishlayotganda <code>/ping</code> yubordik:
        </p>
        <CodeBlock lang="js" title="loop.mjs" highlight={[5, 8]} code={`import { createServer } from "node:http";
import { setTimeout as sleep } from "node:timers/promises";

createServer(async (req, res) => {
  if (req.url === "/kutish") await sleep(1000); // tarmoq yoki baza o'rnida
  if (req.url === "/hisob") {
    const end = Date.now() + 1000;
    while (Date.now() < end); // og'ir hisob-kitob o'rnida
  }
  res.end("ok\\n");
}).listen(18090);`} output={`kutish: ping 0.003 s
hisob:  ping 0.892 s`} />
        <p>
          Ikkinchi holatda butun server qotib turdi. Go'da goroutine'lar bir nechta yadroga tarqaladi, shuning uchun bitta og'ir ish hammani
          to'xtatmaydi, lekin yadrolar soni baribir chegara.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda: navbat nimani tezlashtiradi?">
        <p>
          Bir vaqtda N ta buyurtma keldi. Pochta xizmati ayni paytda 4 ta xat yubora oladi, har biri 100 ms. Eng sekin xaridorga qarang:
        </p>
        <LineChart
          title="Eng sekin buyurtma uchun vaqt"
          source="O'z o'lchovimiz: Go 1.26, lokal HTTP, saqlash 20 ms, 3 marta o'lchov medianasi. Navbat xotirada, 4 ta worker."
          unit="ms"
          xLabel="Bir vaqtdagi buyurtmalar"
          x={[1, 10, 20, 40, 80]}
          series={[
            { name: "Javob, xat sinxron", values: [121, 322, 524, 1025, 2042] },
            { name: "Javob, xat navbatda", values: [20, 20, 20, 22, 27] },
            { name: "Oxirgi xat yetib borishi (navbat)", values: [120, 321, 521, 1022, 2023] },
          ]}
        />
        <p>
          Birinchi va uchinchi chiziq deyarli ustma-ust. Ya'ni <strong>xatlar tezlashmadi</strong>: ish miqdori o'sha. Faqat xaridor uni
          kutmaydigan bo'ldi. Ish doim worker'lar ulguradigandan ko'p kelsa, navbat to'xtovsiz o'sadi, uni faqat quvvat qo'shish yoki
          ishni kamaytirish hal qiladi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: buyurtma va xat (namunaviy)">
          <p>
            Buyurtma saqlandi, keyin topshiriq navbatga qo'yilishi kerak edi, lekin aynan shu orada server o'chdi. Buyurtma bor, xat hech
            qachon ketmaydi. Tartibni almashtirsak, teskarisi: xat ketadi, buyurtma yo'q.
          </p>
          <p>
            <strong>Yechim:</strong> topshiriqni ham buyurtma bilan <strong>bitta baza tranzaksiyasida</strong> jadvalga yozish. Yoki ikkalasi
            bor, yoki ikkalasi yo'q. Alohida worker jadvaldan o'qib yuboradi. Bu usul <strong>outbox</strong> deyiladi.
          </p>
          <p>
            <strong>Narxi:</strong> worker yuborib, belgilashga ulgurmay o'chsa, xat ikki marta ketadi. Shuning uchun har topshiriq{" "}
            <strong>takror bajarilsa ham zararsiz</strong> (idempotent) bo'lishi kerak.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🎬", title: "Video yuklash", body: "Fayl qabul qilinadi, turli sifatga o'girish fonda ketadi. Foydalanuvchi foizni ko'rib turadi." },
            { icon: "🧾", title: "Bank ko'chirmasi", body: "Yillik hisobot navbatga tushadi, tayyor bo'lgach havola xat bilan keladi." },
            { icon: "🔔", title: "Webhook", body: "To'lov tizimi hodisani yuboradi. Siz yozib olib, darrov 200 qaytarasiz, qayta ishlashni fonda qilasiz." },
            { icon: "🔐", title: "Login", body: "Sinxron qoladi: javob parol tekshiruviga bog'liq, kutmasdan ilojisi yo'q." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: fondagi ish o'z hayotini yashaydi">
        <Callout type="senior">
          <p>
            <strong>1. Context.</strong> So'rov tugashi bilan <code>r.Context()</code> bekor bo'ladi. Uni fon ishiga bersangiz, ish boshlanib
            ulgurmay to'xtaydi. Quyida ikkalasini sinadik.
          </p>
          <p>
            <strong>2. Panic.</strong> <code>net/http</code> handler ichidagi panic'ni ushlab, serverni saqlab qoladi. O'zingiz ochgan
            goroutine'dagi panic'ni esa hech kim ushlamaydi: sinovda <strong>butun server to'xtadi</strong>.
          </p>
          <p>
            <strong>3. Ko'rinmaslik.</strong> Fon xatosini foydalanuvchi aytmaydi. Kuzatiladigan asosiy raqam — navbat uzunligidan ham ko'ra{" "}
            <strong>eng eski topshiriqning yoshi</strong>: u ish qanchalik kechikayotganini to'g'ridan-to'g'ri ko'rsatadi.
          </p>
        </Callout>
        <CodeBlock title="ctx/main.go" highlight={[24, 26]} code={`package main

import (
    "context"
    "fmt"
    "net/http"
    "net/http/httptest"
    "time"
)

// sendEmail 50 ms ishlaydi, ctx bekor qilinsa to'xtaydi.
func sendEmail(ctx context.Context) error {
    select {
    case <-time.After(50 * time.Millisecond):
        return nil
    case <-ctx.Done():
        return ctx.Err()
    }
}

func main() {
    done := make(chan string, 2)
    h := func(w http.ResponseWriter, r *http.Request) {
        go func() { done <- fmt.Sprint("r.Context(): ", sendEmail(r.Context())) }()
        go func() {
            ctx, cancel := context.WithTimeout(context.WithoutCancel(r.Context()), 5*time.Second)
            defer cancel()
            done <- fmt.Sprint("WithoutCancel + timeout: ", sendEmail(ctx))
        }()
        fmt.Fprintln(w, "buyurtma qabul qilindi")
    } // handler tugashi bilan r.Context() bekor bo'ladi

    srv := httptest.NewServer(http.HandlerFunc(h))
    defer srv.Close()
    http.Get(srv.URL)
    fmt.Println(<-done)
    fmt.Println(<-done)
}`} output={`r.Context(): context canceled
WithoutCancel + timeout: <nil>`} />
      </Section>

      <Section id="taqqoslash" title="Qaysi birini tanlash kerak?">
        <Compare
          head={["Usul", "Afzalligi", "Narxi", "Qachon"]}
          rows={[
            ["Sinxron, ketma-ket", "Eng sodda, xato darrov ma'lum", "Vaqtlar qo'shiladi", "Ishlar kam yoki bir-biriga bog'liq"],
            ["Sinxron, birga", "Eng uzunicha kutiladi", "Xatolarni yig'ish, tashqi tizimga ko'proq yuk", "Mustaqil o'qishlar"],
            ["Dastur ichidagi navbat", "Qo'shimcha tizim kerak emas", "Restart'da yo'qoladi", "Yo'qolsa bo'ladigan ish"],
            ["Tashqi navbat yoki outbox", "Restart'dan omon qoladi, qayta urinish bor", "Kuzatish, takrorlar, tartib", "Yo'qolmasligi shart bo'lgan ish"],
          ]}
        />
        <Callout type="tip" title="Sukut bo'yicha — sinxron">
          <p>Asinxronlik murakkablik qo'shadi: "saqlandi, lekin hali ko'rinmaydi" holatlari, takrorlar, qiyin tuzatish. Ish 50 ms olsa va ishonchli bo'lsa, fonga olmang.</p>
        </Callout>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: ochib, unutish"
          goodLabel="Yaxshi: saqlangan topshiriq"
          bad={<CodeBlock code={`
            saveOrder(ctx, o)
            go sendEmail(o) // xato bo'lsa-chi?
            // restart bo'lsa-chi?
          `} />}
          good={<CodeBlock code={`
            // bitta tranzaksiya
            tx.saveOrder(o)
            tx.addJob("order_email", o.ID)
            tx.Commit()
          `} />}
        />
        <DoDont
          badLabel="Yomon: darrov, cheksiz qayta urinish"
          goodLabel="Yaxshi: chegara va o'sib boruvchi tanaffus"
          bad={<CodeBlock code={`
            for sendEmail(o) != nil {
            }
          `} />}
          good={<CodeBlock code={`
            for i := range 5 {
                if err = sendEmail(o); err == nil {
                    return nil
                }
                // 1s, 2s, 4s… + tasodifiy qo'shimcha
                time.Sleep(backoff(i))
            }
            return err // alohida ro'yxatga
          `} />}
        />
        <ul>
          <li>Navbatga butun obyektni emas, ID'sini qo'ying: worker eng yangi holatini o'qiydi.</li>
          <li>Navbatni cheklang va to'lganda nima bo'lishini oldindan hal qiling.</li>
          <li>Hamma urinish tugagan topshiriqni alohida ro'yxatga (<strong>dead letter queue</strong>) oling va alert qo'ying.</li>
          <li>Deploy'da worker boshlagan ishini tugatib to'xtasin.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="async yozdim, demak tez">
          <p>JavaScript'da <code>await a(); await b();</code> baribir ketma-ket. Mustaqil bo'lsa, <code>Promise.all</code> bilan birga boshlang. <code>async</code> so'zi og'ir hisob-kitobni ham yengillashtirmaydi.</p>
        </Callout>
        <Callout type="danger" title="Tayyor bo'lmagan ishga tayyor deyish">
          <p>Pul yechilmasdan "To'lov qabul qilindi" deb yozmang. Fonda bo'lsa, "To'lov tekshirilmoqda" deng va yakuniy holatni ko'rsating.</p>
        </Callout>
        <Callout type="warning" title="Parallel qilib, bazani yiqitish">
          <p>10 000 ta yozuv uchun 10 000 ta goroutine ochish oson, lekin baza bunga chidamaydi. Bir vaqtdagi ishlar sonini cheklang.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Sinxron va asinxron ishlov berish farqi nima?", a: <p>Sinxronda chaqiruvchi natijani kutadi, asinxronda ishni topshirib davom etadi, natija keyin keladi. Sinxron sodda va xatosi darrov ma'lum. Asinxron javobni tezlashtiradi va tizimlarni bir-birining nosozligidan ajratadi, lekin qayta urinish, takror va kuzatuvni o'zimiz hal qilamiz.</p> },
            { q: "Concurrency va parallelism farqi?", a: <p>Concurrency — bir nechta ishni boshqarish tuzilmasi, ular navbatma-navbat siljishi mumkin, bitta yadroda ham bo'ladi. Parallelism — aynan bir paytda bajarish, bir nechta yadro kerak. Kutish ko'p ishda birinchisi, hisob-kitobda ikkinchisi foyda beradi.</p> },
            { q: "API 3 daqiqalik ishni bajarishi kerak. Qanday loyihalaysiz?", a: <p>POST ishni saqlab, 202 va holat manzilini qaytaradi. Worker bajaradi va holatni yangilaydi. Client vaqti-vaqti bilan so'raydi yoki webhook, SSE orqali xabar oladi. Takroriy POST ikkinchi ish ochmasligi uchun idempotency key, navbat to'lganda esa 503 yoki 429.</p> },
            { q: "Xabar ikki marta kelsa, nima qilasiz?", a: <p>Bunga boshidan tayyorlanaman, chunki ko'p navbat "kamida bir marta" yetkazadi. Har xabarning noyob ID'si bo'ladi, bajarilganini saqlayman va takrorini o'tkazib yuboraman. Belgilash va natija imkon bo'lsa bitta tranzaksiyada.</p> },
            { q: "Navbat uzunligi o'sib boryapti. Nima qilasiz?", a: <p>Avval sababini ajrataman: ish ko'paydimi yoki worker sekinlashdimi (masalan, tashqi xizmat). Worker qo'shaman, agar keyingi tizim ko'tarsa. Muhim ishlarni alohida navbatga ajrataman, kerak bo'lsa, kirishni cheklayman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Uchta mustaqil so'rov: 100, 200, 300 ms. Birga yuborilsa, taxminan qancha kutiladi?", options: ["100 ms", "300 ms", "600 ms"], answer: 1, explain: "Eng uzuni qancha bo'lsa, shuncha. Ketma-ket bo'lganda 600 ms edi." },
            { q: "202 Accepted nimani anglatadi?", options: ["Ish tugadi", "Ish qabul qilindi, natijasi hali yo'q", "Ish rad etildi"], answer: 1, explain: "Shuning uchun natijani qayerdan bilish mumkinligini ham aytish kerak." },
            { q: "Navbat qo'shildi, worker soni o'zgarmadi. Nima tezlashdi?", options: ["Xat yuborish", "Xaridorga javob", "Ikkalasi", "Hech narsa"], answer: 1, explain: "Grafikda oxirgi xat deyarli o'sha vaqtda yetdi. Faqat xaridor uni kutmaydi." },
            { q: "Handler'dan ochilgan goroutine'ga r.Context() berildi. Handler tugagach nima bo'ladi?", options: ["Ish odatdagidek davom etadi", "Context bekor bo'ladi va ish to'xtashi mumkin", "Go kompilyatsiya xatosi beradi"], answer: 1, explain: "Sinovda context canceled chiqdi. WithoutCancel va alohida timeout kerak." },
            { q: "Qaysi ishni fonga olish noto'g'ri?", options: ["Tasdiqlash xati", "Statistika", "Parolni tekshirib, login qilish", "Rasmni kichraytirish"], answer: 2, explain: "Javobning o'zi shu tekshiruvga bog'liq. Uni bilmay turib javob berib bo'lmaydi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Kutiladimi yoki fondami?"
          level="boshlang'ich"
          solution={
            <ol>
              <li><strong>Kutiladi:</strong> ombor. Tovar yo'q bo'lsa, buyurtma qabul qilinmaydi.</li>
              <li><strong>Fonda:</strong> SMS. Kechiksa ham buyurtma to'g'ri.</li>
              <li><strong>Fonda:</strong> tavsiyalarni yangilash.</li>
              <li><strong>Vaziyatga qarab:</strong> to'lov tizimi tez javob bersa, kutiladi. Sekin yoki javobni keyin yuborsa, buyurtma "to'lov kutilmoqda" holatida saqlanadi va natija webhook bilan keladi.</li>
            </ol>
          }
        >
          <p>Buyurtma berishda to'rt ish bor: (1) ombordan tovarni band qilish, (2) SMS yuborish, (3) tavsiyalarni yangilash, (4) pul yechish. Har biri uchun qaror va sababini yozing.</p>
        </Exercise>
        <Exercise
          title="2. Bir vaqtdagi ishlarni cheklang"
          level="o'rta"
          solution={<CodeBlock title="limit/main.go" code={`package main

import (
    "fmt"
    "sync"
    "sync/atomic"
    "time"
)

var now, peak atomic.Int64

func fetch(id int) {
    n := now.Add(1)
    defer now.Add(-1)
    for p := peak.Load(); n > p && !peak.CompareAndSwap(p, n); p = peak.Load() {
    }
    time.Sleep(100 * time.Millisecond)
}

func main() {
    slots := make(chan struct{}, 3) // 3 ta joy
    var wg sync.WaitGroup
    start := time.Now()
    for id := range 10 {
        slots <- struct{}{} // joy bo'shaguncha kutamiz
        wg.Go(func() {
            defer func() { <-slots }()
            fetch(id)
        })
    }
    wg.Wait()
    fmt.Println("vaqt:", time.Since(start).Round(10*time.Millisecond), "eng ko'pi:", peak.Load())
}`} output={`vaqt: 400ms eng ko'pi: 3`} />}
        >
          <p>10 ta ID uchun <code>fetch</code> chaqiring (har biri 100 ms), lekin bir vaqtda ko'pi bilan 3 tasi ishlasin. Eng ko'p nechta birga ishlaganini ham o'lchang.</p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Sinxron — natijani kutasiz, asinxron — topshirib, davom etasiz.",
            "Mezon: ish bajarilmasa, bergan javobim yolg'on bo'ladimi? Ha bo'lsa — kuting.",
            "Mustaqil o'qishlarni birga yuboring: eng uzunicha kutiladi.",
            "Uzoq ish: 202, holat manzili, worker.",
            "Navbat ishni tezlashtirmaydi, faqat kutishni foydalanuvchidan olib tashlaydi.",
            "Yo'qolmasligi kerak bo'lgan topshiriq xotirada emas, tashqarida saqlanadi va takrorga chidamli bo'ladi.",
            "Fon ishiga alohida context, xato ushlash va kuzatuv kerak.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-8">1.8 Funksional va nofunksional talablar</Link>.</p>
      </Section>
    </>
  );
}
