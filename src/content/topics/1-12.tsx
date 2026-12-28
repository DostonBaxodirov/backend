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
import { LinqBorder } from "@/components/viz/1-12-linq-border";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.12",
  summary: "C# va .NET backend'da: async/await, bekor qilish tokeni, LINQ, ASP.NET Core va Native AOT. Kuchli tomonlari, real servis va eng qimmat tuzoqlari.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["1-7", "1-10"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          "C# — bu Windows uchun". Bu gapni hozir ham eshitasiz, lekin u 2016-yildan beri eskirgan. O'sha yili chiqqan .NET Core ochiq kodli va Linux'da
          ishlaydi. Bugun C# servislarining ko'pi oddiy Linux konteynerda yuradi, bu darsdagi hamma kod ham <strong>Linux'da</strong> ishga tushirilgan.
        </p>
        <p>
          C# 2002-yilda .NET bilan birga chiqqan. Bosh muallifi — Anders Hejlsberg, keyinchalik TypeScript'ni ham boshlagan odam. Boshqa tillarga katta ta'siri
          bor: siz JavaScript yoki Python'da yozadigan <code>async/await</code> aynan C# orqali ommalashgan.
        </p>
        <Callout type="info">
          <p>
            <strong>C#</strong> — til, <strong>.NET</strong> — uni bajaradigan muhit va kutubxonalar, <strong>ASP.NET Core</strong> — web framework. Har noyabrda
            yangi .NET chiqadi, juft raqamlilari uzoq qo'llab-quvvatlanadi. Biz .NET 10 LTS'da ishladik.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: jihozlangan oshxona">
        <Callout type="analogy">
          <p>
            Ba'zi oshxonalarga pichoqni bir do'kondan, pechni boshqasidan, ventilyatsiyani uchinchisidan yig'asiz. .NET — bitta ishlab chiqaruvchi jihozlagan
            tayyor oshxona: pech, dudbo'ron va plita bir-biriga mos, qo'llanmasi bitta, yangi modeli har yili bir kunda chiqadi.
          </p>
          <p>
            Pech — ASP.NET Core, omborchi — EF Core (baza bilan ishlash), stol — DI, qo'llanma — Microsoft hujjatlari. Narxi: jihozlarning yo'nalishini asosan bitta
            kompaniya belgilaydi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="C#'ni C# qilgan to'rt narsa">
        <h3>1. async/await va Task</h3>
        <p>
          <strong>Task</strong> — "keyin tugaydigan ish". <code>await</code> natijani kutadi, lekin oqimni bo'shatadi: u <strong>thread pool</strong>'ga, ya'ni umumiy
          oqimlar to'plamiga qaytib, boshqa so'rovga xizmat qiladi. Kotlin'dagi <code>suspend</code> bilan g'oya bir xil. Farqi: C#'da u alohida kutubxona emas,
          tilning va butun standart kutubxonaning qismi.
        </p>
        <h3>2. CancellationToken: "endi kerak emas" signali</h3>
        <p>
          Bekor qilish yashirin emas, oddiy parametr. Kim boshlagan bo'lsa, tokenni uzatadi, kim ishlayotgan bo'lsa, unga qaraydi. ASP.NET Core har so'rovga token
          beradi: client ulanishni uzsa, u yonadi.
        </p>
        <h3>3. LINQ: so'rovni kodda yozish</h3>
        <p>
          <strong>LINQ</strong> — ro'yxat ham, baza jadvali ham bir xil yoziladigan so'rov: <code>Where</code>, <code>OrderBy</code>, <code>Select</code>. Ro'yxatda u
          xotirada ishlaydi. <strong>EF Core</strong> (ORM: jadvallarni obyektlarga bog'laydigan kutubxona) orqali esa <strong>SQL'ga aylanadi</strong>.
        </p>
        <h3>4. JIT yoki tayyor fayl</h3>
        <p>
          Odatda C# ham Java kabi oraliq kodga yig'iladi va ish paytida tezlashtiriladi (1.10-darsdagi warm-up bu yerda ham bor). Lekin <strong>Native AOT</strong>{" "}
          bilan Go kabi bitta mashina kodi fayli ham olish mumkin. Uning cheklovlari bor, pastda ko'ramiz.
        </p>
      </Section>

      <Section id="vizual" title="Animatsiyada ko'ramiz">
        <FlowDiagram
          title="Client ketdi: token bilan ish ham to'xtaydi"
          height={230}
          interval={2500}
          nodes={[
            { id: "c", label: "Xaridor", icon: "📱", x: 10, y: 50 },
            { id: "k", label: "ASP.NET Core", icon: "🌐", x: 37, y: 50 },
            { id: "h", label: "Handler", icon: "⚙️", x: 64, y: 50 },
            { id: "d", label: "Baza", icon: "🗄️", x: 90, y: 50 },
          ]}
          steps={[
            { from: "c", to: "k", label: "GET /hisobot", note: "Og'ir so'rov: 3 soniya ishlaydi." },
            { from: "k", to: "h", label: "CancellationToken", note: "Framework so'rovga bog'langan tokenni parametr qilib beradi." },
            { from: "h", to: "d", label: "SELECT …, ct", note: "Handler tokenni pastga uzatadi. Shu qadam unutilsa, zanjir uziladi." },
            { from: "c", to: "k", label: "ulanish uzildi", kind: "error", note: "Xaridor kutmay, sahifani yopdi. Token yonadi." },
            { from: "h", to: "d", label: "bekor", kind: "error", note: "Kutish OperationCanceledException bilan tugaydi, baza drayveri so'rovni to'xtatishga harakat qiladi." },
          ]}
        />
        <p>
          Endi LINQ'ning eng qimmat savoli: ish <strong>qayerda</strong> bajariladi? <code>ToList()</code> — chegara. Undan oldingisi SQL'ga, keyingisi dastur
          xotirasiga tushadi. To'rtala holatda natija bir xil 20 ta mahsulot:
        </p>
        <LinqBorder />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. To'liq kichik servis</h3>
        <p>Oldingi darslardagi mahsulot API'si. Framework .NET bilan birga keladi, qo'shimcha paket <strong>kerak emas</strong>:</p>
        <CodeTabs
          tabs={[
            { label: "Servis", content: <CodeBlock lang="csharp" title="Program.cs" highlight={[2, 9, 10, 16]} code={`var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IStore, MemoryStore>(); // kim IStore so'rasa, shuni oladi

var app = builder.Build();

app.UseExceptionHandler(e => e.Run(ctx => // tafsilot logga yoziladi, client'ga emas
    ctx.Response.WriteAsJsonAsync(new { error = "ichki xato" })));

app.MapGet("/api/products/{id}", async (string id, IStore store, CancellationToken ct) =>
    await store.FindAsync(id, ct) is { } product
        ? Results.Ok(product)
        : Results.NotFound(new { error = "topilmadi" }));

app.Run();

public record Product(string Id, string Name, decimal Price);

public interface IStore
{
    Task<Product?> FindAsync(string id, CancellationToken ct);
}

public class MemoryStore : IStore
{
    private readonly Dictionary<string, Product> data = new()
    {
        ["kb-1"] = new("kb-1", "Klaviatura", 350_000m),
    };

    public Task<Product?> FindAsync(string id, CancellationToken ct) =>
        Task.FromResult(data.GetValueOrDefault(id));
}`} /> },
            { label: "Test", content: <CodeBlock lang="csharp" title="ShopTests.cs" highlight={[29, 32]} code={`using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Xunit;

public class BrokenStore : IStore
{
    public Task<Product?> FindAsync(string id, CancellationToken ct) =>
        throw new InvalidOperationException("baza javob bermadi: 10.0.0.5");
}

public class ShopTests(WebApplicationFactory<Program> factory) : IClassFixture<WebApplicationFactory<Program>>
{
    [Theory]
    [InlineData("kb-1", HttpStatusCode.OK, "Klaviatura")]
    [InlineData("zz", HttpStatusCode.NotFound, "topilmadi")]
    public async Task Mahsulot(string id, HttpStatusCode code, string text)
    {
        var res = await factory.CreateClient().GetAsync($"/api/products/{id}");
        Assert.Equal(code, res.StatusCode);
        Assert.Contains(text, await res.Content.ReadAsStringAsync());
    }

    [Fact]
    public async Task BazaYiqilsa500()
    {
        var broken = factory.WithWebHostBuilder(b => b.ConfigureTestServices(
            s => s.AddSingleton<IStore, BrokenStore>())); // faqat ombor almashdi
        var res = await broken.CreateClient().GetAsync("/api/products/kb-1");
        Assert.Equal(HttpStatusCode.InternalServerError, res.StatusCode);
        Assert.DoesNotContain("10.0.0.5", await res.Content.ReadAsStringAsync());
    }
}`} output={`Passed ShopTests.BazaYiqilsa500 [135 ms]
Passed ShopTests.Mahsulot(id: "kb-1", code: OK, text: "Klaviatura") [33 ms]
Passed ShopTests.Mahsulot(id: "zz", code: NotFound, text: "topilmadi") [1 ms]`} /> },
            { label: "shop.csproj", content: <CodeBlock lang="xml" title="shop.csproj" highlight={[6]} code={`<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
    <WarningsAsErrors>nullable</WarningsAsErrors>
  </PropertyGroup>
</Project>`} /> },
          ]}
        />
        <ul>
          <li><strong>Parametrlar o'zi to'ladi.</strong> <code>id</code> manzildan, <code>store</code> DI'dan, <code>ct</code> so'rovdan keladi.</li>
          <li><code>is {"{ } product"}</code> — "null emasmi? Unda product deb ata". Tekshiruv va nom berish bitta joyda.</li>
          <li>Testda butun servis xotirada ko'tarildi, faqat ombor almashtirildi. Tarmoq porti ochilmadi.</li>
        </ul>
        <CodeBlock lang="bash" title="sinaymiz" code={`
          dotnet test tests
          dotnet publish shop -c Release -o out
          ./out/shop --urls http://127.0.0.1:18080 &
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />

        <h3>2. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="csharp" title="Quotes.cs" highlight={[1, 11, 20]} code={`using var cts = new CancellationTokenSource(TimeSpan.FromMilliseconds(200));

Task<Quote>[] asks =
[
    Ask("A do'kon", 355_000m, 50, cts.Token),
    Ask("B do'kon", 349_000m, 120, cts.Token),
    Ask("C do'kon", 310_000m, 3_000, cts.Token), // juda sekin
];

var quotes = new List<Quote>();
await foreach (var done in Task.WhenEach(asks)) // kim oldin tugasa, o'sha keladi
{
    if (done.IsCompletedSuccessfully) quotes.Add(await done);
    else Console.WriteLine($"kelmadi: {done.Status}");
}
Console.WriteLine($"eng arzoni: {quotes.MinBy(q => q.Price)}");

static async Task<Quote> Ask(string seller, decimal price, int ms, CancellationToken ct)
{
    await Task.Delay(ms, ct); // tarmoq o'rnida: oqim bo'sh, token tugasa kutish to'xtaydi
    return new Quote(seller, price);
}

record Quote(string Seller, decimal Price);`} output={`kelmadi: Canceled
eng arzoni: Quote { Seller = B do'kon, Price = 349000 }`} />
        <p>
          Bu butun dastur: .NET 10 dan bitta faylni <code>dotnet run Quotes.cs</code> bilan ishga tushirsa bo'ladi. <code>Task.WhenEach</code> javoblarni{" "}
          <strong>tugash tartibida</strong> beradi, ro'yxat tartibida emas.
        </p>

        <h3>3. Null: ogohlantirishdan xatoga</h3>
        <p>
          C#'da ham <code>string?</code> bor. Lekin eski kod buzilmasligi uchun kompilyator sukut bo'yicha faqat <strong>ogohlantiradi</strong>. Loyihadagi{" "}
          <code>WarningsAsErrors</code> uni haqiqiy to'siqqa aylantiradi:
        </p>
        <CodeBlock lang="csharp" title="Nulls.cs" highlight={[3, 4]} code={`#:property WarningsAsErrors=nullable
string? city = Find("c-2");
Console.WriteLine(city?.ToUpper() ?? "shahar ko'rsatilmagan");
Console.WriteLine(city.Length); // tekshirilmagan

static string? Find(string id) => id == "c-1" ? "Toshkent" : null;`} output={`Nulls.cs(4,19): error CS8602: Dereference of a possibly null reference.`} />

        <h3>4. Pul uchun tayyor tur</h3>
        <CodeBlock lang="csharp" title="Money.cs" highlight={[2]} code={`double a = 0.1 + 0.2;
decimal b = 0.1m + 0.2m;
Console.WriteLine(a == 0.3);
Console.WriteLine(b == 0.3m);`} output={`False
True`} />
        <p>
          <code>decimal</code> — o'nlik kasrlarni aniq saqlaydigan tur, <code>m</code> qo'shimchasi bilan yoziladi. Buxgalteriya va moliya tizimlarida C# ning
          sezilarli qulayligi. U <code>double</code> dan sekinroq, lekin pulda aniqlik muhimroq.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Bitta .Wait() serverni qanday qotiradi?</h3>
        <p>
          Ikki manzil bir xil 100 ms kutadi. Birida <code>await Task.Delay(100)</code>, ikkinchisida <code>Task.Delay(100).Wait()</code>. Farq bitta so'z. Protsessor ikkala
          holatda ham deyarli bekor:
        </p>
        <LineChart
          title="Eng sekin so'rov qancha kutdi"
          source="O'z o'lchovimiz: .NET 10, 12 oqimli protsessor, har o'lchov yangi ochilgan serverda, hamma so'rov bir vaqtda, 3 marta o'lchov medianasi."
          unit="ms"
          xLabel="Bir vaqtdagi so'rovlar"
          x={[12, 100, 200, 400]}
          series={[
            { name: "await", values: [101, 117, 122, 156] },
            { name: ".Wait()", values: [102, 2309, 13796, 29818] },
          ]}
        />
        <p>
          Bu <strong>thread pool starvation</strong> (oqimlar ochligi). Pool boshida yadrolar soniga yaqin oqim bilan ishlaydi. Hammasi <code>Wait</code> da
          tursa, .NET yangi oqimni sekin-asta qo'shadi. Kutilayotgan ishning davomi uchun ham <strong>aynan shu pool'dan</strong> oqim kerak, shuning uchun navbat ustiga
          navbat yig'iladi. Eng yomoni — CPU grafigi "hammasi joyida" deb turadi.
        </p>
        <h3>Bir xil API narxi</h3>
        <BarChart
          title="Ikki so'rovdan keyingi xotira"
          source="O'z o'lchovimiz: bitta kompyuter, jarayon xotirasi (RSS), sozlamasiz. Framework'lar har xil, bu tillar poygasi emas."
          unit="MB"
          data={[
            { label: "Go, net/http", value: 8.6 },
            { label: "C#, Native AOT", value: 25 },
            { label: "C#, ASP.NET Core", value: 72 },
            { label: "Kotlin, Ktor", value: 138 },
            { label: "Java, Spring Boot", value: 205 },
          ]}
        />
        <p>
          Port ochilguncha oddiy C# servisga 0,12 s, AOT'ga 0,03 s ketdi. AOT fayli 10 MB, serverda .NET kerak emas. Kutib turgan 100 000 ta async ish{" "}
          28 MB oldi. 24 ta SHA-256 ishi 1, 6 va 12 oqimda 521, 109 va 82 ms.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: tushlikdagi qotish (namunaviy)">
          <p>
            Do'kon API'si odatda 50 ms da javob beradi. Har kuni soat 13:00 da birdan 10 soniyaga chiqadi, health check yiqiladi, orkestrator nusxalarni qayta
            yoqadi, sovuq nusxalar esa yukni undan ham yomon ko'taradi. CPU 15%, baza ham bo'sh.
          </p>
          <p>
            <strong>Sabab:</strong> bir yil oldin kimdir sinxron metod ichida <code>GetDiscountAsync().Result</code> yozgan. Kam yuklamada muammo yo'q, tushlikda esa
            oqimlar tugaydi. <strong>Topish:</strong> <code>dotnet-counters</code> dagi thread pool navbati o'sishi, so'ng <code>dotnet-stack</code> bilan oqimlar qayerda turgani.
          </p>
          <p>
            <strong>Yechim:</strong> zanjirni boshidan oxirigacha async qilish. <strong>Vaqtinchalik chora:</strong> <code>SetMinThreads</code> bilan pool'ni oldindan
            kattalashtirish. U vaqt beradi, xatoni tuzatmaydi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🏢", title: "Korporativ tizimlar", body: "ERP, hujjat aylanishi, Microsoft muhiti bilan ulangan ichki xizmatlar. SQL Server va Active Directory bilan tayyor integratsiya." },
            { icon: "💬", title: "Stack Overflow", body: "Dasturchilarga eng tanish .NET saytlaridan biri. Jamoasi arxitekturasi haqida ochiq yozib kelgan." },
            { icon: "🎮", title: "O'yin backend'i", body: "Unity o'yinlari C# da yoziladi, server ham C# bo'lsa, qoidalar va modellarni ulashish mumkin." },
            { icon: "💳", title: "Moliya hisob-kitobi", body: "decimal turi, kuchli tiplar va LINQ bilan o'qiladigan hisobot kodi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: AOT, struct va to'xtash">
        <Callout type="senior">
          <p>
            <strong>Native AOT bepul emas.</strong> Ish vaqtida kod yaratish yo'q, ishlatilmagan kod esa kesib tashlanadi. Shuning uchun reflection'ga tayangan
            kutubxonalar sinishi mumkin, JSON uchun pastdagi kabi oldindan yaratilgan kod kerak. Uzoq ishlaydigan servisda esa JIT real yuklamaga
            moslashib, tezroq bo'lib ketishi mumkin. AOT serverless, CLI va juda ko'p mayda nusxa uchun yaxshi.
          </p>
          <p>
            <strong>Qiymat turlari.</strong> <code>struct</code> odatda alohida obyekt bo'lib heap'ga tushmaydi, GC'ga ish kamayadi. <code>Span&lt;T&gt;</code> esa massiv
            bo'lagiga nusxa olmasdan qaraydi. Java'da bunday imkoniyatlar ancha cheklangan. Lekin katta struct har uzatilganda nusxalanadi: avval o'lchang.
          </p>
          <p>
            <strong>Muloyim to'xtash</strong> tayyor keladi: SIGTERM'da yangi so'rov olinmaydi, boshlangani kutiladi (sukut bo'yicha 30 s gacha). 1,5 soniyalik
            so'rov ustida sinadik: javob 200 bilan yetib keldi, jarayon 0 kodi bilan tugadi. Kubernetes'ning muddati ham sukut bo'yicha 30 s, shuning uchun o'zingiznikini undan kichikroq qo'ying.
          </p>
        </Callout>
        <CodeBlock
          lang="csharp"
          title="AOT uchun qo'shiladigan qism"
          code={`
            // csproj: <PublishAot>true</PublishAot>
            var builder = WebApplication.CreateSlimBuilder(args);
            builder.Services.ConfigureHttpJsonOptions(o =>
                o.SerializerOptions.TypeInfoResolverChain.Insert(0, ShopJson.Default));

            // JSON kodi yig'ish paytida yaratiladi: ish vaqtida reflection kerak emas
            [JsonSourceGenerationOptions(JsonSerializerDefaults.Web)]
            [JsonSerializable(typeof(Product))]
            [JsonSerializable(typeof(Error))]
            public partial class ShopJson : JsonSerializerContext;
          `}
        />
      </Section>

      <Section id="taqqoslash" title="Qachon C#, qachon emas?">
        <Compare
          head={["Vaziyat", "C# mosmi?", "Sababi"]}
          rows={[
            ["Biznes API, katta jamoa", "Ha", "Hammasi bitta joydan: framework, ORM, DI, test"],
            ["Microsoft muhitidagi kompaniya", "Ha", "Azure, SQL Server, kirish tizimi bilan tayyor ulanish"],
            ["Ko'p kutadigan servis", "Ha", "async butun kutubxonada bor"],
            ["Serverless, tez start", "Ha, AOT bilan", "0,03 s start, lekin kutubxonalarni tekshiring"],
            ["Kafka, Spark atrofidagi ma'lumot tizimi", "Odatda yo'q", "Bu dunyo JVM va Python'da"],
            ["Jamoa va bozorda C# mutaxassisi yo'q", "Ehtiyot bo'ling", "Avval mahalliy mehnat bozoriga qarang"],
          ]}
        />
        <h3>Java va C# yonma-yon</h3>
        <Compare
          head={["Mezon", "Java", "C#"]}
          rows={[
            ["Framework", "Tanlaysiz: Spring, Quarkus…", "Deyarli doim ASP.NET Core"],
            ["Kutish modeli", "Virtual thread, kod oddiy", "async/await, imzoda ko'rinadi"],
            ["Exception", "Checked va unchecked", "Faqat unchecked"],
            ["Null", "Optional, kelishuv", "string? va ogohlantirish"],
            ["Bazaga so'rov", "JPA, SQL yoki jOOQ", "LINQ, kompilyator tekshiradi"],
            ["Yetakchi", "Ko'p kompaniya, OpenJDK", "Asosan Microsoft, kodi ochiq"],
          ]}
        />
        <Callout type="tip" title="Rangli funksiyalar">
          <p>
            async "yuqumli": bitta metod async bo'lsa, uni chaqirgani ham async bo'ladi. Go va Java virtual thread'larida bunday bo'linish yo'q. Evaziga C#'da kutish
            joyi kodda aniq ko'rinadi. Ikkalasi ham ongli tanlov.
          </p>
        </Callout>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: async ustidan sinxron"
          goodLabel="Yaxshi: oxirigacha async"
          bad={<CodeBlock lang="csharp" code={`
            decimal Total(string id)
            {
                var p = store
                    .FindAsync(id, default)
                    .Result; // oqim band
                return p!.Price;
            }
          `} />}
          good={<CodeBlock lang="csharp" code={`
            async Task<decimal?> TotalAsync(
                string id, CancellationToken ct)
            {
                var p = await store
                    .FindAsync(id, ct);
                return p?.Price;
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: har so'rovga yangi client"
          goodLabel="Yaxshi: umumiy, muddati bor"
          bad={<CodeBlock lang="csharp" code={`
            using var http = new HttpClient();
            // ulanishlar qayta ishlatilmaydi,
            // yuklamada portlar tugaydi
            await http.GetAsync(url);
          `} />}
          good={<CodeBlock lang="csharp" code={`
            builder.Services
                .AddHttpClient<StockClient>(c =>
                {
                    c.BaseAddress = new(stockUrl);
                    c.Timeout =
                        TimeSpan.FromSeconds(2);
                });
          `} />}
        />
        <ul>
          <li><code>CancellationToken</code> ni har async metodda qabul qiling va pastga <strong>uzating</strong>. Pul yechish kabi yarim qolmasligi kerak bo'lgan qadamga esa bermang.</li>
          <li>Yangi loyihada <code>Nullable</code> yoqilgan, null ogohlantirishlari xato darajasida bo'lsin.</li>
          <li>Faqat o'qiladigan EF so'roviga <code>AsNoTracking()</code> qo'shing va kerakli ustunlarni <code>Select</code> bilan oling.</li>
          <li>Ma'lumot uchun <code>record</code>, pul uchun <code>decimal</code>.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="async void butun dasturni yiqitadi">
          <p><code>Task</code> qaytmasa, xatoni ushlaydigan joy yo'q. <code>try/catch</code> bor, lekin foydasiz:</p>
        </Callout>
        <CodeBlock lang="csharp" title="AsyncVoid.cs" highlight={[3, 12]} code={`try
{
    Send();
}
catch (Exception)
{
    Console.WriteLine("ushlandi"); // bu yerga hech qachon kelmaydi
}
await Task.Delay(500);
Console.WriteLine("dastur davom etyapti");

static async void Send()
{
    await Task.Delay(100);
    throw new InvalidOperationException("xat ketmadi");
}`} output={`Unhandled exception. System.InvalidOperationException: xat ketmadi`} />
        <p>
          Jarayon to'xtadi, "dastur davom etyapti" chiqmadi. <code>async Task</code> va <code>await Send()</code> qilganimizda xato odatdagidek "ushlandi". <code>async void</code> faqat
          UI hodisalari uchun qoldirilgan.
        </p>
        <Callout type="warning" title="LINQ yozilgan joyda emas, o'qilgan joyda bajariladi">
          <p>Bu <strong>deferred execution</strong> (kechiktirilgan bajarish). Pastdagi natijani o'qishdan oldin o'zingiz taxmin qiling:</p>
        </Callout>
        <CodeBlock lang="csharp" title="Lazy.cs" highlight={[3, 9, 11]} code={`var prices = new List<int> { 350_000, 120_000, 500_000 };

var cheap = prices.Where(p => // hali hech narsa bajarilmadi
{
    Console.WriteLine($"  tekshirildi: {p}");
    return p < 400_000;
});

prices.Add(90_000);
Console.WriteLine($"soni: {cheap.Count()}");
Console.WriteLine($"eng arzoni: {cheap.Min()}");`} output={`  tekshirildi: 350000
  tekshirildi: 120000
  tekshirildi: 500000
  tekshirildi: 90000
soni: 3
  tekshirildi: 350000
  tekshirildi: 120000
  tekshirildi: 500000
  tekshirildi: 90000
eng arzoni: 90000`} />
        <p>Filtr ikki marta ishladi va keyin qo'shilgan 90 000 ham kirib qoldi. Manba baza bo'lsa, bu <strong>ikkita SQL so'rov</strong> degani.</p>
        <Callout type="warning" title="Singleton ichida DbContext">
          <p>
            Singleton butun dastur davomida bitta, <code>DbContext</code> esa bitta so'rovga mo'ljallangan va bir vaqtda ikki oqimda ishlatilmaydi. Birini
            ikkinchisiga konstruktor orqali bersangiz, begona ma'lumot va parallel xatolar chiqadi. Development muhitida framework buni start paytida ushlaydi. Fon ishida har safar
            yangi scope oching.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "await paytida oqimga nima bo'ladi?", a: <p>Ish hali tugamagan bo'lsa, metod holati saqlanadi va oqim pool'ga qaytadi. Ish tugagach, davomi pool'dagi biror oqimda bajariladi, u boshqa oqim bo'lishi mumkin. Haqiqiy I/O kutilayotganda hech qanday oqim band bo'lmaydi.</p> },
            { q: ".Result va .Wait() nega xavfli?", a: <p>Oqimni band qiladi. Ko'p so'rovda thread pool tugaydi va davom etishi kerak bo'lgan ishlarga ham oqim yetmaydi. Eski ASP.NET va UI dasturlarda esa synchronization context sabab bitta chaqiruvning o'zi deadlock berishi mumkin.</p> },
            { q: "IEnumerable va IQueryable farqi?", a: <p>IEnumerable xotirada, C# delegatlari bilan ishlaydi. IQueryable ifodani daraxt ko'rinishida saqlaydi va provayder uni SQL'ga aylantiradi. IQueryable'ni erta IEnumerable'ga o'girsak, keyingi filtrlar bazada emas, dasturda bajariladi.</p> },
            { q: "Singleton, Scoped va Transient?", a: <p>Singleton — butun dasturga bitta, Scoped — har so'rovga bitta, Transient — har so'ralganda yangi. Uzoq yashaydigan obyekt qisqa yashaydiganini ushlab qolmasligi kerak, masalan Singleton ichida Scoped DbContext.</p> },
            { q: "class, struct va record farqi?", a: <p>class — havola turi, struct — qiymat turi: uzatilganda nusxalanadi. record — qiymat bo'yicha tenglik va with bilan nusxa olish tayyor berilgan tur, sukut bo'yicha class. Kichik, o'zgarmas va ko'p yaratiladigan qiymatga struct, DTO'ga record olaman.</p> },
            { q: "Native AOT'ni qachon tanlaysiz?", a: <p>Start vaqti yoki xotira muhim bo'lsa: serverless, CLI, ko'p mayda nusxa. Kutubxonalar reflection'siz ishlashini tekshiraman. Uzoq ishlaydigan og'ir servisda JIT bilan solishtirib o'lchab, keyin qaror qilaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "CPU 15%, so'rovlar esa 10 soniya kutyapti. Birinchi gumon?", options: ["Algoritm sekin", "Oqimlar .Result yoki .Wait() da band", "Xotira yetmayapti"], answer: 1, explain: "Hisob ko'p bo'lsa, CPU yuqori bo'lardi. Bu yerda oqimlar kutib turibdi." },
            { q: "db.Products.ToList().Where(…).Take(20) — bazadan nechta qator keladi?", options: ["20", "Filtrdan o'tganlari", "Hammasi"], answer: 2, explain: "ToList birinchi turibdi, SQL shu yerda tugadi. O'lchovda 50 000 qator keldi." },
            { q: "var x = list.Where(…); — shu qatorda filtr necha marta ishlaydi?", options: ["Bir marta", "Hali ishlamaydi", "Har element uchun ikki marta"], answer: 1, explain: "U natija o'qilganda bajariladi va har o'qishda qaytadan." },
            { q: "Client ulanishni uzdi, handler tokenni bazaga uzatmagan. Nima bo'ladi?", options: ["So'rov oxirigacha ishlaydi", "Framework bazadagi so'rovni o'zi to'xtatadi", "Server to'xtaydi"], answer: 0, explain: "Token — kelishuv. Uni hech kim tekshirmasa, ish davom etaveradi." },
            { q: "Fon ishini async void qilib yozdingiz va u xato otdi. Natija?", options: ["Xato logga yozilib, dastur davom etadi", "Chaqirgan joydagi catch ushlaydi", "Jarayon to'xtaydi"], answer: 2, explain: "Sinovda aynan shunday bo'ldi. Task qaytaring va uni kuting." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Bir marta hisoblansin"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="csharp" title="LazyOk.cs" highlight={[7]} code={`var prices = new List<int> { 350_000, 120_000, 500_000 };

var cheap = prices.Where(p =>
{
    Console.WriteLine($"  tekshirildi: {p}");
    return p < 400_000;
}).ToList(); // shu yerda bir marta bajariladi

prices.Add(90_000);
Console.WriteLine($"soni: {cheap.Count()}");
Console.WriteLine($"eng arzoni: {cheap.Min()}");`} output={`  tekshirildi: 350000
  tekshirildi: 120000
  tekshirildi: 500000
soni: 2
eng arzoni: 120000`} />
              <p>
                <code>ToList()</code> natijani o'sha paytdagi holatda muzlatdi. Vizdagi misol bilan zid emas: baza so'rovida u <strong>oxirida</strong>, hamma filtrdan keyin
                turadi.
              </p>
            </>
          }
        >
          <p>Yuqoridagi <code>Lazy.cs</code> da filtr faqat bir marta ishlasin va keyin qo'shilgan 90 000 natijaga kirmasin. Bitta chaqiruv yetadi.</p>
        </Exercise>
        <Exercise
          title="2. Katta ro'yxatni oqim qilib berish"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="csharp" title="Export.cs" highlight={[10, 19, 24]} code={`using System.Runtime.CompilerServices;

using var cts = new CancellationTokenSource();
var written = 0;
try
{
    await foreach (var line in Csv(Orders(cts.Token)))
    {
        if (written < 3) Console.WriteLine(line);
        if (++written == 5) cts.Cancel(); // client ulanishni uzdi
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine($"to'xtadi, yozildi: {written}");
}

// Baza o'rnida: qatorlar bittadan keladi, hammasi xotiraga yig'ilmaydi.
static async IAsyncEnumerable<Order> Orders([EnumeratorCancellation] CancellationToken ct = default)
{
    for (var i = 1; i <= 1_000_000; i++)
    {
        await Task.Delay(1, ct);
        yield return new Order(i, 1_000m * i);
    }
}

static async IAsyncEnumerable<string> Csv(IAsyncEnumerable<Order> orders)
{
    yield return "id;summa";
    await foreach (var o in orders) yield return $"{o.Id};{o.Total}";
}

record Order(int Id, decimal Total);`} output={`id;summa
1;1000
2;2000
to'xtadi, yozildi: 5`} />
              <p>
                <code>yield return</code> qatorni tayyor bo'lishi bilan beradi va keyingisi so'ralguncha to'xtaydi. Xotirada doim bitta buyurtma turadi. Client ketishi bilan
                qolgan 999 996 tasi o'qilmadi.
              </p>
            </>
          }
        >
          <p>
            1 000 000 ta buyurtmani CSV qilib bering, lekin hammasini xotiraga yig'mang. Beshinchi qatordan keyin client ketdi deb hisoblang: o'qish darrov to'xtasin.
            Ishora: <code>IAsyncEnumerable</code>.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Zamonaviy .NET ochiq kodli va Linux'da ishlaydi, framework til bilan birga keladi.",
            "await oqimni bo'shatadi, .Result va .Wait() band qiladi: kam yuklamada sezilmaydi, ko'pida serverni qotiradi.",
            "CancellationToken faqat pastgacha uzatilsa ishlaydi.",
            "LINQ'da ToList() — chegara: filtr, saralash va cheklov undan oldin tursin.",
            "LINQ o'qilganda bajariladi va har o'qishda qaytadan.",
            "async void yozmang, pul uchun decimal ishlating, null ogohlantirishini xatoga aylantiring.",
            "Native AOT start va xotirani kamaytiradi, evaziga kutubxona tanlovini cheklaydi.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-13">1.13 Python</Link>.</p>
      </Section>
    </>
  );
}
