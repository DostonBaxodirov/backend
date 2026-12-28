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
  UseCases,
} from "@/components/lesson";
import { Warmup } from "@/components/viz/1-10-warmup";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.10",
  summary: "Java nega yirik tizimlarda ko'p uchraydi: JVM, qizib boradigan kod, virtual thread'lar va Spring Boot. Kuchli va zaif tomonlari, real servis va tuzoqlari.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["1-7", "1-9"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Bank, sug'urta yoki yirik do'konga ishga kirsangiz, katta ehtimol bilan Java kodiga duch kelasiz. Ko'pincha u o'n yildan beri
          ishlab turgan va <strong>to'xtashi mumkin bo'lmagan</strong> tizim bo'ladi. Nega bunday joylar aynan Java'ni tanlagan va hozir ham
          tanlayapti?
        </p>
        <p>
          Java 1995-yilda Sun Microsystems'da chiqqan, asosiy muallifi — James Gosling. 2010-yildan beri uni Oracle boshqaradi, lekin asosi
          ochiq: <strong>OpenJDK</strong>. Har yarim yilda yangi versiya chiqadi. Kompaniyalar odatda uzoq qo'llab-quvvatlanadigan{" "}
          <strong>LTS</strong> versiyalarda yuradi: 17, 21, 25.
        </p>
        <Callout type="info">
          <p>
            Bu darsdagi hamma kod <strong>Java 25</strong> da ishga tushirilgan. Internetdagi ko'p misol Java 8 davridan qolgan va ancha
            uzunroq. <Link href="/learn/1-9">1.9-darsdagi</Link> Go bilan solishtirib o'qing: vazifalar ataylab bir xil.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: katta zavod">
        <Callout type="analogy">
          <p>
            Go — ustaxona: kalitni burasiz, ish boshlanadi. Java — zavod. Ertalab dastgohlar qiziydi, birinchi mahsulot sekin chiqadi. Lekin
            zavodda nazoratchi bor: qaysi detal ko'p so'ralayotganini kuzatadi va <strong>aynan o'sha liniyani tezlashtiradi</strong>. Peshinga
            borib zavod ertalabgidan ancha tez ishlaydi.
          </p>
          <p>
            Zavod binosi — JVM, nazoratchi — JIT kompilyator, qizish — warm-up, tozalovchilar brigadasi — garbage collector. Bino katta joy
            egallaydi: bir dona vint uchun zavod qurilmaydi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Java'ni Java qilgan to'rt narsa">
        <h3>1. JVM: kod va kompyuter orasidagi qatlam</h3>
        <p>
          <code>javac</code> kodni mashina kodiga emas, <strong>bytecode</strong>'ga aylantiradi (<code>.class</code> fayllar). Uni{" "}
          <strong>JVM</strong> (Java Virtual Machine) bajaradi. Bitta <code>.jar</code> fayl — ya'ni bytecode arxivi — Linux, Windows, ARM
          serverda o'zgarishsiz ishlaydi. Kotlin va Scala ham shu JVM'da yuradi.
        </p>
        <h3>2. JIT: ishlab turib tezlashish</h3>
        <p>
          JVM boshida bytecode'ni buyruqma-buyruq o'qib bajaradi. Ko'p chaqirilgan metodni esa ish davomida mashina kodiga o'giradi. Bu{" "}
          <strong>JIT</strong> (just-in-time) kompilyator. U dastur haqiqatda qanday ishlatilayotganini ko'rgani uchun aniqroq optimallashtira oladi.
        </p>
        <h3>3. Kuchli, lekin endi ixchamroq turlar</h3>
        <p>
          Turlar kompilyatsiya paytida tekshiriladi, bu katta kodni o'zgartirishda xavfsizlik beradi. Yangi versiyalarda ortiqcha yozuv kamaydi:{" "}
          <strong>record</strong> — bir qatorli ma'lumot klassi, <strong>sealed interface</strong> — "faqat mana shu variantlar bo'ladi" degan
          va'da.
        </p>
        <h3>4. Virtual thread: arzon oqim</h3>
        <p>
          Oddiy Java oqimi — operatsion tizim oqimi, qimmat. Shuning uchun serverlar yillab 200 tacha oqimdan iborat{" "}
          <strong>pool</strong> bilan ishlagan. Java 21 dan <strong>virtual thread</strong> bor: uni JVM boshqaradi, minglab ochish mumkin.
          G'oyasi goroutine'ga juda yaqin: kutayotganda OS oqimi bo'shatiladi, kod esa oddiy, ketma-ket qoladi.
        </p>
      </Section>

      <Section id="vizual" title="Koddan qizigan serverga">
        <FlowDiagram
          title="Bitta metodning hayoti"
          height={300}
          interval={2600}
          nodes={[
            { id: "s", label: ".java", icon: "📝", x: 11, y: 25 },
            { id: "c", label: ".class / .jar", icon: "📦", x: 45, y: 25 },
            { id: "i", label: "Interpretator", icon: "🐢", x: 84, y: 25 },
            { id: "j", label: "JIT", icon: "🔥", x: 84, y: 78 },
            { id: "n", label: "Mashina kodi", icon: "🚀", x: 45, y: 78 },
          ]}
          steps={[
            { from: "s", to: "c", label: "javac", note: "Turlar tekshiriladi, natija — bytecode. Bu server ishga tushishidan oldin bo'ladi." },
            { from: "c", to: "i", label: "java -jar", note: "JVM klasslarni yuklaydi va darrov bajara boshlaydi, hozircha sekin." },
            { from: "i", to: "j", label: "qaynoq metod", note: "Metod ko'p chaqirildi. JVM buni sanab turgan edi." },
            { from: "j", to: "n", label: "yig'ish", note: "Fonda mashina kodi tayyorlanadi, keyingi chaqiruvlar unga o'tadi." },
            { from: "n", to: "i", label: "taxmin buzildi", kind: "error", note: "JIT taxminlarga tayanadi. Taxmin noto'g'ri chiqsa, metod interpretatorga qaytadi va qayta yig'iladi (deoptimization)." },
          ]}
        />
        <p>Endi pastdagi servisga ketma-ket 30 000 ta so'rov yubordik. Slayderni suring:</p>
        <Warmup />
        <p>
          Birinchi so'rov 72 ms, yigirma minginchidan keyin 0,03 ms. Bosqich chegaralari soddalashtirilgan: hisob har metod uchun alohida
          yuritiladi, framework ichidagi metodlar bitta so'rovda ko'p marta chaqiriladi.
        </p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. To'liq kichik servis: Spring Boot</h3>
        <p>
          Java'da servisni noldan yozish kam uchraydi. Amaldagi standart — <strong>Spring Boot</strong>: web server, JSON, sozlamalar va log
          tayyor holda keladi. <code>@</code> bilan boshlanadigan yozuvlar (<strong>annotatsiyalar</strong>) framework'ga "bu klass nima" ekanini
          aytadi.
        </p>
        <CodeTabs
          tabs={[
            { label: "Servis", content: <CodeBlock lang="java" title="ShopApplication.java" highlight={[20, 42, 48, 65]} code={`package shop;

import java.util.Map;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.*;

@SpringBootApplication
public class ShopApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }
}

record Product(String id, String name, int price) {}

interface Store {
    Optional<Product> find(String id);
}

@Repository
class MemoryStore implements Store {
    private final Map<String, Product> data =
            Map.of("kb-1", new Product("kb-1", "Klaviatura", 350_000));

    public Optional<Product> find(String id) {
        return Optional.ofNullable(data.get(id));
    }
}

class NotFoundException extends RuntimeException {}

@RestController
class ProductController {
    private final Store store;

    ProductController(Store store) { // Spring mos obyektni o'zi beradi
        this.store = store;
    }

    @GetMapping("/api/products/{id}")
    Product get(@PathVariable String id) {
        return store.find(id).orElseThrow(NotFoundException::new);
    }
}

@RestControllerAdvice
class Errors {
    private static final Logger log = LoggerFactory.getLogger(Errors.class);

    @ExceptionHandler(NotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    Map<String, String> notFound() {
        return Map.of("error", "topilmadi");
    }

    @ExceptionHandler(IllegalStateException.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    Map<String, String> broken(IllegalStateException e) {
        log.error("so'rov bajarilmadi", e); // tafsilot faqat logda
        return Map.of("error", "ichki xato");
    }
}`} /> },
            { label: "Test", content: <CodeBlock lang="java" title="ProductControllerTest.java" highlight={[19, 39, 40]} code={`package shop;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(ProductController.class)
class ProductControllerTest {
    @Autowired MockMvc mvc;
    @MockitoBean Store store; // haqiqiy ombor o'rniga soxtasi

    @Test
    void bor() throws Exception {
        when(store.find("kb-1")).thenReturn(Optional.of(new Product("kb-1", "Klaviatura", 350_000)));
        mvc.perform(get("/api/products/kb-1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.price").value(350_000));
    }

    @Test
    void yoq() throws Exception {
        when(store.find("zz")).thenReturn(Optional.empty());
        mvc.perform(get("/api/products/zz")).andExpect(status().isNotFound());
    }

    @Test
    void bazaYiqildi() throws Exception {
        when(store.find("kb-1")).thenThrow(new IllegalStateException("baza javob bermadi: 10.0.0.5"));
        mvc.perform(get("/api/products/kb-1"))
                .andExpect(status().isInternalServerError())
                .andExpect(content().string(not(containsString("10.0.0.5"))));
    }
}`} output={`[INFO] Tests run: 3, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS`} /> },
            { label: "Sozlama", content: <CodeBlock lang="properties" title="application.properties" highlight={[3]} code={`server.port=18080
server.shutdown=graceful
spring.threads.virtual.enabled=true`} /> },
            { label: "pom.xml", content: <CodeBlock lang="xml" title="pom.xml" highlight={[6, 19]} code={`<project xmlns="http://maven.apache.org/POM/4.0.0">
  <modelVersion>4.0.0</modelVersion>
  <parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>4.2.1</version>
  </parent>

  <groupId>uz.dokon</groupId>
  <artifactId>shop</artifactId>
  <version>1.0</version>
  <properties>
    <java.version>25</java.version>
  </properties>

  <dependencies>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc</artifactId>
    </dependency>
    <dependency>
      <groupId>org.springframework.boot</groupId>
      <artifactId>spring-boot-starter-webmvc-test</artifactId>
      <scope>test</scope>
    </dependency>
  </dependencies>

  <build>
    <plugins>
      <plugin>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-maven-plugin</artifactId>
      </plugin>
    </plugins>
  </build>
</project>`} /> },
          ]}
        />
        <p>Go versiyasidan uch farqi bor:</p>
        <ul>
          <li>
            <strong>Obyektlarni kim bog'laydi?</strong> Biz <code>new ProductController(...)</code> yozmadik. Spring konstruktor{" "}
            <code>Store</code> so'raganini ko'rib, <code>MemoryStore</code> ni o'zi berdi. Bu <strong>dependency injection</strong> (DI) deyiladi.
          </li>
          <li>
            <strong>Yo'q qiymat.</strong> <code>Optional</code> "bo'sh bo'lishi mumkin" degan ma'noni turning o'zida aytadi, <code>null</code>{" "}
            esa buni yashiradi.
          </li>
          <li>
            <strong>Xato qayerda javobga aylanadi?</strong> Controller'da emas, bitta joyda — <code>@RestControllerAdvice</code> da.
          </li>
        </ul>
        <CodeBlock
          lang="bash"
          title="yig'ish va ishga tushirish"
          code={`
            mvn package                      # test ham shu yerda yuradi
            java -jar target/shop-1.0.jar &
            curl localhost:18080/api/products/kb-1
            curl localhost:18080/api/products/zz
            kill -TERM %1
          `}
          output={`Started ShopApplication in 0.92 seconds
{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}
Commencing graceful shutdown. Waiting for active requests to complete
Graceful shutdown complete`}
        />
        <p>Muloyim to'xtash uchun kod yozilmadi, <code>server.shutdown=graceful</code> yetdi. Framework'ning foydasi va narxi shu: ko'p ish tayyor, lekin ichida nima bo'layotganini o'rganish kerak.</p>

        <h3>2. Virtual thread va muddat birga</h3>
        <p>1.9-darsdagi vazifa: uch sotuvchidan narx so'raymiz, 200 ms dan ortiq kutmaymiz.</p>
        <CodeBlock lang="java" title="Quotes.java" highlight={[10, 20, 22]} code={`import java.time.Duration;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.concurrent.*;

record Quote(String seller, int price) {}

// Oddiy, bloklaydigan kod: async va await yo'q.
Quote ask(String seller, int price, Duration delay) throws InterruptedException {
    Thread.sleep(delay); // tarmoq o'rnida
    return new Quote(seller, price);
}

void main() throws InterruptedException {
    var tasks = new ArrayList<Callable<Quote>>();
    tasks.add(() -> ask("A do'kon", 355_000, Duration.ofMillis(50)));
    tasks.add(() -> ask("B do'kon", 349_000, Duration.ofMillis(120)));
    tasks.add(() -> ask("C do'kon", 310_000, Duration.ofSeconds(3))); // juda sekin

    try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
        // 200 ms dan keyin tugamaganlari bekor qilinadi
        var results = pool.invokeAll(tasks, 200, TimeUnit.MILLISECONDS);
        var best = results.stream()
                .filter(f -> f.state() == Future.State.SUCCESS)
                .map(Future::resultNow)
                .min(Comparator.comparingInt(Quote::price));
        IO.println("eng arzoni: " + best.orElseThrow());
        IO.println("bekor qilindi: " + results.stream().filter(Future::isCancelled).count());
    }
}`} output={`eng arzoni: Quote[seller=B do'kon, price=349000]
bekor qilindi: 1`} />
        <p>
          Channel yo'q: natijalar <code>Future</code> — "keyin keladigan qiymat" — ko'rinishida qaytadi. <code>try (…)</code> bloki pool'ni o'zi
          yopadi. Java 25 da bunday kichik faylni to'g'ridan-to'g'ri <code>java Quotes.java</code> bilan ishga tushirasiz, klass yozish shart emas.
        </p>

        <h3>3. Xatolar: exception va uning sababi</h3>
        <p>
          Java'da xato <strong>exception</strong> bo'lib "otiladi" va ushlaydigan joygacha yuqoriga uchadi. Ikki turi bor.{" "}
          <strong>Checked</strong> (<code>IOException</code>): kompilyator ushlashni yoki e'lon qilishni talab qiladi. <strong>Unchecked</strong>{" "}
          (<code>RuntimeException</code> avlodlari): talab qilmaydi.
        </p>
        <CodeBlock lang="java" title="Wrap.java" highlight={[9, 12]} code={`import java.io.*;
import java.nio.file.*;

class StoreException extends RuntimeException {
    StoreException(String message, Throwable cause) { super(message, cause); }
}

String firstLine(Path file) {
    try (var in = Files.newBufferedReader(file)) { // xato bo'lsa ham o'zi yopiladi
        return in.readLine();
    } catch (IOException e) { // checked: kompilyator e'tiborsiz qoldirtirmaydi
        throw new StoreException("narxlar o'qilmadi: " + file, e);
    }
}

void main() {
    try {
        firstLine(Path.of("narxlar.csv"));
    } catch (StoreException e) {
        IO.println(e.getMessage());
        IO.println("sababi: " + e.getCause());
    }
}`} output={`narxlar o'qilmadi: narxlar.csv
sababi: java.nio.file.NoSuchFileException: narxlar.csv`} />
        <p>Ikkinchi parametr — asl sabab. Go'dagi <code>%w</code> ning o'rnini bosadi: uni tashlab yuborsangiz, logda haqiqiy muammo ko'rinmaydi.</p>

        <h3>4. Kutilgan natijalar uchun: sealed va record</h3>
        <p>
          To'lov rad etilishi — xato emas, oddiy natija. Uni exception qilish shart emas. Hamma variantni tur bilan yozsak, unutilganini
          kompilyator topadi:
        </p>
        <CodeBlock lang="java" title="Payment.java" highlight={[1, 7]} code={`sealed interface Result permits Paid, Declined, Unavailable {}
record Paid(String id) implements Result {}
record Declined(String reason) implements Result {}
record Unavailable(int retryAfterSec) implements Result {}

String answer(Result r) {
    return switch (r) { // default yo'q: hamma holat qamrab olingan
        case Paid(var id) -> "200 to'landi, " + id;
        case Declined(var reason) -> "402 rad etildi: " + reason;
        case Unavailable(var sec) -> "503 " + sec + " soniyadan keyin urinib ko'ring";
    };
}

void main() {
    IO.println(answer(new Paid("p-1")));
    IO.println(answer(new Declined("mablag' yetarli emas")));
    IO.println(answer(new Unavailable(5)));
}`} output={`200 to'landi, p-1
402 rad etildi: mablag' yetarli emas
503 5 soniyadan keyin urinib ko'ring`} />
        <p><code>Unavailable</code> qatorini o'chirib ko'rdik. Dastur ishga ham tushmadi:</p>
        <CodeBlock lang="text" title="kompilyator javobi" code={`
          PaymentBad.java:7: error: the switch expression does not cover all possible input values
        `} />
        <p>Bunday tekshiruv Go'da tilning o'zida yo'q. Buyurtma holatlari kabi joylarda juda qulay.</p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Pool va virtual thread</h3>
        <p>Har biri 100 ms kutadigan (baza yoki tarmoq o'rnida) N ta ish. Hammasi qachon tugaydi?</p>
        <LineChart
          title="Hamma ish tugagan vaqt"
          source="O'z o'lchovimiz: JDK 25, Intel i5-12400, har ish 100 ms uxlaydi, JVM ishga tushishi hisobga kirmaydi, 3 marta o'lchov medianasi."
          unit="ms"
          xLabel="Bir vaqtda kelgan ishlar"
          x={[200, 5000, 10000]}
          series={[
            { name: "200 oqimli pool", values: [113, 2522, 5024] },
            { name: "Virtual thread", values: [115, 142, 180] },
          ]}
        />
        <p>
          Pool'da 201-ish joy kutadi. Virtual thread'da navbat yo'q. Lekin haqiqiy bazada 10 000 so'rov birga borsa, <strong>baza</strong>{" "}
          navbatga aylanadi: chegara yo'qolmaydi, faqat boshqa joyga ko'chadi.
        </p>
        <h3>Bo'sh servis narxi</h3>
        <BarChart
          title="Bir xil API ikki so'rovdan keyin egallagan xotira"
          source="O'z o'lchovimiz: bitta kompyuter, jarayon xotirasi (RSS), sozlamasiz. Go — faqat standart kutubxona, Java — Spring Boot 4.2 va JDK 25. Framework hajmi ham kiradi, ya'ni bu faqat tillar solishtiruvi emas."
          unit="MB"
          data={[{ label: "Go (1.9-dars)", value: 8.6 }, { label: "Java, Spring Boot", value: 205 }]}
        />
        <p>
          Fayl hajmi ham boshqacha: jar 20 MB, ustiga serverda Java kerak (biz ishlatgan to'liq JDK 303 MB). O'nta katta servis uchun bu arzimas, yuzta
          mayda servis uchun — sezilarli pul.
        </p>
        <h3>Hisob-kitob tezligi</h3>
        <p>
          1.9-darsdagi 24 ta SHA-256 ishi Java'da 1, 6 va 12 oqimda <strong>572, 96 va 74 ms</strong> oldi. Go'da 672, 120 va 78 ms edi. Xulosa
          "Java tezroq" emas: bu yerda asosan kutubxonadagi SHA-256 kodi o'lchangan. Xulosa — qizigan Java hisobda Go bilan <strong>bir toifada</strong>.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: tushdan keyingi deploy (namunaviy)">
          <p>
            Buyurtma servisi 6 nusxada ishlaydi. Har deploy'dan keyin bir daqiqacha p99 sakraydi va ba'zi so'rovlar timeout bo'ladi. Kodda xato
            yo'q. Sabab: yangi nusxa ochilishi bilan darrov to'liq yuklama oladi, u esa hali <strong>sovuq</strong>.
          </p>
          <p>
            <strong>Yechim:</strong> (1) nusxa "tayyorman" deyishidan oldin o'ziga bir necha ming namunaviy so'rov yuboradi; (2) balancer yangi
            nusxaga yukni asta oshirib beradi; (3) JIT uchun protsessor zaxirasi qoldiriladi, chunki yig'ish ham protsessor yeydi.
          </p>
          <p>
            <strong>Ehtiyot chorasi:</strong> namunaviy so'rovlar faqat o'qisin. Isitish paytida haqiqiy buyurtma yaratib qo'yish — haqiqiy muammo.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🏦", title: "Bank va sug'urta", body: "Uzoq yashaydigan kod, murakkab qoidalar, qat'iy turlar va katta mutaxassislar bozori." },
            { icon: "📨", title: "Ma'lumot tizimlari", body: "Kafka, Elasticsearch, Cassandra JVM'da ishlaydi. Ularni boshqarsangiz, JVM'ni bilish kerak bo'ladi." },
            { icon: "🛒", title: "Yirik do'kon", body: "Tranzaksiya, navbat, xavfsizlik, hisobot — Spring'da har biri uchun tayyor modul bor." },
            { icon: "🔗", title: "Eski tizimlar bilan ulash", body: "Deyarli har korporativ tizimning Java kutubxonasi yoki drayveri bor." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: JVM'ni konteynerda yashatish">
        <Callout type="senior">
          <p>
            <strong>Xotira.</strong> Obyektlar <strong>heap</strong>'da turadi. Sukut bo'yicha JVM heap'ga ko'rinadigan xotiraning ko'pi bilan{" "}
            <strong>25%</strong> ini oladi: 1 GB konteynerda 256 MB, qolgani bo'sh turadi. Ko'pincha <code>-XX:MaxRAMPercentage=70</code>{" "}
            kabi qiymat beriladi. 100% emas: JVM'ning heap'dan tashqari qismi ham bor. Biz <code>-Xmx64m</code> berdik, jarayon baribir
            229 MB egalladi. Shu hisobga olinmasa, Kubernetes konteynerni OOM bilan o'ldiradi.
          </p>
          <p>
            <strong>GC tanlovi.</strong> Sukut bo'yicha G1 ishlaydi. Lekin 1 ta protsessorli konteynerda JVM 25 jimgina Serial GC'ga o'tdi (sinab
            ko'rdik): u tozalashda dasturni to'liq to'xtatadi. Katta heap va qisqa to'xtash kerak bo'lsa, ZGC bor, evaziga ko'proq
            protsessor va xotira ishlatadi.
          </p>
          <p>
            <strong>Sovuq start.</strong> JDK 25 da AOT cache bor: sinov ishga tushirishida klasslar holati faylga saqlanadi, keyingi safar tayyor
            olinadi. Bizda start <strong>0,93 dan 0,40 soniyaga</strong> tushdi, evaziga 53 MB fayl. Bundan ham tezi — GraalVM native image: bitta
            faylga oldindan yig'adi, lekin yig'ish sekin va reflection'ga tayangan kutubxonalar sozlash talab qiladi.
          </p>
        </Callout>
        <CodeBlock
          lang="bash"
          title="AOT cache"
          code={`
            java -Djarmode=tools -jar target/shop-1.0.jar extract --destination ext
            cd ext
            # sinov ishga tushirish: ochiladi, holatni yozadi va yopiladi
            java -XX:AOTCacheOutput=app.aot -Dspring.context.exit=onRefresh -jar shop-1.0.jar
            java -XX:AOTCache=app.aot -jar shop-1.0.jar
          `}
          output={`Started ShopApplication in 0.399 seconds (process running for 0.517)`}
        />
      </Section>

      <Section id="taqqoslash" title="Qachon Java, qachon emas?">
        <Compare
          head={["Vaziyat", "Java mosmi?", "Sababi"]}
          rows={[
            ["Murakkab biznes qoidalari, katta jamoa", "Ha", "Kuchli turlar, refactoring vositalari, Spring"],
            ["Doimiy ishlaydigan, yuklamasi katta servis", "Ha", "Qizigan JIT, yetuk GC va profiling"],
            ["Ko'p kutadigan API", "Ha, 21+ bilan", "Virtual thread'lar"],
            ["Bir necha soniya yashaydigan funksiya", "Ehtiyot bo'ling", "Har safar sovuq start. AOT yoki native image kerak"],
            ["CLI vositasi, juda kichik servis", "Odatda yo'q", "JVM hajmi va xotirasi. Go qulayroq"],
            ["Ma'lumot tahlili, ML", "Odatda yo'q", "Asosiy kutubxonalar Python'da"],
          ]}
        />
        <h3>Go va Java yonma-yon</h3>
        <Compare
          head={["Mezon", "Go", "Java"]}
          rows={[
            ["Natija", "Bitta mashina kodi fayli", "jar va JVM"],
            ["Start", "Deyarli darrov", "Spring bilan ~1 s, keyin qizish"],
            ["Kutish modeli", "Goroutine", "Virtual thread (21+) yoki pool"],
            ["Xato", "Qaytariladigan qiymat", "Exception, sealed natija"],
            ["Odatdagi yondashuv", "Standart kutubxona", "Framework (Spring Boot, Quarkus)"],
            ["Turlar", "Sodda", "Boyroq: record, sealed, generics"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: sabab yo'qoldi"
          goodLabel="Yaxshi: sabab saqlandi"
          bad={<CodeBlock lang="java" code={`
            try {
                pay(order);
            } catch (Exception e) {
                throw new PaymentException(
                    "to'lov o'tmadi");
            }
          `} />}
          good={<CodeBlock lang="java" code={`
            try {
                pay(order);
            } catch (IOException e) {
                throw new PaymentException(
                    "to'lov " + order.id(), e);
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: yashirin bog'liqlik"
          goodLabel="Yaxshi: konstruktor orqali"
          bad={<CodeBlock lang="java" code={`
            @Service
            class Orders {
                @Autowired
                private Store store;
            }
          `} />}
          good={<CodeBlock lang="java" code={`
            @Service
            class Orders {
                private final Store store;

                Orders(Store store) {
                    this.store = store;
                }
            }
          `} />}
        />
        <p>Ikkinchisida testda <code>new Orders(fakeStore)</code> deyish kifoya, Spring'ni ko'tarish shart emas.</p>
        <ul>
          <li>Yangi loyihani oxirgi LTS'da boshlang. Java 8 dagi loyihani bosqichma-bosqich yangilang.</li>
          <li>Ma'lumot uchun <code>record</code>: o'zgarmas, <code>equals</code> va <code>toString</code> tayyor.</li>
          <li>Pul uchun <code>double</code> emas, eng kichik birlikdagi <code>long</code> yoki <code>BigDecimal</code>.</li>
          <li>Virtual thread'larni pool'ga yig'mang: har ishga yangisini oching, bazani esa ulanish pool'i yoki <code>Semaphore</code> bilan himoyalang.</li>
          <li>Unumdorlikni sovuq JVM'da o'lchamang. Mayda kod uchun JMH vositasi bor.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <p>Ikkita mashhur tuzoq bitta dasturda:</p>
        <CodeBlock lang="java" title="Traps.java" highlight={[4, 9]} code={`void main() {
    Integer a = 127, b = 127, c = 350_000, d = 350_000;
    IO.println(a == b);
    IO.println(c == d);
    IO.println(c.equals(d));

    var cart = new ArrayList<>(List.of("kb-1", "ms-1", "mn-1"));
    for (var id : cart) {
        if (id.startsWith("k")) cart.remove(id);
    }
}`} output={`true
false
true
Exception in thread "main" java.util.ConcurrentModificationException`} />
        <ul>
          <li>
            <strong>== obyektlarni emas, manzillarni solishtiradi.</strong> <code>Integer</code> — obyekt. −128…127 oralig'i tayyor keshdan
            olinadi, shuning uchun 127 da tasodifan <code>true</code> chiqadi. Testda kichik son bilan o'tib, haqiqiy narxda yiqiladigan
            xato! Obyektlarga doim <code>equals</code>.
          </li>
          <li><strong>Aylanayotgan ro'yxatni o'zgartirish.</strong> <code>for</code> ichida o'chirish mumkin emas, yechimi mashqda.</li>
        </ul>
        <Callout type="danger" title="Virtual thread poygadan himoya qilmaydi">
          <p>100 000 ta virtual thread bitta sonni oshirdi. Ikki marta ishga tushirdik: <strong>90 353 va 98 891</strong>.</p>
        </Callout>
        <CodeBlock lang="java" title="Race.java" highlight={[7]} code={`import java.util.concurrent.Executors;

int sold = 0;

void main() {
    try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
        for (int i = 0; i < 100_000; i++) pool.submit(() -> sold++); // himoyasiz
    } // hammasi tugashini kutadi
    IO.println(sold);
}`} output={`90353`} />
        <p>
          <code>sold++</code> aslida uch amal: o'qish, qo'shish, yozish. <code>AtomicInteger</code> va <code>incrementAndGet()</code> bilan natija
          100 000 bo'ldi. Go'dagi <code>-race</code> kabi tayyor bayroq JDK'da yo'q, shuning uchun umumiy o'zgaruvchan holatni boshidan kam qiling.
        </p>
        <Callout type="warning" title="Controller ichida o'zgaruvchi saqlash">
          <p>
            Spring sukut bo'yicha har controller va service'dan <strong>bitta</strong> nusxa yaratadi va hamma so'rov undan birga foydalanadi.{" "}
            <code>private User currentUser</code> maydoni bir xaridorning ma'lumotini boshqasiga ko'rsatib qo'yishi mumkin.
          </p>
        </Callout>
        <Callout type="warning" title="Annotatsiyani sehr deb bilish">
          <p>
            <code>@Transactional</code> metodni shu klassning o'zidan chaqirsangiz, tranzaksiya odatda ochilmaydi: Spring uni tashqi o'ram (proxy)
            orqali qo'shadi, ichki chaqiruv esa o'ramdan o'tmaydi. Ishlatgan annotatsiyangiz qanday ishlashini bir marta o'qib chiqing.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "JDK, JRE va JVM farqi?", a: <p>JVM bytecode'ni bajaradi. JRE — JVM va standart kutubxona, ya'ni ishga tushirish uchun yetarli to'plam. JDK — bularning ustiga kompilyator va diagnostika vositalari, dasturchiga kerak.</p> },
            { q: "JIT nima va nega Java servisi deploy'dan keyin sekin?", a: <p>JVM avval bytecode'ni interpretatsiya qiladi, ko'p chaqirilgan metodlarni C1, keyin C2 bilan mashina kodiga o'giradi. Yangi jarayonda bu hali bo'lmagan, klasslar ham yuklanmagan. Chorasi: oldindan isitish, yukni asta berish, AOT cache.</p> },
            { q: "Virtual thread qachon foyda beradi, qachon bermaydi?", a: <p>Ko'p ish tarmoq yoki bazani kutsa, foyda beradi: OS oqimi kutib turmaydi. Hisob-kitobda bermaydi, chegara — yadrolar. Baza ulanishlari kabi cheklangan resursni baribir alohida cheklash kerak.</p> },
            { q: "Checked va unchecked exception farqi?", a: <p>Checked'ni kompilyator ushlashga yoki throws bilan e'lon qilishga majbur qiladi, chaqiruvchi tiklana oladigan tashqi holatlar uchun mo'ljallangan. Unchecked RuntimeException'dan keladi. Spring loyihalarida ko'pincha unchecked ishlatilib, bitta joyda HTTP javobga aylantiriladi.</p> },
            { q: "equals va hashCode nega birga yoziladi?", a: <p>HashMap avval hashCode bo'yicha katakni, keyin equals bo'yicha elementni topadi. Teng obyektlarning hashCode'i har xil bo'lsa, map mavjud kalitni topmaydi. Record ikkalasini mos qilib o'zi yaratadi.</p> },
            { q: "Konteyner OOM bilan o'lyapti, heap esa to'lmagan. Nega?", a: <p>Jarayon xotirasi heap'dan katta: metaspace, JIT kodi, oqim stack'lari, to'g'ridan-to'g'ri buferlar ham bor. Heap'ni chegaraning bir qismiga qo'yaman va qolganini Native Memory Tracking bilan tekshiraman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "javac natijasida nima hosil bo'ladi?", options: ["Protsessor bajaradigan mashina kodi", "JVM bajaradigan bytecode", "Siqilgan matn"], answer: 1, explain: "Shuning uchun bitta jar turli tizimlarda ishlaydi. Mashina kodini keyin JIT yaratadi." },
            { q: "10 000 ta ish, har biri 100 ms kutadi, pool 200 oqimli. Taxminan qancha vaqt ketadi?", options: ["100 ms", "1 soniya", "5 soniya"], answer: 2, explain: "10 000 / 200 = 50 navbat, har biri 100 ms. O'lchovda 5,02 soniya chiqdi." },
            { q: "Integer c = 350_000, d = 350_000. c == d nega false?", options: ["Sonlar har xil", "Ikki alohida obyektning manzili solishtirildi", "Integer bunday katta sonni saqlay olmaydi"], answer: 1, explain: "Qiymatni solishtirish uchun equals kerak." },
            { q: "Sealed interface'ga yangi variant qo'shdingiz. default yozilmagan switch bilan nima bo'ladi?", options: ["Kompilyatsiya xatosi", "Yangi variant e'tiborsiz qoladi", "null qaytadi"], answer: 0, explain: "Aynan shu foydali: kompilyator tuzatilishi kerak bo'lgan har joyni ko'rsatadi." },
            { q: "Konteyner 1 GB, JVM sozlanmagan. Heap ko'pi bilan taxminan qancha bo'ladi?", options: ["256 MB", "700 MB", "1 GB"], answer: 0, explain: "MaxRAMPercentage sukut bo'yicha 25. Odatda uni oshirish kerak, lekin 100 gacha emas." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Savatdan o'chirish"
          level="boshlang'ich"
          solution={<CodeBlock lang="java" title="Cart.java" highlight={[3]} code={`void main() {
    var cart = new ArrayList<>(List.of("kb-1", "ms-1", "kb-2", "mn-1"));
    cart.removeIf(id -> id.startsWith("k"));
    IO.println(cart);
}`} output={`[ms-1, mn-1]`} />}
        >
          <p>Savatdan <code>k</code> bilan boshlanadigan hamma mahsulotni xatosiz o'chiring. Yuqoridagi <code>Traps.java</code> dagi sikl o'rniga bir qator yetadi.</p>
        </Exercise>
        <Exercise
          title="2. Turkum bo'yicha tushum"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="java" title="Report.java" highlight={[3, 10]} code={`record Sale(String category, String product, int price, int qty) {
    Sale { // yaratilish paytidagi tekshiruv
        if (qty <= 0) throw new IllegalArgumentException("soni musbat bo'lsin: " + qty);
    }

    long total() { return (long) price * qty; }
}

Map<String, Long> byCategory(List<Sale> sales) {
    return sales.stream().collect(Collectors.groupingBy(
            Sale::category, TreeMap::new, Collectors.summingLong(Sale::total)));
}

void main() {
    var sales = List.of(
            new Sale("klaviatura", "kb-1", 350_000, 2),
            new Sale("sichqoncha", "ms-1", 120_000, 3),
            new Sale("klaviatura", "kb-2", 500_000, 1));
    IO.println(byCategory(sales));
    try {
        new Sale("sichqoncha", "ms-1", 120_000, 0);
    } catch (IllegalArgumentException e) {
        IO.println(e.getMessage());
    }
}`} output={`{klaviatura=1200000, sichqoncha=360000}
soni musbat bo'lsin: 0`} />
              <p>
                <code>(long)</code> muhim: ikki <code>int</code> ko'paytmasi 2,1 milliarddan oshsa, xatosiz jimgina noto'g'ri songa aylanadi. So'mda bu
                chegara juda yaqin.
              </p>
            </>
          }
        >
          <p>
            <code>Sale</code> record'ini yozing (turkum, mahsulot, narx, soni). Soni musbat bo'lmasa, yaratilishning o'zida xato bersin. Keyin{" "}
            <strong>stream</strong> (ma'lumotni qadam-baqadam qayta ishlash usuli) bilan har turkum tushumini hisoblang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Java bytecode'ga yig'iladi, uni JVM bajaradi va JIT ish davomida tezlashtiradi.",
            "Yangi ochilgan servis sovuq: birinchi so'rovlar sekin, deploy rejasida buni hisobga oling.",
            "Virtual thread kutishni arzon qiladi, lekin yadro va baza chegarasini yo'qotmaydi.",
            "Spring Boot ko'p ishni tayyor beradi, evaziga xotira va o'rganish vaqti so'raydi.",
            "Exception'ga asl sababni qo'shing, kutilgan natijalarni sealed va record bilan yozing.",
            "Obyektlar equals bilan solishtiriladi, == bilan emas.",
            "Konteynerda heap foizini sozlang va heap'dan tashqari xotiraga joy qoldiring.",
            "Katta, uzoq yashaydigan biznes tizimi — Java'ning eng kuchli maydoni.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-11">1.11 Kotlin</Link>.</p>
      </Section>
    </>
  );
}
