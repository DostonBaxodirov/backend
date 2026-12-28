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
import { Goroutines } from "@/components/viz/1-9-goroutines";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.9",
  summary: "Go nega backend uchun ko'p tanlanadi: sodda sintaksis, yengil goroutine'lar, bitta tayyor fayl. Kuchli va zaif tomonlari, real servis va tuzoqlari.",
  level: "boshlang'ich",
  minutes: 35,
  prerequisites: ["1-4", "1-7"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Oldingi darslarda Go kodini ko'p yozdik, lekin <strong>nega aynan Go</strong> degan savolga javob bermadik. Endi tilning o'ziga
          backend dasturchi ko'zi bilan qaraymiz: qaysi muammoni yechadi, qayerda noqulay.
        </p>
        <p>
          Go 2009-yilda Google'da ochiq e'lon qilingan, 1.0 versiyasi 2012-yilda chiqqan. Mualliflari — Robert Griesemer, Rob Pike va Ken
          Thompson. Maqsad: katta jamoa yozadigan katta tarmoq dasturlari uchun <strong>tez yig'iladigan, oson o'qiladigan</strong> va
          ko'p yadrodan foydalana oladigan til.
        </p>
        <Callout type="info">
          <p>Bu dars — tanlash va boshlash uchun umumiy rasm, til darsligi emas. Sintaksisni to'liq o'rganish uchun rasmiy <em>A Tour of Go</em> qulay.</p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: oshxona pichog'i">
        <Callout type="analogy">
          <p>
            Ba'zi tillar — yuzta asbobli to'plam: har ishga maxsusi bor, lekin qaysi birini olishni o'rganish kerak. Go — bitta yaxshi
            oshpaz pichog'i. Asbob kam, hamma uni bir xil ushlaydi, yangi oshpaz birinchi kuniyoq ishga kirishadi.
          </p>
          <p>Narxi ham shu: ba'zi nozik ishda maxsus asbob qulayroq bo'lardi, siz esa bir oz ko'proq kesasiz. Go'da kod ko'pincha uzunroq, lekin kutilmagan joyi kamroq.</p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Go'ni Go qilgan to'rt narsa">
        <h3>1. Bitta faylga yig'iladi</h3>
        <p>
          <code>go build</code> mashina kodiga aylantiradi. Serverga alohida interpretator yoki virtual mashina o'rnatilmaydi. Boshqa tizim
          uchun yig'ish — bitta muhit o'zgaruvchisi.
        </p>
        <h3>2. Goroutine: arzon parallel ish</h3>
        <p>
          <strong>Goroutine</strong> — Go o'zi boshqaradigan yengil oqim. Operatsion tizim oqimlari oz, goroutine'lar esa minglab
          bo'lishi mumkin. Go <strong>scheduler</strong>'i ularni oqimlarga taqsimlaydi: biri tarmoqni kutsa, oqim boshqasiga beriladi.
        </p>
        <p>Shu sabab <code>net/http</code> har ulanishga bitta goroutine ochadi va siz oddiy, ketma-ket kod yozasiz. <code>async</code> va <code>await</code> kerak emas.</p>
        <h3>3. Xato — oddiy qiymat</h3>
        <p>Exception yo'q. Funksiya xatoni natija bilan birga qaytaradi, siz shu joyda qaror qilasiz. Kod uzayadi, lekin qayerda yiqilishi mumkinligi ko'rinib turadi.</p>
        <h3>4. Kichik interface'lar</h3>
        <p>
          <strong>Interface</strong> — kerakli metodlar ro'yxati. Turda shu metodlar bo'lsa, u avtomatik yaraydi, "men buni bajaraman" deb
          e'lon qilish shart emas. Testda haqiqiy baza o'rniga soxtasini qo'yish shu tufayli oson.
        </p>
      </Section>

      <Section id="vizual" title="Goroutine'lar yadroni qanday bo'lishadi">
        <Goroutines />
        <p>Ikki ish turini 1 va 4 yadroda solishtiring. Go'ning asosiy yutug'i — birinchisida: backend ishining ko'pi baza va tarmoqni kutish.</p>
        <FlowDiagram
          title="Koddan serverga: bitta fayl yo'li"
          height={230}
          interval={2500}
          nodes={[
            { id: "s", label: "main.go", icon: "📝", x: 10, y: 50 },
            { id: "t", label: "test, vet", icon: "🧪", x: 37, y: 50 },
            { id: "b", label: "Bitta fayl", icon: "📦", x: 64, y: 50 },
            { id: "p", label: "Server", icon: "🖥️", x: 90, y: 50 },
          ]}
          steps={[
            { from: "s", to: "t", label: "go test", note: "Test, formatlash va oddiy xatolarni topish til bilan birga keladi." },
            { from: "t", to: "s", label: "xato", kind: "error", note: "go vet va race detector muammoni production'dan oldin ko'rsatadi." },
            { from: "t", to: "b", label: "go build", note: "Kutubxonalar ham shu fayl ichida." },
            { from: "b", to: "p", label: "nusxalash", note: "Serverda Go o'rnatilgan bo'lishi shart emas. Konteyner ham kichik bo'ladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. To'liq kichik servis</h3>
        <p>
          <Link href="/learn/1-4">1.4-darsdagi</Link> mahsulot API'si, endi production'ga yaqinroq: ombor interface ortida, xatolar
          ajratilgan, to'xtash muloyim. Tashqi kutubxona <strong>yo'q</strong>.
        </p>
        <CodeTabs
          tabs={[
            { label: "Servis", content: <CodeBlock title="api/main.go" highlight={[23, 42, 63, 79]} code={`package main

import (
    "context"
    "encoding/json"
    "errors"
    "log"
    "net/http"
    "os/signal"
    "syscall"
    "time"
)

type Product struct {
    ID    string \`json:"id"\`
    Name  string \`json:"name"\`
    Price int    \`json:"price"\`
}

var ErrNotFound = errors.New("mahsulot topilmadi")

// Store — xulq ro'yxati. Kim shu metodga ega bo'lsa, o'sha yaraydi.
type Store interface {
    Product(ctx context.Context, id string) (Product, error)
}

type MemoryStore map[string]Product

func (m MemoryStore) Product(_ context.Context, id string) (Product, error) {
    p, ok := m[id]
    if !ok {
        return Product{}, ErrNotFound
    }
    return p, nil
}

func newHandler(s Store) http.Handler {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /api/products/{id}", func(w http.ResponseWriter, r *http.Request) {
        p, err := s.Product(r.Context(), r.PathValue("id"))
        switch {
        case errors.Is(err, ErrNotFound):
            writeJSON(w, http.StatusNotFound, map[string]string{"error": "topilmadi"})
        case err != nil:
            log.Println("product:", err)
            writeJSON(w, http.StatusInternalServerError, map[string]string{"error": "ichki xato"})
        default:
            writeJSON(w, http.StatusOK, p)
        }
    })
    return mux
}

func writeJSON(w http.ResponseWriter, code int, v any) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(code)
    if err := json.NewEncoder(w).Encode(v); err != nil {
        log.Println("javob yozilmadi:", err)
    }
}

func main() {
    ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
    defer stop()

    store := MemoryStore{"kb-1": {ID: "kb-1", Name: "Klaviatura", Price: 350_000}}
    srv := &http.Server{Addr: ":18080", Handler: newHandler(store), ReadHeaderTimeout: 5 * time.Second}

    go func() {
        if err := srv.ListenAndServe(); !errors.Is(err, http.ErrServerClosed) {
            log.Fatal(err)
        }
    }()

    <-ctx.Done() // Ctrl+C yoki deploy signali
    log.Println("to'xtayapman, boshlangan so'rovlarni kutaman")
    end, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()
    if err := srv.Shutdown(end); err != nil {
        log.Println("shutdown:", err)
    }
}`} /> },
            { label: "Test", content: <CodeBlock title="api/main_test.go" highlight={[12, 29]} code={`package main

import (
    "context"
    "errors"
    "net/http/httptest"
    "strings"
    "testing"
)

// brokenStore ham Store: bazasi yiqilgan holatni taqlid qiladi.
type brokenStore struct{}

func (brokenStore) Product(context.Context, string) (Product, error) {
    return Product{}, errors.New("baza javob bermadi: 10.0.0.5")
}

func TestProduct(t *testing.T) {
    ok := MemoryStore{"kb-1": {ID: "kb-1", Name: "Klaviatura", Price: 350_000}}
    tests := []struct {
        name  string
        store Store
        path  string
        code  int
        body  string
    }{
        {"bor", ok, "/api/products/kb-1", 200, "Klaviatura"},
        {"yo'q", ok, "/api/products/zz", 404, "topilmadi"},
        {"baza yiqildi", brokenStore{}, "/api/products/kb-1", 500, "ichki xato"},
    }
    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            w := httptest.NewRecorder()
            newHandler(tt.store).ServeHTTP(w, httptest.NewRequest("GET", tt.path, nil))
            if w.Code != tt.code || !strings.Contains(w.Body.String(), tt.body) {
                t.Errorf("javob: %d %s", w.Code, w.Body)
            }
            if strings.Contains(w.Body.String(), "10.0.0.5") {
                t.Error("ichki tafsilot tashqariga chiqdi")
            }
        })
    }
}`} output={`--- PASS: TestProduct (0.00s)
    --- PASS: TestProduct/bor (0.00s)
    --- PASS: TestProduct/yo'q (0.00s)
    --- PASS: TestProduct/baza_yiqildi (0.00s)
PASS`} /> },
          ]}
        />
        <p>
          Testga qarang: tarmoq ham, baza ham kerak bo'lmadi. "Baza yiqildi" holatini uch qatorli <code>brokenStore</code> yasab berdi va
          test ichki manzil tashqariga chiqmasligini ham tekshirdi.
        </p>
        <CodeBlock
          lang="bash"
          title="yig'ish va ishga tushirish"
          code={`
            go build -trimpath -ldflags='-s -w' -o api ./api
            GOOS=linux GOARCH=arm64 go build -o api-arm ./api   # boshqa protsessor uchun
            ./api &
            curl localhost:18080/api/products/kb-1
            curl localhost:18080/api/products/zz
            kill -TERM %1
          `}
          output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}
2026/12/24 17:29:32 to'xtayapman, boshlangan so'rovlarni kutaman`}
        />
        <p>Bizda fayl hajmi 6 MB chiqdi, ikki so'rovdan keyin dastur 8,6 MB xotira ishlatdi (Go 1.26, Linux).</p>

        <h3>2. Goroutine, channel va muddat birga</h3>
        <p>
          Uch sotuvchidan narx so'raymiz, lekin 200 ms dan ortiq kutmaymiz. <strong>Channel</strong> — goroutine'lar orasida qiymat
          uzatadigan quvur, <code>select</code> esa qaysi biri oldin tayyor bo'lsa, o'shani oladi.
        </p>
        <CodeBlock title="price/main.go" highlight={[24, 27, 35, 40]} code={`package main

import (
    "context"
    "fmt"
    "time"
)

type quote struct {
    seller string
    price  int
}

// ask sotuvchidan narx so'raydi; ctx tugasa, kutishni to'xtatadi.
func ask(ctx context.Context, seller string, price int, delay time.Duration, out chan<- quote) {
    select {
    case <-time.After(delay): // tarmoq o'rnida
        out <- quote{seller, price}
    case <-ctx.Done():
    }
}

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 200*time.Millisecond)
    defer cancel()

    out := make(chan quote, 3) // joy yetarli: hech bir goroutine osilib qolmaydi
    go ask(ctx, "A do'kon", 355_000, 50*time.Millisecond, out)
    go ask(ctx, "B do'kon", 349_000, 120*time.Millisecond, out)
    go ask(ctx, "C do'kon", 310_000, 3*time.Second, out) // juda sekin

    var best quote
    for range 3 {
        select {
        case q := <-out:
            fmt.Println("keldi:", q.seller, q.price)
            if best.price == 0 || q.price < best.price {
                best = q
            }
        case <-ctx.Done():
            fmt.Println("vaqt tugadi, borini olamiz")
            fmt.Println("eng arzoni:", best.seller, best.price)
            return
        }
    }
    fmt.Println("eng arzoni:", best.seller, best.price)
}`} output={`keldi: A do'kon 355000
keldi: B do'kon 349000
vaqt tugadi, borini olamiz
eng arzoni: B do'kon 349000`} />
        <p>Sekin sotuvchi butun sahifani ushlab qolmadi. <code>ctx</code> tugashi bilan uning goroutine'i ham to'xtaydi, osilib qolmaydi.</p>

        <h3>3. Xatoga kontekst qo'shish</h3>
        <CodeBlock title="wrap/main.go" highlight={[14, 22]} code={`package main

import (
    "errors"
    "fmt"
)

var ErrNotFound = errors.New("mahsulot topilmadi")

func load(id string) error { return ErrNotFound }

func order(id string) error {
    if err := load(id); err != nil {
        return fmt.Errorf("buyurtma %s: %w", id, err) // %w asl xatoni saqlaydi
    }
    return nil
}

func main() {
    err := order("kb-9")
    fmt.Println(err)
    fmt.Println(errors.Is(err, ErrNotFound))
}`} output={`buyurtma kb-9: mahsulot topilmadi
true`} />
        <p>Har qavat o'z ma'lumotini qo'shadi, <code>errors.Is</code> esa ichkaridagi asl xatoni taniydi. Yuqorida 404 yoki 500 ni shunga qarab tanladik.</p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Goroutine qancha xotira oladi?</h3>
        <LineChart
          title="Kutib turgan goroutine'lar egallagan xotira"
          source="O'z o'lchovimiz: Go 1.26, Linux amd64, jarayon xotirasining (RSS) o'sishi. Goroutine'lar hech narsa qilmay kutadi; real ishda har birining o'z ma'lumoti qo'shiladi."
          unit="MB"
          xLabel="Goroutine'lar soni"
          x={[1000, 10000, 50000, 100000]}
          series={[{ name: "Xotira", values: [3.3, 27, 132, 264] }]}
        />
        <p>Bittasi taxminan 2,7 KB. 100 000 tasi uchun operatsion tizim oqimi atigi 13 ta edi.</p>
        <h3>Hisob-kitob yadrolarga qanday bo'linadi?</h3>
        <LineChart
          title="24 ta og'ir hisob (SHA-256) uchun ketgan vaqt"
          source="O'z o'lchovimiz: Go 1.26, Intel i5-12400 (6 yadro, 12 oqim), GOMAXPROCS o'zgartirilgan, 5 marta o'lchov medianasi."
          unit="ms"
          xLabel="Ruxsat etilgan oqimlar (GOMAXPROCS)"
          x={[1, 2, 4, 6, 12]}
          series={[{ name: "Vaqt", values: [672, 337, 171, 120, 78] }]}
        />
        <p>6 gacha deyarli teng bo'linadi. 12 da yutuq kamroq, chunki haqiqiy yadro 6 ta, qolgani ularning ikkinchi oqimi.</p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: bildirishnoma servisi (namunaviy)">
          <p>
            Do'kon ilovasida 50 000 xaridor doimiy ulanish (WebSocket) ochib turadi va "kuryer yo'lda" xabarini kutadi. Ularning
            deyarli hammasi istalgan paytda jim turibdi.
          </p>
          <p>
            <strong>Qaror:</strong> Go. Har ulanishga bitta goroutine: kod oddiy, "o'qi, kut, yoz". Yuqoridagi o'lchovdan
            goroutine'larning o'zi taxminan 130 MB, ulanish buferlari bilan bir necha barobar ko'proq bo'ladi, shuning uchun oldindan sinov o'tkaziladi.
          </p>
          <p>
            <strong>Ehtiyot chorasi:</strong> har goroutine qachon tugashi aniq bo'lsin. Ulanish uzilganda to'xtamagan goroutine'lar
            sekin-asta xotirani to'ldiradi. Goroutine soni monitoringga chiqariladi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🐳", title: "Docker, Kubernetes", body: "Konteyner dunyosining asosiy vositalari Go'da yozilgan. Terraform va Prometheus ham." },
            { icon: "🔌", title: "API va gateway", body: "Ko'p ulanish, kam hisob, tez ishga tushish: tilning eng qulay maydoni." },
            { icon: "🧰", title: "Buyruq qatori vositalari", body: "Foydalanuvchiga bitta fayl berasiz, hech narsa o'rnatmaydi." },
            { icon: "📨", title: "Navbat worker'lari", body: "Cheklangan sondagi goroutine navbatdan ish oladi, 1.7-darsdagi kabi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: GC va scheduler">
        <Callout type="senior">
          <p>
            <strong>Xotira.</strong> Go keraksiz xotirani o'zi tozalaydi (<strong>garbage collector</strong>, GC). U asosan dastur bilan
            yonma-yon ishlaydi, to'liq to'xtash juda qisqa. Lekin bepul emas: ko'p kichik obyekt yaratsangiz, GC protsessor vaqtini oladi.
            Birinchi chora — sozlash emas, ortiqcha ajratishni kamaytirish; qayerdaligini <code>pprof</code> ko'rsatadi.
          </p>
          <p>
            <strong>Konteyner.</strong> Xotira chegarasi 512 MB bo'lsa, Go buni o'zidan bilmaydi. <code>GOMEMLIMIT</code> ni chegaradan bir oz past
            qo'ysangiz, GC oldindan faollashadi. Protsessor chegarasini esa Go 1.25 dan boshlab Linux'da runtime o'zi hisobga oladi.
          </p>
          <p>
            <strong>Moslik va'dasi.</strong> Go 1 uchun yozilgan kod yangi 1.x versiyalarda ham yig'ilishi kerak. Yangilash
            odatda og'riqsiz, bu uzoq yashaydigan backend uchun katta qiymat.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Go, qachon emas?">
        <Compare
          head={["Vaziyat", "Go mosmi?", "Sababi"]}
          rows={[
            ["Tarmoq servisi, ko'p parallel so'rov", "Ha", "Goroutine va tayyor net/http"],
            ["Infratuzilma vositasi, CLI", "Ha", "Bitta fayl, har tizimga yig'iladi"],
            ["Katta jamoa, uzoq yashaydigan kod", "Ha", "Bir xil uslub, moslik va'dasi"],
            ["Ma'lumot tahlili, ML", "Odatda yo'q", "Asosiy kutubxonalar Python'da"],
            ["Tayyor admin panelli tez prototip", "Ko'pincha yo'q", "Django, Rails kabi hammasi ichida framework tezroq"],
            ["GC to'xtashi mumkin bo'lmagan tizim", "Yo'q", "Rust yoki C++ to'liq nazorat beradi"],
            ["Murakkab turlar bilan modellashtirish", "Bahsli", "Enum va pattern matching kabi imkoniyatlar kam"],
          ]}
        />
        <p>Kutubxona tanlashda ham Go odati bor: avval standart kutubxona, keyin kichik paket. Ko'p loyihada router, baza drayveri va test uchun shu yetadi. Tillarni bitta mezonda <Link href="/learn/1-19">1.19-darsda</Link> solishtiramiz.</p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: xato yutildi"
          goodLabel="Yaxshi: kontekst bilan uzatildi"
          bad={<CodeBlock code={`
            p, _ := store.Product(ctx, id)
            // p bo'sh, narxi 0 so'm!
            charge(p.Price)
          `} />}
          good={<CodeBlock code={`
            p, err := store.Product(ctx, id)
            if err != nil {
                return fmt.Errorf(
                    "narx %s: %w", id, err)
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: tugashi noma'lum goroutine"
          goodLabel="Yaxshi: to'xtash yo'li bor"
          bad={<CodeBlock code={`
            go func() {
                for {
                    refresh()
                    time.Sleep(time.Minute)
                }
            }()
          `} />}
          good={<CodeBlock code={`
            t := time.NewTicker(time.Minute)
            defer t.Stop()
            for {
                select {
                case <-t.C:
                    refresh(ctx)
                case <-ctx.Done():
                    return
                }
            }
          `} />}
        />
        <ul>
          <li>Testlarni <code>go test -race ./...</code> bilan yuriting, kamida CI'da.</li>
          <li><code>context.Context</code> — birinchi parametr, tarmoqqa chiqadigan har funksiyada.</li>
          <li>Interface'ni ishlatadigan tomonda va kichik qilib e'lon qiling.</li>
          <li>Papka tuzilishini oddiydan boshlang. Bir faylli servis ham normal.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Umumiy o'zgaruvchi himoyasiz">
          <p>1000 ta goroutine bitta sonni bittadan oshirdi. To'rt marta ishga tushirdik: natija 1000 emas, <strong>965, 950, 996, 945</strong>. Race detector aniq qatorni ko'rsatdi:</p>
        </Callout>
        <CodeBlock title="race/main.go" highlight={[12]} code={`package main

import (
    "fmt"
    "sync"
)

func main() {
    sold := 0
    var wg sync.WaitGroup
    for range 1000 {
        wg.Go(func() { sold++ }) // himoyasiz umumiy o'zgaruvchi
    }
    wg.Wait()
    fmt.Println(sold)
}`} output={`$ go run -race ./race
==================
WARNING: DATA RACE
…`} />
        <p>Yechim: <code>atomic.Int64</code>, <code>sync.Mutex</code> yoki natijani channel orqali yig'ish.</p>
        <p>Yana ikkita mashhur tuzoq bitta dasturda:</p>
        <CodeBlock title="traps/main.go" highlight={[11, 17]} code={`package main

import "fmt"

type MyErr struct{}

func (*MyErr) Error() string { return "xato" }

func check() error {
    var e *MyErr // nil
    return e     // interface ichida tur bor, demak u nil emas
}

func main() {
    all := []string{"kb-1", "ms-1", "mn-1"}
    first := all[:1]
    first = append(first, "YANGI") // o'sha xotiraga yozdi
    fmt.Println(all)

    fmt.Println(check() == nil)
}`} output={`[kb-1 YANGI mn-1]
false`} />
        <ul>
          <li><strong>Umumiy xotira.</strong> <code>first</code> va <code>all</code> bitta massivga qaraydi, <code>append</code> begona elementni bosib ketdi. Nusxa kerak bo'lsa — <code>slices.Clone</code>.</li>
          <li><strong>nil bo'lmagan nil.</strong> Interface ichida tur ham saqlanadi. Xato yo'q bo'lsa, o'zgaruvchini emas, to'g'ridan-to'g'ri <code>nil</code> qaytaring.</li>
        </ul>
        <Callout type="warning" title="Goroutine tekin deb o'ylash">
          <p>O'zi arzon, lekin u ochadigan baza ulanishi arzon emas. Bir vaqtdagi ishlarni cheklash usuli <Link href="/learn/1-7">1.7-dars</Link> mashqida bor.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Goroutine operatsion tizim oqimidan nimasi bilan farq qiladi?", a: <p>Uni Go runtime boshqaradi, kichik va o'sadigan stack bilan boshlanadi, almashinuvi arzon. Ko'p goroutine oz sonli OS oqimiga taqsimlanadi. Tarmoqni kutgan goroutine oqimni band qilmaydi.</p> },
            { q: "Channel va mutex: qachon qaysi biri?", a: <p>Ma'lumot yoki ishni bir goroutine'dan boshqasiga uzatsam — channel. Umumiy holatni qisqa muddat himoya qilsam (hisoblagich, map) — mutex, u soddaroq va odatda tezroq.</p> },
            { q: "Goroutine leak nima va qanday topasiz?", a: <p>Hech qachon tugamaydigan goroutine: masalan, hech kim o'qimaydigan channel'ga yozib turib qolgan. Belgisi — goroutine soni va xotiraning to'xtovsiz o'sishi. pprof'ning goroutine profili qayerda turganini ko'rsatadi. Oldini olish: context, buferli channel, aniq tugash sharti.</p> },
            { q: "Go'da xatolar bilan qanday ishlaysiz?", a: <p>Xatoni darrov tekshiraman, %w bilan kontekst qo'shib yuqoriga uzataman, errors.Is yoki errors.As bilan tanib olaman. Logga bir marta, eng yuqori qavatda yozaman. panic'ni oddiy xatolar uchun ishlatmayman.</p> },
            { q: "Yangi loyihaga nega Go'ni tanlamagan bo'lardingiz?", a: <p>Asosiy ish ML yoki tahlil bo'lsa, jamoa boshqa tilda kuchli bo'lsa, tayyor adminli CRUD bir haftada kerak bo'lsa yoki xotira ustidan to'liq nazorat shart bo'lsa.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Hisob-kitob ko'p ish, 1 yadro, 8 goroutine. Goroutine'siz yechimga nisbatan nima o'zgaradi?", options: ["8 barobar tez", "Deyarli hech narsa", "2 barobar tez"], answer: 1, explain: "Bitta yadro bir paytda bitta hisobni bajaradi. Goroutine kutish paytini to'ldiradi, hisobni tezlashtirmaydi." },
            { q: "Turni interface'ga moslash uchun nima yozish kerak?", options: ["implements so'zi", "Kerakli metodlar bo'lsa yetadi", "Ro'yxatdan o'tkazish"], answer: 1, explain: "MemoryStore va brokenStore hech narsa e'lon qilmadi, faqat Product metodi bor edi." },
            { q: "fmt.Errorf ichida %w nega ishlatiladi?", options: ["Matnni chiroyli qilish uchun", "Asl xatoni saqlab, errors.Is bilan tanish uchun", "Xatoni logga yozish uchun"], answer: 1, explain: "%v faqat matnni qo'shadi, %w esa xatoni o'rab, zanjirni saqlaydi." },
            { q: "price misolida channel buferi nega 3?", options: ["Tezroq ishlashi uchun", "Asosiy funksiya erta chiqsa ham, yozuvchi osilib qolmasligi uchun", "Go shuni talab qiladi"], answer: 1, explain: "Hech kim o'qimasa ham, uchala javobga joy bor. Aks holda goroutine yozishda abadiy qolishi mumkin edi." },
            { q: "Qaysi buyruq poyga holatini (data race) topishga yordam beradi?", options: ["go fmt", "go test -race", "go mod tidy"], answer: 1, explain: "U faqat ishga tushgan kod yo'lini tekshiradi, shuning uchun testlar parallel holatni qamrab olishi kerak." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Hisoblagichni tuzating"
          level="boshlang'ich"
          solution={<CodeBlock title="yechim" code={`
            var sold atomic.Int64 // import "sync/atomic"
            var wg sync.WaitGroup
            for range 1000 {
                wg.Go(func() { sold.Add(1) })
            }
            wg.Wait()
            fmt.Println(sold.Load())
          `} output={`1000`} />}
        >
          <p>Yuqoridagi <code>race/main.go</code> har safar 1000 chiqarsin va <code>-race</code> ogohlantirmasin.</p>
        </Exercise>
        <Exercise
          title="2. Omborni almashtiring"
          level="o'rta"
          solution={
            <>
              <CodeBlock title="cache.go" code={`package main

import (
    "context"
    "sync"
    "time"
)

type entry struct {
    p     Product
    until time.Time
}

type CachedStore struct {
    next Store
    ttl  time.Duration
    mu   sync.Mutex
    data map[string]entry
}

func NewCachedStore(next Store, ttl time.Duration) *CachedStore {
    return &CachedStore{next: next, ttl: ttl, data: map[string]entry{}}
}

func (c *CachedStore) Product(ctx context.Context, id string) (Product, error) {
    c.mu.Lock()
    e, ok := c.data[id]
    c.mu.Unlock()
    if ok && time.Now().Before(e.until) {
        return e.p, nil
    }

    p, err := c.next.Product(ctx, id) // qulfni ushlab turmaymiz: ombor sekin bo'lishi mumkin
    if err != nil {
        return Product{}, err
    }
    c.mu.Lock()
    c.data[id] = entry{p, time.Now().Add(c.ttl)}
    c.mu.Unlock()
    return p, nil
}`} />
              <CodeBlock title="cache_test.go" code={`package main

import (
    "context"
    "testing"
    "time"
)

// countingStore nechta so'rov kelganini sanaydi.
type countingStore struct {
    Store
    n int
}

func (c *countingStore) Product(ctx context.Context, id string) (Product, error) {
    c.n++
    return c.Store.Product(ctx, id)
}

func TestCache(t *testing.T) {
    db := &countingStore{Store: MemoryStore{"kb-1": {ID: "kb-1"}}}
    s := NewCachedStore(db, time.Minute)
    for range 5 {
        s.Product(t.Context(), "kb-1") // omborga 1 marta
        s.Product(t.Context(), "zz")   // xato keshlanmaydi: 5 marta
    }
    if db.n != 6 {
        t.Errorf("omborga %d marta borildi, kutilgan 6", db.n)
    }
}`} output={`--- PASS: TestCache (0.00s)
PASS`} />
              <p>Handler kodi o'zgarmadi: <code>newHandler(NewCachedStore(db, time.Minute))</code>. Ichma-ich qo'yiladigan bunday qatlam decorator deyiladi.</p>
              <p>Cheklovi: muddat tugagan paytda bir necha so'rov birga omborga borishi mumkin, eski kalitlar esa o'chirilmaydi.</p>
            </>
          }
        >
          <p>
            <code>Store</code> interface'iga mos <code>CachedStore</code> yozing: ichidagi haqiqiy ombordan bir marta o'qisin va natijani
            berilgan muddat eslab qolsin. Handler o'zgarmasin. Xatoni keshlamang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Go — tarmoq servislari uchun sodda, tez yig'iladigan, bitta faylga aylanadigan til.",
            "Goroutine kutishni arzon qiladi, hisobni esa yadrolar tezlashtiradi.",
            "Xato — qiymat: tekshiring, %w bilan o'rang, errors.Is bilan taning.",
            "Kichik interface test va almashtirishni osonlashtiradi.",
            "Har goroutine qachon tugashini biling, umumiy o'zgaruvchini himoyalang, -race ishlating.",
            "Standart kutubxona ko'p narsaga yetadi.",
            "ML, tayyor adminli prototip yoki GC'siz tizim uchun boshqa til qulayroq.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-10">1.10 Java</Link>.</p>
      </Section>
    </>
  );
}
