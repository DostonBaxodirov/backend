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
  Quiz,
  Section,
  StepPlayer,
  Terminal,
  UseCases,
} from "@/components/lesson";
import { TrustBoundary } from "@/components/viz/1-1-trust-boundary";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.1",
  summary: "Backend — ilovaning foydalanuvchi ko'rmaydigan qismi: so'rovni qabul qiladi, qoidalarni tekshiradi, ma'lumotni saqlaydi va javob qaytaradi.",
  level: "boshlang'ich",
  minutes: 25,
  prerequisites: [],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Tasavvur qiling: siz internet-do'kon ochdingiz. Chiroyli sahifa bor, tovarlar va narxlar ko'rinib turibdi, "Sotib olish"
          tugmasi ham bor. Hammasi faqat xaridorning brauzerida ishlaydi. Endi uchta savol:
        </p>
        <ul>
          <li>Ali telefonidan buyurtma berdi. <strong>Siz buni qayerdan bilasiz?</strong> Ma'lumot Alining telefonida qolib ketdi.</li>
          <li>Omborda bitta klaviatura qoldi, ikki kishi bir paytda bosdi. <strong>Kimga beriladi?</strong></li>
          <li>Kimdir brauzerda narxni 350 000 dan 1 000 ga o'zgartirdi. <strong>Kim to'xtatadi?</strong></li>
        </ul>
        <p>
          Uchalasining javobi bitta: hamma uchun <strong>umumiy</strong>, foydalanuvchi <strong>o'zgartira olmaydigan</strong> joyda
          turadigan dastur kerak. Shu dastur — <strong>backend</strong>.
        </p>
        <Callout type="info" title="Ta'rif">
          <p>
            <strong>Backend</strong> — ilovaning serverda ishlaydigan qismi. U so'rovni qabul qiladi, kimdan kelganini va to'g'riligini
            tekshiradi, biznes-qoidalarni bajaradi, ma'lumotni saqlaydi va javob qaytaradi. <strong>Server</strong> — boshqa
            dasturlarga xizmat ko'rsatadigan dastur; ko'pincha u ishlayotgan kompyuterni ham shunday atashadi.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: restoran">
        <Callout type="analogy">
          <p>
            Restoranda siz zalni, menyuni va ofitsiantni ko'rasiz. Oshxonani esa ko'rmaysiz, lekin ovqat aynan o'sha yerda
            tayyorlanadi. Siz oshxonaga kirib qozonni ochmaysiz: ofitsiantga buyurtma berasiz, u esa tayyor taomni olib keladi.
          </p>
        </Callout>
        <Compare
          head={["Restoran", "Ilova", "Vazifasi"]}
          rows={[
            ["Zal va menyu", "Frontend", "Foydalanuvchi ko'radigan va bosadigan qism"],
            ["Ofitsiant", "API", "Buyurtmani kelishilgan shaklda yetkazadi"],
            ["Oshpaz", "Backend kodi", "Qoida bo'yicha ishni bajaradi"],
            ["Ombor, muzlatgich", "Ma'lumotlar bazasi", "Mahsulot (ma'lumot) saqlanadi"],
            ["\"Bu taom tugagan\"", "Xato javobi (409)", "Bajarib bo'lmasa, sababini aytadi"],
          ]}
        />
        <p>
          Mehmon menyudagi narxni ruchka bilan o'chirib, o'zi boshqa narx yozsa ham, kassa o'z ro'yxatidagi narxni oladi. Backend
          ham aynan shunday ishlashi kerak.
        </p>
      </Section>

      <Section id="vazifalar" title="Backendning asosiy vazifalari">
        <h3>1. So'rovni qabul qilish va javob berish</h3>
        <p>
          Sayt, mobil ilova yoki boshqa servis backendga so'rov yuboradi. Ular gaplashadigan kelishuv <strong>API</strong> deyiladi:
          qaysi manzilga, qanday ma'lumot yuborilsa, qanday javob keladi.
        </p>
        <h3>2. Tekshirish</h3>
        <p>Bu yerda uchta alohida savol bor, ularni aralashtirmang:</p>
        <ul>
          <li><strong>Validatsiya:</strong> ma'lumot to'g'rimi? Miqdor −5 bo'lishi mumkin emas.</li>
          <li><strong>Autentifikatsiya:</strong> bu kim? Masalan, login va parol orqali aniqlanadi.</li>
          <li><strong>Avtorizatsiya:</strong> unga mumkinmi? Ali Valining buyurtmasini bekor qila olmaydi.</li>
        </ul>
        <h3>3. Biznes-logika</h3>
        <p>
          Loyihaning o'z qoidalari: "omborda bo'lsagina sotiladi", "500 000 so'mdan oshsa, yetkazish bepul". Backendning eng qimmatli
          qismi shu, qolganlari unga xizmat qiladi.
        </p>
        <h3>4. Ma'lumotni saqlash</h3>
        <p>
          Dastur o'chib yonsa ham buyurtma yo'qolmasligi kerak. Shuning uchun ma'lumot xotirada emas, <strong>ma'lumotlar
          bazasida</strong> saqlanadi.
        </p>
        <h3>5. Boshqa tizimlar bilan ishlash</h3>
        <p>To'lov tizimi, SMS, email, yetkazib berish xizmati. Ularning maxfiy kalitlari ham faqat backendda turadi.</p>
        <h3>6. Fon ishlari</h3>
        <p>
          Foydalanuvchi kutib turishi shart bo'lmagan ishlar: chek yuborish, rasmni kichraytirish, tungi hisobot. Bu haqda{" "}
          <Link href="/learn/1-7">1.7-darsda</Link> batafsil.
        </p>
        <h3>7. Ishonchlilik</h3>
        <p>
          Tizim ishlab turishi, sekinlashmasligi va buzilganda sababi topilishi kerak. Shuning uchun log yozish, monitoring va
          zaxira nusxa ham backend ishining bir qismi.
        </p>
      </Section>

      <Section id="vizual" title="Animatsiyada: bitta buyurtma yo'li">
        <p>Tugma bosilgandan javob kelguncha nima bo'ladi? Raqamlarni bosib, har qadamni alohida ko'rishingiz mumkin.</p>
        <FlowDiagram
          title="Klaviatura sotib olish"
          height={320}
          interval={2800}
          nodes={[
            { id: "user", label: "Ilova", icon: "📱", x: 11, y: 50 },
            { id: "api", label: "Backend", icon: "⚙️", x: 45, y: 50 },
            { id: "db", label: "Baza", icon: "🗄️", x: 88, y: 16 },
            { id: "pay", label: "To'lov tizimi", icon: "💳", x: 88, y: 50 },
            { id: "mail", label: "SMS xizmati", icon: "✉️", x: 88, y: 84 },
          ]}
          steps={[
            { from: "user", to: "api", label: "POST /orders", note: "Ilova faqat mahsulot kodi va miqdorni yuboradi. Narxni emas." },
            { from: "api", to: "db", label: "narx? qoldiq?", note: "Backend so'rovni tekshiradi, narx va qoldiqni o'z bazasidan so'raydi." },
            { from: "db", to: "api", label: "350 000, 3 dona", note: "Haqiqiy narx va qoldiq bazadan keladi." },
            { from: "api", to: "pay", label: "to'lov", note: "Pulni yechishni to'lov tizimidan so'raydi." },
            { from: "pay", to: "api", label: "tasdiq", note: "To'lov tizimi tasdiqladi." },
            { from: "api", to: "db", label: "saqlash", note: "Buyurtma yoziladi, qoldiq kamayadi. Soddalashtirilgan: real tizimda qoldiq to'lovdan oldin band qilinadi." },
            { from: "api", to: "user", label: "201 Created", note: "Foydalanuvchi javobni oladi: buyurtma qabul qilindi." },
            { from: "api", to: "mail", label: "chek", note: "SMS fonda ketadi. Foydalanuvchi uni kutib o'tirmaydi." },
          ]}
        />
        <p>Endi backend qutisining ichiga kiramiz. So'rov ichkarida filtrlardan o'tgandek qatlamma-qatlam o'tadi:</p>
        <StepPlayer
          title="Backend ichida"
          steps={[
            { title: "1. Router: bu so'rov kimga?", body: <p>Metod va manzilga qarab kerakli funksiya tanlanadi: <code>POST /orders</code> → <code>handleOrder</code>. Mos kelmasa — 404.</p> },
            { title: "2. Autentifikatsiya: bu kim?", body: <p>Token tekshiriladi. Noma'lum bo'lsa — 401 va ish shu yerda to'xtaydi. Bazaga ortiqcha yuk tushmaydi.</p> },
            { title: "3. Validatsiya: ma'lumot to'g'rimi?", body: <p>JSON o'qiladi, miqdor 1–10 oralig'idami, qaraladi. Xato bo'lsa — 400.</p> },
            { title: "4. Biznes-logika: qoida nima deydi?", body: <p>Tovar bormi, qoldiq yetadimi, jami qancha. Yetmasa — 409.</p> },
            { title: "5. Saqlash", body: <p>Buyurtma va yangi qoldiq birga yoziladi: yo ikkalasi, yo hech biri. Buni <strong>tranzaksiya</strong> deyishadi.</p> },
            { title: "6. Javob", body: <p>Natija JSON'ga aylantiriladi, 201 kodi bilan qaytadi. Log yoziladi.</p> },
          ]}
        />
      </Section>

      <Section id="ishonch" title="Eng muhim qoida: client'ga ishonmang">
        <p>
          <strong>Client</strong> — so'rov yuboruvchi dastur (brauzer, mobil ilova). U foydalanuvchining qurilmasida turadi, demak
          foydalanuvchi uni xohlagancha o'zgartira oladi. Hatto ilovasiz, terminaldan ham so'rov yuborsa bo'ladi. Shuning uchun
          frontenddagi tekshiruv <strong>qulaylik</strong> uchun, backenddagi tekshiruv esa <strong>himoya</strong> uchun.
        </p>
        <TrustBoundary />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Eng kichik backend</h3>
        <p>
          Mana to'liq ishlaydigan backend: so'rov oladi, tekshiradi, javob beradi. Til o'zgaradi, g'oya o'zgarmaydi — ikkala tabni
          solishtiring.
        </p>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock title="main.go" highlight={[11, 12, 13, 14, 15]} code={`package main

import (
    "fmt"
    "log"
    "net/http"
)

func main() {
    http.HandleFunc("GET /hello", func(w http.ResponseWriter, r *http.Request) {
        name := r.URL.Query().Get("name")
        if name == "" {
            http.Error(w, "name kerak", http.StatusBadRequest)
            return
        }
        fmt.Fprintf(w, "Salom, %s!\\n", name)
    })

    log.Fatal(http.ListenAndServe(":8080", nil))
}`} /> },
            { label: "TypeScript (Node.js)", content: <CodeBlock lang="ts" title="hello.ts" highlight={[9, 10]} code={`import { createServer } from "node:http";

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const name = url.searchParams.get("name");

  if (req.method !== "GET" || url.pathname !== "/hello") {
    res.writeHead(404).end("topilmadi\\n");
  } else if (!name) {
    res.writeHead(400).end("name kerak\\n");
  } else {
    res.end(\`Salom, \${name}!\\n\`);
  }
}).listen(8081);`} /> },
          ]}
        />
        <Terminal
          title="Go versiyasini tekshiramiz"
          lines={[
            { cmd: "go run main.go &" },
            { cmd: "curl 'localhost:8080/hello?name=Ali'", out: "Salom, Ali!" },
            { cmd: "curl -w '%{http_code}' localhost:8080/hello", out: "name kerak\n400" },
          ]}
        />

        <h3>2. Biznes-logika: buyurtma qabul qilish</h3>
        <p>
          Endi do'konning qoidalari. E'tibor bering: <code>OrderRequest</code> ichida narx umuman yo'q, jami summani server o'zi
          hisoblaydi.
        </p>
        <CodeBlock title="main.go — ma'lumot va qoidalar" highlight={[37, 49]} code={`type Product struct {
    Name  string
    Price int // so'mda
    Stock int
}

type OrderRequest struct {
    ProductID string \`json:"product_id"\`
    Qty       int    \`json:"qty"\`
}

type Order struct {
    ID    int    \`json:"id"\`
    Item  string \`json:"item"\`
    Qty   int    \`json:"qty"\`
    Total int    \`json:"total"\`
}

var (
    ErrNotFound   = errors.New("mahsulot topilmadi")
    ErrBadQty     = errors.New("miqdor 1 dan 10 gacha bo'lishi kerak")
    ErrOutOfStock = errors.New("omborda yetarli emas")
)

// Shop — biznes-qoidalar va ma'lumot. Real loyihada ma'lumot bazada turadi.
type Shop struct {
    mu       sync.Mutex
    products map[string]*Product
    orders   []Order
}

func (s *Shop) PlaceOrder(req OrderRequest) (Order, error) {
    if req.Qty < 1 || req.Qty > 10 {
        return Order{}, ErrBadQty
    }

    s.mu.Lock() // bir vaqtda kelgan ikki xaridor bitta tovarni olib ketmasin
    defer s.mu.Unlock()

    p, ok := s.products[req.ProductID]
    if !ok {
        return Order{}, ErrNotFound
    }
    if p.Stock < req.Qty {
        return Order{}, ErrOutOfStock
    }

    p.Stock -= req.Qty
    o := Order{ID: len(s.orders) + 1, Item: p.Name, Qty: req.Qty, Total: p.Price * req.Qty}
    s.orders = append(s.orders, o)
    return o, nil
}`} />
        <Callout type="info">
          <p>
            <code>sync.Mutex</code> — qulf. Bir vaqtda faqat bitta so'rov qoldiqni tekshirib, kamaytira oladi. Qulf bo'lmasa, ikki
            xaridor ham "1 dona bor" deb ko'rib, ikkalasi ham sotib olishi mumkin.
          </p>
        </Callout>

        <h3>3. HTTP qatlami</h3>
        <p>
          Bu qism qoidalarni bilmaydi. Uning ishi — HTTP so'rovni Go struct'iga, biznes xatosini esa to'g'ri HTTP kodiga aylantirish.
          Import'lar qisqartirilgan: <code>encoding/json, errors, log, net/http, sync</code>.
        </p>
        <CodeBlock title="main.go — HTTP va ishga tushirish" code={`func (s *Shop) handleOrder(w http.ResponseWriter, r *http.Request) {
    var req OrderRequest
    body := http.MaxBytesReader(w, r.Body, 1<<20) // ko'pi bilan 1 MB
    if err := json.NewDecoder(body).Decode(&req); err != nil {
        writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON noto'g'ri"})
        return
    }

    order, err := s.PlaceOrder(req)
    switch {
    case errors.Is(err, ErrNotFound):
        writeJSON(w, http.StatusNotFound, map[string]string{"error": err.Error()})
    case errors.Is(err, ErrOutOfStock):
        writeJSON(w, http.StatusConflict, map[string]string{"error": err.Error()})
    case err != nil:
        writeJSON(w, http.StatusBadRequest, map[string]string{"error": err.Error()})
    default:
        writeJSON(w, http.StatusCreated, order)
    }
}

func writeJSON(w http.ResponseWriter, status int, v any) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(status)
    if err := json.NewEncoder(w).Encode(v); err != nil {
        log.Println("javob yozilmadi:", err)
    }
}

func main() {
    shop := &Shop{products: map[string]*Product{
        "kb-1": {Name: "Klaviatura", Price: 350_000, Stock: 3},
    }}
    http.HandleFunc("POST /orders", shop.handleOrder)
    log.Fatal(http.ListenAndServe(":8082", nil))
}`} />
        <p>Omborda 3 dona bor. So'rovlarni ketma-ket yuboramiz, birinchisida "price": 1 deb aldashga ham urinamiz:</p>
        <Terminal
          title="buyurtma beramiz"
          lines={[
            { cmd: `curl localhost:8082/orders -d '{"product_id":"kb-1","qty":2,"price":1}'`, out: `{"id":1,"item":"Klaviatura","qty":2,"total":700000}   ← 201, soxta narx ishlamadi` },
            { cmd: `curl localhost:8082/orders -d '{"product_id":"kb-1","qty":2}'`, out: `{"error":"omborda yetarli emas"}   ← 409` },
            { cmd: `curl localhost:8082/orders -d '{"product_id":"kb-1","qty":-5}'`, out: `{"error":"miqdor 1 dan 10 gacha bo'lishi kerak"}   ← 400` },
          ]}
        />
        <p>
          Keyin oxirgi qolgan bitta klaviatura uchun 20 ta so'rovni bir vaqtda yubordik. Natija: <strong>1 tasi 201, 19 tasi 409</strong>.
          Tovar ikki marta sotilmadi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: chegirma kuni">
          <p>
            Do'kon katta chegirma e'lon qildi, odatdagidan ancha ko'p odam bir vaqtda kirdi. Backend jamoasi nima qiladi:
          </p>
          <p><strong>Bir nechta nusxa.</strong> Backendning bir necha nusxasi ishga tushiriladi, so'rovlar ular orasida taqsimlanadi (load balancer).</p>
          <p><strong>Kesh.</strong> Tovar sahifasi har safar bazadan emas, tez xotiradan o'qiladi. Narx va qoldiq esa buyurtma paytida bazadan qayta tekshiriladi.</p>
          <p><strong>Navbat.</strong> SMS va cheklar navbatga qo'yiladi. SMS xizmati sekinlashsa ham, buyurtma qabul qilinaveradi.</p>
          <p><strong>Kuzatuv.</strong> Xatolar ulushi oshsa, navbatchi dasturchiga xabar boradi.</p>
        </Callout>
        <p>Backend faqat "sayt orqasi" emas. Uni har kuni ishlatasiz:</p>
        <UseCases
          items={[
            { icon: "🚕", title: "Taksi ilovasi", body: "Eng yaqin haydovchini topadi, narxni hisoblaydi, joylashuvni real vaqtda uzatadi." },
            { icon: "🏦", title: "Bank ilovasi", body: "Pul o'tkazmasini bajaradi. Pul bir hisobdan chiqib, ikkinchisiga tushmay qolishiga yo'l qo'ymaydi." },
            { icon: "💬", title: "Messenjer", body: "Xabarni saqlaydi, qabul qiluvchi oflayn bo'lsa, keyin yetkazadi." },
            { icon: "🎬", title: "Video platforma", body: "Yuklangan videoni fonda turli sifatga o'giradi, tavsiyalar tayyorlaydi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: kod ishladi, endi nima buziladi?">
        <Callout type="senior">
          <p>
            Yuqoridagi do'kon kodi to'g'ri ishlaydi, lekin production'ga tayyor emas. Junior "ishlayapti" deydi, senior esa "qachon
            ishlamay qoladi?" deb so'raydi:
          </p>
          <p><strong>Server qayta yonsa?</strong> Buyurtmalar xotirada edi, hammasi yo'qoladi. Kerak: ma'lumotlar bazasi.</p>
          <p><strong>Ikkita nusxa ishlasa?</strong> <code>Mutex</code> faqat bitta jarayon ichida qulflaydi. Ikkinchi nusxa o'z qoldig'ini yuritadi. Kerak: himoya bazada, tranzaksiya bilan.</p>
          <p><strong>Javob yo'lda yo'qolsa?</strong> Foydalanuvchi tugmani yana bosadi va ikkita buyurtma paydo bo'ladi. Kerak: idempotentlik, ya'ni takroriy so'rov ikkinchi marta bajarilmasligi.</p>
          <p><strong>To'lov tizimi javob bermasa?</strong> So'rovlar to'planib, butun backend qotishi mumkin. Kerak: timeout.</p>
        </Callout>
        <p>Bularning har biri kursda alohida mavzu. Hozircha savol berish odatini oling, javoblar birma-bir keladi.</p>
      </Section>

      <Section id="kerakmi" title="Har doim o'z backendingiz kerakmi?">
        <Compare
          head={["Variant", "Qachon mos", "Kamchiligi"]}
          rows={[
            ["Backendsiz (statik sayt)", "Vizitka, blog, hujjatlar", "Umumiy ma'lumot va akkaunt yo'q"],
            ["Tayyor backend (Firebase, Supabase)", "Prototip, kichik jamoa, oddiy qoidalar", "Murakkab qoidalarda torlik qiladi, xizmatga bog'lanib qolasiz"],
            ["O'z backendingiz", "Maxsus qoidalar, integratsiyalar, to'liq nazorat", "Yozish, himoyalash va kuzatib borish sizning zimmangizda"],
          ]}
        />
        <p>Tayyor xizmat ham backend, faqat uni boshqalar yozgan. Kirish huquqlarini baribir o'zingiz to'g'ri sozlashingiz kerak.</p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: summani client aytadi"
          goodLabel="Yaxshi: summani server hisoblaydi"
          bad={<CodeBlock code={`
            type OrderRequest struct {
                ProductID string
                Qty       int
                Total     int // client yuboradi!
            }

            charge(req.Total)
          `} />}
          good={<CodeBlock code={`
            type OrderRequest struct {
                ProductID string
                Qty       int
            }

            total := product.Price * req.Qty
            charge(total)
          `} />}
        />
        <DoDont
          badLabel="Yomon: ichki xato tashqariga chiqadi"
          goodLabel="Yaxshi: tafsilot logda, javob sodda"
          bad={<CodeBlock code={`
            // baza manzili, jadval nomlari
            // foydalanuvchiga ko'rinib qoladi
            http.Error(w, err.Error(), 500)
          `} />}
          good={<CodeBlock code={`
            log.Println("buyurtma saqlanmadi:", err)
            http.Error(w, "ichki xato", 500)
          `} />}
        />
        <ul>
          <li>Biznes-qoidani HTTP kodidan ajrating: shunda uni alohida test qilish va boshqa joyda ishlatish oson.</li>
          <li>To'g'ri status kod qaytaring: client xato ekanini matndan emas, koddan bilsin.</li>
          <li>Parol va kalitlarni kodga yozmang, muhit o'zgaruvchisi yoki maxsus xotiradan oling.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Tekshiruv faqat frontendda">
          <p>"Tugma o'chirilgan, bosib bo'lmaydi" — himoya emas. So'rovni <code>curl</code> bilan to'g'ridan-to'g'ri yuborsa bo'ladi. Yechim: har bir qoida backendda ham tekshirilsin.</p>
        </Callout>
        <Callout type="danger" title="Maxfiy kalit frontend kodida">
          <p>Brauzerga yetib borgan hamma narsani foydalanuvchi o'qiy oladi. To'lov tizimi kaliti faqat backendda turadi. Oshkor bo'lgan bo'lsa, o'chirish yetmaydi: kalitni almashtiring.</p>
        </Callout>
        <Callout type="warning" title="Muhim ma'lumot dastur xotirasida">
          <p>Deploy yoki xatodan keyin yo'qoladi. Yechim: doimiy ma'lumot bazada. Batafsil: <Link href="/learn/1-6">1.6 Stateless va stateful servislar</Link>.</p>
        </Callout>
        <Callout type="warning" title="Har xatoga 200 OK">
          <p>Monitoring hammasi joyida deb o'ylaydi, client esa xatoni payqamaydi. Yechim: 4xx — so'rov xatosi, 5xx — server xatosi.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Backend nima va asosiy vazifalari qanday?", a: <p>Ilovaning serverda ishlaydigan qismi. So'rovni qabul qiladi, kimligini va ma'lumotni tekshiradi, biznes-qoidani bajaradi, ma'lumotni saqlaydi, tashqi tizimlar bilan ishlaydi va javob qaytaradi. Shu bilan birga xavfsizlik va ishonchlilikka javob beradi.</p> },
            { q: "Frontendda validatsiya bor. Backendda nega takrorlaymiz?", a: <p>Client foydalanuvchi nazoratida: uni chetlab, so'rovni to'g'ridan-to'g'ri yuborish mumkin. Frontend tekshiruvi tez javob va qulaylik uchun, backendniki ma'lumot to'g'riligi va xavfsizlik uchun.</p> },
            { q: "Autentifikatsiya va avtorizatsiya farqi?", a: <p>Autentifikatsiya — "sen kimsan?", avtorizatsiya — "senga bu mumkinmi?". Noma'lum foydalanuvchiga odatda 401, tanilgan, lekin huquqi yo'q foydalanuvchiga 403 qaytadi.</p> },
            { q: "Oxirgi tovarni ikki kishi bir vaqtda sotib olsa, nima qilasiz?", a: <p>Bu race condition: ikkala so'rov ham eski qoldiqni o'qishi mumkin. "Tekshirish va kamaytirish" bo'linmas amal bo'lishi kerak. Bitta jarayonda mutex yetadi, bir nechta nusxada esa himoya bazada bo'ladi: tranzaksiya, qator qulfi yoki <code>UPDATE … SET stock = stock - 1 WHERE id = … AND stock &gt;= 1</code>.</p> },
            { q: "Chek SMS'ini nega so'rov ichida yubormagan ma'qul?", a: <p>SMS xizmati sekinlashsa, foydalanuvchi kutadi; ishlamasa, tayyor buyurtma ham xato bo'lib ko'rinadi. Shuning uchun u navbatga qo'yilib, fonda, qayta urinish bilan yuboriladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Quyidagilardan qaysi biri backend vazifasi?", options: ["Tugma rangini o'zgartirish", "Buyurtma summasini uzil-kesil hisoblash", "Menyuni animatsiya bilan ochish", "Shriftni yuklab ko'rsatish"], answer: 1, explain: "Frontend summani ko'rsatishi mumkin, lekin pul yechiladigan yakuniy summani foydalanuvchi o'zgartira olmaydigan joy, ya'ni server hisoblaydi." },
            { q: "Foydalanuvchi so'rovda \"price\": 1 yubordi. To'g'ri backend nima qiladi?", options: ["1 so'm yechadi", "Frontendga ishonadi, chunki u tekshirgan", "Narxni o'z bazasidan oladi", "Serverni to'xtatadi"], answer: 2, explain: "Client yuborgan narx haqiqat manbai emas. Haqiqiy narx bazada." },
            { q: "Ali tizimga kirgan, lekin Valining buyurtmasini bekor qilmoqchi. Qaysi tekshiruv to'xtatadi?", options: ["Validatsiya", "Autentifikatsiya", "Avtorizatsiya", "Keshlash"], answer: 2, explain: "Kimligi ma'lum (autentifikatsiya o'tgan), so'rov shakli ham to'g'ri. Unga bu amal mumkin emasligini avtorizatsiya aniqlaydi." },
            { q: "Do'kon kodining ikkita nusxasi ishga tushdi. Mutex oxirgi tovarni himoya qiladimi?", options: ["Ha, mutex hamma nusxaga ta'sir qiladi", "Yo'q, u faqat bitta jarayon ichida ishlaydi", "Ha, agar bitta kompyuterda bo'lsa", "Mutex faqat o'qish uchun kerak"], answer: 1, explain: "Har bir jarayonning o'z xotirasi va o'z mutex'i bor. Umumiy himoya umumiy joyda, ya'ni bazada bo'lishi kerak." },
            { q: "To'lov tizimining maxfiy kaliti qayerda turishi kerak?", options: ["JavaScript faylida", "Mobil ilova ichida", "Faqat backendda", "HTML izohida"], answer: 2, explain: "Foydalanuvchi qurilmasiga borgan har qanday kalitni ajratib olish mumkin." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Vazifalarni ajrating"
          level="boshlang'ich"
          solution={
            <Compare
              head={["Ish", "Qayerda", "Sababi"]}
              rows={[
                ["Email shaklini tekshirish", "Ikkalasida", "Frontendda qulaylik, backendda himoya"],
                ["Promokod chegirmasi", "Backend", "Pulga ta'sir qiladi"],
                ["Tungi mavzuga o'tish", "Frontend", "Faqat ko'rinish"],
                ["Parolni tekshirish", "Backend", "Parol hash'i faqat serverda"],
              ]}
            />
          }
        >
          <p>Qaysi biri frontend, qaysi biri backend ishi? Email shaklini tekshirish, promokod chegirmasini hisoblash, tungi mavzuga o'tish, parolni tekshirish. Sababini ham ayting.</p>
        </Exercise>
        <Exercise title="2. Buyurtmani ko'rish" level="o'rta" solution={<CodeBlock title="yechim" code={`func (s *Shop) handleGetOrder(w http.ResponseWriter, r *http.Request) {
    id, err := strconv.Atoi(r.PathValue("id"))
    if err != nil {
        writeJSON(w, http.StatusBadRequest, map[string]string{"error": "id son bo'lishi kerak"})
        return
    }

    s.mu.Lock()
    defer s.mu.Unlock()
    for _, o := range s.orders {
        if o.ID == id {
            writeJSON(w, http.StatusOK, o)
            return
        }
    }
    writeJSON(w, http.StatusNotFound, map[string]string{"error": "buyurtma topilmadi"})
}

// main ichida:
// http.HandleFunc("GET /orders/{id}", shop.handleGetOrder)`} />}>
          <p>
            Do'kon kodiga <code>{"GET /orders/{id}"}</code> qo'shing. Topilsa — 200 va buyurtma, topilmasa — 404, id son bo'lmasa — 400.
            Maslahat: <code>{'r.PathValue("id")'}</code> va <code>strconv.Atoi</code>.
          </p>
          <p>O'ylab ko'ring: hozir istalgan odam istalgan buyurtmani ko'ra oladi. Qaysi tekshiruv yetishmayapti?</p>
        </Exercise>
        <p>Oxirgi savolga javob: avval autentifikatsiya, keyin "bu buyurtma shu foydalanuvchinikimi?" degan avtorizatsiya kerak.</p>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Backend — serverda ishlaydigan, foydalanuvchi ko'rmaydigan va o'zgartira olmaydigan qism.",
            "Zanjir: qabul qilish → tekshirish → biznes-qoida → saqlash → javob.",
            "Client'dan kelgan ma'lumotga ishonmang: narx, huquq va summani server aniqlaydi.",
            "Validatsiya — ma'lumot to'g'rimi, autentifikatsiya — kim, avtorizatsiya — mumkinmi.",
            "Doimiy ma'lumot bazada, sekin yon ishlar fonda, maxfiy kalitlar faqat serverda.",
            "Biznes-qoidani HTTP qatlamidan ajrating.",
            "Senior savoli: \"bu qachon va qanday buziladi?\"",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-2">1.2 Frontend va backend farqi</Link>.</p>
      </Section>
    </>
  );
}
