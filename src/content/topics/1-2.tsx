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
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { WhoDoesIt } from "@/components/viz/1-2-who-does-it";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.2",
  summary: "Frontend foydalanuvchi qurilmasida ko'rsatadi, backend serverda qaror qiladi. Chegara qayerdan o'tadi, sahifani kim quradi va ikki tomon qanday kelishadi.",
  level: "boshlang'ich",
  minutes: 25,
  prerequisites: ["1-1"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          <Link href="/learn/1-1">1.1-darsda</Link> backend nima qilishini ko'rdik. Endi amaliy savol: jamoada yangi vazifa paydo
          bo'ldi, masalan "tovarlarni narx bo'yicha saralash". <strong>Uni kim yozadi?</strong> Frontendmi, backendmi?
        </p>
        <p>Chegara noto'g'ri qo'yilsa, natija darrov seziladi:</p>
        <ul>
          <li>hamma ish frontendda bo'lsa — telefon qiziydi, qoidalarni esa chetlab o'tish mumkin;</li>
          <li>hamma ish backendda bo'lsa — har mayda harakat uchun serverga boriladi, ilova sekin tuyuladi;</li>
          <li>kelishuv bo'lmasa — backend bitta maydon nomini o'zgartiradi va ilova buziladi.</li>
        </ul>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: bankomat">
        <Callout type="analogy">
          <p>
            Bankomatning ekrani va tugmalari — frontend. U sizga menyuni ko'rsatadi, raqamlarni qabul qiladi, xatoni tushunarli
            aytadi. Lekin hisobingizda qancha pul borligini bankomat o'zi hal qilmaydi: bankdan so'raydi. Bank — backend.
          </p>
          <p>
            Bitta bank tizimiga bankomat ham, mobil ilova ham, kassir ham ulanadi. Ya'ni <strong>frontend ko'p bo'lishi mumkin,
            qoida esa bitta joyda</strong>.
          </p>
        </Callout>
      </Section>

      <Section id="farqlar" title="Asosiy farqlar">
        <Compare
          head={["", "Frontend", "Backend"]}
          rows={[
            ["Qayerda ishlaydi", "Foydalanuvchi qurilmasida: brauzer, telefon", "Siz boshqaradigan serverda"],
            ["Asosiy savoli", "Qanday ko'rinadi va his qilinadi?", "Nima to'g'ri va nima mumkin?"],
            ["Kimga xizmat qiladi", "Bitta foydalanuvchiga", "Bir vaqtda hammaga"],
            ["Muhit", "Turli ekran, brauzer, internet", "O'zingiz tanlagan va bir xil"],
            ["Kod ochiqmi", "Ha, yuklab olib o'qish mumkin", "Yo'q, faqat javobi ko'rinadi"],
            ["Yangilash", "Mobil ilovada foydalanuvchi yangilashini kutasiz", "Deploy qilsangiz, hammaga birdan"],
            ["Xato bo'lsa", "Odatda shu foydalanuvchida", "Hammaga birdan ta'sir qilishi mumkin"],
            ["Ko'p uchraydigan vositalar", "HTML, CSS, JavaScript, React, Swift, Kotlin", "Go, Java, Python, PostgreSQL, Redis"],
          ]}
        />
        <p>
          <strong>Fullstack</strong> dasturchi ikkala tomonda ishlaydi. Bu chegara yo'qoladi degani emas: bitta odam yozsa ham, kod
          ikki xil joyda ishlaydi va ikki xil qoidaga bo'ysunadi.
        </p>
        <h3>Chegarani topishning uch savoli</h3>
        <ol>
          <li><strong>Aldash foydalimi?</strong> Pul, huquq yoki boshqa odam ma'lumotiga tegsa — backend.</li>
          <li><strong>Ma'lumot umumiy yoki kattami?</strong> Ha bo'lsa — backend.</li>
          <li><strong>Darrov javob kerakmi?</strong> Bosilish, animatsiya, yozayotgandagi maslahat — frontend.</li>
        </ol>
        <p>Birinchi va uchinchi savolga ham "ha" bo'lsa, ish <strong>ikkalasida</strong> qilinadi. Sinab ko'ring:</p>
        <WhoDoesIt />
      </Section>

      <Section id="render" title="Sahifani kim quradi?">
        <p>
          Brauzer ekranga chiqarishi uchun HTML kerak. Ma'lumotdan HTML yasash <strong>render</strong> deyiladi. Uni ikki joyda qilish
          mumkin, shu sabab "frontend" va "backend" chegarasi ba'zan chalkash tuyuladi.
        </p>
        <h3>SSR: server quradi</h3>
        <p><strong>SSR</strong> (server-side rendering) — server ma'lumotni olib, tayyor HTML qaytaradi. Brauzer darrov ko'rsatadi.</p>
        <SequenceDiagram
          title="SSR: bitta borib-kelish"
          actors={["Brauzer", "Server", "Baza"]}
          messages={[
            { from: "Brauzer", to: "Server", label: "GET /products/kb-1" },
            { from: "Server", to: "Baza", label: "mahsulot?" },
            { from: "Baza", to: "Server", label: "Klaviatura", reply: true },
            { from: "Server", to: "Brauzer", label: "tayyor HTML", reply: true },
          ]}
        />
        <h3>CSR: brauzer quradi</h3>
        <p>
          <strong>CSR</strong> (client-side rendering) — server deyarli bo'sh sahifa va JavaScript beradi. JavaScript ma'lumotni API'dan
          so'raydi va HTML'ni o'zi yasaydi.
        </p>
        <SequenceDiagram
          title="CSR: uchta borib-kelish"
          actors={["Brauzer", "Server", "Baza"]}
          messages={[
            { from: "Brauzer", to: "Server", label: "GET /" },
            { from: "Server", to: "Brauzer", label: "bo'sh HTML", reply: true },
            { from: "Brauzer", to: "Server", label: "GET /app.js" },
            { from: "Server", to: "Brauzer", label: "JavaScript", reply: true },
            { from: "Brauzer", to: "Server", label: "GET /api/products/kb-1" },
            { from: "Server", to: "Baza", label: "mahsulot?" },
            { from: "Baza", to: "Server", label: "Klaviatura", reply: true },
            { from: "Server", to: "Brauzer", label: "JSON", reply: true },
          ]}
        />
      </Section>

      <Section id="raqamlar" title="Raqamlarda: birinchi ochilish">
        <p>
          Pastdagi kodning o'zini ishga tushirib o'lchadik: mahsulot nomi ekranda paydo bo'lguncha qancha vaqt o'tadi? X o'qida har bir
          server javobiga qo'shilgan sun'iy kechikish, ya'ni sekinroq internet taqlidi.
        </p>
        <LineChart
          title="Mahsulot nomi ko'ringuncha o'tgan vaqt"
          source="O'z o'lchovimiz: Chrome 155, lokal Go serveri, har nuqta 9 ta ochilishning medianasi, brauzer keshi o'chirilgan. Real internetda ulanish o'rnatish vaqti ham qo'shiladi."
          unit="ms"
          xLabel="Har javobdagi kechikish, ms"
          x={[0, 50, 100, 200, 300]}
          series={[
            { name: "SSR", values: [6, 58, 109, 208, 308] },
            { name: "CSR", values: [9, 158, 310, 609, 909] },
          ]}
        />
        <p>
          SSR vaqti kechikishning 1 barobari, CSR esa 3 barobari. Sabab kod sekinligida emas, <strong>ketma-ket so'rovlar
          sonida</strong>: brauzer keyingi faylni oldingisini olgandan keyingina bilib oladi.
        </p>
        <Callout type="warning" title={'Bundan "CSR yomon" degan xulosa chiqmaydi'}>
          <p>
            Bu faqat <strong>birinchi</strong> ochilish va kesh yo'q holat. Keyin JavaScript allaqachon yuklangan bo'ladi, boshqa
            mahsulotga o'tishda faqat bitta kichik JSON so'raladi.
          </p>
        </Callout>
        <Compare
          head={["Mezon", "SSR", "CSR"]}
          rows={[
            ["Birinchi ko'rinish", "Tez", "Sekinroq, avval JavaScript yuklanadi"],
            ["Keyingi o'tishlar", "Sof ko'rinishida har safar to'liq sahifa", "Tez, faqat ma'lumot keladi"],
            ["Qidiruv tizimi va havola ko'rinishi", "Qulay, matn HTML'da tayyor", "Qiyinroq, hamma bot ham JavaScript ishlatmaydi"],
            ["Server yuki", "Ko'proq, HTML'ni ham quradi", "Kamroq, ma'lumot beradi xolos"],
            ["Mos joyi", "Do'kon, yangilik, blog", "Admin panel, xarita, muharrir"],
          ]}
        />
        <p>
          Bugungi ko'p framework ikkalasini aralashtiradi: birinchi sahifa serverda quriladi, keyin brauzer davom ettiradi (Next.js,
          Nuxt). Siz o'qiyotgan sahifa ham shunday: HTML oldindan tayyorlangan, animatsiyalar esa brauzerda ishlaydi.
        </p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bitta ma'lumot, ikki xil javob</h3>
        <p>
          Bu server ikkala usulni ham qo'llaydi. <code>productPage</code> HTML beradi, <code>productAPI</code> esa JSON. Ma'lumot manbai
          bitta.
        </p>
        <CodeBlock title="main.go" code={`package main

import (
    "encoding/json"
    "html/template"
    "log"
    "net/http"
)

type Product struct {
    ID    string \`json:"id"\`
    Name  string \`json:"name"\`
    Price int    \`json:"price"\`
}

var products = map[string]Product{
    "kb-1": {ID: "kb-1", Name: "Klaviatura", Price: 350_000},
}

var page = template.Must(template.New("product").Parse(
    \`<!doctype html>
<h1>{{.Name}}</h1>
<p>{{.Price}} so'm</p>
\`))

// 1-usul: backend tayyor HTML qaytaradi.
func productPage(w http.ResponseWriter, r *http.Request) {
    p, ok := products[r.PathValue("id")]
    if !ok {
        http.NotFound(w, r)
        return
    }
    w.Header().Set("Content-Type", "text/html; charset=utf-8")
    if err := page.Execute(w, p); err != nil {
        log.Println("sahifa yozilmadi:", err)
    }
}

// 2-usul: backend faqat ma'lumot qaytaradi, HTML'ni brauzer quradi.
func productAPI(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    p, ok := products[r.PathValue("id")]
    if !ok {
        w.WriteHeader(http.StatusNotFound)
        w.Write([]byte(\`{"error":"topilmadi"}\`))
        return
    }
    if err := json.NewEncoder(w).Encode(p); err != nil {
        log.Println("javob yozilmadi:", err)
    }
}

func main() {
    http.HandleFunc("GET /products/{id}", productPage)
    http.HandleFunc("GET /api/products/{id}", productAPI)
    http.Handle("GET /", http.FileServer(http.Dir("public"))) // index.html va app.js
    log.Fatal(http.ListenAndServe(":8080", nil))
}`} />
        <h3>2. CSR uchun brauzer qismi</h3>
        <CodeTabs
          tabs={[
            { label: "app.js", content: <CodeBlock lang="js" title="public/app.js" highlight={[5, 6, 7, 8, 11]} code={`const nameEl = document.querySelector("#name");
const priceEl = document.querySelector("#price");

async function showProduct(id) {
  const res = await fetch(\`/api/products/\${id}\`);
  if (!res.ok) {
    nameEl.textContent = "Mahsulot ochilmadi. Qayta urinib ko'ring.";
    return;
  }
  const p = await res.json();
  nameEl.textContent = p.name; // innerHTML emas: matn kod bo'lib ishlamaydi
  priceEl.textContent = \`\${p.price} so'm\`;
}

showProduct("kb-1").catch(() => {
  nameEl.textContent = "Internet yo'q";
});`} /> },
            { label: "index.html", content: <CodeBlock lang="html" title="public/index.html" code={`<!doctype html>
<h1 id="name">Yuklanmoqda…</h1>
<p id="price"></p>
<script src="/app.js"></script>`} /> },
          ]}
        />
        <p>
          Frontend kodining yarmi baxtsiz holatlar haqida: yuklanmoqda, topilmadi, internet yo'q. Backendda bitta 404 qaytarish oson,
          foydalanuvchiga uni tushunarli qilish — frontendning alohida ishi.
        </p>
        <h3>3. Javoblarni solishtiramiz</h3>
        <CodeBlock
          lang="bash"
          title="ikki manzil"
          code={`
            curl localhost:8080/products/kb-1
            curl localhost:8080/api/products/kb-1
          `}
          output={`<!doctype html>
<h1>Klaviatura</h1>
<p>350000 so'm</p>
{"id":"kb-1","name":"Klaviatura","price":350000}`}
        />
        <Callout type="danger" title="Ma'lumot kodga aylanib qolmasin">
          <p>
            Kimdir mahsulot nomiga <code>{"<script>alert(1)</script>"}</code> deb yozsa-chi? <code>html/template</code> uni zararsiz
            matnga aylantirdi: <code>{"&lt;script&gt;alert(1)&lt;/script&gt;"}</code>. Brauzerda esa <code>innerHTML</code> o'rniga{" "}
            <code>textContent</code> ishlatdik. Bu hujum <strong>XSS</strong> deyiladi, keyinroq alohida o'rganamiz.
          </p>
        </Callout>
      </Section>

      <Section id="kelishuv" title="Chegaradagi kelishuv: API contract">
        <p>
          Frontend va backend bir-birining kodini ko'rmaydi. Ularni bog'laydigan narsa — <strong>API contract</strong>: manzil, maydon
          nomlari, turlari, xato kodlari haqidagi kelishuv. Uni buzish juda oson.
        </p>
        <p>Backend dasturchi <code>price</code> nomini <code>amount</code> ga o'zgartirdi. Backend testlari o'tdi. Frontendda esa:</p>
        <CodeBlock
          lang="js"
          title="eski frontend, yangi javob"
          code={`
            const p = { id: "kb-1", name: "Klaviatura", amount: 350000 };

            console.log(\`\${p.price} so'm\`);
            console.log(p.price * 2);
            p.price.toFixed();
          `}
          output={`undefined so'm
NaN
TypeError: Cannot read properties of undefined (reading 'toFixed')`}
        />
        <p>
          Birinchi ikki holat ayniqsa xavfli: xato chiqmaydi, foydalanuvchi shunchaki "undefined so'm" ni ko'radi. Saytni tez
          tuzatasiz, telefondagi eski ilova esa oylab yangilanmasligi mumkin.
        </p>
        <Compare
          head={["O'zgarish", "Xavfsizmi?", "Sababi"]}
          rows={[
            ["Javobga yangi maydon qo'shish", "Odatda ha", "Eski client uni e'tiborsiz qoldiradi"],
            ["Maydonni o'chirish yoki nomini o'zgartirish", "Yo'q", "Eski client uni qidiradi"],
            ["Sonni matnga aylantirish", "Yo'q", "Hisob-kitob buziladi"],
            ["So'rovga majburiy maydon qo'shish", "Yo'q", "Eski client uni yubormaydi"],
          ]}
        />
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: bitta ekran, beshta so'rov">
          <p>
            Do'konda sayt va mobil ilova bor. Mahsulot ekrani uchun mahsulot, qoldiq, sharhlar, yetkazish va tavsiyalar kerak. Har biri
            alohida servisda. Telefon beshta so'rov yuboradi, ortiqcha maydonlarni ham yuklaydi, sekin internetda ekran bo'lak-bo'lak
            ochiladi.
          </p>
          <p>
            <strong>Qaror:</strong> o'rtaga <strong>BFF</strong> (Backend for Frontend) — aynan shu ilova uchun kichik backend
            qo'yiladi. Telefon bitta so'rov yuboradi, BFF esa ichki servislardan parallel yig'ib, faqat kerakli maydonlarni qaytaradi.
          </p>
          <p>
            <strong>Narxi:</strong> yana bitta servisni yozish va kuzatish kerak. Client bitta, servis ham bitta bo'lsa, BFF ortiqcha.
          </p>
        </Callout>
        <FlowDiagram
          title="BFF mobil ilova uchun javobni yig'adi"
          height={320}
          interval={2600}
          nodes={[
            { id: "app", label: "Mobil ilova", icon: "📱", x: 11, y: 50 },
            { id: "bff", label: "BFF", icon: "🧩", x: 47, y: 50 },
            { id: "prod", label: "Mahsulot", icon: "📦", x: 88, y: 16 },
            { id: "stock", label: "Ombor", icon: "🏬", x: 88, y: 50 },
            { id: "rev", label: "Sharhlar", icon: "⭐", x: 88, y: 84 },
          ]}
          steps={[
            { from: "app", to: "bff", label: "1 ta so'rov", note: "Telefon sekin tarmoqda faqat bir marta boradi." },
            { from: "bff", to: "prod", label: "nom, narx", note: "BFF ichki tez tarmoqda servislarga murojaat qiladi. Aslida uchalasi parallel ketadi." },
            { from: "bff", to: "stock", label: "qoldiq", note: "Ombordan qoldiq so'raladi." },
            { from: "bff", to: "rev", label: "sharhlar", note: "Sharhlar so'raladi." },
            { from: "rev", to: "bff", label: "timeout", kind: "error", note: "Sharhlar servisi javob bermadi. Bu ekranni to'liq buzishi shart emas." },
            { from: "bff", to: "app", label: "1 ta javob", note: "Mahsulot va qoldiq qaytadi, sharhlar o'rni bo'sh. Asosiy ish — sotib olish — ishlayveradi." },
          ]}
        />
        <UseCases
          items={[
            { icon: "🗺️", title: "Xarita ilovasi", body: "Backend xarita bo'laklari va yo'lni beradi, frontend surish va kattalashtirishni silliq qiladi." },
            { icon: "📝", title: "Onlayn hujjat", body: "Yozilgan harf frontendda darrov chiqadi, backend saqlaydi va boshqalarga tarqatadi." },
            { icon: "📊", title: "Admin panel", body: "Backend millionlab qatorni jamlaydi, frontend tayyor yig'indidan grafik chizadi." },
            { icon: "📰", title: "Yangiliklar sayti", body: "Matn serverda render qilinadi, izohlar va layklar brauzerda yangilanadi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: chegara — ishonch chegarasi">
        <Callout type="senior">
          <p>
            Tilga qarab ajratmang: JavaScript serverda ham ishlaydi. Next.js loyihasida bitta papkada ikki xil kod yonma-yon turadi.
            To'g'ri savol: <strong>"bu kod kimning kompyuterida ishlaydi?"</strong> Foydalanuvchinikida bo'lsa, unda sir ham, yakuniy
            qaror ham bo'lmaydi.
          </p>
          <p>
            Ikkinchi savol: <strong>"buni qanchalik tez qaytara olaman?"</strong> Backend xatosini bir necha daqiqada orqaga
            qaytarasiz. Mobil ilovadagi xato esa do'kon tekshiruvi va foydalanuvchining yangilashini kutadi. Shuning uchun tez
            o'zgaradigan qoidalar backendda turgani ma'qul.
          </p>
        </Callout>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: hammasini yuborib, frontendda filtrlash"
          goodLabel="Yaxshi: backend faqat kerakli sahifani beradi"
          bad={<CodeBlock lang="js" code={`
            // hamma buyurtma, boshqalarniki ham!
            const all = await getJSON("/api/orders");
            const my = all.filter(
              (o) => o.userId === me.id
            );
          `} />}
          good={<CodeBlock lang="js" code={`
            // kimligini server sessiyadan biladi
            const my = await getJSON(
              "/api/me/orders?limit=20"
            );
          `} />}
        />
        <p>Chap tomonda faqat sekinlik emas, ma'lumot sizishi ham bor: begona buyurtmalar brauzerga yetib keldi, demak ularni ko'rish mumkin.</p>
        <DoDont
          badLabel="Yomon: backend ko'rinishni hal qiladi"
          goodLabel="Yaxshi: backend ma'noni beradi"
          bad={<CodeBlock lang="json" code={`
            {
              "price": "350 000 so'm",
              "status": "<b class='red'>Tugagan</b>"
            }
          `} />}
          good={<CodeBlock lang="json" code={`
            {
              "price": 350000,
              "currency": "UZS",
              "status": "out_of_stock"
            }
          `} />}
        />
        <ul>
          <li>Kod yozishdan oldin API kelishuvini birga yozing. Shunda frontend soxta javob bilan parallel ishlay oladi.</li>
          <li>Xato javoblari ham kelishuvning bir qismi: shaklini oldindan belgilang.</li>
          <li>Frontenddagi tekshiruvni olib tashlamang: u himoya emas, lekin foydalanuvchi vaqtini tejaydi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Tugmani yashirdim, demak himoyaladim">
          <p>Admin tugmasi ko'rinmasa ham, uning API manzili ochiq bo'lishi mumkin. Har bir so'rovda huquqni backend tekshirsin.</p>
        </Callout>
        <Callout type="danger" title="Javobda ortiqcha maydon">
          <p>Bazadagi qatorni butunicha qaytarsangiz, parol hash'i yoki ichki izoh ham ketadi. Ekranda ko'rinmasa ham, brauzerning Network bo'limida ko'rinadi. Javob uchun alohida struct yozing.</p>
        </Callout>
        <Callout type="warning" title={'"Menda ishlayapti"'}>
          <p>Dasturchi kompyuterida server yonginasida, kechikish deyarli nol. Yuqoridagi grafikning chap chekkasi shu. Brauzerda sekin tarmoqni yoqib tekshiring.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Frontend va backendning asosiy farqi nimada?", a: <p>Qayerda ishlashi va kim nazorat qilishida. Frontend foydalanuvchi qurilmasida, ko'rinish va o'zaro ta'sirga javob beradi. Backend biz boshqaradigan serverda, qoidalar, umumiy ma'lumot va xavfsizlikka javob beradi.</p> },
            { q: "SSR va CSR ni qachon tanlaysiz?", a: <p>Birinchi ochilish tezligi va qidiruvda chiqish muhim bo'lsa — SSR. Login ortidagi, ko'p interaktiv panel uchun CSR yetarli. Ko'p loyihada aralash: birinchi sahifa serverda, keyingi o'tishlar brauzerda. SSR server yukini oshirishini ham hisobga olaman.</p> },
            { q: "API maydoni nomini o'zgartirish kerak. Qanday qilasiz?", a: <p>Darrov almashtirmayman. Avval yangi maydonni eskisi yoniga qo'shaman, clientlarni o'tkazaman, eski maydon ishlatilmayotganini kuzatuv orqali tekshiraman va shundan keyin o'chiraman. Bu usul "expand and contract" deyiladi. Mobil ilovada eski versiyalar uzoq yashashini hisobga olaman.</p> },
            { q: "BFF nima va qachon ortiqcha?", a: <p>Aniq bir client uchun moslangan backend: bir nechta servisdan ma'lumot yig'ib, kerakli shaklda beradi. Clientlar talabi o'xshash yoki servis bitta bo'lsa, u faqat ortiqcha qatlam va qo'shimcha nosozlik nuqtasi bo'ladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Kod JavaScript'da yozilgan. Bu frontendmi?", options: ["Ha, JavaScript faqat brauzerda ishlaydi", "Bilib bo'lmaydi: qayerda ishlashiga bog'liq", "Yo'q, JavaScript faqat serverda ishlaydi"], answer: 1, explain: "Node.js JavaScript'ni serverda ishlatadi. Farqni til emas, kod ishlaydigan joy belgilaydi." },
            { q: "Har javob 200 ms kechiksa, bizning o'lchovda CSR nega taxminan 600 ms oldi?", options: ["JavaScript sekin til", "Uchta so'rov ketma-ket bajariladi", "JSON HTML'dan katta", "Baza uch marta so'raladi"], answer: 1, explain: "HTML → app.js → API. Har biri oldingisi tugagach boshlanadi: 3 × 200 ms." },
            { q: "Qaysi o'zgarish eski mobil ilovani odatda buzmaydi?", options: ["price nomini amount qilish", "price ni matnga aylantirish", "Javobga yangi rating maydonini qo'shish", "So'rovga majburiy maydon qo'shish"], answer: 2, explain: "Eski ilova o'zi bilmagan maydonni odatda e'tiborsiz qoldiradi. Qolganlari u kutgan narsani o'zgartiradi." },
            { q: "Frontend hamma buyurtmani olib, faqat meniki bo'lganini ko'rsatadi. Eng katta muammo?", options: ["Kod uzun", "Begona ma'lumot brauzerga yetib boradi", "Saralash qiyin", "Muammo yo'q"], answer: 1, explain: "Ekranda ko'rinmasligi yetarli emas: javobni Network bo'limida to'liq o'qish mumkin. Filtr backendda bo'lishi kerak." },
            { q: "Narxni qaysi shaklda qaytargan ma'qul?", options: ["\"350 000 so'm\"", "350000 va alohida valyuta kodi", "HTML ichida qizil rangda"], answer: 1, explain: "Son bilan hisoblash va istalgan tilda ko'rsatish mumkin. Ko'rinishni har bir frontend o'zi hal qiladi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Maydon nomini xavfsiz almashtiring"
          level="o'rta"
          solution={
            <>
              <CodeBlock title="1-bosqich: ikkala nom birga" code={`type productResponse struct {
    ID     string \`json:"id"\`
    Name   string \`json:"name"\`
    Price  int    \`json:"price"\`  // eski nom: eski ilovalar uchun qoladi
    Amount int    \`json:"amount"\` // yangi nom
}

func toResponse(p Product) productResponse {
    return productResponse{ID: p.ID, Name: p.Name, Price: p.Price, Amount: p.Price}
}

// productAPI ichida: json.NewEncoder(w).Encode(toResponse(p))`} output={`{"id":"kb-1","name":"Klaviatura","price":350000,"amount":350000}`} />
              <p>2-bosqich: frontend va ilovalar <code>amount</code> ga o'tadi. 3-bosqich: <code>price</code> hech kimga kerak emasligi tasdiqlangach, o'chiriladi.</p>
            </>
          }
        >
          <p><code>price</code> maydonini <code>amount</code> ga almashtirish kerak, lekin eski mobil ilovalar ishlab tursin. Bosqichlarni yozing va birinchi bosqich kodini tuzing.</p>
        </Exercise>
        <Exercise
          title="2. Brauzerda kuzating"
          level="boshlang'ich"
          solution={<p>Matn sahifaning dastlabki HTML'ida bo'lsa, u serverda tayyorlangan. HTML deyarli bo'sh bo'lib, matn alohida JSON so'rovida kelsa — CSR. Ko'p saytda ikkalasi aralash uchraydi.</p>}
        >
          <p>
            Istalgan saytni oching, F12 → Network bo'limini yoqib, sahifani yangilang. Birinchi hujjatning javobini (Response) ko'ring:
            asosiy matn shu yerda bormi? Keyin tezlikni sekin tarmoqqa o'tkazib, farqini kuzating.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Frontend foydalanuvchi qurilmasida ko'rsatadi, backend serverda qaror qiladi.",
            "Farqni til emas, kod qayerda va kimning nazoratida ishlashi belgilaydi.",
            "Pul, huquq va umumiy ma'lumot — backendda; darrov javob va ko'rinish — frontendda; tekshiruv — ikkalasida.",
            "SSR birinchi ochilishni tezlashtiradi, CSR keyingi o'tishlarni. Ko'pincha ikkalasi birga ishlatiladi.",
            "Sekinlikning ko'p uchraydigan sababi — ketma-ket so'rovlar soni.",
            "API contract — ikki tomon orasidagi va'da. Maydon qo'shing, lekin eskisini birdan o'chirmang.",
            "Brauzerga yetib borgan ma'lumot — oshkor bo'lgan ma'lumot.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-3">1.3 Client-server modeli</Link>.</p>
      </Section>
    </>
  );
}
