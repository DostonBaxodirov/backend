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
  LineChart,
  Quiz,
  Section,
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { RequestTimeline } from "@/components/viz/1-4-request-timeline";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.4",
  summary: "Tugma bosilgandan javob kelguncha nima sodir bo'ladi: DNS, TCP, TLS, so'rov, server ishi, javob. Vaqt qayerga ketishini o'lchaymiz va tejaymiz.",
  level: "boshlang'ich",
  minutes: 30,
  prerequisites: ["1-3"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Foydalanuvchi yozdi: "sayt sekin". Siz server logini ochasiz: <code>200 20ms</code>. Hammasi tez! Foydalanuvchi esa haqiqatan
          ham 170 ms kutgan. <strong>Qolgan 150 ms qayerda?</strong>
        </p>
        <p>
          Server faqat o'ziga yetib kelgan so'rovni ko'radi. Undan oldin va keyin ham ish bor. Shu yo'lni bilmasangiz, noto'g'ri
          joyni tezlashtirasiz: bazani optimallashtirib yurasiz, muammo esa har safar yangi ulanish ochishda bo'ladi.
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: telefonda buyurtma">
        <Callout type="analogy">
          <p>Kafega qo'ng'iroq qilasiz. Raqamini daftardan topasiz, terasiz, salomlashasiz, buyurtma aytasiz, oshpaz tayyorlaydi, javob olasiz.</p>
          <p>
            Raqam topish — <strong>DNS</strong>. Go'shak ko'tarilishi — <strong>TCP</strong>. Begona eshitmasligiga ishonch hosil
            qilish — <strong>TLS</strong>. Buyurtma — <strong>so'rov</strong>, oshpaz ishi — <strong>server</strong>, natija —{" "}
            <strong>javob</strong>.
          </p>
          <p>Yana bir narsa kerak bo'lsa, go'shakni qo'ymay aytasiz. Bu — <strong>keep-alive</strong>, bugungi darsning eng foydali g'oyasi.</p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <p>
          Muhim o'lchov: <strong>RTT</strong> (round-trip time) — xabar serverga borib, javobi qaytguncha ketgan vaqt. U masofaga
          bog'liq, serveringiz qanchalik kuchli bo'lsa ham kamaymaydi.
        </p>
        <h3>Olti bosqich</h3>
        <ol>
          <li><strong>DNS.</strong> <code>shop.uz</code> nomi IP manzilga aylanadi. Natija keshlanadi, shuning uchun keyingi safar deyarli bepul.</li>
          <li><strong>TCP.</strong> Client va server "tayyormisan?" — "tayyorman" deb kelishadi. Client uchun narxi 1 RTT.</li>
          <li><strong>TLS.</strong> HTTPS bo'lsa, server o'zini sertifikat bilan tanitadi va shifrlash kaliti kelishiladi. TLS 1.3 da odatda yana 1 RTT, eski TLS 1.2 da 2 RTT.</li>
          <li><strong>So'rov.</strong> Client method, manzil, header'lar va kerak bo'lsa body yuboradi.</li>
          <li><strong>Server ishi.</strong> Router handler'ni topadi, handler bazaga boradi va javobni tayyorlaydi.</li>
          <li><strong>Javob.</strong> Status kodi, header'lar, body. Birinchi bayt kelguncha o'tgan vaqt <strong>TTFB</strong> (time to first byte) deyiladi.</li>
        </ol>
        <p>4 va 6-bosqich birga 1 RTT: so'rov boradi, javob qaytadi. Birinchi uchtasi esa <strong>faqat yangi ulanishda</strong> kerak.</p>
        <SequenceDiagram
          title="Yangi HTTPS ulanish: javobdan oldin ikki marta bekorga borib-kelish"
          actors={["Client", "Server"]}
          messages={[
            { from: "Client", to: "Server", label: "TCP: SYN" },
            { from: "Server", to: "Client", label: "SYN-ACK", reply: true },
            { from: "Client", to: "Server", label: "TLS: ClientHello" },
            { from: "Server", to: "Client", label: "sertifikat, kalit", reply: true },
            { from: "Client", to: "Server", label: "GET /api/products/kb-1" },
            { from: "Server", to: "Server", label: "20 ms ish" },
            { from: "Server", to: "Client", label: "200 OK + JSON", reply: true },
          ]}
        />
      </Section>

      <Section id="vizual" title="Vaqtni o'zingiz taqsimlang">
        <RequestTimeline />
        <p>Ikki holatni solishtiring: 200 ms RTT bilan yangi ulanish, so'ng "Tayyor". Keyin server ishini 300 ms qiling va yaqin shaharni tanlang: endi aybdor boshqa.</p>
        <h3>Server ichida</h3>
        <FlowDiagram
          title="So'rov server ichidan o'tadi"
          height={230}
          interval={2500}
          nodes={[
            { id: "c", label: "Client", icon: "📱", x: 10, y: 50 },
            { id: "m", label: "Middleware", icon: "🛂", x: 37, y: 50 },
            { id: "h", label: "Handler", icon: "⚙️", x: 64, y: 50 },
            { id: "d", label: "Baza", icon: "🗄️", x: 90, y: 50 },
          ]}
          steps={[
            { from: "c", to: "m", label: "GET", note: "Middleware — har so'rov o'tadigan umumiy qatlam: log, login tekshiruvi, limit. Soat shu yerda yurdi." },
            { from: "m", to: "h", label: "keyingisi", note: "Router manzilga qarab handler'ni tanlagan. {id} = kb-1." },
            { from: "h", to: "d", label: "SELECT …", note: "Handler bazadan so'raydi. Ko'pincha eng uzun qism shu." },
            { from: "d", to: "h", label: "1 qator", note: "Ma'lumot keldi, handler JSON yasaydi." },
            { from: "h", to: "m", label: "200 + JSON", note: "Javob o'sha qatlamlardan orqaga chiqadi." },
            { from: "m", to: "c", label: "200 OK", note: "Middleware logga yozadi: 200, 20ms. Yo'lda ketgan vaqt bu raqamga kirmaydi." },
          ]}
        />
      </Section>

      <Section id="xom" title="So'rov va javob aslida qanday ko'rinadi?">
        <p>
          HTTP/1.1 da bu — oddiy matn. Quyidagi serverni ishga tushirib, so'rovni kutubxonasiz, qo'lda yuboramiz:
        </p>
        <CodeBlock
          lang="bash"
          title="qo'lda yozilgan HTTP so'rovi"
          code={`
            printf 'GET /api/products/kb-1 HTTP/1.1\\r\\nHost: localhost\\r\\nConnection: close\\r\\n\\r\\n' | nc localhost 8080
          `}
          output={`HTTP/1.1 200 OK
Content-Type: application/json
Date: Thu, 24 Dec 2026 10:55:31 GMT
Content-Length: 49
Connection: close

{"id":"kb-1","name":"Klaviatura","price":350000}`}
        />
        <Compare
          head={["Qism", "So'rovda", "Javobda"]}
          rows={[
            ["Birinchi qator", "Method, manzil, versiya", "Versiya, status kodi"],
            ["Header'lar", "Host (HTTP/1.1 da majburiy), Accept, Authorization", "Content-Type, Content-Length"],
            ["Bo'sh qator", "Header'lar tugadi degan belgi", "Xuddi shunday"],
            ["Body", "GET'da odatda yo'q, POST'da bor", "JSON, HTML, rasm…"],
          ]}
        />
        <p>
          <code>Host</code> ni olib tashlab ko'rdik: server <code>400 Bad Request: missing required Host header</code> qaytardi. Bitta
          IP'da bir nechta sayt turishi mumkin, server qaysi biri kerakligini shu header'dan biladi.
        </p>
        <Callout type="info" title="HTTP/2 va HTTP/3 da-chi?">
          <p>Ma'no o'sha: method, manzil, header, status, body. Faqat simdagi ko'rinishi matn emas, ikkilik format. Batafsil — 7-bo'limda.</p>
        </Callout>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Vaqtni o'lchaydigan server</h3>
        <p>1.2-darsdagi mahsulot API'si, endi har so'rovga log yozadigan middleware bilan.</p>
        <CodeBlock title="server/main.go" highlight={[47, 49, 50]} code={`package main

import (
    "encoding/json"
    "log"
    "net/http"
    "time"
)

type Product struct {
    ID    string \`json:"id"\`
    Name  string \`json:"name"\`
    Price int    \`json:"price"\`
}

var products = map[string]Product{
    "kb-1": {ID: "kb-1", Name: "Klaviatura", Price: 350_000},
}

func getProduct(w http.ResponseWriter, r *http.Request) {
    time.Sleep(20 * time.Millisecond) // baza so'rovi o'rnida

    w.Header().Set("Content-Type", "application/json")
    p, ok := products[r.PathValue("id")]
    if !ok {
        w.WriteHeader(http.StatusNotFound)
        w.Write([]byte(\`{"error":"topilmadi"}\` + "\\n"))
        return
    }
    json.NewEncoder(w).Encode(p)
}

// statusWriter handler qaysi kodni yozganini eslab qoladi.
type statusWriter struct {
    http.ResponseWriter
    code int
}

func (s *statusWriter) WriteHeader(code int) {
    s.code = code
    s.ResponseWriter.WriteHeader(code)
}

// logging har so'rovni o'rab, bitta qator log yozadi.
func logging(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        start := time.Now()
        sw := &statusWriter{ResponseWriter: w, code: http.StatusOK}
        next.ServeHTTP(sw, r)
        log.Println(r.Method, r.URL.Path, sw.code, time.Since(start).Round(time.Millisecond))
    })
}

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /api/products/{id}", getProduct)

    srv := &http.Server{
        Addr:              ":8080",
        Handler:           logging(mux),
        ReadHeaderTimeout: 5 * time.Second,
        IdleTimeout:       60 * time.Second, // bo'sh ulanish shuncha kutadi
    }
    log.Fatal(srv.ListenAndServe())
}`} />
        <CodeBlock
          lang="bash"
          title="turli so'rovlar"
          code={`
            curl localhost:8080/api/products/kb-1
            curl localhost:8080/api/products/yoq
            curl -X POST localhost:8080/api/products/kb-1
          `}
          output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}
Method Not Allowed

# server logi
2026/12/24 15:55:31 GET /api/products/kb-1 200 20ms
2026/12/24 15:55:32 GET /api/products/yoq 404 20ms
2026/12/24 15:55:32 POST /api/products/kb-1 405 0s`}
        />
        <p>Oxirgi qatorga qarang: 405 da 0 ms. Router methodni o'zi rad etdi, handler umuman ishlamadi.</p>

        <h3>2. curl bilan bosqichlarni o'lchash</h3>
        <p>
          <code>curl -w</code> har bosqich <strong>tugagan paytni</strong> boshidan hisoblab beradi. Biz serverni HTTPS bilan, RTT'si
          sun'iy 50 ms qilingan tarmoqda ishga tushirdik:
        </p>
        <CodeBlock
          lang="bash"
          title="bosqichlar vaqti, soniyada"
          code={`
            curl -so /dev/null -w 'dns: %{time_namelookup}
            tcp: %{time_connect}
            tls: %{time_appconnect}
            ttfb: %{time_starttransfer}
            total: %{time_total}
            ' https://shop.test:8443/api/products/kb-1
          `}
          output={`dns: 0.000010
tcp: 0.050140
tls: 0.102739
ttfb: 0.173489
total: 0.173536`}
        />
        <p>
          Bosqichning o'zini bilish uchun qo'shnisini ayiring: TLS = 103 − 50 = 53 ms. TTFB − TLS = 71 ms: 50 ms yo'l, 20 ms server.
          Mana yo'qolgan 150 ms. (DNS bu yerda nolga yaqin, chunki manzilni curl'ga oldindan berdik.)
        </p>

        <h3>3. Kod ichidan o'lchash</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock title="trace/main.go" highlight={[38]} code={`package main

import (
    "crypto/tls"
    "fmt"
    "io"
    "log"
    "net/http"
    "net/http/httptrace"
    "os"
    "time"
)

var client = &http.Client{Timeout: 5 * time.Second}

func get(url string) error {
    start := time.Now()
    ms := func() int64 { return time.Since(start).Milliseconds() }

    trace := &httptrace.ClientTrace{
        DNSDone:              func(httptrace.DNSDoneInfo) { fmt.Printf("  %3d ms  DNS tayyor\\n", ms()) },
        ConnectDone:          func(_, _ string, err error) { fmt.Printf("  %3d ms  TCP ulandi (xato: %v)\\n", ms(), err) },
        TLSHandshakeDone:     func(tls.ConnectionState, error) { fmt.Printf("  %3d ms  TLS tayyor\\n", ms()) },
        GotConn:              func(i httptrace.GotConnInfo) { fmt.Printf("  %3d ms  ulanish olindi, eski: %v\\n", ms(), i.Reused) },
        GotFirstResponseByte: func() { fmt.Printf("  %3d ms  birinchi bayt\\n", ms()) },
    }

    req, err := http.NewRequest("GET", url, nil)
    if err != nil {
        return err
    }
    res, err := client.Do(req.WithContext(httptrace.WithClientTrace(req.Context(), trace)))
    if err != nil {
        return err
    }
    defer res.Body.Close()

    body, err := io.ReadAll(res.Body) // oxirigacha o'qiymiz, shunda ulanish qayta ishlatiladi
    if err != nil {
        return err
    }
    fmt.Printf("  %3d ms  tugadi: %s, %d bayt\\n", ms(), res.Status, len(body))
    return nil
}

func main() {
    for i := 1; i <= 2; i++ {
        fmt.Printf("%d-so'rov\\n", i)
        if err := get(os.Args[1]); err != nil {
            log.Fatal(err)
        }
    }
}`} output={`1-so'rov
    0 ms  DNS tayyor
   50 ms  TCP ulandi (xato: <nil>)
  108 ms  TLS tayyor
  108 ms  ulanish olindi, eski: false
  178 ms  birinchi bayt
  178 ms  tugadi: 200 OK, 49 bayt
2-so'rov
    0 ms  ulanish olindi, eski: true
   70 ms  birinchi bayt
   70 ms  tugadi: 200 OK, 49 bayt`} /> },
            { label: "Brauzer (JavaScript)", content: <CodeBlock lang="js" title="DevTools konsoliga yozing" code={`const [t] = performance.getEntriesByType("navigation");
console.log({
  dns: t.domainLookupEnd - t.domainLookupStart,
  ulanish: t.connectEnd - t.connectStart, // TLS ham shu ichida
  kutish: t.responseStart - t.requestStart,
  yuklash: t.responseEnd - t.responseStart,
});`} /> },
          ]}
        />
        <p>Go natijasidagi ikkinchi so'rovga qarang: DNS, TCP, TLS qatorlari umuman yo'q. Ulanish qayta ishlatildi va 178 ms o'rniga 70 ms ketdi.</p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda: ulanishni qayta ishlatish">
        <LineChart
          title="Bitta HTTPS so'rovning to'liq vaqti"
          source="O'z o'lchovimiz: Go 1.26, TLS 1.3, server ishi 20 ms, kechikish Linux netem bilan qo'shilgan. Yangi ulanish — 5 ta, tayyor ulanish — 9 ta o'lchov medianasi. DNS kirmagan."
          unit="ms"
          xLabel="RTT, ms"
          x={[0, 20, 50, 100, 200]}
          series={[
            { name: "Yangi ulanish", values: [21, 81, 171, 321, 621] },
            { name: "Tayyor ulanish", values: [20, 41, 71, 121, 221] },
          ]}
        />
        <p>Yangi ulanishda vaqt taxminan <code>3 × RTT + 20 ms</code>, tayyorida <code>1 × RTT + 20 ms</code>. Ketma-ket so'rovlarda farq yig'iladi:</p>
        <BarChart
          title="10 ta ketma-ket so'rov, RTT 50 ms"
          source="O'sha sharoitda, 5 ta o'lchov medianasi."
          unit="ms"
          data={[
            { label: "Har safar yangi", value: 1717 },
            { label: "Bitta ulanish", value: 806 },
          ]}
        />
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: to'lov sahifasi sekin (namunaviy)">
          <p>
            Do'kon har buyurtmada boshqa mintaqadagi to'lov API'siga ketma-ket 4 ta so'rov yuboradi. RTT 100 ms, to'lov tizimining ishi
            20 ms. Kodda har so'rov uchun yangi HTTP client yaratilgan.
          </p>
          <p>
            <strong>Hisob:</strong> 4 × (3 × 100 + 20) = 1280 ms. Bitta umumiy client bilan: 320 + 3 × 120 = 680 ms. Bir-biriga bog'liq
            bo'lmagan so'rovlar parallel yuborilsa, yana kamayadi.
          </p>
          <p>
            <strong>Saboq:</strong> to'lov tizimini ham, bazani ham tezlashtirmadik. Faqat bosqichlarni o'lchab, ortiqcha ulanishlarni
            olib tashladik.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🌍", title: "CDN", body: "Fayllar foydalanuvchiga yaqin serverdan beriladi. RTT kamaysa, hamma bosqich birdan tezlashadi." },
            { icon: "🔀", title: "Reverse proxy", body: "nginx clientga yaqin turib TLS'ni o'zi bajaradi, orqadagi servislarga esa tayyor ulanishlar saqlashi mumkin." },
            { icon: "🗄️", title: "Baza ulanishlari", body: "Connection pool ham shu g'oya: PostgreSQL'ga ulanish ochiq turadi va qayta ishlatiladi." },
            { icon: "🔎", title: "Nosozlik qidirish", body: "TCP bosqichi sekin bo'lsa — tarmoq, TTFB sekin bo'lsa — ko'pincha server. Kimga murojaat qilishni bilasiz." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: tayyor ulanishning tuzog'i">
        <Callout type="senior">
          <p>
            Bo'sh ulanishni server ham abadiy ushlamaydi (kodimizda <code>IdleTimeout</code> 60 s). Client aynan server yopayotgan paytda
            so'rov yuborsa, <code>EOF</code> yoki <code>connection reset</code> oladi. Bunday xato kam va tasodifiy ko'rinadi.
          </p>
          <p>
            Yechim: clientning bo'sh kutish muddati servernikidan <strong>qisqaroq</strong> bo'lsin, shunda ulanishni doim client
            birinchi yopadi. O'rtada load balancer bo'lsa, u ham client: uning muddati backendnikidan qisqa bo'lsin.
          </p>
          <p>
            Ikkinchi nozik joy: log vaqti handler'dan boshlanadi. So'rov undan oldin navbatda tursa (masalan, load balancer oldida),
            logda ko'rinmaydi. Shuning uchun vaqt bir necha nuqtada o'lchanadi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="So'rov-javob yetmaganda">
        <p>Bu siklda gapni doim client boshlaydi. Yangilikni server aytishi kerak bo'lsa, boshqa usullar bor:</p>
        <Compare
          head={["Usul", "Qanday", "Mos joyi"]}
          rows={[
            ["So'rov-javob", "Bitta savol, bitta javob", "Ko'p API, sahifa, forma"],
            ["Polling", "Client har N soniyada so'raydi", "Kam o'zgaradigan holat, sodda yechim"],
            ["SSE", "Ulanish ochiq, server ketma-ket xabar yuboradi", "Bildirishnoma, jarayon foizi"],
            ["WebSocket", "Ikki tomon istalgan payt yozadi", "Chat, o'yin, birga tahrirlash"],
          ]}
        />
        <p>Uzoq ish (video qayta ishlash, hisobot) uchun javobni kuttirmang: ishni qabul qilib, holatini keyin so'rashga manzil bering. Bu haqda <Link href="/learn/1-7">1.7-darsda</Link>.</p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: har chaqiruvda yangi client"
          goodLabel="Yaxshi: bitta umumiy client"
          bad={<CodeBlock code={`
            func pay() error {
                c := &http.Client{
                    Transport: &http.Transport{},
                }
                // har safar TCP va TLS
                res, err := c.Get(url)
                // …
            }
          `} />}
          good={<CodeBlock code={`
            var client = &http.Client{
                Timeout: 5 * time.Second,
            }

            func pay() error {
                res, err := client.Get(url)
                // …
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: javob o'qilmadi"
          goodLabel="Yaxshi: oxirigacha o'qildi va yopildi"
          bad={<CodeBlock code={`
            res, err := client.Get(url)
            // err tekshirildi…
            res.Body.Close()
            return res.StatusCode
          `} />}
          good={<CodeBlock code={`
            res, err := client.Get(url)
            // err tekshirildi…
            defer res.Body.Close()
            io.Copy(io.Discard, res.Body)
            return res.StatusCode
          `} />}
        />
        <p>
          Go 1.26 da sinadik, 20 ta ketma-ket so'rov: chapdagi kod ulanishni <strong>0 marta</strong>, o'ngdagi <strong>19 marta</strong>{" "}
          qayta ishlatdi. Javob juda katta yoki cheksiz bo'lishi mumkin bo'lsa, oxirigacha o'qimang: ulanishni yopib yuborish arzonroq.
        </p>
        <ul>
          <li>Avval o'lchang, keyin tezlashtiring: <code>curl -w</code> bir daqiqada yo'nalish beradi.</li>
          <li>Serverda ham, clientda ham timeout qo'ying.</li>
          <li>Ketma-ket so'rovlar sonini kamaytiring yoki mustaqillarini parallel yuboring.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Server logiga qarab: bizda hammasi tez">
          <p>Log faqat server ishini ko'rsatadi. Foydalanuvchi sezgan vaqtni client tomonda yoki tashqi nuqtadan o'lchang.</p>
        </Callout>
        <Callout type="warning" title="Status kodini body'dan keyin yozish">
          <p>Status va header'lar simga birinchi ketadi. Go'da <code>w.Write</code> dan keyin chaqirilgan <code>WriteHeader(500)</code> kech qoladi: client allaqachon 200 olgan. Avval xatoni tekshiring, keyin yozing.</p>
        </Callout>
        <Callout type="danger" title="Status kodini tekshirmaslik">
          <p>Go'da <code>client.Get</code> 404 yoki 500 uchun xato qaytarmaydi: javob keldi, demak sikl muvaffaqiyatli. JavaScript <code>fetch</code> ham shunday. <code>StatusCode</code> yoki <code>res.ok</code> ni o'zingiz tekshiring.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Brauzerga manzil yozib, Enter bosildi. Nima bo'ladi?", a: <p>Brauzer keshlarini tekshiradi, DNS orqali IP topadi, TCP ulanish ochadi, HTTPS bo'lsa TLS kelishuvi bo'ladi. Keyin HTTP so'rov ketadi, server uni router va handler orqali bajaradi, javob qaytadi. Brauzer HTML'ni o'qib, CSS, JS va rasmlar uchun yangi so'rovlar yuboradi, odatda o'sha ulanishning o'zida.</p> },
            { q: "Server logida 20 ms, foydalanuvchida 600 ms. Qayerdan qidirasiz?", a: <p>curl -w yoki brauzerning Network bo'limi bilan bosqichlarga ajrataman. TCP va TLS katta bo'lsa — masofa yoki ulanish qayta ishlatilmayapti. TTFB katta, lekin log kichik bo'lsa — oradagi proxy yoki navbat. Yuklash katta bo'lsa — javob hajmi.</p> },
            { q: "Keep-alive nima beradi va narxi qanday?", a: <p>DNS, TCP va TLS bosqichlarini takrorlamaydi, ya'ni har so'rovda bir necha RTT tejaladi. Narxi: ochiq ulanishlar serverda xotira va fayl deskriptori band qiladi, shuning uchun bo'sh kutish muddati cheklanadi.</p> },
            { q: "TTFB nima va u nimani o'z ichiga oladi?", a: <p>Javobning birinchi bayti kelguncha o'tgan vaqt. curl'da u boshidan hisoblanadi, ya'ni ulanish ham ichida. Shuning uchun raqamni solishtirishdan oldin vosita qayerdan boshlab o'lchashini aniqlayman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Yangi HTTPS ulanish, TLS 1.3, RTT 100 ms, server ishi 50 ms, DNS keshda. Taxminiy vaqt?", options: ["150 ms", "250 ms", "350 ms", "550 ms"], answer: 2, explain: "TCP 100 + TLS 100 + so'rov-javob 100 + server 50 = 350 ms." },
            { q: "Shu ulanishda darrov ikkinchi so'rov yuborildi. Qancha?", options: ["50 ms", "150 ms", "350 ms"], answer: 1, explain: "Ulanish tayyor: 1 RTT + 50 ms. Yo'lning o'zi baribir qoladi." },
            { q: "curl: tcp 0.05, tls 0.10, ttfb 0.90. Birinchi navbatda qayerga qaraysiz?", options: ["DNS sozlamasi", "Sertifikat", "Server ishi yoki undan oldingi navbat", "Javob hajmi"], answer: 2, explain: "TLS'dan keyin 800 ms kutilgan, yo'l esa atigi 50 ms. Qolgani server tomonda." },
            { q: "fetch 500 kodli javob oldi. Promise nima bo'ladi?", options: ["Xato bilan tugaydi", "Muvaffaqiyatli tugaydi, res.ok = false", "Cheksiz kutadi"], answer: 1, explain: "HTTP javobi keldi, demak tarmoq nuqtai nazaridan hammasi joyida. Kodni o'zingiz tekshirasiz." },
            { q: "HTTP/1.1 so'rovida header'lar tugaganini server qanday biladi?", options: ["Content-Length orqali", "Bo'sh qator orqali", "Ulanish yopilganda"], answer: 1, explain: "Bo'sh qator header'larni body'dan ajratadi. Content-Length esa body uzunligini aytadi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. O'zingiz ochadigan saytni o'lchang"
          level="boshlang'ich"
          solution={
            <>
              <p>Biz <code>example.com</code> ni oddiy uy internetidan uch marta o'lchadik (soniya):</p>
              <CodeBlock lang="bash" title="natija" code={`
                dns 0.079  tcp 0.144  tls 0.238  ttfb 0.308
                dns 0.001  tcp 0.068  tls 0.143  ttfb 0.216
                dns 0.001  tcp 0.066  tls 0.137  ttfb 0.208
              `} />
              <p>Birinchisida DNS 79 ms, keyin keshdan 1 ms. RTT taxminan 65 ms (tcp − dns). TTFB − TLS ≈ 70 ms, demak server ishi bir necha ms: vaqtning deyarli hammasi yo'l. Sizda raqamlar boshqa chiqadi.</p>
            </>
          }
        >
          <p><code>curl -w</code> bilan istalgan saytni uch marta o'lchang. RTT qancha? Server ishi taxminan qancha? Nega birinchi marta sekinroq?</p>
        </Exercise>
        <Exercise
          title="2. So'rovga raqam bering"
          level="o'rta"
          solution={
            <>
              <CodeBlock title="requestID middleware" code={`// import "crypto/rand"
func requestID(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        id := r.Header.Get("X-Request-ID")
        if id == "" || len(id) > 64 {
            id = rand.Text()
        }
        w.Header().Set("X-Request-ID", id) // body'dan oldin!

        start := time.Now()
        next.ServeHTTP(w, r)
        // %q: begona matn logda yangi qator ocha olmaydi
        log.Printf("id=%q %s %s %s", id, r.Method, r.URL.Path, time.Since(start).Round(time.Millisecond))
    })
}`} output={`2026/12/24 15:56:47 id="4JTNNVRGZI3XTHLXNJANFA6V3E" GET / 20ms
2026/12/24 15:56:47 id="test-7" GET / 20ms`} />
              <p>Endi foydalanuvchi "xato chiqdi, raqami shu" desa, logdan aynan o'sha so'rovni topasiz. Servis boshqasini chaqirsa, raqamni unga ham uzatadi.</p>
            </>
          }
        >
          <p>
            Middleware yozing: clientdan <code>X-Request-ID</code> kelsa, o'shani oling, bo'lmasa yangisini yarating. Raqam javob header'ida ham,
            logda ham bo'lsin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Yo'l: DNS → TCP → TLS → so'rov → server ishi → javob.",
            "Yangi HTTPS ulanish (TLS 1.3) taxminan 3 RTT, tayyor ulanish 1 RTT oladi.",
            "Server logidagi vaqt — faqat server ishi, foydalanuvchi sezgan vaqt emas.",
            "curl -w bosqichlarni ko'rsatadi; bosqich vaqti — qo'shni raqamlar ayirmasi.",
            "HTTP client'ni bir marta yarating, body'ni o'qib yoping — ulanish qayta ishlatiladi.",
            "404 va 500 ham to'liq javob: status kodini o'zingiz tekshiring.",
            "Avval o'lchang, keyin tezlashtiring.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-5">1.5 Backend dasturchi rollari</Link>.</p>
      </Section>
    </>
  );
}
