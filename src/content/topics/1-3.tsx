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
  StepPlayer,
  Terminal,
  UseCases,
} from "@/components/lesson";
import { AddressFinder } from "@/components/viz/1-3-address-finder";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.3",
  summary: "Client so'raydi, server kutib turib javob beradi. Bular kompyuter turi emas, rol: bitta dastur bir vaqtda ikkalasi ham bo'lishi mumkin.",
  level: "boshlang'ich",
  minutes: 30,
  prerequisites: ["1-1", "1-2"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konimizga ombor dasturi qo'shildi. Uni kassir, sayt va telefondagi ilova ishlatadi. Har birida qoldiqning{" "}
          <strong>o'z nusxasi</strong> tursa, bir soatda uch xil raqam paydo bo'ladi. Qaysi biri to'g'ri?
        </p>
        <p>
          Yechim: qoldiqni bitta dastur yuritadi, qolganlar undan so'raydi. So'raydigan tomon — <strong>client</strong>, javob
          beradigan tomon — <strong>server</strong>. Veb, bank ilovasi, onlayn o'yin va ma'lumotlar bazasi shu oddiy g'oyaga tayanadi.
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: dorixona">
        <Callout type="analogy">
          <p>
            Dorixona belgilangan manzilda ochiq turadi va kutadi. Xaridor keladi, so'raydi, javob oladi, ketadi. Dorixona xaridorni
            izlab ko'chaga chiqmaydi. Xaridor esa dorixona manzilini bilishi shart.
          </p>
          <p>
            Dori tugasa, dorixonaning o'zi ulgurji omborga buyurtma beradi. Shu paytda <strong>u ham xaridor</strong>. Rol vaziyatga
            qarab almashadi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Client va server — rol, kompyuter emas</h3>
        <Compare
          head={["", "Client", "Server"]}
          rows={[
            ["Suhbatni kim boshlaydi", "Doim client", "Kutadi"],
            ["Ishlash vaqti", "Kerak bo'lganda", "Uzluksiz"],
            ["Manzili", "Oldindan bilinishi shart emas", "Ma'lum va o'zgarmas bo'lishi kerak"],
            ["Nechta", "Ko'p", "Bitta yoki bir necha nusxa"],
            ["Misol", "Brauzer, mobil ilova, curl", "Veb-server, PostgreSQL, Redis"],
          ]}
        />
        <p>Noutbukingizda ham server ishlatish mumkin. "Server kompyuter" — shunchaki server dasturlari uchun ajratilgan kompyuter.</p>
        <h3>2. Manzil: host va port</h3>
        <p>
          <strong>Host</strong> — qaysi kompyuter: IP manzil yoki nom. <strong>Port</strong> — o'sha kompyuterdagi qaysi dastur: 1 dan
          65535 gacha raqam. Host — ko'p qavatli uy, port — xonadon raqami.
        </p>
        <Compare
          head={["Port", "Odatda kim"]}
          rows={[
            ["80, 443", "HTTP va HTTPS. Brauzer ularni o'zi qo'shadi, shuning uchun manzilda ko'rinmaydi"],
            ["22", "SSH, serverga masofadan kirish"],
            ["5432", "PostgreSQL"],
            ["6379", "Redis"],
            ["8080, 3000", "Ko'pincha ishlab chiqish paytidagi ilovalar"],
          ]}
        />
        <p>Bu kelishuv, qonun emas: dasturni boshqa portda ham ishga tushirsa bo'ladi. Muhimi — client to'g'ri raqamni bilsin.</p>
        <h3>3. Protokol: umumiy til</h3>
        <p>
          Ulanish yetarli emas, ikki tomon gapning shaklini ham kelishishi kerak. <strong>Protokol</strong> — shu qoidalar: so'rov
          qanday yoziladi, qayerda tugaydi, javob qanday bo'ladi. HTTP — eng mashhuri. Quyida o'zimiz juda sodda protokol o'ylab topamiz.
        </p>
      </Section>

      <Section id="vizual" title="Animatsiyada: rol qanday almashadi">
        <FlowDiagram
          title="Bir so'rov, uchta client-server juftligi"
          height={230}
          interval={2600}
          nodes={[
            { id: "b", label: "Brauzer", icon: "🌐", x: 10, y: 50 },
            { id: "s", label: "Do'kon", icon: "🛒", x: 37, y: 50 },
            { id: "o", label: "Ombor", icon: "🏬", x: 64, y: 50 },
            { id: "d", label: "Baza", icon: "🗄️", x: 90, y: 50 },
          ]}
          steps={[
            { from: "b", to: "s", label: "so'rov", note: "Brauzer — client, do'kon — server." },
            { from: "s", to: "o", label: "so'rov", note: "Endi do'konning o'zi client: ombordan so'raydi." },
            { from: "o", to: "d", label: "so'rov", note: "Ombor ham bazaga nisbatan client. Baza — server." },
            { from: "d", to: "o", label: "3", note: "Javob shu yo'l bilan orqaga qaytadi." },
            { from: "o", to: "s", label: "OK 3", note: "Do'kon javob oldi va yana server roliga qaytdi." },
            { from: "s", to: "b", label: "3 dona bor", note: "Zanjir uzun bo'lsa, kechikishlar qo'shiladi va bitta halqa uzilsa, hamma sezadi." },
          ]}
        />
        <StepPlayer
          title="Server hayoti"
          steps={[
            { title: "1. listen — portni band qilish", body: <p>Server operatsion tizimga aytadi: "9000-portga kelganlar menga". Port band bo'lsa, shu yerda xato chiqadi.</p> },
            { title: "2. accept — kutish", body: <p>Hech kim kelmasa, dastur uxlab turadi va protsessorni deyarli ishlatmaydi.</p> },
            { title: "3. Client keldi", body: <p>Har client uchun <strong>alohida ulanish</strong> ochiladi. Asosiy eshik esa bo'sh qoladi.</p> },
            { title: "4. Ishni alohida oqimga berish", body: <p>Go'da <code>go serve(conn)</code>. Asosiy sikl darrov <code>accept</code> ga qaytadi va keyingi clientni kutadi.</p> },
            { title: "5. Javob va yopish", body: <p>Suhbat tugagach, ulanish yopiladi. Yopilmasa, resurslar sekin-asta tugaydi.</p> },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. O'z serverimiz</h3>
        <p>
          HTTP kutubxonasisiz, toza TCP ustida. <strong>TCP</strong> — ikki dastur orasida baytlarni tartib bilan yetkazadigan aloqa.
          Protokolimiz: client bir qatorda mahsulot kodini yuboradi, server <code>OK son</code> yoki <code>ERR sabab</code> deydi.
        </p>
        <CodeBlock title="stock/main.go" highlight={[14, 21, 26]} code={`package main

import (
    "bufio"
    "fmt"
    "log"
    "net"
    "time"
)

var stock = map[string]int{"kb-1": 3, "ms-1": 0}

func main() {
    ln, err := net.Listen("tcp", ":9000") // 1. portni band qilamiz
    if err != nil {
        log.Fatal(err)
    }
    log.Println("ombor serveri :9000 da kutmoqda")

    for {
        conn, err := ln.Accept() // 2. client kelguncha kutamiz
        if err != nil {
            log.Println("accept:", err)
            continue
        }
        go serve(conn) // 3. har clientga alohida goroutine
    }
}

func serve(conn net.Conn) {
    defer conn.Close()
    conn.SetDeadline(time.Now().Add(10 * time.Second)) // jim turgan client joyni band qilmasin

    in := bufio.NewScanner(conn)
    for in.Scan() { // har qator — bitta so'rov
        id := in.Text()
        if n, ok := stock[id]; ok {
            fmt.Fprintf(conn, "OK %d\\n", n)
        } else {
            fmt.Fprintf(conn, "ERR topilmadi\\n")
        }
    }
}`} />
        <h3>2. Client</h3>
        <p>Server Go'da, client esa istalgan tilda bo'lishi mumkin. Ularni til emas, protokol bog'laydi.</p>
        <CodeTabs
          tabs={[
            {
              label: "Go",
              content: (
                <CodeBlock
                  title="client/main.go"
                  highlight={[13]}
                  code={`package main

import (
    "bufio"
    "fmt"
    "log"
    "net"
    "time"
)

func main() {
    // Suhbatni doim client boshlaydi.
    conn, err := net.DialTimeout("tcp", "localhost:9000", 2*time.Second)
    if err != nil {
        log.Fatal("ulanmadi: ", err)
    }
    defer conn.Close()
    conn.SetDeadline(time.Now().Add(2 * time.Second))

    fmt.Println("server manzili:", conn.RemoteAddr())
    fmt.Println("mening manzilim:", conn.LocalAddr())

    in := bufio.NewScanner(conn)
    for _, id := range []string{"kb-1", "ms-1", "yoq"} {
        fmt.Fprintln(conn, id) // so'rov
        if !in.Scan() {        // javob
            log.Fatal("javob kelmadi: ", in.Err())
        }
        fmt.Printf("%s -> %s\\n", id, in.Text())
    }
}`}
                  output={`server manzili: 127.0.0.1:9000
mening manzilim: 127.0.0.1:46702
kb-1 -> OK 3
ms-1 -> OK 0
yoq -> ERR topilmadi`}
                />
              ),
            },
            { label: "TypeScript (Node.js)", content: <CodeBlock lang="ts" title="client.ts" code={`import { connect } from "node:net";
import { createInterface } from "node:readline";

const conn = connect(9000, "localhost");
conn.setTimeout(2000, () => conn.destroy(new Error("javob kelmadi")));

const lines = createInterface({ input: conn });
lines.on("error", (err) => console.error("xato:", err.message)); // ulanish xatosi ham shu yerga keladi
lines.on("line", (line) => {
  console.log("kb-1 ->", line);
  conn.end();
});

conn.write("kb-1\\n"); // so'rov`} output={`kb-1 -> OK 3`} /> },
          ]}
        />
        <p>
          Natijaga qarang: serverning porti biz bergan 9000, clientniki esa 46702. Uni operatsion tizim vaqtincha berdi, har safar
          boshqa bo'ladi. Shu sabab bitta kompyuterdan serverga bir vaqtda ko'p ulanish ochsa bo'ladi.
        </p>
        <h3>3. Ham server, ham client</h3>
        <p>Do'kon brauzerga HTTP orqali javob beradi, lekin javobni topish uchun o'zi ombor serveriga boradi:</p>
        <CodeBlock title="shop/main.go" highlight={[15, 32]} code={`package main

import (
    "bufio"
    "errors"
    "fmt"
    "log"
    "net"
    "net/http"
    "time"
)

// askStock ichida do'kon CLIENT: ombor serveriga murojaat qiladi.
func askStock(id string) (string, error) {
    conn, err := net.DialTimeout("tcp", "localhost:9000", time.Second)
    if err != nil {
        return "", err
    }
    defer conn.Close()
    conn.SetDeadline(time.Now().Add(time.Second))

    fmt.Fprintln(conn, id)
    in := bufio.NewScanner(conn)
    if !in.Scan() {
        return "", errors.Join(errors.New("ombor javob bermadi"), in.Err())
    }
    return in.Text(), nil
}

// handleStock ichida do'kon SERVER: brauzerga javob beradi.
func handleStock(w http.ResponseWriter, r *http.Request) {
    answer, err := askStock(r.PathValue("id"))
    if err != nil {
        log.Println("ombor:", err)
        http.Error(w, "ombor vaqtincha ishlamayapti", http.StatusServiceUnavailable)
        return
    }
    fmt.Fprintln(w, answer)
}

func main() {
    http.HandleFunc("GET /stock/{id}", handleStock)
    log.Fatal(http.ListenAndServe(":8080", nil))
}`} />
        <Terminal
          title="ombor ishlayapti, keyin o'chiramiz"
          lines={[
            { cmd: "curl -w '%{http_code}' localhost:8080/stock/kb-1", out: "OK 3\n200" },
            { cmd: "# ombor serverini to'xtatdik" },
            { cmd: "curl -w '%{http_code}' localhost:8080/stock/kb-1", out: "ombor vaqtincha ishlamayapti\n503" },
          ]}
        />
        <p>
          Do'kon qulamadi: sababni logga yozdi, foydalanuvchiga esa tushunarli 503 qaytardi. Tashqi serverga ishonadigan har bir client
          shunga tayyor turishi kerak.
        </p>
      </Section>

      <Section id="ulanish" title="Ulanmasa, xato nimani anglatadi?">
        <p>
          Backend dasturchi bu xatolarni tez-tez ko'radi. Yaxshi tomoni: har biri <strong>qaysi bosqichda</strong> to'xtaganini aytadi.
        </p>
        <AddressFinder />
        <Compare
          head={["Xato", "Ma'nosi", "Birinchi tekshiruv"]}
          rows={[
            [<code key="a">no such host</code>, "Nom IP'ga aylanmadi", "Nomning yozilishi, DNS"],
            [<code key="b">connection refused</code>, "Kompyuter bor, portda hech kim yo'q", "Server ishlayaptimi, port to'g'rimi"],
            [<code key="c">i/o timeout</code>, "Umuman javob yo'q", "Firewall, noto'g'ri IP, tarmoq"],
            [<code key="d">address already in use</code>, "Server portni ola olmadi", "Eski nusxa hali ishlab turgandir"],
          ]}
        />
        <Callout type="warning" title="localhost tuzog'i">
          <p>
            <code>localhost</code> — "shu kompyuterning o'zi". Server faqat <code>127.0.0.1:9000</code> ni tinglasa, boshqa
            kompyuterdan ulanib bo'lmaydi: sinab ko'rdik, tarmoq manzili orqali ulanish rad etildi. <code>:9000</code> deb yozilsa,
            hamma manzilda tinglaydi.
          </p>
          <p>
            Docker konteyneri ichida ham <code>localhost</code> konteynerning o'zi. Shuning uchun ilova konteyneri bazani
            odatda <code>localhost</code> dan topa olmaydi.
          </p>
        </Callout>
      </Section>

      <Section id="raqamlar" title="Raqamlarda: ko'p client kelsa">
        <p>
          <code>go serve(conn)</code> dagi <code>go</code> so'zini olib tashlasak nima bo'ladi? Server clientlarga navbat bilan xizmat
          qiladi. Har bir ish 50 ms olsa:
        </p>
        <LineChart
          title="Hamma client javob olguncha o'tgan vaqt"
          source="O'z o'lchovimiz: Go 1.26, lokal TCP, ish o'rnida 50 ms kutish, 5 marta o'lchov medianasi. Kutish protsessorni band qilmaydi; og'ir hisob-kitobda farq yadrolar soni bilan cheklanadi."
          unit="ms"
          xLabel="Bir vaqtdagi clientlar"
          x={[1, 5, 10, 20, 40]}
          series={[
            { name: "Navbat bilan", values: [50, 252, 503, 1006, 2013] },
            { name: "Har biriga goroutine", values: [50, 51, 51, 51, 53] },
          ]}
        />
        <p>
          Backend ishining katta qismi — bazani yoki boshqa servisni kutish. Shu vaqtda boshqalarga xizmat qilmaslik isrof.
          Qanday kutish kerakligi <Link href="/learn/1-7">1.7-darsda</Link> batafsil.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: ombor servisi sekinlashdi">
          <p>
            Ombor servisi o'chmadi, faqat har javobga 30 soniya sarflay boshladi. Do'konda timeout qo'yilmagan edi. Har bir xaridor
            so'rovi do'konda ham 30 soniya osilib qoldi, ochiq ulanishlar to'planib ketdi va omborga aloqasi yo'q sahifalar ham
            ochilmay qoldi.
          </p>
          <p>
            <strong>Yechim:</strong> client tomonda qisqa timeout (kodimizda 1 soniya), xatoda zaxira javob: "qoldiq
            aniqlanmoqda". Bu do'konning asosiy qismini saqlab qoladi.
          </p>
          <p><strong>Saboq:</strong> o'chgan server darrov bilinadi, sekin server esa clientlarini ham o'zi bilan tortib ketadi.</p>
        </Callout>
        <UseCases
          items={[
            { icon: "🗄️", title: "Ma'lumotlar bazasi", body: "PostgreSQL — server, backendingiz — client. 5432-portga ulanasiz." },
            { icon: "🎮", title: "Onlayn o'yin", body: "O'yin holatini server yuritadi, o'yinchi faqat harakatini yuboradi. Aldash shu bilan qiyinlashadi." },
            { icon: "🖨️", title: "Tarmoqdagi printer", body: "Printer — server, ofisdagi kompyuterlar — client." },
            { icon: "🔧", title: "Terminal vositalari", body: "docker buyrug'i — client. Ishni fonda turgan Docker Engine bajaradi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: markazning narxi">
        <Callout type="senior">
          <p>
            Server — yagona haqiqat manbai, shuning uchun tizim sodda. Lekin aynan shu sabab u <strong>yagona nosozlik
            nuqtasi</strong> ham: o'chsa, hamma to'xtaydi. Amalda serverning bir necha nusxasi qo'yiladi. Shunda yangi savol
            tug'iladi: umumiy holat qayerda turadi? Bu <Link href="/learn/1-6">1.6-dars</Link> mavzusi.
          </p>
          <p>
            Yana bir nozik joy: client timeout olsa, server ishni <strong>bajarmagan</strong> degani emas. Balki bajargan, faqat javob
            yetib kelmagan. O'qish so'rovini bemalol takrorlaysiz, pul yechishni esa takroriy so'rovni taniy olmasangiz, takrorlamang.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Muqobil: hamma teng (P2P)">
        <p>
          <strong>P2P</strong> (peer-to-peer) tarmog'ida markaz yo'q: har ishtirokchi ham so'raydi, ham beradi. BitTorrent shunday
          ishlaydi: fayl bo'laklarini boshqa foydalanuvchilardan olasiz va o'zingiz ham tarqatasiz.
        </p>
        <Compare
          head={["Mezon", "Client-server", "P2P"]}
          rows={[
            ["Qoida va nazorat", "Oson, bitta joyda", "Qiyin, hammaning kelishuvi kerak"],
            ["Markaz o'chsa", "Xizmat to'xtaydi", "Qolganlar davom etadi"],
            ["Yuklama oshsa", "Server quvvatini siz oshirasiz", "Ishtirokchilar bilan quvvat ham oshadi"],
            ["Bir-birini topish", "Manzil ma'lum", "Alohida mexanizm kerak"],
            ["Mos joyi", "Do'kon, bank, ko'p biznes tizim", "Fayl tarqatish, blokcheyn, ba'zi video qo'ng'iroqlar"],
          ]}
        />
        <p>
          Aralash usul ham ko'p: video qo'ng'iroqda ishtirokchilar bir-birini server orqali topadi, imkon bo'lsa, tasvirni to'g'ridan-to'g'ri
          almashadi.
        </p>
        <h3>Qalin va yupqa client</h3>
        <p>
          <strong>Yupqa client</strong> deyarli faqat ko'rsatadi, ishni server qiladi (masalan, bankomat). <strong>Qalin client</strong>{" "}
          ko'p ishni o'zi bajaradi (masalan, oflayn ishlaydigan muharrir). Qalin client tez va internetsiz ham ishlaydi, lekin uni
          yangilash va ma'lumotni moslash qiyinroq.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: cheksiz kutish"
          goodLabel="Yaxshi: ulanish va javobga muddat"
          bad={<CodeBlock code={`
            conn, err := net.Dial("tcp", addr)
            // server jim tursa, shu yerda
            // abadiy qolib ketamiz
            in.Scan()
          `} />}
          good={<CodeBlock code={`
            conn, err := net.DialTimeout(
                "tcp", addr, time.Second)
            // err tekshiriladi…
            conn.SetDeadline(
                time.Now().Add(time.Second))
          `} />}
        />
        <DoDont
          badLabel="Yomon: manzil kod ichida"
          goodLabel="Yaxshi: manzil sozlamadan"
          bad={<CodeBlock code={`
            const addr = "10.0.3.17:9000"
          `} />}
          good={<CodeBlock code={`
            addr := os.Getenv("STOCK_ADDR")
            if addr == "" {
                log.Fatal("STOCK_ADDR kerak")
            }
          `} />}
        />
        <ul>
          <li>Ulanishni doim yoping: Go'da ochilgan zahoti <code>defer conn.Close()</code>.</li>
          <li>Serverga ham muddat qo'ying: jim turgan client joyni band qilmasin.</li>
          <li>Bazani internetga ochmang. Uning clienti — faqat backendingiz.</li>
          <li>Real loyihada o'z protokolingizni o'ylab topmang: HTTP yoki gRPC'da xatolar, vositalar va kutubxonalar tayyor.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Port band">
          <p>
            Serverni ikkinchi marta ishga tushirsangiz: <code>listen tcp :9000: bind: address already in use</code>. Linux'da{" "}
            <code>ss -ltnp</code> kim band qilganini ko'rsatadi. Begona dasturni to'xtatishdan oldin nima ekanini aniqlang.
          </p>
        </Callout>
        <Callout type="warning" title="Bitta o'qish — bitta xabar deb o'ylash">
          <p>
            TCP baytlar oqimi: xabar bo'laklarga bo'linib yoki ikkitasi yopishib kelishi mumkin. Shuning uchun protokolda chegara kerak.
            Bizda bu — qator oxiri, <code>bufio.Scanner</code> uni topib beradi.
          </p>
        </Callout>
        <Callout type="danger" title="Client muloyim deb o'ylash">
          <p>Serverga istalgan dastur ulanib, istalgan narsani yuborishi mumkin. Uzunlik va vaqtni cheklang, noma'lum buyruqqa xato qaytaring.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Client-server modelini tushuntiring.", a: <p>Client so'rov yuboradi, server ma'lum manzilda kutib, javob beradi. Suhbatni client boshlaydi. Bular rol: backend brauzerga server, bazaga esa client.</p> },
            { q: "connection refused va timeout farqi nima?", a: <p>Refused — kompyuterga yetdik, u "bu portda hech kim yo'q" deb darrov rad etdi. Timeout — hech qanday javob yo'q: firewall paketni tashlab yuborgan, manzil noto'g'ri yoki tarmoqda muammo. Birinchisida avval serverning ishlashini, ikkinchisida tarmoq yo'lini tekshiraman.</p> },
            { q: "Bitta portda minglab client qanday ishlaydi?", a: <p>Har ulanish to'rtta qiymat bilan farqlanadi: client IP, client port, server IP, server port. Server porti bir xil bo'lsa ham, client tomoni har xil. Shuning uchun server bitta portda ko'p ulanishni ajrata oladi.</p> },
            { q: "Server client bilan suhbatni o'zi boshlay oladimi?", a: <p>Klassik modelda yo'q. Lekin client ochgan ulanish yopilmasa, server unga istalgan payt xabar yuboradi: WebSocket va SSE shunday. Push bildirishnomada esa qurilma oldindan bildirishnoma xizmatiga ulangan bo'ladi.</p> },
            { q: "Timeout'dan keyin so'rovni takrorlash xavfsizmi?", a: <p>Amalga bog'liq. O'qish uchun ha. Yozishda server ishni bajargan, faqat javob yo'qolgan bo'lishi mumkin, shuning uchun takroriy so'rovni taniydigan kalit (idempotency key) kerak.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Backend PostgreSQL'dan ma'lumot so'rayapti. Shu paytda backend kim?", options: ["Server", "Client", "Ikkalasi ham emas"], answer: 1, explain: "So'rayotgan tomon — client. Brauzerga nisbatan esa u server." },
            { q: "connection refused chiqdi. Eng ehtimolli sabab?", options: ["Nom noto'g'ri yozilgan", "Portda server ishlamayapti", "Internet juda sekin", "JSON xato"], answer: 1, explain: "Kompyuter topildi va javob berdi, lekin bu portni hech bir dastur tinglamayapti." },
            { q: "10 ta client, har biriga 50 ms kutish. Navbat bilan ishlaydigan server hammasini qancha vaqtda tugatadi?", options: ["~50 ms", "~100 ms", "~500 ms", "~5 s"], answer: 2, explain: "10 × 50 ms. O'lchovimizda 503 ms chiqdi. Goroutine bilan 51 ms." },
            { q: "Konteynerdagi ilova localhost:5432 ga ulanmoqchi, baza boshqa konteynerda. Nima bo'ladi?", options: ["Ishlaydi", "Ilova bazani o'z konteyneridan izlaydi va topa olmaydi", "Docker o'zi to'g'rilaydi"], answer: 1, explain: "localhost odatda konteynerning o'zi. Baza konteynerining tarmoqdagi nomi kerak." },
            { q: "To'lov so'rovi timeout bo'ldi. To'g'ri xulosa?", options: ["Pul yechilmagan", "Pul yechilgan", "Noma'lum: holatni tekshirish kerak"], answer: 2, explain: "Javob yo'qolgani ish bajarilmaganini bildirmaydi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Xatoni toping"
          level="boshlang'ich"
          solution={
            <ol>
              <li>Server ishlamayapti yoki boshqa portda: jarayon va <code>ss -ltn</code> ni tekshiring.</li>
              <li>Server faqat <code>127.0.0.1</code> ni tinglayapti yoki firewall to'syapti.</li>
              <li>Tarmoqda emas, ilovada xato: ulanish bo'lgan, HTTP javob kelgan. Server logini o'qing.</li>
            </ol>
          }
        >
          <p>Har holatda birinchi navbatda nimani tekshirasiz?</p>
          <ol>
            <li>O'z kompyuteringizda <code>curl localhost:8080</code> — connection refused.</li>
            <li>O'zingizda ishlaydi, hamkasbingiz IP orqali ulana olmaydi.</li>
            <li>curl javob oldi, lekin 500 kodi bilan.</li>
          </ol>
        </Exercise>
        <Exercise
          title="2. Protokolni kengaytiring"
          level="o'rta"
          solution={
            <CodeBlock title="yechim" code={`var mu sync.Mutex // stock'ni bir vaqtda ko'p goroutine o'zgartiradi

func handle(line string) string {
    mu.Lock()
    defer mu.Unlock()

    cmd, id, _ := strings.Cut(line, " ")
    n, ok := stock[id]
    switch {
    case cmd != "GET" && cmd != "TAKE":
        return "ERR noma'lum buyruq"
    case !ok:
        return "ERR topilmadi"
    case cmd == "GET":
        return fmt.Sprintf("OK %d", n)
    case n == 0:
        return "ERR tugagan"
    }
    stock[id] = n - 1
    return fmt.Sprintf("OK %d", n-1)
}

// serve ichida: fmt.Fprintln(conn, handle(in.Text()))`} />
          }
        >
          <p>
            Ombor serveriga buyruqlar qo'shing: <code>GET kb-1</code> qoldiqni aytadi, <code>TAKE kb-1</code> bittasini oladi. Tugagan bo'lsa —{" "}
            <code>ERR tugagan</code>. 10 ta client bir vaqtda <code>TAKE</code> yuborsa, 3 donadan aynan 3 tasi olsin.
          </p>
          <p>Sinash uchun: <code>{"printf 'TAKE kb-1\\n' | nc -q1 localhost 9000"}</code></p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Client suhbatni boshlaydi, server ma'lum manzilda kutib, javob beradi.",
            "Bu rollar: bitta backend brauzerga server, bazaga client.",
            "Host — qaysi kompyuter, port — undagi qaysi dastur, protokol — umumiy til.",
            "refused — portda hech kim yo'q; timeout — javob yo'q; no such host — nom topilmadi.",
            "Server clientlarni parallel qabul qilsin, aks holda kutish vaqtlari qo'shilib ketadi.",
            "Har bir tashqi chaqiruvga timeout qo'ying: sekin server o'chganidan xavfliroq.",
            "Timeout \"bajarilmadi\" degani emas, \"noma'lum\" degani.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-4">1.4 So'rov-javob sikli</Link>.</p>
      </Section>
    </>
  );
}
