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
  Quiz,
  Section,
  StepPlayer,
  UseCases,
} from "@/components/lesson";
import { RoleLens } from "@/components/viz/1-5-role-lens";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.5",
  summary: "Backend dasturchi aslida nima qiladi, qanday yo'nalishlar bor va junior'dan senior'gacha nima o'zgaradi. Bitta vazifa — promokod — misolida.",
  level: "boshlang'ich",
  minutes: 25,
  prerequisites: ["1-1", "1-4"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Vakansiyada "Backend dasturchi" deb yozilgan. Bir kompaniyada u to'lov qoidalarini yozadi, boshqasida serverlarni kuzatadi,
          uchinchisida kuniga milliard yozuvni qayta ishlaydi. <strong>Nom bitta, ish har xil.</strong>
        </p>
        <p>Rollarni bilmasangiz:</p>
        <ul>
          <li>nimani o'rganishni tanlay olmaysiz: hammasini birdan o'rganib bo'lmaydi;</li>
          <li>muammo chiqqanda kimga borishni bilmaysiz;</li>
          <li>eng yomoni — "buni boshqasi qiladi" deb o'ylangan ish hech kim tomonidan qilinmay qoladi.</li>
        </ul>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: uy qurilishi">
        <Callout type="analogy">
          <p>
            Uyni g'isht teruvchi, elektrik, santexnik va prorab quradi. Hammasi "quruvchi", lekin elektrikdan quvur ulashni so'ramaysiz.
            Kichik ta'mirda esa bitta usta hammasini qiladi.
          </p>
          <p>
            Elektrik, santexnik — bu <strong>yo'nalish</strong>. Shogird, usta, bosh usta — bu <strong>daraja</strong>. Ikkalasi
            alohida o'q: tajribali elektrik santexnik bo'lib qolmaydi. Startapdagi backendchi esa o'sha hammabop usta.
          </p>
        </Callout>
      </Section>

      <Section id="kundalik" title="Backend dasturchi kun bo'yi nima qiladi?">
        <p>Kod yozish — ishning faqat bir qismi. Kichik vazifa ham shunday yo'l bosadi:</p>
        <StepPlayer
          title="Promokod: g'oyadan natijagacha"
          steps={[
            { title: "1. Tushunish", body: <p>Vazifa: "SALE50 kodi 50 000 so'm chegirsin". Savollar: qachongacha? Eng kichik summa bormi? Bir kishi necha marta ishlatadi?</p> },
            { title: "2. Dizayn", body: <p>Qoida qayerda saqlanadi, API qanday javob beradi, eski ilovalar buzilmaydimi. Katta vazifada bu qisqa hujjat bo'ladi.</p> },
            { title: "3. Kod va test", body: <p>Qoida yoziladi, chegaraviy holatlar test qilinadi.</p> },
            { title: "4. Code review", body: <p>Hamkasb kodni o'qiydi. Maqsad ayb topish emas: ikkinchi ko'z va bilim almashish.</p> },
            { title: "5. Chiqarish", body: <p>Avval foydalanuvchilarning kichik qismiga. Muammo bo'lsa, tez qaytariladi.</p> },
            { title: "6. Kuzatish", body: <p>Necha marta qo'llandi, necha marta rad etildi? Raqam kutilganidan boshqa bo'lsa, 1-qadamga qaytamiz.</p> },
          ]}
        />
      </Section>

      <Section id="yonalishlar" title="Asosiy yo'nalishlar">
        <Compare
          head={["Yo'nalish", "Asosiy savoli", "Mijozi kim", "Ko'p ishlatadigani"]}
          rows={[
            ["Product backend", "Biznes-qoida to'g'ri ishlayaptimi?", "Foydalanuvchi, frontend", "Go/Java/Python, SQL, API"],
            ["Platforma", "Boshqa jamoalar tez va xavfsiz ishlayaptimi?", "Ichki dasturchilar", "Kubernetes, CI/CD, Terraform"],
            ["SRE / DevOps", "Tizim ishonchli ishlab turibdimi?", "Butun xizmat", "Linux, monitoring, avtomatlashtirish"],
            ["Ma'lumot muhandisi", "Ma'lumot to'liq va o'z vaqtida yetib boryaptimi?", "Tahlilchi, ML jamoasi", "SQL, Kafka, Spark, Airflow"],
            ["Xavfsizlik", "Buni qanday suiiste'mol qilish mumkin?", "Kompaniya va foydalanuvchi", "Tahdid modeli, kod tekshiruvi"],
            ["Baza mutaxassisi (DBA)", "Ma'lumot butun va tez topiladimi?", "Bazadan foydalanuvchi jamoalar", "PostgreSQL ichki tuzilishi, backup"],
          ]}
        />
        <p>
          <strong>DevOps</strong> aslida lavozim emas, usul: yozganlar va ishlatganlar bitta jamoa bo'lib ishlaydi. Amalda esa ko'p
          kompaniya shu nomli lavozim ochadi. <strong>SRE</strong> (Site Reliability Engineering) Google'da boshlangan yondashuv:
          ishonchlilikka dasturlash masalasi sifatida qaraladi.
        </p>
        <RoleLens />
        <p>E'tibor bering: hech bir rol hamma bosqichni yopmaydi. Yopilmagan bosqich — kelajakdagi muammo.</p>
      </Section>

      <Section id="darajalar" title="Darajalar: nima o'zgaradi?">
        <p>
          Daraja yil yoki bilgan texnologiyalar soni bilan o'lchanmaydi. Asosiy o'lchov: <strong>qanchalik noaniq muammoni mustaqil hal
          qila olasiz</strong> va qarorlaringiz qanchalik keng joyga ta'sir qiladi.
        </p>
        <Compare
          head={["Daraja", "Unga beriladigan topshiriq", "Mas'uliyat doirasi"]}
          rows={[
            ["Junior", "\"Shu maydonni API'ga qo'sh\"", "Vazifa. Yo'l ko'rsatiladi, savol berish normal"],
            ["Middle", "\"Promokod funksiyasini qil\"", "Funksiya: talabdan kuzatuvgacha"],
            ["Senior", "\"Aksiyalar buyurtmani sekinlashtiryapti\"", "Tizim: muammoni o'zi aniqlaydi, boshqalarni ham o'stiradi"],
            ["Staff va yuqori", "\"Besh jamoa narxni besh xil hisoblayapti\"", "Bir necha jamoa: umumiy yo'nalish va kelishuv"],
          ]}
        />
        <Callout type="info">
          <p>Nomlar kompaniyadan kompaniyaga farq qiladi: birining senior'i boshqasida middle bo'lishi mumkin. Vakansiyada nomga emas, vazifalar ro'yxatiga qarang.</p>
        </Callout>
      </Section>

      <Section id="kod" title="Bitta vazifa, uch xil doira">
        <p>Farqni kodda ko'ramiz. Gap kod uzunligida emas, <strong>qaysi savollar berilganida</strong>.</p>
        <h3>1. Aytilganini bajarish</h3>
        <CodeBlock title="birinchi variant" highlight={[8]} code={`package main

import "fmt"

// Vazifa: "SALE50" kodi buyurtmadan 50 000 so'm chegirsin.
func applyPromo(total int, code string) int {
    if code == "SALE50" {
        return total - 50_000
    }
    return total
}

func main() {
    fmt.Println(applyPromo(350_000, "SALE50"))
    fmt.Println(applyPromo(30_000, "SALE50"))
}`} output={`300000
-20000`} />
        <p>Vazifa so'zma-so'z bajarildi. Lekin 30 000 so'mlik buyurtmada do'kon xaridorga 20 000 so'm qarz bo'lib qoldi.</p>
        <h3>2. "Yana nima bo'lishi mumkin?"</h3>
        <p>Muddat, eng kichik summa va manfiy natija hisobga olindi. Bu savollarning yarmini kod emas, talab egasi bilan suhbat ochadi.</p>
        <CodeBlock title="promo.go" highlight={[23, 26, 29]} code={`package promo

import (
    "errors"
    "time"
)

var (
    ErrExpired  = errors.New("promokod muddati tugagan")
    ErrMinTotal = errors.New("buyurtma summasi yetarli emas")
    ErrUnknown  = errors.New("bunday promokod yo'q")
)

type Promo struct {
    Code     string
    Discount int // so'mda
    MinTotal int
    Until    time.Time
}

// Apply yangi summani qaytaradi. now tashqaridan beriladi, shunda testda vaqtni tanlay olamiz.
func (p Promo) Apply(total int, now time.Time) (int, error) {
    if !now.Before(p.Until) {
        return total, ErrExpired
    }
    if total < p.MinTotal {
        return total, ErrMinTotal
    }
    return max(total-p.Discount, 0), nil
}`} />
        <CodeBlock title="promo_test.go" code={`package promo

import (
    "errors"
    "testing"
    "time"
)

func TestApply(t *testing.T) {
    until := time.Date(2027, 1, 1, 0, 0, 0, 0, time.UTC)
    p := Promo{Code: "SALE50", Discount: 50_000, MinTotal: 40_000, Until: until}

    tests := []struct {
        name  string
        total int
        now   time.Time
        want  int
        err   error
    }{
        {"oddiy", 350_000, until.Add(-time.Hour), 300_000, nil},
        {"summa kichik", 30_000, until.Add(-time.Hour), 30_000, ErrMinTotal},
        {"manfiy bo'lmaydi", 45_000, until.Add(-time.Hour), 0, nil},
        {"muddat aynan tugadi", 350_000, until, 350_000, ErrExpired},
    }
    for _, tt := range tests {
        t.Run(tt.name, func(t *testing.T) {
            got, err := p.Apply(tt.total, tt.now)
            if got != tt.want || !errors.Is(err, tt.err) {
                t.Errorf("Apply() = %d, %v; kutilgan %d, %v", got, err, tt.want, tt.err)
            }
        })
    }
}`} output={`--- PASS: TestApply (0.00s)
    --- PASS: TestApply/oddiy (0.00s)
    --- PASS: TestApply/summa_kichik (0.00s)
    --- PASS: TestApply/manfiy_bo'lmaydi (0.00s)
    --- PASS: TestApply/muddat_aynan_tugadi (0.00s)
PASS`} />
        <h3>3. "Tunda buzilsa nima qilamiz?"</h3>
        <p>
          Endi savol kod haqida emas, tizim haqida: promokod buyurtmani to'xtatib qo'ymasin, uni deploy'siz o'chirish mumkin bo'lsin,
          nima bo'lganini logdan ko'raylik.
        </p>
        <CodeBlock title="checkout.go" highlight={[10, 18]} code={`package promo

import (
    "log/slog"
    "time"
)

type Checkout struct {
    Promos  map[string]Promo
    Enabled func() bool // o'chirgich: muammo bo'lsa, deploy'siz to'xtatamiz
    Log     *slog.Logger
    Now     func() time.Time
}

// Total to'lanadigan summani va foydalanuvchiga ko'rsatiladigan sababni qaytaradi.
// Promokod ishlamasa ham, buyurtma to'xtamaydi.
func (c Checkout) Total(orderID string, total int, code string) (int, error) {
    if code == "" || !c.Enabled() {
        return total, nil
    }
    p, ok := c.Promos[code]
    if !ok {
        return total, ErrUnknown
    }
    got, err := p.Apply(total, c.Now())
    if err != nil {
        c.Log.Info("promo rad etildi", "order", orderID, "code", code, "sabab", err)
        return total, err
    }
    c.Log.Info("promo qo'llandi", "order", orderID, "code", code, "chegirma", total-got)
    return got, nil
}`} output={`time=2026-12-24T16:00:05.605+05:00 level=INFO msg="promo qo'llandi" order=o-1 code=SALE50 chegirma=50000
time=2026-12-24T16:00:05.605+05:00 level=INFO msg="promo rad etildi" order=o-2 code=SALE50 sabab="buyurtma summasi yetarli emas"`} />
        <Callout type="warning" title="Uchinchi variant doim yaxshiroq emas">
          <p>
            Bir kunlik ichki sinov uchun birinchi variant yetishi mumkin. Tajriba — ko'p kod yozish emas, <strong>shu vaziyatga qancha
            yetarli</strong> ekanini bilish. Bu yerda hali ham ochiq savol bor: bitta kodni necha marta ishlatish mumkin? U bazada
            hisoblanadi.
          </p>
        </Callout>
      </Section>

      <Section id="hamkorlik" title="Kim bilan ishlaysiz?">
        <FlowDiagram
          title="Vazifa odamlar orasida qanday yuradi"
          height={320}
          interval={2800}
          nodes={[
            { id: "pm", label: "Product manager", icon: "🧭", x: 12, y: 22 },
            { id: "be", label: "Backend", icon: "⚙️", x: 48, y: 50 },
            { id: "fe", label: "Frontend", icon: "📱", x: 12, y: 80 },
            { id: "qa", label: "QA", icon: "🔍", x: 88, y: 22 },
            { id: "sre", label: "SRE", icon: "📟", x: 88, y: 80 },
          ]}
          steps={[
            { from: "pm", to: "be", label: "nima va nega", note: "Product manager muammoni aytadi: aksiya kerak. Yechim tafsiloti hali yo'q." },
            { from: "be", to: "pm", label: "savollar", note: "Backend chegaraviy holatlarni so'raydi: muddat, eng kichik summa, takror ishlatish." },
            { from: "be", to: "fe", label: "API contract", note: "Javob va xato shakli kod yozilishidan oldin kelishiladi." },
            { from: "be", to: "qa", label: "sinov uchun", note: "QA hech kim o'ylamagan yo'llarni qidiradi. Oddiy testlarni esa dasturchining o'zi yozadi." },
            { from: "qa", to: "be", label: "xato topildi", kind: "error", note: "Muddat Toshkent vaqti bilan emas, UTC bilan tugayapti. Foydalanuvchidan oldin topildi." },
            { from: "be", to: "sre", label: "chiqarish", note: "Birga kelishiladi: qaysi raqam kuzatiladi, qachon orqaga qaytariladi." },
          ]}
        />
        <p>Kichik jamoada bu besh rolni ikki kishi bajarishi mumkin. Rollar qoladi, faqat odamlar kam.</p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: egasiz servis (namunaviy)">
          <p>
            Do'konda rasm kichraytiradigan servis bor. Uni yozgan dasturchi boshqa jamoaga o'tgan. Bayram kuni disk to'ldi, yangi
            tovar rasmlari chiqmay qoldi. Alert umumiy chatga tushdi, hamma ko'rdi va <strong>hamma boshqasi qiladi deb o'yladi</strong>.
          </p>
          <p>
            <strong>Yechim:</strong> har servisning bitta egasi — odam emas, jamoa. Alert o'sha jamoaning <strong>on-call</strong>{" "}
            navbatchisiga boradi. Har alert yonida qisqa yo'riqnoma (runbook) turadi.
          </p>
          <p><strong>Saboq:</strong> texnik sabab disk edi, asl sabab esa noaniq mas'uliyat.</p>
        </Callout>
        <p>Egalikni kod yonida yozib qo'yish mumkin. GitHub'da <code>CODEOWNERS</code> fayli o'zgarishga kerakli jamoani review'ga avtomatik chaqiradi:</p>
        <CodeBlock lang="bash" title=".github/CODEOWNERS" code={`
          # Bir nechta qator mos kelsa, OXIRGISI ishlaydi
          *                  @shop/backend
          /payments/         @shop/payments
          /images/           @shop/media
          /db/migrations/    @shop/backend @shop/dba
        `} />
        <UseCases
          items={[
            { icon: "🌱", title: "Startap, 3–5 kishi", body: "Backendchi API, baza, deploy va ba'zan frontendni ham qiladi. Keng tajriba, lekin chuqurlashishga vaqt kam." },
            { icon: "🏢", title: "O'rta kompaniya", body: "Jamoalar mahsulot qismlariga bo'lingan: to'lov, katalog. Alohida platforma jamoasi paydo bo'ladi." },
            { icon: "🏙️", title: "Katta kompaniya", body: "Tor va chuqur rollar, ko'p kelishuv. Tayyor vositalar bor, lekin umumiy rasmni ko'rish qiyinroq." },
            { icon: "🤝", title: "Autsorsing", body: "Turli loyiha va texnologiya. Mijoz bilan muloqot va aniq hujjat ko'proq ahamiyatli." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: yozgan jamoa ishlatadi">
        <Callout type="senior">
          <p>
            Amazon'ning texnik direktori Werner Vogels 2006-yilda aytgan mashhur gap bor: <em>"You build it, you run it"</em>. Kodni
            yozgan jamoa uning production'dagi holatiga ham javob beradi. Tungi alert sizni uyg'otsa, logni va timeout'ni o'zingiz
            yaxshi yozasiz.
          </p>
          <p>
            <strong>Narxi ham bor.</strong> Har jamoa hamma infratuzilmani bilishi kerak bo'lsa, asosiy ishga vaqt qolmaydi. Platforma
            jamoasi shu yukni kamaytiradi: deploy va monitoringni tayyor xizmat qilib beradi. Lekin platforma har bir o'zgarishga ruxsat
            beradigan darvozaga aylansa, eski muammo qaytadi — hamma navbat kutadi.
          </p>
          <p>
            Yana bir belgi: bir odam ta'tilga chiqqanda ish to'xtasa, u qahramon emas, tizimdagi <strong>yagona nosozlik nuqtasi</strong>.
            Yechimi bir xil — zaxira: hujjat, birga ishlash, navbatchilikni almashish.
          </p>
        </Callout>
      </Section>

      <Section id="tanlash" title="O'z yo'nalishingizni qanday tanlaysiz?">
        <p>
          Boshida <strong>product backend</strong>dan boshlash qulay: natijasi darrov ko'rinadi va qolgan yo'nalishlar
          uchun ham asos bo'ladi. Keyin nima qiziqtirayotganini kuzating:
        </p>
        <Compare
          head={["Sizga yoqsa…", "Qarang"]}
          rows={[
            ["Foydalanuvchi muammosi va qoidalar", "Product backend"],
            ["Boshqalarning ishini osonlashtirish, vosita yasash", "Platforma"],
            ["Nega sekinlashdi, nega yiqildi — tergov", "SRE"],
            ["Katta hajmdagi ma'lumot va oqimlar", "Ma'lumot muhandisligi"],
            ["Tizimni qanday buzish mumkinligi", "Xavfsizlik"],
          ]}
        />
        <p>
          <strong>T-shakl</strong> foydali mo'ljal: bitta sohada chuqur, qolganlarida suhbatlasha oladigan darajada keng bilim. Umumiy asos
          — bitta til, SQL, HTTP, Linux, Git va test. Yo'nalish almashsa ham ular qoladi.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: savolda ma'lumot yo'q"
          goodLabel="Yaxshi: maqsad, urinish, aniq savol"
          bad={<CodeBlock lang="text" title="chat" code={`
            Salom, promokod ishlamayapti,
            qarab yuboring
          `} />}
          good={<CodeBlock lang="text" title="chat" code={`
            SALE50 staging'da 400 qaytaryapti.
            Kutganim: 300 000 so'm.
            Request ID: test-7
            Ko'rdim: bazada kod bor, muddati
            ertaga tugaydi. Logda "muddati
            tugagan". Vaqt UTC'da saqlanadimi?
          `} />}
        />
        <DoDont
          badLabel="Yomon: review shaxsga qaratilgan"
          goodLabel="Yaxshi: kodga, sababi va taklifi bilan"
          bad={<CodeBlock lang="text" title="review" code={`
            Nega bunday yozdingiz?
            Bu noto'g'ri.
          `} />}
          good={<CodeBlock lang="text" title="review" code={`
            total 30 000 bo'lsa, natija manfiy
            chiqadi. max(…, 0) qo'shsak-chi?
            Test ham bo'lsa yaxshi.
          `} />}
        />
        <ul>
          <li>Kod yozishdan oldin talabni o'z so'zingiz bilan qaytarib ayting.</li>
          <li>30 daqiqa siljish bo'lmasa, so'rang. Nimalarni sinaganingizni ham yozing.</li>
          <li>"Tayyor" ma'nosini kelishing: birlashtirilganmi yoki production'da kuzatilganmi?</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Senior — eng ko'p texnologiya biladigan odam">
          <p>Texnologiya vosita xolos. Senior'dan kutiladigani: to'g'ri muammoni tanlash, oddiy yechim topish, xavfni oldindan ko'rish va jamoani oldinga siljitish.</p>
        </Callout>
        <Callout type="warning" title="Bu mening ishim emas">
          <p>Rol — asosiy mas'uliyat, devor emas. Boshqa jamoaning xatosini ko'rsangiz, tuzatmasangiz ham, egasiga yetkazing va xabar olganini tekshiring.</p>
        </Callout>
        <Callout type="danger" title="Hammaga production huquqi">
          <p>"Tez bo'lsin" deb hammaga bazani o'zgartirish huquqi berilsa, bitta noto'g'ri <code>DELETE</code> yetarli. Har rolga ishiga yetarli eng kam huquq bering, favqulodda kirish esa vaqtincha va yozib boriladigan bo'lsin.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Backend dasturchining vazifasi nima?", a: <p>Faqat API yozish emas: talabni aniqlashtirish, dizayn, kod va test, review, chiqarish va production'da kuzatish. Rolga qarab urg'u o'zgaradi: product — biznes-qoida, platforma — ichki vositalar, SRE — ishonchlilik.</p> },
            { q: "Middle va senior farqi nimada?", a: <p>Mustaqil hal qiladigan muammosining noaniqligi va ta'sir doirasida. Middle aniq funksiyani oxirigacha yetkazadi. Senior muammoning o'zini aniqlaydi, trade-off'larni tushuntiradi, nosozlikka oldindan tayyorlanadi va boshqalarning ishini ham yaxshilaydi.</p> },
            { q: "DevOps va SRE bir narsami?", a: <p>Yo'q, lekin yaqin. DevOps — ishlab chiqish va ekspluatatsiyani birlashtiradigan madaniyat va amaliyot. SRE — shu maqsadga aniq usullar bilan erishish: ishonchlilik maqsadi (SLO), xato byudjeti, qo'l mehnatini avtomatlashtirish.</p> },
            { q: "Talab noaniq bo'lsa, nima qilasiz?", a: <p>Avval maqsadni so'rayman: qaysi muammo yechiladi va natijani qanday o'lchaymiz. Keyin chegaraviy holatlar ro'yxatini beraman. Javob kechiksa, taxminimni yozib tasdiqlatib, orqaga qaytarish oson kichik qismdan boshlayman.</p> },
            { q: "Hamkasbingizning yechimiga qo'shilmasangiz-chi?", a: <p>Aniq xavf yoki o'lchov bilan gapiraman, did bilan emas. Muqobil va uning narxini ko'rsataman. Qaror qabul qilinsa, uni qo'llab-quvvatlayman, sababini esa hujjatga yozamiz, vaziyat o'zgarsa, qayta ko'rish oson bo'ladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Hamma jamoalar servisini bir xil usulda chiqarishi uchun shablon yasash kimning asosiy ishi?", options: ["Product backend", "Platforma", "Ma'lumot muhandisi", "QA"], answer: 1, explain: "Platforma jamoasining mijozi — ichki dasturchilar. U takroriy ishni tayyor vositaga aylantiradi." },
            { q: "Darajani eng yaxshi nima ko'rsatadi?", options: ["Ish staji", "Bilgan tillar soni", "Mustaqil hal qila oladigan muammosining noaniqligi va ta'siri", "Yozgan qatorlar soni"], answer: 2, explain: "Staj va texnologiya yordam beradi, lekin asosiy farq — qanday muammoni ishonib topshirish mumkinligida." },
            { q: "Alert umumiy chatga tushdi, hech kim javob bermadi. Eng to'g'ri tuzatish?", options: ["Chatga ko'proq odam qo'shish", "Alert ovozini balandlatish", "Servisga ega jamoa va navbatchi belgilash", "Alertni o'chirish"], answer: 2, explain: "Hammaniki — hech kimniki. Alertning aniq qabul qiluvchisi bo'lishi kerak." },
            { q: "CODEOWNERS'da '*' va '/payments/' qatorlari mos keldi, ikkinchisi pastroqda. Kim review'ga chaqiriladi?", options: ["Ikkala jamoa", "Faqat pastdagi qator egasi", "Faqat '*' egasi"], answer: 1, explain: "GitHub'da oxirgi mos kelgan qator ishlaydi. Shuning uchun umumiy qoida tepada turadi." },
            { q: "Birinchi promokod variantining asosiy kamchiligi nima edi?", options: ["Kod juda qisqa", "Chegaraviy holatlar so'ralmagan", "Go tanlangan", "Log yo'q"], answer: 1, explain: "Qisqalik ayb emas. Savol berilmagani uchun summa manfiy bo'lib qoldi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Savollar ro'yxatini tuzing"
          level="boshlang'ich"
          solution={
            <ul>
              <li><strong>Qoida:</strong> qaysi holatgacha bekor qilish mumkin? Yo'lga chiqqan bo'lsa-chi?</li>
              <li><strong>Pul:</strong> qaytarish avtomatikmi, promokod qayta ishlaydimi?</li>
              <li><strong>Ombor:</strong> tovar qoldiqqa qachon qaytadi?</li>
              <li><strong>Huquq:</strong> kim bekor qiladi: xaridor, operator, ikkalasi?</li>
              <li><strong>Poyga:</strong> kuryer olgan va xaridor bekor qilgan payt bir vaqtga to'g'ri kelsa?</li>
              <li><strong>Kuzatuv:</strong> qaysi raqam oshsa, muammo deb hisoblaymiz?</li>
            </ul>
          }
        >
          <p>Product manager yozdi: "Buyurtmani bekor qilish tugmasini qo'shing". Kod yozishdan oldin kamida beshta savol tuzing.</p>
        </Exercise>
        <Exercise
          title="2. Kimga murojaat qilasiz?"
          level="boshlang'ich"
          solution={
            <ol>
              <li>Avval o'z jamoangiz: oxirgi deploy'dan keyin boshlangan bo'lsa, uni qaytaring. So'ng sababni qidiring.</li>
              <li>Platforma jamoasi: umumiy vosita hammada ishlamayapti.</li>
              <li>Ma'lumot muhandisi, lekin avval o'zingiz tekshiring: hodisa shaklini yaqinda o'zgartirmadingizmi?</li>
              <li>Xavfsizlik jamoasi, darrov. Kalitni bekor qilish kerak, git tarixidan o'chirish yetarli emas.</li>
            </ol>
          }
        >
          <p>Har holatda birinchi qadamingiz qanday va kimni jalb qilasiz?</p>
          <ol>
            <li>Servisingiz deploy'dan keyin 500 qaytara boshladi.</li>
            <li>Hech bir jamoada CI ishga tushmayapti.</li>
            <li>Kunlik savdo hisobotida bugungi ma'lumot yo'q.</li>
            <li>To'lov tizimining kaliti ochiq repo'ga tushib qolgan.</li>
          </ol>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "\"Backend dasturchi\" — bir nechta yo'nalishning umumiy nomi: product, platforma, SRE, ma'lumot, xavfsizlik.",
            "Yo'nalish va daraja — ikki alohida o'q.",
            "Daraja muammoning noaniqligi va ta'sir doirasi bilan o'sadi, texnologiyalar soni bilan emas.",
            "Kod yozishdan oldin savol bering: chegaraviy holatlar talabda kam yoziladi.",
            "Har servis va alertning aniq egasi bo'lsin.",
            "Yozgan jamoa ishlatadi, platforma esa buni osonlashtiradi.",
            "Boshlash uchun: product backend va mustahkam asos — til, SQL, HTTP, Linux, Git.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-6">1.6 Stateless va stateful servislar</Link>.</p>
      </Section>
    </>
  );
}
