import Link from "next/link";
import {
  BarChart,
  Callout,
  CodeBlock,
  CodeTabs,
  Compare,
  DoDont,
  Exercise,
  Interview,
  KeyPoints,
  LineChart,
  Quiz,
  Section,
  SequenceDiagram,
  UseCases,
} from "@/components/lesson";
import { Scopes } from "@/components/viz/1-11-scopes";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.11",
  summary: "Kotlin JVM ustida ishlaydi, lekin null xatolarini kompilyatsiyada ushlaydi, kodni qisqartiradi va coroutine beradi. Java bilan birga ishlashi, kuchli tomonlari va tuzoqlari.",
  level: "boshlang'ich",
  minutes: 35,
  prerequisites: ["1-7", "1-10"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Java loyihasida ishlayapsiz. Kechasi alert: <code>NullPointerException</code>. Bitta xaridor manzilini kiritmagan, kod esa buni kutmagan.
          Kompilyator jim edi, test ham bu holatni bilmasdi. Tanish holat: "qiymat yo'q bo'lishi mumkin" degan ma'lumot kodda{" "}
          <strong>hech qayerda yozilmagan</strong>.
        </p>
        <p>
          Kotlin shunday kundalik og'riqlarni yechish uchun yaratilgan. Uni JetBrains (IntelliJ IDEA mualliflari) 2011-yilda e'lon qilgan, 1.0
          versiyasi 2016-yilda chiqqan. 2017-yildan Google uni Android uchun rasman qo'llaydi. Backend'da esa asosiy yutug'i boshqa: butun{" "}
          <Link href="/learn/1-10">Java dunyosini</Link> tashlab ketmasdan, qulayroq tilga o'tish mumkin.
        </p>
        <Callout type="info">
          <p>JVM, JIT, warm-up va GC haqida 1.10-darsda gapirdik, ular Kotlin'da ham aynan shunday. Bu yerda faqat <strong>farqlar</strong>.</p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: o'sha yo'l, yangi mashina">
        <Callout type="analogy">
          <p>
            JVM — yo'llar, zapravkalar va ustaxonalar tarmog'i. Java — shu yo'lda yillab yurgan ishonchli mashina. Kotlin — o'sha yo'lga
            chiqarilgan yangi model: yoqilg'isi ham, ehtiyot qismlari ham o'sha, lekin xavfsizlik kamari taqilmasa, <strong>o't olmaydi</strong>.
          </p>
          <p>
            Kamar — null tekshiruvi, ehtiyot qismlar — Java kutubxonalari. Eski mashinani sotib yuborish shart emas: ikkalasi bitta garajda, ya'ni bitta
            loyihada turaveradi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Kotlin'ni Kotlin qilgan to'rt narsa">
        <h3>1. null turning bir qismi</h3>
        <p>
          <code>String</code> hech qachon null bo'lmaydi. Null mumkin bo'lsa, <code>String?</code> yoziladi va kompilyator tekshirmasdan
          ishlatishga qo'ymaydi. Uchta belgi kifoya:
        </p>
        <ul>
          <li><code>a?.b</code> — a bor bo'lsa, b ni ol, bo'lmasa null.</li>
          <li><code>a ?: b</code> — a null bo'lsa, b ni ishlat ("Elvis" operatori).</li>
          <li><code>a!!</code> — "null emasligiga kafilman". Adashsangiz, dastur yiqiladi. Deyarli kerak emas.</li>
        </ul>
        <h3>2. Kam yozuv</h3>
        <p>
          <code>data class</code> — Java record'iga o'xshash, qo'shimcha <code>copy()</code> bilan. Parametrlarga sukut qiymati beriladi va nomi bilan
          chaqiriladi. <strong>Extension function</strong> esa begona turga, uning kodiga tegmay, yangi metod qo'shgandek ishlatish imkonini beradi.
        </p>
        <h3>3. Coroutine: to'xtab turadigan funksiya</h3>
        <p>
          <code>suspend</code> deb belgilangan funksiya o'rtasida <strong>to'xtab, oqimni bo'shatib</strong>, keyin davom eta oladi. Shunday funksiyalarni
          bajaradigan yengil ish <strong>coroutine</strong> deyiladi. Vazifasi goroutine va virtual thread'niki bilan bir xil, lekin farqi bor:
          kutishi mumkin bo'lgan joy funksiya imzosida ko'rinib turadi.
        </p>
        <h3>4. Egasi bor parallel ish</h3>
        <p>
          Har coroutine biror <strong>scope</strong> ichida ochiladi. Scope ichidagi hamma ish tugamaguncha yopilmaydi, xato bo'lsa, qolganlarini bekor
          qiladi. Bu <strong>structured concurrency</strong> deyiladi. "Bu goroutine qachon tugaydi?" degan savolga javobni tilning kutubxonasi beradi.
        </p>
      </Section>

      <Section id="vizual" title="Animatsiyada ko'ramiz">
        <SequenceDiagram
          title="Bitta oqim, ikkita coroutine"
          actors={["So'rov A", "Oqim", "Baza"]}
          messages={[
            { from: "So'rov A", to: "Oqim", label: "boshlandi" },
            { from: "Oqim", to: "Baza", label: "A uchun SELECT" },
            { from: "Oqim", to: "Oqim", label: "A to'xtab turadi, oqim bo'sh" },
            { from: "Oqim", to: "Baza", label: "shu payt B uchun SELECT" },
            { from: "Baza", to: "Oqim", label: "A natijasi", reply: true },
            { from: "Oqim", to: "So'rov A", label: "A davom etdi: 200", reply: true },
          ]}
        />
        <p>Endi mahsulot sahifasi uchun uchta ishni birga boshlaymiz. Ular qayerda ochilgani faqat muammo chiqqanda bilinadi:</p>
        <Scopes />
        <p>"Muddat 150 ms" holatida <code>GlobalScope</code> ni tanlang. Foydalanuvchi ketdi, ish esa baza va xotirani band qilib yuribdi.</p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Null xatosi kompilyatsiyada ushlanadi</h3>
        <CodeBlock lang="kotlin" title="Nulls.kt" highlight={[2, 11, 12]} code={`data class City(val name: String)
data class Customer(val name: String, val city: City?) // manzil kiritilmagan bo'lishi mumkin

fun find(id: String): Customer? = when (id) {
    "c-1" -> Customer("Aziza", City("Toshkent"))
    "c-2" -> Customer("Bobur", null)
    else -> null
}

fun deliveryCity(id: String): String {
    val customer = find(id) ?: return "xaridor topilmadi"
    return customer.city?.name ?: "shahar ko'rsatilmagan" // customer endi null emas
}

fun main() {
    for (id in listOf("c-1", "c-2", "c-9")) println("$id: \${deliveryCity(id)}")
}`} output={`c-1: Toshkent
c-2: shahar ko'rsatilmagan
c-9: xaridor topilmadi`} />
        <p>
          E'tibor bering: <code>?: return</code> dan keyin <code>customer</code> endi <code>Customer?</code> emas, <code>Customer</code>. Kompilyator tekshiruvni
          eslab qoldi, bu <strong>smart cast</strong>. Tekshiruvsiz <code>customer.city.name</code> yozsak, dastur yig'ilmaydi:
        </p>
        <CodeBlock lang="text" title="kompilyator javobi" code={`
          NullsBad.kt:12:25: error: unsafe call on receiver of nullable type 'City?'.
        `} />

        <h3>2. To'liq kichik servis: Ktor</h3>
        <p>
          Kotlin'da Spring Boot ham bemalol ishlaydi. Biz <strong>Ktor</strong>'ni olamiz: JetBrains yozgan, coroutine asosidagi yengil framework. Unda
          annotatsiya va yashirin bog'lanish yo'q, hammasi oddiy funksiya chaqiruvi. API va xatolar 1.9 va 1.10-darsdagidek.
        </p>
        <CodeTabs
          tabs={[
            { label: "Servis", content: <CodeBlock lang="kotlin" title="Shop.kt" highlight={[18, 31, 38, 47]} code={`package shop

import io.ktor.http.HttpStatusCode
import io.ktor.serialization.kotlinx.json.json
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.cio.CIO
import io.ktor.server.plugins.contentnegotiation.ContentNegotiation
import io.ktor.server.plugins.statuspages.StatusPages
import io.ktor.server.response.respond
import io.ktor.server.routing.*
import kotlinx.serialization.Serializable

@Serializable
data class Product(val id: String, val name: String, val price: Int)

interface Store {
    suspend fun find(id: String): Product? // ? — topilmasligi mumkin
}

class MemoryStore : Store {
    private val data = mapOf("kb-1" to Product("kb-1", "Klaviatura", 350_000))

    override suspend fun find(id: String) = data[id]
}

fun Application.shop(store: Store) {
    install(ContentNegotiation) { json() }
    install(StatusPages) {
        exception<Throwable> { call, e ->
            call.application.log.error("so'rov bajarilmadi", e) // tafsilot faqat logda
            call.respond(HttpStatusCode.InternalServerError, mapOf("error" to "ichki xato"))
        }
    }
    routing {
        get("/api/products/{id}") {
            val product = store.find(call.parameters["id"].orEmpty())
                ?: return@get call.respond(HttpStatusCode.NotFound, mapOf("error" to "topilmadi"))
            call.respond(product) // bu yerda product aniq bor
        }
    }
}

fun main() {
    embeddedServer(CIO, configure = {
        connector { port = 18080 }
        shutdownGracePeriod = 5_000 // boshlangan so'rovlarga beriladigan muddat, ms
        shutdownTimeout = 10_000
    }) {
        shop(MemoryStore())
    }.start(wait = true)
}`} /> },
            { label: "Test", content: <CodeBlock lang="kotlin" title="ShopTest.kt" highlight={[10, 15, 21]} code={`package shop

import io.ktor.client.request.get
import io.ktor.client.statement.bodyAsText
import io.ktor.http.HttpStatusCode
import io.ktor.server.testing.testApplication
import kotlin.test.*

// Bitta metodli soxta ombor: alohida klass ochish shart emas.
val brokenStore = object : Store {
    override suspend fun find(id: String) = error("baza javob bermadi: 10.0.0.5")
}

class ShopTest {
    private fun check(store: Store, id: String, code: HttpStatusCode, text: String) = testApplication {
        application { shop(store) }
        val res = client.get("/api/products/$id")
        val body = res.bodyAsText()
        assertEquals(code, res.status)
        assertContains(body, text)
        assertFalse("10.0.0.5" in body, "ichki tafsilot tashqariga chiqdi")
    }

    @Test
    fun \`bor mahsulot 200\`() = check(MemoryStore(), "kb-1", HttpStatusCode.OK, "Klaviatura")

    @Test
    fun \`yo'q mahsulot 404\`() = check(MemoryStore(), "zz", HttpStatusCode.NotFound, "topilmadi")

    @Test
    fun \`baza yiqilsa 500\`() = check(brokenStore, "kb-1", HttpStatusCode.InternalServerError, "ichki xato")
}`} output={`[INFO] Tests run: 3, Failures: 0, Errors: 0, Skipped: 0`} /> },
            { label: "Kutubxonalar", content: <CodeBlock lang="text" title="kerakli paketlar" code={`
              Kotlin 2.5.0, JDK 25
              io.ktor:ktor-server-cio-jvm:3.6.3                      # HTTP server
              io.ktor:ktor-server-content-negotiation-jvm:3.6.3      # javob formati
              io.ktor:ktor-serialization-kotlinx-json-jvm:3.6.3      # JSON
              io.ktor:ktor-server-status-pages-jvm:3.6.3             # xatolar bitta joyda
              ch.qos.logback:logback-classic:1.6.10                  # log

              # test uchun
              io.ktor:ktor-server-test-host-jvm:3.6.3
              org.jetbrains.kotlin:kotlin-test-junit5:2.5.0

              # kompilyator plagini: kotlinx-serialization (@Serializable shu bilan ishlaydi)
            `} /> },
          ]}
        />
        <CodeBlock lang="bash" title="sinaymiz" code={`
          java -jar target/shop-1.0.jar &
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`Application started in 0.239 seconds.
{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <p>
          "Topilmadi" uchun <code>Optional</code> ham, exception ham kerak bo'lmadi: <code>Product?</code> yetdi. Test nomlariga qarang: teskari qo'shtirnoq
          ichida oddiy gap yozish mumkin.
        </p>
        <Callout type="warning" title="Sozlama yozilgani ishlaydi degani emas">
          <p>
            Avval shu kodni <code>Netty</code> engine'i bilan yozgan edik. Muloyim to'xtash sozlangan, lekin SIGTERM kelganda bajarilayotgan so'rov{" "}
            <strong>uzilib qoldi</strong>. <code>CIO</code> engine'i esa yangi ulanishni rad etib, 1,5 soniyalik so'rovni oxirigacha yetkazdi (3 martadan
            3 tasida, Ktor 3.6.3). Deploy xulqini hujjatga ishonib emas, sinab biling.
          </p>
        </Callout>

        <h3>3. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="kotlin" title="Quotes.kt" highlight={[9, 15, 19]} code={`import kotlin.time.Duration
import kotlin.time.Duration.Companion.milliseconds
import kotlin.time.Duration.Companion.seconds
import kotlinx.coroutines.*

data class Quote(val seller: String, val price: Int)

suspend fun ask(seller: String, price: Int, wait: Duration): Quote {
    delay(wait) // tarmoq o'rnida
    return Quote(seller, price)
}

suspend fun main() = coroutineScope {
    val asks = listOf(
        async { withTimeoutOrNull(200.milliseconds) { ask("A do'kon", 355_000, 50.milliseconds) } },
        async { withTimeoutOrNull(200.milliseconds) { ask("B do'kon", 349_000, 120.milliseconds) } },
        async { withTimeoutOrNull(200.milliseconds) { ask("C do'kon", 310_000, 3.seconds) } }, // juda sekin
    )
    val quotes = asks.awaitAll().filterNotNull()
    println("keldi: \${quotes.size}")
    println("eng arzoni: \${quotes.minByOrNull { it.price }}")
}`} output={`keldi: 2
eng arzoni: Quote(seller=B do'kon, price=349000)`} />
        <p>
          <code>async</code> ishni boshlaydi, <code>awaitAll</code> hammasini kutadi. Ulgurmagani null bo'ladi va <code>filterNotNull</code> uni tashlaydi.
          "Kechikdi" holati ham turda ko'rinib turibdi, unutib bo'lmaydi.
        </p>

        <h3>4. Hammasi kerakmi yoki borini ko'rsatamizmi?</h3>
        <CodeBlock lang="kotlin" title="Page.kt" highlight={[8, 15, 22]} code={`import kotlinx.coroutines.*

suspend fun load(name: String, ms: Long): String {
    try {
        delay(ms) // tarmoq o'rnida: kutadi, lekin oqimni band qilmaydi
    } catch (e: CancellationException) {
        println("$name bekor qilindi")
        throw e
    }
    if (name == "qoldiq") throw IllegalStateException("ombor javob bermadi")
    return name
}

// Hammasi kerak: bittasi yiqilsa, qolganini kutish befoyda.
suspend fun checkout() = coroutineScope {
    val price = async { load("narx", 300) }
    val stock = async { load("qoldiq", 100) }
    price.await() + stock.await()
}

// Qismlar mustaqil: borini ko'rsatamiz.
suspend fun page() = supervisorScope {
    val product = async { load("mahsulot", 200) }
    val stock = async { load("qoldiq", 100) }
    val left = try { stock.await() } catch (e: IllegalStateException) { "noma'lum" }
    "\${product.await()}, qoldiq: $left"
}

suspend fun main() {
    try {
        checkout()
    } catch (e: IllegalStateException) {
        println("checkout: \${e.message}")
    }
    println("page: \${page()}")
}`} output={`narx bekor qilindi
checkout: ombor javob bermadi
page: mahsulot, qoldiq: noma'lum`} />
        <p>
          To'lovda qoldiqsiz davom etib bo'lmaydi, shuning uchun <code>coroutineScope</code>: narx 300 ms kutmasdan darrov bekor qilindi. Sahifada esa
          qoldiq ko'rinmasa ham, mahsulotni ko'rsatish foydali: <code>supervisorScope</code>.
        </p>

        <h3>5. Java bilan birga</h3>
        <p>Eski Java klassini to'g'ridan-to'g'ri chaqiramiz. Kod o'zgarmaydi, lekin bitta teshik bor:</p>
        <CodeTabs
          tabs={[
            { label: "Kotlin", content: <CodeBlock lang="kotlin" title="Interop.kt" highlight={[3, 5, 8]} code={`fun main() {
    val a = Legacy.phone("c-1")
    println(a.length) // kompilyator jim: Java nima qaytarishini bilmaydi

    val b: String? = Legacy.phone("c-2") // turni o'zimiz aytdik
    println(b?.length ?: "telefon yo'q")

    val c: String = Legacy.phone("c-2")
    println(c.length)
}`} output={`13
telefon yo'q
Exception in thread "main" java.lang.NullPointerException: phone(...) must not be null`} /> },
            { label: "Java", content: <CodeBlock lang="java" title="Legacy.java" highlight={[2]} code={`public class Legacy {
    // Eski Java kodi: null qaytarishi mumkinligi hech qayerda yozilmagan
    public static String phone(String id) {
        return id.equals("c-1") ? "+998901234567" : null;
    }
}`} /> },
          ]}
        />
        <p>
          Java null haqida hech narsa demagani uchun Kotlin ham jim qoladi: bunday tur <strong>platform type</strong> deyiladi. Qoida: Java'dan kelgan
          qiymatga turni chegarada <strong>o'zingiz yozing</strong>, shubha bo'lsa <code>?</code> bilan. Java tomonda <code>@Nullable</code> kabi
          annotatsiya bo'lsa, Kotlin uni ko'radi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>suspend yozish yetarli emas</h3>
        <p>
          Coroutine'lar oz sonli oqimda ishlaydi, ularni <strong>dispatcher</strong> taqsimlaydi. <code>Default</code> — yadrolar soniga teng oqim, hisob-kitob uchun.{" "}
          <code>IO</code> — 64 ta oqim, bloklaydigan eski kutubxonalar uchun. Har biri 100 ms kutadigan ishlarni uch xil yozdik:
        </p>
        <LineChart
          title="Hamma ish tugagan vaqt"
          source="O'z o'lchovimiz: Kotlin 2.5, kotlinx.coroutines 1.11, JDK 25, 12 oqimli protsessor, 3 marta o'lchov medianasi."
          unit="ms"
          xLabel="Bir vaqtda kelgan ishlar"
          x={[12, 120, 240, 480]}
          series={[
            { name: "delay (to'xtab turadi)", values: [101, 101, 103, 104] },
            { name: "Thread.sleep, Default", values: [100, 1004, 2004, 4006] },
            { name: "Thread.sleep, IO", values: [101, 201, 401, 801] },
          ]}
        />
        <p>
          Bitta bloklaydigan chaqiruv coroutine'ning butun foydasini yo'q qildi. Haqiqiy <code>delay</code> bilan esa 10 000 ta ish ham 128 ms da tugadi.
          Kutib turgan 100 000 coroutine 92 MB oldi.
        </p>
        <h3>Bir xil API, uch xil narx</h3>
        <BarChart
          title="Ikki so'rovdan keyingi xotira"
          source="O'z o'lchovimiz: bitta kompyuter, jarayon xotirasi (RSS), sozlamasiz, JDK 25. Framework'lar har xil, shuning uchun bu tillar poygasi emas."
          unit="MB"
          data={[{ label: "Go, net/http", value: 8.6 }, { label: "Kotlin, Ktor", value: 138 }, { label: "Java, Spring Boot", value: 205 }]}
        />
        <p>
          Start vaqti: Ktor 0,24 s, Spring Boot 0,93 s (ikkisi ham framework log'idan). Fayl 17 va 20 MB. Farq asosan tildan emas, <strong>framework hajmidan</strong>:
          Kotlin'da Spring ishlatsangiz, raqamlar Java'nikiga yaqinlashadi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: Java'dan bosqichma-bosqich o'tish (namunaviy)">
          <p>
            Do'konning buyurtma tizimi — 300 ming qatorli Java kod. Jamoa Kotlin xohlaydi, rahbariyat esa "hammasini qayta yozish" dan qo'rqadi. To'g'ri qo'rqadi:
            bunday loyihalar ko'pincha yillab cho'ziladi.
          </p>
          <p>
            <strong>Qaror:</strong> qayta yozish yo'q. (1) Loyihaga Kotlin kompilyatori qo'shiladi, birinchi bo'lib <strong>testlar</strong> Kotlin'da yoziladi: xato
            bo'lsa ham, production'ga tegmaydi. (2) Yangi modullar Kotlin'da. (3) Eski fayl faqat baribir jiddiy o'zgarayotganda ko'chiriladi.
          </p>
          <p>
            <strong>Narxi:</strong> bir muddat ikki til yonma-yon, build biroz sekinroq, chegarada platform type xavfi. Shuning uchun Java
            tomondagi umumiy metodlarga <code>@Nullable</code> qo'yib chiqiladi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🌱", title: "Spring + Kotlin", body: "Spring Kotlin'ni rasman qo'llaydi. Tanish ekotizim, ixchamroq va null'dan himoyalangan kod." },
            { icon: "🔀", title: "Ko'p manbadan yig'uvchi API", body: "Mobil ilova uchun 5 ta servisdan ma'lumot yig'ish: async, muddat va scope aynan shu ish uchun." },
            { icon: "📱", title: "Android jamoasi bor joy", body: "Mobil dasturchilar backend kodini o'qiy oladi, ba'zi modellar umumiy bo'lishi mumkin." },
            { icon: "🐘", title: "Build skriptlari", body: "Gradle sozlamalari Kotlin'da yoziladi, shu sabab uni Java loyihalarida ham uchratasiz." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: suspend ichida nima bor?">
        <Callout type="senior">
          <p>
            <strong>Holat mashinasi.</strong> Kompilyator <code>suspend</code> funksiyani bo'laklarga ajratadi va unga yashirin parametr —{" "}
            <strong>continuation</strong>, ya'ni "qayerdan davom etish" obyektini qo'shadi. To'xtaganda local o'zgaruvchilar shu obyektga ko'chadi, oqim bo'shaydi.
            Shuning uchun <code>suspend</code> funksiyani oddiy funksiyadan chaqirib bo'lmaydi va stack trace'lar g'alatiroq ko'rinadi.
          </p>
          <p>
            <strong>Bekor qilish — kelishuv.</strong> Coroutine zo'rlab o'chirilmaydi: keyingi to'xtash nuqtasida <code>CancellationException</code> otiladi.
            To'xtash nuqtasi yo'q uzun hisob bekor bo'lishni sezmaydi, ichida <code>ensureActive()</code> chaqiring.
          </p>
          <p>
            <strong>Virtual thread bor-ku, coroutine nega kerak?</strong> Faqat bloklaydigan kodni arzon qilish uchun — kerak emas, virtual thread soddaroq. Coroutine'ning
            ustunligi tuzilmasida: scope, bekor qilish, muddat, oqim ko'rinishidagi ma'lumot (<code>Flow</code>). Ularni birga ham ishlatish mumkin: bloklaydigan
            chaqiruvlar uchun virtual thread'li dispatcher.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Kotlin, qachon emas?">
        <Compare
          head={["Vaziyat", "Kotlin mosmi?", "Sababi"]}
          rows={[
            ["Java jamoasi, JVM infratuzilmasi tayyor", "Ha", "Bosqichma-bosqich, qayta yozmasdan"],
            ["Ko'p servisni birga so'raydigan API", "Ha", "Structured concurrency"],
            ["Yangi JVM loyihasi", "Ha", "Null xavfsizligi, ixcham kod"],
            ["Jamoada JVM tajribasi yo'q", "Ehtiyot bo'ling", "Kotlin bilan birga JVM'ni ham o'rganish kerak"],
            ["Xotira va start juda muhim", "Odatda yo'q", "Baribir JVM. Go qulayroq"],
            ["Oddiy Java kodi, katta barqaror jamoa", "Shart emas", "Zamonaviy Java farqni ancha qisqartirgan"],
          ]}
        />
        <h3>Java va Kotlin yonma-yon</h3>
        <Compare
          head={["Mezon", "Java 25", "Kotlin 2.5"]}
          rows={[
            ["Null", "Optional, annotatsiya, kelishuv", "Turning o'zida: String?"],
            ["Ma'lumot klassi", "record", "data class, copy() bilan"],
            ["Exception", "Checked va unchecked", "Faqat unchecked"],
            ["Parallel ish", "Virtual thread", "Coroutine, virtual thread ham ishlaydi"],
            ["Obyektlarni ==", "Manzilni solishtiradi", "equals ni chaqiradi (manzil: ===)"],
            ["Kim yozadi", "Eng katta mutaxassislar bozori", "Kichikroq, lekin Java biladigan tez o'rganadi"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: kafillik beramiz"
          goodLabel="Yaxshi: yo'q holatni hal qilamiz"
          bad={<CodeBlock lang="kotlin" code={`
            val c = find(id)!!
            send(c.city!!.name)
            // xatoda qaysi biri null
            // ekanini topish ham qiyin
          `} />}
          good={<CodeBlock lang="kotlin" code={`
            val c = find(id)
                ?: throw CustomerNotFound(id)
            val city = c.city
                ?: return askForCity(c)
            send(city.name)
          `} />}
        />
        <DoDont
          badLabel="Yomon: bloklaydigan chaqiruv"
          goodLabel="Yaxshi: alohida oqimlarda"
          bad={<CodeBlock lang="kotlin" code={`
            suspend fun load(id: String) =
                // JDBC oqimni band qiladi
                jdbc.query(id)
          `} />}
          good={<CodeBlock lang="kotlin" code={`
            suspend fun load(id: String) =
                withContext(Dispatchers.IO) {
                    jdbc.query(id)
                }
          `} />}
        />
        <p>Kichik, tushunarli kod qanday ko'rinadi:</p>
        <CodeBlock lang="kotlin" title="Order.kt" highlight={[3, 6, 10]} code={`enum class Status { NEW, PAID, SENT }

data class Order(val id: String, val total: Long, val status: Status = Status.NEW, val promo: String? = null)

// Long turiga yangi metod: uning kodiga tegmaymiz
fun Long.som() = "%,d so'm".format(this).replace(',', ' ')

fun Order.pay(): Order {
    require(status == Status.NEW) { "buyurtma $id allaqachon $status" }
    return copy(status = Status.PAID) // eskisi o'zgarmaydi
}

fun main() {
    val order = Order(id = "o-1", total = 350_000, promo = "SALE50")
    val paid = order.pay()
    println(order)
    println("\${paid.status}, \${paid.total.som()}")
    println(runCatching { paid.pay() }.exceptionOrNull()?.message)
}`} output={`Order(id=o-1, total=350000, status=NEW, promo=SALE50)
PAID, 350 000 so'm
buyurtma o-1 allaqachon PAID`} />
        <ul>
          <li>Sukut bo'yicha <code>val</code> va o'zgarmas <code>List</code>, <code>var</code> faqat sabab bo'lsa.</li>
          <li><code>require</code> — kiruvchi qiymat uchun, <code>check</code> — holat uchun. Xatoni eng boshida ko'rsatadi.</li>
          <li>Scope function'larni (<code>let</code>, <code>also</code>, <code>apply</code>) ichma-ich qo'ymang: qisqa kod har doim ham tushunarli kod emas.</li>
          <li>Vaqt uchun son emas, <code>Duration</code>: <code>200.milliseconds</code> da birlik adashmaydi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Bekor qilishni yutib yuborish">
          <p>
            <code>CancellationException</code> ham <code>Exception</code>. Uni umumiy <code>catch</code> yutsa, coroutine o'lmaydi. Quyidagi ish bir soniya ichida
            to'xtamadi:
          </p>
        </Callout>
        <CodeBlock lang="kotlin" title="Swallow.kt" highlight={[8, 15]} code={`import kotlinx.coroutines.*

suspend fun main(): Unit = coroutineScope {
    val job = launch(Dispatchers.Default) {
        while (true) {
            try {
                delay(100) // so'rab turish o'rnida
            } catch (e: Exception) { // CancellationException ham shu yerga tushadi!
                print(".")
                Thread.sleep(100)
            }
        }
    }
    delay(150)
    val stopped = withTimeoutOrNull(1000) { job.cancelAndJoin(); true }
    println("\\nto'xtadimi: \${stopped ?: "yo'q"}")
    kotlin.system.exitProcess(0)
}`} output={`..........
to'xtadimi: yo'q`} />
        <p>
          Yechim: aniq xatoni ushlang (<code>IOException</code>) yoki <code>CancellationException</code> ni qayta oting. <code>runCatching</code> ham uni yutadi, shuning uchun{" "}
          <code>suspend</code> kod atrofida ehtiyot bo'ling.
        </p>
        <Callout type="warning" title="copy() chuqur nusxa emas">
          <p>Nusxa ichidagi ro'yxat o'sha-o'sha. Bittasini o'zgartirsangiz, ikkinchisi ham o'zgaradi:</p>
        </Callout>
        <CodeBlock lang="kotlin" title="Lists.kt" highlight={[5]} code={`data class Cart(val items: MutableList<String>)

fun main() {
    val a = Cart(mutableListOf("kb-1"))
    val b = a.copy()
    b.items += "ms-1"
    println(a)
}`} output={`Cart(items=[kb-1, ms-1])`} />
        <p>Yechim: maydon turi <code>List</code> bo'lsin va yangi ro'yxat bilan nusxa oling: <code>a.copy(items = a.items + "ms-1")</code>.</p>
        <Callout type="warning" title="GlobalScope va egasiz launch">
          <p>So'rov tugadi, ish esa davom etyapti: xatosini hech kim ko'rmaydi, to'xtatadigan ham yo'q. So'rovdan keyin ham yashashi kerak bo'lgan ish uchun ilova darajasidagi scope yoki <Link href="/learn/1-7">navbat</Link> ishlating.</p>
        </Callout>
        <Callout type="warning" title="Java'ni Kotlin harflari bilan yozish">
          <p>Hamma joyda <code>var</code>, <code>!!</code> va getter-setter. Avtomatik o'girilgan kod aynan shunday chiqadi, uni ko'rib, tozalab chiqing.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Kotlin NullPointerException'ni butunlay yo'q qiladimi?", a: <p>Yo'q, ancha kamaytiradi. U !! ishlatilganda, Java'dan kelgan platform type'da, lateinit maydon to'ldirilmaganda yoki obyekt yaratilish tartibi buzilganda baribir chiqishi mumkin.</p> },
            { q: "Coroutine va oqim (thread) farqi?", a: <p>Coroutine — oqim ustida bajariladigan, to'xtab-davom eta oladigan ish. To'xtaganda oqimni bo'shatadi, shuning uchun minglab coroutine oz oqimga sig'adi. Lekin ichida bloklaydigan chaqiruv bo'lsa, oqim baribir band bo'ladi.</p> },
            { q: "launch va async farqi?", a: <p>launch natijasiz ish ochadi va Job qaytaradi. async natija qaytaradi: Deferred, uni await bilan olasiz. Oddiy scope ichida ikkalasining ham xatosi ota scope'ni bekor qiladi, async'da await'ni kutmasdan.</p> },
            { q: "coroutineScope va supervisorScope: qachon qaysi biri?", a: <p>Hamma natija kerak bo'lsa — coroutineScope, bittasi yiqilsa qolgani bekor bo'ladi. Qismlar mustaqil bo'lsa — supervisorScope, lekin har qismning xatosini o'zim ushlashim kerak.</p> },
            { q: "Kotlin'da checked exception yo'q. Bu yaxshimi?", a: <p>Kod tozaroq, lekin funksiya nima otishini imzo aytmaydi. Kutilgan natijalar uchun null yoki sealed class qaytaraman, exception'ni kutilmagan holatlar uchun qoldiraman. Java'dan chaqiriladigan metodga @Throws qo'yaman.</p> },
            { q: "Bazaga JDBC bilan boramiz. Coroutine'da nimaga e'tibor berasiz?", a: <p>JDBC oqimni bloklaydi. Uni withContext(Dispatchers.IO) yoki virtual thread'li dispatcher'ga o'tkazaman. Parallelik baribir ulanish pool'i bilan cheklangan, shuning uchun ikkalasining sonini mos qilaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "customer.city?.name ?: \"yo'q\" — city null bo'lsa, nima qaytadi?", options: ["null", "\"yo'q\"", "NullPointerException"], answer: 1, explain: "?. null qaytaradi, ?: esa uni o'ng tomondagi qiymatga almashtiradi." },
            { q: "To'lov uchun narx va qoldiq birga so'raldi, qoldiq yiqildi. coroutineScope nima qiladi?", options: ["Narxni oxirigacha kutadi", "Narxni bekor qilib, xatoni yuqoriga chiqaradi", "Xatoni e'tiborsiz qoldiradi"], answer: 1, explain: "Chiqishda \"narx bekor qilindi\" qatori shuni ko'rsatdi." },
            { q: "12 oqimli Dispatchers.Default da 480 ta Thread.sleep(100). Taxminan qancha vaqt?", options: ["100 ms", "800 ms", "4 soniya"], answer: 2, explain: "480 / 12 = 40 navbat, har biri 100 ms. O'lchovda 4006 ms chiqdi." },
            { q: "Java metodi String qaytaradi, null haqida belgi yo'q. Kotlin nima qiladi?", options: ["Kompilyatsiya xatosi beradi", "String? deb hisoblaydi", "Tekshirishni sizga qoldiradi"], answer: 2, explain: "Bu platform type. Chegarada turni o'zingiz yozing." },
            { q: "suspend funksiya atrofida catch (e: Exception) nega xavfli?", options: ["Sekin ishlaydi", "Bekor qilish signalini ham yutadi", "Kotlin'da taqiqlangan"], answer: 1, explain: "CancellationException ham Exception avlodi. Uni qayta otish kerak." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Promokodni null'dan himoyalang"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="kotlin" title="Promo.kt" highlight={[2, 4]} code={`fun discount(code: String?, total: Long): Long {
    val clean = code?.trim()?.uppercase()?.takeIf { it.isNotEmpty() } ?: return 0
    return when {
        clean == "SALE50" -> minOf(50_000, total)
        else -> 0
    }
}

fun main() {
    for (code in listOf("SALE50", " sale50 ", "", null, "XATO")) println("$code -> \${discount(code, 350_000)}")
    println(discount("SALE50", 30_000))
}`} output={`SALE50 -> 50000
 sale50  -> 50000
 -> 0
null -> 0
XATO -> 0
30000`} />
              <p>Birorta <code>if (code != null)</code> yozilmadi: null butun zanjirdan o'tib, oxirida <code>?: return 0</code> da hal bo'ldi.</p>
            </>
          }
        >
          <p>
            <code>discount(code: String?, total: Long)</code> yozing. Kod null, bo'sh yoki noto'g'ri bo'lsa — 0. Bo'shliq va harf kattaligi xalaqit bermasin.{" "}
            <code>SALE50</code> 50 000 so'm chegiradi, lekin summadan oshmaydi.
          </p>
        </Exercise>
        <Exercise
          title="2. Qayta urinish funksiyasi"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="kotlin" title="Retry.kt" highlight={[13, 17]} code={`package shop

import kotlin.time.Duration
import kotlin.time.Duration.Companion.seconds
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay

suspend fun <T> retry(times: Int = 4, first: Duration = 1.seconds, block: suspend () -> T): T {
    var pause = first
    repeat(times - 1) {
        try {
            return block()
        } catch (e: CancellationException) {
            throw e // bekor qilish — xato emas, to'xtash buyrug'i
        } catch (e: Exception) {
            delay(pause)
            pause *= 2
        }
    }
    return block() // oxirgi urinish: xatosi chaqiruvchiga chiqadi
}`} />
              <CodeBlock lang="kotlin" title="RetryTest.kt" highlight={[20]} code={`package shop

import java.io.IOException
import kotlin.test.*
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.test.currentTime
import kotlinx.coroutines.test.runTest

@OptIn(ExperimentalCoroutinesApi::class) // currentTime hali tajribaviy
class RetryTest {
    @Test
    fun \`uchinchi urinishda o'tadi\`() = runTest {
        var calls = 0
        val answer = retry {
            if (++calls < 3) throw IOException("tarmoq")
            "ok"
        }
        assertEquals("ok", answer)
        assertEquals(3, calls)
        assertEquals(3_000, currentTime) // 1 s + 2 s, lekin virtual soatda
    }

    @Test
    fun \`hammasi yiqilsa xato chiqadi\`() = runTest {
        var calls = 0
        assertFailsWith<IOException> { retry { calls++; throw IOException("tarmoq") } }
        assertEquals(4, calls)
    }
}`} output={`[INFO] Tests run: 2, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 0.012 s`} />
              <p>
                Kod 3 soniya "kutdi", test esa 12 millisoniyada tugadi: <code>runTest</code> soatni o'zi oldinga suradi. Production'da kutish vaqtiga tasodifiy
                qo'shimcha ham qo'shing va faqat vaqtinchalik xatolarni qaytaring.
              </p>
            </>
          }
        >
          <p>
            <code>retry</code> yozing: berilgan <code>suspend</code> blokni ko'pi bilan 4 marta sinasin, orada 1, 2, 4 soniya kutsin. Bekor qilishni yutmasin. Testi soniyalab
            kutmasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Kotlin — JVM ustidagi til: Java kutubxonalari, vositalari va kodi bilan birga ishlaydi.",
            "Null mumkinligi turda yoziladi, shuning uchun ko'p xato kompilyatsiyada ushlanadi.",
            "Java chegarasida himoya zaif: turni o'zingiz yozing, !! dan qoching.",
            "suspend to'xtab, oqimni bo'shatadi. Bloklaydigan chaqiruv bu foydani yo'q qiladi.",
            "Har coroutine'ning egasi bo'lsin: coroutineScope — hammasi kerak, supervisorScope — borini olamiz.",
            "CancellationException'ni yutmang.",
            "Java'dan bosqichma-bosqich o'ting: testlar, yangi modullar, keyin eskisi.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-12">1.12 C#</Link>.</p>
      </Section>
    </>
  );
}
