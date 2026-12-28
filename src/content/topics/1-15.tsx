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
import { CleanRoom } from "@/components/viz/1-15-clean-room";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.15",
  summary: "Zamonaviy PHP: har so'rov toza boshlanadigan model, PHP-FPM va OPcache, Laravel, qat'iy turlar. Nega web'ning katta qismi hali ham unda va qayerda qoqilasiz.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["1-6", "1-7"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          "PHP o'lgan" degan gapni yigirma yildan beri aytishadi. Shu orada WordPress, Wikipedia va son-sanoqsiz do'konlar unda ishlab turibdi. Ishga kirsangiz, PHP loyihaga
          duch kelish ehtimolingiz katta: yo eski tizim, yo Laravel'da yozilgan <strong>butunlay zamonaviy</strong> servis. Bu ikkalasi bir-biriga deyarli o'xshamaydi.
        </p>
        <p>
          PHP'ni Rasmus Lerdorf 1995-yilda shaxsiy sahifasi uchun yozgan. Asosiy burilish — 2015-yildagi PHP 7: tezlik sezilarli oshdi, turlar kuchaydi. PHP 8 dan esa enum,
          o'zgarmas klasslar va <code>match</code> bor. Darsdagi kodlar <strong>PHP 8.5</strong> da ishga tushirilgan.
        </p>
        <Callout type="info">
          <p>
            Bu dars PHP'ning boshqa tillardan eng katta farqi atrofida qurilgan: <strong>so'rov tugadi — hamma narsa unutiladi</strong>. Kuchi ham, cheklovi ham shundan.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: mehmonxona xonasi">
        <Callout type="analogy">
          <p>
            Mehmonxonada har mehmondan keyin xona to'liq tozalanadi. Oldingi mehmon stolni sindirsa ham, narsasini unutsa ham, siz <strong>toza xonaga</strong> kirasiz. Xonalar soni esa
            aniq: 5 ta xona bo'lsa, oltinchi mehmon qabulxonada kutadi.
          </p>
          <p>
            Boshqa tillardagi server — umumiy yotoqxona: tozalash kam, joy tez beriladi, lekin birov axlat qoldirsa, hammaga yig'ilib boradi. Xona — PHP worker'i, mehmon — so'rov,
            tozalash — xotirani bo'shatish, qabulxona — kutish navbati.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="PHP'ni PHP qilgan to'rt narsa">
        <h3>1. Har so'rov toza boshlanadi</h3>
        <p>
          Go yoki Node serveri bir marta ishga tushib, xotirasida hamma narsani saqlaydi. PHP'da esa har so'rovda kod <strong>boshidan</strong> bajariladi va oxirida o'zgaruvchilar
          o'chadi. Bu <strong>shared-nothing</strong> (hech narsa umumiy emas) modeli. Natija: <Link href="/learn/1-6">stateless</Link> bo'lishga majbursiz va xotira oqishi bir so'rovdan
          nariga o'tmaydi.
        </p>
        <h3>2. PHP-FPM: ishchilar to'plami</h3>
        <p>
          <strong>PHP-FPM</strong> — bir nechta tayyor PHP process'ini ushlab turadigan dastur. Oldida odatda Nginx turadi. Bitta process bir vaqtda <strong>faqat bitta</strong> so'rovga
          xizmat qiladi, bazani kutayotganda ham band. Demak, bir vaqtdagi so'rovlar soni = process'lar soni.
        </p>
        <h3>3. OPcache</h3>
        <p>
          Har safar faylni o'qib, tahlil qilish qimmat. <strong>OPcache</strong> tayyor bytecode'ni umumiy xotirada saqlaydi. Kod toza boshlanadi, lekin qayta tahlil qilinmaydi.
        </p>
        <h3>4. Turlar: ixtiyoriydan qat'iygacha</h3>
        <p>
          Turlar ish vaqtida <strong>haqiqatan tekshiriladi</strong>, Python va TypeScript'dan farqi shu. Lekin sukut bo'yicha PHP avval qiymatni moslashga urinadi. Fayl boshidagi{" "}
          <code>declare(strict_types=1)</code> bu "yordam"ni o'chiradi.
        </p>
      </Section>

      <Section id="vizual" title="So'rovdan keyin xotirada nima qoladi?">
        <FlowDiagram
          title="Bitta so'rovning yo'li"
          height={300}
          interval={2500}
          nodes={[
            { id: "c", label: "Xaridor", icon: "📱", x: 11, y: 28 },
            { id: "n", label: "Nginx", icon: "🚪", x: 42, y: 28 },
            { id: "f", label: "FPM worker", icon: "🐘", x: 76, y: 28 },
            { id: "o", label: "OPcache", icon: "⚡", x: 76, y: 80 },
            { id: "d", label: "Baza", icon: "🗄️", x: 42, y: 80 },
          ]}
          steps={[
            { from: "c", to: "n", label: "GET /", note: "Rasm va CSS'ni Nginx o'zi beradi, PHP'gacha bormaydi." },
            { from: "n", to: "f", label: "bo'sh worker", note: "Bo'sh worker bo'lmasa, so'rov navbatda kutadi." },
            { from: "f", to: "o", label: "bytecode", note: "Fayllar qayta tahlil qilinmaydi, tayyori olinadi. Obyektlar esa noldan yaratiladi." },
            { from: "f", to: "d", label: "SELECT", note: "Javobni kutayotgan worker band: boshqa so'rovni ololmaydi." },
            { from: "f", to: "n", label: "HTML/JSON", note: "Javob ketdi. Worker xotirasi tozalandi, keyingi so'rov hech narsani eslamaydi." },
          ]}
        />
        <p>
          Yangi avlod serverlar (<strong>FrankenPHP</strong>, Laravel Octane) ilovani bir marta yuklab, so'rovlar orasida xotirada ushlab turadi. Tezroq, lekin "toza xona" kafolati yo'qoladi:
        </p>
        <CleanRoom />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Zamonaviy PHP qanday ko'rinadi</h3>
        <CodeBlock lang="php" title="order.php" highlight={[5, 13, 21, 37]} code={`<?php

declare(strict_types=1);

enum Status: string
{
    case New = 'new';
    case Paid = 'paid';
    case Sent = 'sent';

    public function label(): string
    {
        return match ($this) { // variant unutilsa, UnhandledMatchError
            self::New => 'Yangi',
            self::Paid => "To'langan",
            self::Sent => "Jo'natilgan",
        };
    }
}

final readonly class Order
{
    public function __construct(
        public string $id,
        public int $total,
        public Status $status = Status::New,
    ) {
        if ($total <= 0) {
            throw new InvalidArgumentException("summa musbat bo'lsin");
        }
    }
}

$order = new Order(id: 'o-1', total: 350_000);
echo $order->status->label(), PHP_EOL;
echo Status::from('paid')->label(), PHP_EOL; // bazadan kelgan matn
var_dump(Status::tryFrom('xato'));

try {
    $order->total = 1;
} catch (Error $e) {
    echo $e->getMessage(), PHP_EOL;
}`} output={`Yangi
To'langan
NULL
Cannot modify readonly property Order::$total`} />
        <p>
          <code>enum</code> — yopiq ro'yxat, <code>readonly</code> — yaratilgandan keyin o'zgarmaydi. Konstruktor parametrlari o'zi maydonga aylandi. Bu kodni eski PHP darsliklarida topa
          olmaysiz.
        </p>

        <h3>2. To'liq kichik servis: Laravel</h3>
        <p>
          PHP'da eng mashhur framework — <strong>Laravel</strong>: marshrut, ORM, navbat, login va admin vositalari tayyor. Ikkinchi yirik tanlov — Symfony. API oldingi
          darslardagidek:
        </p>
        <CodeTabs
          tabs={[
            { label: "Marshrut", content: <CodeBlock lang="php" title="routes/api.php" highlight={[6, 10]} code={`<?php

use App\\Shop\\Store;
use Illuminate\\Support\\Facades\\Route;

Route::get('/products/{id}', function (string $id, Store $store) {
    $product = $store->find($id);

    return $product === null
        ? response()->json(['error' => 'topilmadi'], 404)
        : response()->json($product);
});`} /> },
            { label: "Ombor", content: (
              <>
                <CodeBlock lang="php" title="app/Shop/Product.php" highlight={[5]} code={`<?php

namespace App\\Shop;

final readonly class Product
{
    public function __construct(
        public string $id,
        public string $name,
        public int $price,
    ) {}
}`} />
                <CodeBlock lang="php" title="app/Shop/Store.php" highlight={[7]} code={`<?php

namespace App\\Shop;

interface Store
{
    public function find(string $id): ?Product;
}`} />
                <CodeBlock lang="php" title="app/Shop/MemoryStore.php" highlight={[11]} code={`<?php

namespace App\\Shop;

final class MemoryStore implements Store
{
    public function find(string $id): ?Product
    {
        $data = ['kb-1' => new Product('kb-1', 'Klaviatura', 350_000)];

        return $data[$id] ?? null;
    }
}`} />
              </>
            ) },
            { label: "Bog'lash", content: (
              <>
                <CodeBlock lang="php" title="app/Providers/AppServiceProvider.php" highlight={[13]} code={`<?php

namespace App\\Providers;

use App\\Shop\\MemoryStore;
use App\\Shop\\Store;
use Illuminate\\Support\\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(Store::class, MemoryStore::class); // kim Store so'rasa, shuni oladi
    }
}`} />
                <CodeBlock lang="php" title="bootstrap/app.php" highlight={[13]} code={`<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Foundation\\Configuration\\Middleware;
use Illuminate\\Http\\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(api: __DIR__.'/../routes/api.php')
    ->withMiddleware(function (Middleware $middleware): void {})
    ->withExceptions(function (Exceptions $exceptions): void {
        // API uchun xato doim JSON. Tafsilotni APP_DEBUG=false yashiradi
        $exceptions->shouldRenderJsonWhen(fn (Request $request) => $request->is('api/*'));
    })->create();`} />
              </>
            ) },
            { label: "Test", content: <CodeBlock lang="php" title="tests/Feature/ProductTest.php" highlight={[26, 27, 36]} code={`<?php

namespace Tests\\Feature;

use App\\Shop\\Product;
use App\\Shop\\Store;
use RuntimeException;
use Tests\\TestCase;

class ProductTest extends TestCase
{
    public function test_bor_mahsulot(): void
    {
        $this->getJson('/api/products/kb-1')
            ->assertOk()
            ->assertExactJson(['id' => 'kb-1', 'name' => 'Klaviatura', 'price' => 350_000]);
    }

    public function test_yoq_mahsulot(): void
    {
        $this->getJson('/api/products/zz')->assertNotFound()->assertJson(['error' => 'topilmadi']);
    }

    public function test_baza_yiqilsa(): void
    {
        config(['app.debug' => false]); // production'dagidek
        $this->app->instance(Store::class, new class implements Store { // soxta ombor
            public function find(string $id): ?Product
            {
                throw new RuntimeException('baza javob bermadi: 10.0.0.5');
            }
        });

        $this->getJson('/api/products/kb-1')
            ->assertInternalServerError()
            ->assertDontSee('10.0.0.5');
    }
}`} output={`✓ bor mahsulot
✓ yoq mahsulot
✓ baza yiqilsa

Tests:    3 passed (6 assertions)`} /> },
          ]}
        />
        <CodeBlock lang="bash" title="sinaymiz" code={`
          composer create-project laravel/laravel shop   # Composer — PHP'ning paket menejeri
          php artisan test
          php artisan config:cache && php artisan route:cache   # production uchun
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <Callout type="warning" title="Xatoni ushlashda biz ham qoqildik">
          <p>
            Avval hamma <code>RuntimeException</code> ni 500 ga aylantiradigan handler yozgan edik. Laravel'ning o'z 404 xatosi ham <code>RuntimeException</code> avlodi, ya'ni mavjud
            bo'lmagan sahifa ham "server xatosi" bo'lib qolardi. Framework'ning tayyor yo'li to'g'riroq chiqdi: tafsilotni <code>APP_DEBUG=false</code> yashiradi.
          </p>
        </Callout>

        <h3>3. Uch sotuvchi va 200 ms muddat</h3>
        <p>
          PHP'da <code>async/await</code> yo'q. Lekin bir nechta HTTP so'rovni birga yuborish mumkin: Laravel'da buning uchun <code>pool</code> bor.
        </p>
        <CodeBlock lang="php" title="quotes.php" highlight={[10, 11, 17]} code={`<?php

require __DIR__.'/vendor/autoload.php';

use Illuminate\\Http\\Client\\Factory;
use Illuminate\\Http\\Client\\Pool;
use Illuminate\\Http\\Client\\Response;

$url = 'http://127.0.0.1:18081';
$answers = (new Factory)->pool(fn (Pool $pool) => [ // uchalasi birga ketadi
    $pool->as("A do'kon")->timeout(0.2)->get("$url/355000/50"),
    $pool->as("B do'kon")->timeout(0.2)->get("$url/349000/120"),
    $pool->as("C do'kon")->timeout(0.2)->get("$url/310000/3000"), // juda sekin
]);

// Kechikkani o'rnida Response emas, xato obyekti keladi
$ok = array_filter($answers, fn ($a) => $a instanceof Response && $a->ok());
$prices = array_map(fn (Response $r): int => (int) $r->body(), $ok);
asort($prices);

echo 'keldi: ', count($ok), ' kechikdi: ', count($answers) - count($ok), PHP_EOL;
echo 'eng arzoni: ', array_key_first($prices), ' ', reset($prices), PHP_EOL;`} output={`keldi: 2 kechikdi: 1
eng arzoni: B do'kon 349000`} />
        <p>
          Bu faqat HTTP uchun ishlaydi, ixtiyoriy kod uchun emas. Go'dagi goroutine o'rnini bosmaydi: so'rov ichida ko'p parallel ish bo'lsa, PHP noqulay.
        </p>

        <h3>4. strict_types nimani o'zgartiradi</h3>
        <CodeTabs
          tabs={[
            { label: "Sukut bo'yicha", content: <CodeBlock lang="php" title="loose.php" highlight={[8]} code={`<?php

function total(int $price, int $qty): int
{
    return $price * $qty;
}

echo total("350000", 2), PHP_EOL; // matn jimgina songa aylandi`} output={`700000`} /> },
            { label: "Qat'iy", content: <CodeBlock lang="php" title="strict.php" highlight={[3, 10]} code={`<?php

declare(strict_types=1);

function total(int $price, int $qty): int
{
    return $price * $qty;
}

echo total("350000", 2), PHP_EOL;`} output={`Fatal error: Uncaught TypeError: total(): Argument #1 ($price) must be of type int, string given`} /> },
          ]}
        />
        <p>Birinchisi "qulay" ko'rinadi, lekin xatoni keyinga suradi. Qat'iy rejim har faylda alohida yoqiladi, uni linter bilan majburiy qiling.</p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>OPcache yoqilganmi?</h3>
        <p>Bir xil Laravel servisi, bir xil so'rov. Birinchi ustunda OPcache o'chirilgan:</p>
        <BarChart
          title="Bitta so'rov vaqti"
          source="O'z o'lchovimiz: PHP 8.5, Laravel 13, konfiguratsiya va marshrutlar keshlangan, Docker (Alpine), ketma-ket so'rovlar, 3 marta mediana. Worker rejimi — FrankenPHP va Octane."
          unit="ms"
          data={[{ label: "FPM, OPcache'siz", value: 54 }, { label: "FPM, OPcache", value: 1.9 }, { label: "Worker rejimi", value: 0.58 }]}
        />
        <p>
          28 barobar farq! Yangi serverda birinchi tekshiriladigan narsa — shu. Worker rejimi yana 3 barobar tezlashtirdi, lekin so'rovingiz bazada 50 ms kutsa, 1,3 ms yutuq
          <strong> sezilmaydi</strong>. Avval nimani kutayotganingizni o'lchang.
        </p>
        <h3>Worker'lar yetmasa</h3>
        <p>
          Har so'rov 100 ms kutadi (baza o'rnida). <code>pm.max_children</code> — FPM worker'lari soni, rasmiy Docker image'da sukut bo'yicha <strong>5</strong> ta:
        </p>
        <LineChart
          title="Eng sekin so'rov qancha kutdi"
          source="O'z o'lchovimiz: PHP-FPM 8.5 va Nginx, pm=static, hamma so'rov bir vaqtda, 3 marta o'lchov medianasi."
          unit="ms"
          xLabel="Bir vaqtdagi so'rovlar"
          x={[5, 20, 50, 100]}
          series={[
            { name: "5 worker", values: [101, 402, 1004, 2001] },
            { name: "20 worker", values: [101, 102, 303, 503] },
          ]}
        />
        <p>
          Nechta qo'yish kerak? Taxminiy hisob: PHP uchun ajratilgan xotira ÷ bitta worker xotirasi. Masalan, 1 GB va 40 MB dan — 25 ta. Lekin baza ham shuncha ulanishni ko'tara olsin.
        </p>
        <h3>Hisob-kitob va JIT</h3>
        <p>
          5 million qator yig'indisi oddiy PHP'da 44,8 ms, <strong>JIT</strong> yoqilganda 9,5 ms oldi (Python'da 164, Node'da 7,3 ms edi). JIT sukut bo'yicha o'chiq. Odatdagi web
          so'rovda foydasi kam, chunki vaqt hisobga emas, kutishga ketadi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: tashqi SMS xizmati sekinlashdi (namunaviy)">
          <p>
            Do'kon Laravel'da, 20 ta FPM worker, odatda 60 ms da javob beradi. Bir kuni SMS xizmati 30 soniya javob bermay qo'ydi. Login sahifasi SMS yuboradi. Bir daqiqada{" "}
            <strong>butun sayt</strong> to'xtadi: katalog ham, bosh sahifa ham.
          </p>
          <p>
            <strong>Sabab:</strong> 20 ta worker'ning hammasi SMS javobini kutib o'tirdi. Bazada ham, protsessorda ham yuk yo'q. Nginx esa <code>502</code> va <code>504</code> bera boshladi.
          </p>
          <p>
            <strong>Yechim:</strong> (1) har tashqi chaqiruvga 2 soniyalik muddat; (2) SMS <Link href="/learn/1-7">navbatga</Link> ko'chirildi (<code>dispatch</code>, alohida{" "}
            <code>queue:work</code> process'lari); (3) sekin sahifalar uchun alohida FPM pool: u to'lsa ham, katalog ishlaydi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "📝", title: "Kontent saytlari", body: "WordPress va Drupal. Wikipedia dvigateli MediaWiki ham PHP'da." },
            { icon: "🛒", title: "Internet-do'kon", body: "WooCommerce, Magento yoki noldan Laravel'da. Tayyor modullar juda ko'p." },
            { icon: "🚀", title: "Kichik jamoa mahsuloti", body: "Laravel bilan login, navbat, xat va admin panel bir necha kunda tayyor." },
            { icon: "🏠", title: "Arzon hosting", body: "Deyarli har hosting PHP'ni qo'llaydi, fayl yuklash kifoya." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: deploy va to'xtash">
        <Callout type="senior">
          <p>
            <strong>OPcache va deploy.</strong> Production'da fayl o'zgarishini tekshirish o'chiriladi (<code>opcache.validate_timestamps=0</code>). Shunda yangi kod yuklansa ham, FPM{" "}
            <strong>eskisini</strong> ishlatib turadi. Deploy oxirida FPM qayta yuklanishi yoki konteyner almashishi shart.
          </p>
          <p>
            <strong>Muloyim to'xtash sukut bo'yicha yo'q.</strong> 1,5 soniyalik so'rov paytida FPM'ga signal yubordik:
          </p>
        </Callout>
        <Compare
          head={["Signal", "process_control_timeout", "Boshlangan so'rov"]}
          rows={[
            ["SIGTERM", "0 yoki 10 s", "502, uzildi"],
            ["SIGQUIT", "0 (sukut)", "502, uzildi"],
            ["SIGQUIT", "10 s", "200, yetib keldi"],
          ]}
        />
        <p>
          Rasmiy Docker image konteynerni aynan <code>SIGQUIT</code> bilan to'xtatadi, lekin ikkinchi sozlama sizda. Uni qo'ymagan jamoa har deploy'da bir nechta tasodifiy 502
          ko'radi va sababini Nginx'dan qidiradi.
        </p>
        <Callout type="senior" title="Worker rejimiga o'tishdan oldin">
          <p>
            Kodda <code>static</code>, singleton va global o'zgaruvchilarni qidiring. FrankenPHP bilan sinadik: foydalanuvchini <code>static</code> da eslab qolgan klass uch xil odamga ham{" "}
            <strong>"Ali"</strong> deb javob berdi, FPM'da esa hammasi to'g'ri edi. Yana biri: <code>static</code> ro'yxatga 100 KB dan yozgan sahifa 200 so'rovda 20 MB yig'di. Himoya: holatni so'rovga bog'lash va
            worker'ni har N so'rovdan keyin yangilash.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon PHP, qachon emas?">
        <Compare
          head={["Vaziyat", "PHP mosmi?", "Sababi"]}
          rows={[
            ["Sayt, do'kon, CRUD, admin panel", "Ha", "Laravel yoki tayyor CMS bilan juda tez"],
            ["Kichik jamoa, kichik byudjet", "Ha", "Arzon hosting, ko'p mutaxassis"],
            ["Mavjud PHP tizimni rivojlantirish", "Ha", "PHP 8 ga yangilash odatda qayta yozishdan arzon"],
            ["WebSocket, chat, doimiy ulanish", "Odatda yo'q", "Bitta ulanish bitta worker'ni band qiladi"],
            ["Bitta so'rovda ko'p parallel ish", "Yo'q", "Go, Kotlin yoki Node qulayroq"],
            ["Og'ir hisob, ML", "Yo'q", "Kutubxonalar boshqa tillarda"],
          ]}
        />
        <h3>Ikki model yonma-yon</h3>
        <Compare
          head={["Mezon", "PHP-FPM", "Go, Node, Java"]}
          rows={[
            ["So'rovdan keyin xotira", "Tozalanadi", "Saqlanadi"],
            ["Xotira oqishi", "Bir so'rovdan nariga o'tmaydi", "Yig'ilib boradi"],
            ["Bitta so'rov yiqilsa", "Boshqasiga ta'siri yo'q", "Butun process xavf ostida bo'lishi mumkin"],
            ["Tayyorgarlik narxi", "Har so'rovda", "Bir marta"],
            ["Xotiradagi kesh", "Tashqarida: Redis, APCu", "O'zgaruvchida bo'lishi mumkin"],
            ["Bir vaqtda kutish", "Worker soni bilan cheklangan", "Minglab"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: massivda nima borligi noma'lum"
          goodLabel="Yaxshi: turi bor obyekt"
          bad={<CodeBlock lang="php" code={`
            <?php
            function charge(array $order) {
                // 'total' mi yoki 'sum' mi?
                pay($order['total'] ?? 0);
            }
          `} />}
          good={<CodeBlock lang="php" code={`
            <?php
            function charge(Order $order): void
            {
                pay($order->total);
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: muddatsiz tashqi chaqiruv"
          goodLabel="Yaxshi: muddat, og'iri navbatda"
          bad={<CodeBlock lang="php" code={`
            <?php
            // worker qancha kutadi?
            $r = file_get_contents($smsUrl);
          `} />}
          good={<CodeBlock lang="php" code={`
            <?php
            SendSms::dispatch($phone, $code);

            // ish ichida:
            Http::timeout(2)->post($smsUrl, $data);
          `} />}
        />
        <ul>
          <li>Har faylda <code>declare(strict_types=1)</code>, CI'da PHPStan yoki Psalm: ular turlarni kod ishlamasdan tekshiradi.</li>
          <li><code>composer.lock</code> git'da, serverda <code>composer install --no-dev</code>.</li>
          <li>Production'da <code>APP_DEBUG=false</code>, OPcache yoqilgan, <code>config:cache</code> bajarilgan.</li>
          <li>Web papkasi faqat <code>public/</code>. <code>.env</code> brauzerdan ochilmasligini tekshiring.</li>
          <li>Qo'llab-quvvatlanadigan versiyada yuring: eski PHP xavfsizlik yangilanishlarini olmaydi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="SQL'ga matnni yopishtirish">
          <p>Eski PHP kodlaridagi eng xavfli odat. Formaga maxsus matn yozildi va hamma foydalanuvchi chiqib ketdi:</p>
        </Callout>
        <CodeBlock lang="php" title="sql.php" highlight={[9, 12]} code={`<?php

$db = new PDO('sqlite::memory:');
$db->exec("CREATE TABLE users (email TEXT, phone TEXT)");
$db->exec("INSERT INTO users VALUES ('ali@x.uz', '+99890'), ('vali@x.uz', '+99891')");

$email = "yoq' OR '1'='1"; // forma orqali kelgan matn

$bad = $db->query("SELECT * FROM users WHERE email = '$email'")->fetchAll();
echo 'yopishtirib: ', count($bad), PHP_EOL;

$stmt = $db->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
echo 'parametr bilan: ', count($stmt->fetchAll()), PHP_EOL;`} output={`yopishtirib: 2
parametr bilan: 0`} />
        <p>
          Bu <strong>SQL injection</strong>. Parametr bilan yuborilgan matn hech qachon buyruqqa aylanmaydi. Laravel'ning so'rov quruvchisi buni o'zi qiladi, lekin <code>DB::raw</code> va{" "}
          <code>whereRaw</code> ichida yana sizning mas'uliyatingiz.
        </p>
        <Callout type="warning" title="== o'zicha o'ylaydi">
          <p>Ikkala matn ham songa o'xshasa, PHP ularni <strong>son sifatida</strong> solishtiradi. "1e3" esa 1000 degani:</p>
        </Callout>
        <CodeBlock lang="php" title="compare.php" highlight={[3, 6]} code={`<?php

var_dump("1e3" == "1000");       // ikkalasi ham songa o'xshaydi
var_dump("1e3" === "1000");
var_dump(in_array("1e3", ["1000", "2000"]));
var_dump(in_array("1e3", ["1000", "2000"], strict: true));`} output={`bool(true)
bool(false)
bool(true)
bool(false)`} />
        <p>Promokod yoki token shunday solishtirilsa, begona qiymat "to'g'ri" bo'lib o'tishi mumkin. Doim <code>===</code>, <code>in_array</code> da uchinchi parametr.</p>
        <Callout type="warning" title="foreach ichidagi & tugamaydi">
          <p>Narxlarni ikki barobar qildik, keyin shunchaki aylanib chiqdik. 600 qayerga ketdi?</p>
        </Callout>
        <CodeBlock lang="php" title="ref.php" highlight={[4, 7]} code={`<?php

$prices = [100, 200, 300];
foreach ($prices as &$p) { // & — asl elementga havola
    $p *= 2;
}
foreach ($prices as $p) {  // $p hali ham oxirgi elementga bog'langan!
}
echo implode(', ', $prices), PHP_EOL;`} output={`200, 400, 400`} />
        <p>
          <code>$p</code> sikldan keyin ham oxirgi elementga bog'langan, ikkinchi sikl unga yozib bordi. Yechim: <code>unset($p)</code> yoki umuman havolasiz yozish.
        </p>
        <Callout type="warning" title="Foydalanuvchi matnini to'g'ridan-to'g'ri chiqarish">
          <p>
            <code>echo $_GET['q']</code> — begona skriptni sahifangizga qo'yish yo'li (XSS). Oddiy PHP'da <code>htmlspecialchars</code>, Laravel shablonida <code>{"{{ $q }}"}</code> buni o'zi
            himoyalaydi, <code>{"{!! !!}"}</code> esa himoyani o'chiradi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "PHP so'rovni qanday bajaradi, Node yoki Go'dan farqi nima?", a: <p>Nginx so'rovni FPM worker'iga beradi, u ilovani noldan ko'taradi, bajaradi va xotirani tozalaydi. Node va Go'da ilova bir marta ko'tarilib, xotirada qoladi. PHP'da izolyatsiya kuchli, lekin tayyorgarlik har so'rovda va bir vaqtdagi so'rovlar worker soni bilan cheklangan.</p> },
            { q: "pm.max_children ni qanday tanlaysiz?", a: <p>Bitta worker'ning real xotirasini yuklama ostida o'lchab, ajratilgan xotirani unga bo'laman va zaxira qoldiraman. Baza ulanishlari chegarasini tekshiraman. Juda kam bo'lsa — navbat, juda ko'p bo'lsa — xotira tugaydi. static yoki dynamic rejimni serverning vazifasiga qarab olaman.</p> },
            { q: "OPcache nima qiladi va deploy'da nimaga e'tibor berasiz?", a: <p>Fayllarning tayyor bytecode'ini umumiy xotirada saqlaydi. validate_timestamps o'chirilgan bo'lsa, yangi kod o'z-o'zidan ko'rinmaydi: FPM'ni reload qilaman yoki konteynerni almashtiraman.</p> },
            { q: "== va === farqi, amaliy xavfi?", a: <p>== turlarni moslab solishtiradi, === tur va qiymatni. Songa o'xshagan matnlar == da kutilmagan natija beradi. Token solishtirishda esa hash_equals ishlataman, u vaqt orqali taxmin qilishdan ham himoyalaydi.</p> },
            { q: "Laravel Octane yoki FrankenPHP worker rejimining xavfi?", a: <p>Ilova xotirada qoladi: static va singleton'dagi holat keyingi foydalanuvchiga o'tishi, xotira esa yig'ilib borishi mumkin. O'tishdan oldin holatni tekshiraman, worker'larni ma'lum so'rovdan keyin yangilayman va yutuqni o'lchayman.</p> },
            { q: "N+1 muammosi nima?", a: <p>Ro'yxat bitta so'rov bilan olinib, har elementning bog'liq ma'lumoti uchun yana alohida so'rov ketishi. 100 ta buyurtmada 101 ta so'rov. Eloquent'da with() bilan oldindan yuklayman, development'da lazy loading'ni taqiqlab qo'yaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "PHP-FPM'da static hisoblagichni har so'rovda bittaga oshiramiz. Beshinchi so'rovda qiymati?", options: ["5", "1", "Worker'lar soniga bog'liq"], answer: 1, explain: "So'rov tugagach xotira tozalanadi. Sinovda har safar 1 chiqdi." },
            { q: "5 worker, har so'rov 100 ms bazani kutadi, birdan 50 ta so'rov keldi. Oxirgisi qancha kutadi?", options: ["100 ms", "500 ms", "Taxminan 1 soniya"], answer: 2, explain: "50 / 5 = 10 navbat, har biri 100 ms. O'lchovda 1004 ms." },
            { q: "\"1e3\" == \"1000\" nima qaytaradi?", options: ["true", "false", "TypeError"], answer: 0, explain: "Ikkala matn ham songa o'xshaydi, PHP ularni son qilib solishtiradi. === ishlating." },
            { q: "Deploy qildingiz, sayt esa eski kodni ko'rsatyapti. Eng ehtimolli sabab?", options: ["Brauzer keshi", "OPcache fayl o'zgarishini tekshirmayapti", "Composer xatosi"], answer: 1, explain: "validate_timestamps=0 bo'lsa, FPM'ni reload qilish kerak." },
            { q: "FPM'da ishlagan ilova worker rejimida begona foydalanuvchini ko'rsatdi. Sababi?", options: ["Baza xatosi", "static o'zgaruvchidagi eski holat", "Nginx keshi"], answer: 1, explain: "FPM'da u har so'rovda tozalanardi, worker rejimida esa qolib ketadi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Ikki tuzoqni tuzating"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="php" title="ref_ok.php" highlight={[4, 7]} code={`<?php

$prices = [100, 200, 300];
$doubled = array_map(fn (int $p): int => $p * 2, $prices);
echo implode(', ', $doubled), PHP_EOL;

$found = in_array('1e3', ['1000', '2000'], strict: true);
var_dump($found);`} output={`200, 400, 600
bool(false)`} />
              <p><code>array_map</code> asl massivni o'zgartirmaydi va havola umuman kerak bo'lmaydi.</p>
            </>
          }
        >
          <p>
            Narxlar ro'yxatini ikki barobar qiling: natija <code>200, 400, 600</code> bo'lsin, <code>&</code> ishlatmang. Keyin <code>'1e3'</code> kodi <code>['1000', '2000']</code>{" "}
            ro'yxatida <strong>yo'q</strong> deb topilsin.
          </p>
        </Exercise>
        <Exercise
          title="2. Buyurtma holatlari"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="php" title="state.php" highlight={[13, 24, 32]} code={`<?php

declare(strict_types=1);

enum Status: string
{
    case New = 'new';
    case Paid = 'paid';
    case Sent = 'sent';
    case Cancelled = 'cancelled';

    /** @return list<self> */
    private function next(): array
    {
        return match ($this) {
            self::New => [self::Paid, self::Cancelled],
            self::Paid => [self::Sent, self::Cancelled],
            self::Sent, self::Cancelled => [],
        };
    }

    public function to(self $next): self
    {
        if (!in_array($next, $this->next(), strict: true)) {
            throw new DomainException("{$this->value} -> {$next->value} mumkin emas");
        }

        return $next;
    }
}

$status = Status::New->to(Status::Paid)->to(Status::Sent);
echo $status->value, PHP_EOL;

try {
    $status->to(Status::Cancelled); // jo'natilganini bekor qilib bo'lmaydi
} catch (DomainException $e) {
    echo $e->getMessage(), PHP_EOL;
}`} output={`sent
sent -> cancelled mumkin emas`} />
              <p>
                Qoida bitta joyda va hamma o'tishlar ko'rinib turibdi. Bu <strong>holat mashinasi</strong> (state machine) deyiladi. Real tizimda bazada ham tekshiring:{" "}
                <code>UPDATE … WHERE status = 'paid'</code>, aks holda ikki parallel so'rov bir-birini bosib ketadi.
              </p>
            </>
          }
        >
          <p>
            <code>Status</code> enum'iga <code>to()</code> metodini qo'shing: yangi buyurtma to'lanishi yoki bekor bo'lishi, to'langani jo'natilishi yoki bekor bo'lishi mumkin.
            Jo'natilganini o'zgartirib bo'lmaydi. Noto'g'ri o'tish aniq xato bersin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "PHP-FPM'da har so'rov toza boshlanadi: izolyatsiya kuchli, xotirada hech narsa qolmaydi.",
            "Bitta worker — bir vaqtda bitta so'rov. Sekin tashqi xizmat butun saytni to'xtatishi mumkin.",
            "OPcache yoqilganini tekshiring, deploy'dan keyin FPM'ni yangilang.",
            "strict_types, enum, readonly va PHPStan bilan zamonaviy PHP — jiddiy til.",
            "=== ishlating, SQL'ga faqat parametr, foydalanuvchi matnini himoyalab chiqaring.",
            "Worker rejimi tezroq, lekin static holat begona foydalanuvchiga o'tadi.",
            "Muloyim to'xtash uchun process_control_timeout ni o'zingiz qo'ying.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-16">1.16 Ruby</Link>.</p>
      </Section>
    </>
  );
}
