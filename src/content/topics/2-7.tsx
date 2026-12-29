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
import { Lookup } from "@/components/viz/2-7-lookup";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.7",
  summary: "Meros: bola klass otasidan nimani oladi, metod qanday qidiriladi, super va override. Mo'rt asos klass, o'rniga qo'yish qoidasi (LSP) va nega Go'dagi embedding meros emas.",
  level: "o'rta",
  minutes: 40,
  prerequisites: ["2-2", "2-6"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konda oddiy buyurtma bor: raqami, summasi, cheki. Endi yetkazib beriladigan buyurtma kerak. U <strong>deyarli o'sha</strong>, faqat summasiga kuryer haqi qo'shiladi. Klassni
          ko'chirib, bitta qatorini o'zgartirsangiz, bir oydan keyin chek formati o'zgaradi va nusxalardan biri esdan chiqadi.
        </p>
        <p>
          <strong>Meros</strong> (inheritance) farqnigina yozishga imkon beradi: "<code>DeliveryOrder</code> — bu <code>Order</code>, faqat <code>total</code> boshqacha". Qolgani otasidan
          keladi.
        </p>
        <Callout type="info">
          <p>
            Meros — OOP'ning eng mashhur va eng ko'p noto'g'ri ishlatiladigan qismi. Bu darsda u qanday ishlashi va qayerda sinishini ko'ramiz. O'rniga nima ishlatish masalasi alohida darsda:{" "}
            <Link href="/learn/2-10">2.10 Kompozitsiya va meros</Link>.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: kompaniya nizomi">
        <Callout type="analogy">
          <p>
            Kompaniyaning umumiy nizomi bor: ish vaqti, ta'til, kiyim. Omborning o'z ilovasi faqat <strong>farqni</strong> yozadi: "ish 7:00 da boshlanadi". Omborchi savol bersa, avval ilovaga
            qaraydi, u yerda yo'q bo'lsa, umumiy nizomga.
          </p>
          <p>
            Umumiy nizom — <strong>ota klass</strong>, ilova — <strong>bola klass</strong>, "7:00" — <strong>override</strong> (ustidan yozish). Xavfi ham shu yerda: bosh ofis nizomni
            o'zgartirsa, ombordagi tartib ham o'zgaradi, garchi ilovaga hech kim tegmagan bo'lsa ham.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Nima meros bo'ladi?</h3>
        <ul>
          <li><strong>Maydonlar:</strong> bola obyekt ichida otasining hamma maydoni ham bor, <code>private</code> lari ham. Faqat bolaning kodi ularni ko'rmaydi.</li>
          <li><strong>Metodlar:</strong> nusxalanmaydi, topilmasa otadan qidiriladi.</li>
          <li><strong>Tur:</strong> <code>DeliveryOrder</code> ni <code>Order</code> kutilgan joyga berish mumkin. Eng muhim va eng xavfli qismi shu.</li>
          <li><strong>Konstruktor:</strong> avval ota qismi quriladi (<code>super(…)</code>), keyin bolaniki.</li>
        </ul>
        <h3>2. Override va super</h3>
        <p>
          <strong>Override</strong> — otaning metodini o'z variantiga almashtirish. <code>super.total()</code> esa otaning variantini chaqiradi: ko'pincha javobni butunlay almashtirmay, unga
          qo'shimcha qilish kerak bo'ladi.
        </p>
        <h3>3. this doim boshidan qidiradi</h3>
        <p>
          Ota metodi ichida <code>this.total()</code> yozilgan bo'lsa, u <strong>obyektning haqiqiy klassidan</strong> qidiriladi. Ya'ni ota kodi bolaning metodini chaqirishi mumkin, garchi u
          yozilganda bola hali yo'q edi. Merosning kuchi ham, tuzoqlari ham shundan chiqadi.
        </p>
        <h3>4. "Bu — o'sha" sinovi</h3>
        <p>
          Meros "kodi o'xshash" degani emas, <strong>"X — bu Y"</strong> (is-a) degani. Yetkazib beriladigan buyurtma — bu buyurtma. Savat esa ro'yxat <em>emas</em>, uning <em>ichida</em> ro'yxat
          bor (has-a).
        </p>
      </Section>

      <Section id="vizual" title="Metod qayerdan topiladi?">
        <p>
          Uch qavatli zanjir. Obyekt turini va metodni tanlab, qidiruvni qadamma-qadam kuzating. Ayniqsa <code>receipt()</code> ichidagi <code>this.total()</code> da nima bo'lishiga qarang:
        </p>
        <Lookup />
        <FlowDiagram
          title="Xatolar oilasi: bitta catch hammasiga yetadi"
          height={300}
          interval={2600}
          nodes={[
            { id: "h", label: "Handler", icon: "🧾", x: 12, y: 24 },
            { id: "b", label: "Kod xatosi", icon: "🐞", x: 12, y: 80 },
            { id: "c", label: "AppError mi?", icon: "🧬", x: 48, y: 52 },
            { id: "k", label: "409 + sababi", icon: "💬", x: 86, y: 24 },
            { id: "u", label: "500 + log", icon: "🚨", x: 86, y: 80 },
          ]}
          steps={[
            { from: "h", to: "c", label: "OutOfStock", note: "Tovar yetmadi. OutOfStock — AppError'ning bolasi." },
            { from: "c", to: "k", label: "ha", note: "Mijozga tushunarli javob: status va kod xatoning o'zida yozilgan." },
            { from: "b", to: "c", label: "TypeError", note: "Bu bizning xatomiz. U AppError oilasidan emas." },
            { from: "c", to: "u", label: "yo'q", note: "Tafsilot log'ga, mijozga faqat \"internal\". Ichki xabar tashqariga chiqmaydi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Farqnigina yozamiz</h3>
        <CodeTabs
          tabs={[
            { label: "TypeScript", content: <CodeBlock lang="ts" title="order.ts" highlight={[15, 19, 23, 28]} code={`class Order {
  readonly id: number;
  protected readonly items: number; // tovarlar summasi

  constructor(id: number, items: number) {
    this.id = id;
    this.items = items;
  }

  total(): number {
    return this.items;
  }

  receipt(): string {
    return \`#\${this.id}: \${this.total()} so'm\`; // qaysi total()?
  }
}

class DeliveryOrder extends Order {
  readonly #fee: number;

  constructor(id: number, items: number, fee: number) {
    super(id, items); // avval ota qismi quriladi
    this.#fee = fee;
  }

  override total(): number {
    return super.total() + this.#fee; // otaning javobiga qo'shamiz
  }
}

const orders: Order[] = [new Order(7, 420_000), new DeliveryOrder(8, 420_000, 25_000)];
for (const o of orders) console.log(o.receipt());
console.log(orders[1] instanceof Order);`} output={`#7: 420000 so'm
#8: 445000 so'm
true`} /> },
            { label: "Java", content: <CodeBlock lang="java" title="Main.java" highlight={[22, 25, 29, 33]} code={`import java.util.List;

public class Main {
    public static void main(String[] args) {
        var orders = List.of(new Order(7, 420_000), new DeliveryOrder(8, 420_000, 25_000));
        for (Order o : orders) System.out.println(o.receipt());
    }
}

class Order {
    private final long id;
    private final int items;

    Order(long id, int items) {
        this.id = id;
        this.items = items;
    }

    int total() { return items; }

    // final: bola klass buni o'zgartira olmaydi
    final String receipt() { return "#" + id + ": " + total() + " so'm"; }
}

class DeliveryOrder extends Order {
    private final int fee;

    DeliveryOrder(long id, int items, int fee) {
        super(id, items);
        this.fee = fee;
    }

    @Override // nomida xato bo'lsa, kompilyator aytadi
    int total() { return super.total() + fee; }
}`} output={`#7: 420000 so'm
#8: 445000 so'm`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="order.py" highlight={[10, 13, 15, 19]} code={`class Order:
    def __init__(self, id: int, items: int) -> None:
        self.id = id
        self.items = items

    def total(self) -> int:
        return self.items

    def receipt(self) -> str:
        return f"#{self.id}: {self.total()} so'm"


class DeliveryOrder(Order):
    def __init__(self, id: int, items: int, fee: int) -> None:
        super().__init__(id, items)
        self.fee = fee

    def total(self) -> int:
        return super().total() + self.fee


for o in [Order(7, 420_000), DeliveryOrder(8, 420_000, 25_000)]:
    print(o.receipt())`} output={`#7: 420000 so'm
#8: 445000 so'm`} /> },
          ]}
        />
        <p>
          <code>receipt</code> bir marta, <code>Order</code> da yozilgan. Lekin u yetkazish narxini ham to'g'ri ko'rsatdi, chunki <code>this.total()</code> obyektning o'z klassidan qidirildi.
        </p>

        <h3>2. Go'da bu ishlamaydi</h3>
        <p>
          Go'da meros yo'q, <strong>embedding</strong> bor: bir struct ikkinchisining ichiga nomsiz qo'yiladi. Ko'rinishi merosga juda o'xshaydi, xulqi esa boshqacha:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[11, 14, 23]} code={`package main

import "fmt"

type Order struct {
	ID    int64
	Items int
}

func (o Order) Total() int      { return o.Items }
func (o Order) Receipt() string { return fmt.Sprintf("#%d: %d so'm", o.ID, o.Total()) }

type DeliveryOrder struct {
	Order // embedding: maydon va metodlar yuqoriga "ko'tariladi"
	Fee   int
}

func (d DeliveryOrder) Total() int { return d.Order.Total() + d.Fee }

func main() {
	d := DeliveryOrder{Order{8, 420_000}, 25_000}
	fmt.Println(d.ID, d.Total()) // d.Order.ID deb yozish shart emas
	fmt.Println(d.Receipt())     // yetkazish narxi qani?
}`} output={`8 445000
#8: 420000 so'm`} />
        <p>
          Chekda 25 000 yo'qoldi, xato esa chiqmadi. <code>Receipt</code> metodi <code>Order</code> ga tegishli va u ichida faqat <code>Order</code> ni ko'radi: tashqarisida{" "}
          <code>DeliveryOrder</code> borligini bilmaydi. Bu meros emas, <strong>qisqa yozuv</strong>: <code>d.Receipt()</code> aslida <code>d.Order.Receipt()</code>. Tur ham mos emas:
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[10, 13]} code={`package main

type Order struct{ ID int64 }

type DeliveryOrder struct {
	Order
	Fee int
}

func archive(o Order) {}

func main() {
	archive(DeliveryOrder{Order{8}, 25_000})
}`} output={`# shop/subst
subst/main.go:13:10: cannot use DeliveryOrder{…} (value of struct type DeliveryOrder) as Order value in argument to archive`} />
        <p>
          Go'da umumiy xulq uchun <Link href="/learn/2-8">interface</Link>, umumiy kod uchun oddiy funksiya yoki maydon ishlatiladi.
        </p>

        <h3>3. O'rniga qo'yib bo'lmaydigan bola</h3>
        <p>Elektron sovg'a kartasi ham buyurtma: raqami, to'lovi bor. Faqat uni jo'natib bo'lmaydi. Kechki jo'natish vazifasi:</p>
        <CodeBlock lang="ts" title="ship.ts" highlight={[7, 8, 13]} code={`class Order {
  readonly id: number;
  constructor(id: number) { this.id = id; }
  ship(): string { return \`#\${this.id} kuryerga berildi\`; }
}

class GiftCardOrder extends Order { // elektron sovg'a kartasi
  override ship(): string { throw new Error("jo'natib bo'lmaydi"); }
}

const today: Order[] = [new Order(7), new GiftCardOrder(8), new Order(9)];
try {
  for (const o of today) console.log(o.ship());
} catch (e) {
  console.log("to'xtadi:", (e as Error).message); // 9-buyurtma qolib ketdi
}`} output={`#7 kuryerga berildi
to'xtadi: jo'natib bo'lmaydi`} />
        <p>
          9-buyurtma egasi tovarini olmadi. Sikl <code>Order</code> bilan ishlaydi va <code>ship()</code> ishlashiga ishongan. Bola esa <strong>otaning va'dasini buzdi</strong>. Bu qoida{" "}
          <strong>LSP</strong> (Liskov substitution principle) deyiladi: ota ishlagan joyda bola ham ishlasin, chaqiruvchi farqini sezmasin. Yechimi — 1-mashqda.
        </p>

        <h3>4. Real loyiha: xatolar oilasi</h3>
        <p>
          Backend'da meros eng o'rinli joylardan biri. Ota — "mijozga aytsa bo'ladigan xato", bolalar — aniq turlari:
        </p>
        <CodeBlock lang="ts" title="errors.ts" highlight={[6, 16, 39, 42]} code={`import { createServer } from "node:http";
import { once } from "node:events";
import type { AddressInfo } from "node:net";

// Mijozga ko'rsatsa bo'ladigan xatolarning umumiy otasi
class AppError extends Error {
  readonly status: number = 400;
  readonly code: string = "bad_request";
}

class NotFound extends AppError {
  override readonly status = 404;
  override readonly code = "not_found";
}

class OutOfStock extends AppError {
  override readonly status = 409;
  override readonly code = "out_of_stock";
  readonly left: number;

  constructor(name: string, left: number) {
    super(\`\${name}: omborda \${left} ta qoldi\`);
    this.left = left;
  }
}

function placeOrder(path: string): string {
  if (path === "/kb-1") throw new OutOfStock("Klaviatura", 1);
  if (path === "/kb-9") throw new NotFound("bunday mahsulot yo'q");
  if (path === "/bug") return (undefined as any).name; // bizning xatomiz
  return "qabul qilindi";
}

const server = createServer((req, res) => {
  try {
    res.end(placeOrder(req.url ?? ""));
  } catch (e) {
    // Yangi AppError qo'shilsa, bu yer o'zgarmaydi
    const known = e instanceof AppError;
    if (!known) console.log("LOG:", (e as Error).message);
    res.writeHead(known ? e.status : 500, { "content-type": "application/json" });
    res.end(JSON.stringify(known ? { code: e.code, message: e.message } : { code: "internal" }));
  }
});

server.listen(0, "127.0.0.1");
await once(server, "listening");
const { port } = server.address() as AddressInfo;
for (const path of ["/ms-2", "/kb-1", "/kb-9", "/bug"]) {
  const res = await fetch(\`http://127.0.0.1:\${port}\${path}\`);
  console.log(res.status, await res.text());
}
server.close();`} output={`200 qabul qilindi
409 {"code":"out_of_stock","message":"Klaviatura: omborda 1 ta qoldi"}
404 {"code":"not_found","message":"bunday mahsulot yo'q"}
LOG: Cannot read properties of undefined (reading 'name')
500 {"code":"internal"}`} />
        <p>
          Nega bu yaxshi meros? "OutOfStock — bu AppError" gapi rost, daraxt <strong>ikki qavat</strong>, otada murakkab mantiq yo'q va bolalar uni buzmaydi. Til ham shuni kutadi:{" "}
          <code>catch</code> va <code>except</code> xatoni aynan klass oilasi bo'yicha ushlaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Chuqur daraxt sekinmi?</h3>
        <p>
          Metod eng tepadagi klassda, obyekt esa 0–10 qavat pastda. Ikki holat: bolalar metodni shunchaki meros oladi yoki har qavat uni override qilib, <code>super()</code> ni chaqiradi:
        </p>
        <LineChart
          title="Bitta chaqiruv vaqti, Python 3.14"
          source="O'z o'lchovimiz: Python 3.14.4, i5-12400, 300 000 chaqiruv, 7 marta medianasi."
          unit="ns"
          xLabel="Ota va bola orasidagi qavatlar"
          x={[0, 1, 2, 5, 10]}
          series={[
            { name: "Shunchaki meros", values: [15.6, 15.6, 15.7, 15.6, 15.8] },
            { name: "Har qavatda super()", values: [15.7, 42.9, 78.9, 178.4, 374] },
          ]}
        />
        <Compare
          head={["Node 24, bitta chaqiruv", "0 qavat", "2 qavat", "10 qavat"]}
          rows={[
            ["Shunchaki meros", "1,1 ns", "1,1 ns", "1,1 ns"],
            ["Har qavatda super()", "1,1 ns", "8,1 ns", "109 ns"],
          ]}
        />
        <p>
          Chuqurlikning o'zi tekin: til topilgan metodni <strong>eslab qoladi</strong>. <code>super</code> zanjiri esa har qavat uchun alohida chaqiruv. Baribir bu nanosekundlar. Chuqur
          daraxtning haqiqiy narxi — bitta metodni tushunish uchun <strong>o'nta fayl ochish</strong>.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: tegilmagan faylda paydo bo'lgan xato (namunaviy)">
          <p>
            Loyihada 30 ta repozitoriy <code>BaseRepo</code> dan meros olgan. O'chirishni yumshoq qilishdi: qator o'chmaydi, <code>deleted_at</code> belgilanadi.{" "}
            <code>BaseRepo.find()</code> ga bitta shart qo'shildi va u 30 joyda birdan ishladi. Merosning eng yaxshi kuni.
          </p>
          <p>
            Bir oydan keyin audit hisobotida buyurtmalar yetishmadi. <code>AuditRepo</code> ham <code>BaseRepo</code> bolasi edi, unga esa <strong>o'chirilganlar ham</strong> kerak. Review'da
            buni hech kim ko'rmadi, chunki <code>AuditRepo</code> fayli o'zgarmagan edi.
          </p>
          <p>
            <strong>Yechim:</strong> <code>AuditRepo</code> merosdan chiqarildi va o'z so'rovini yozdi, chunki u "oddiy repozitoriy" emas ekan. <code>BaseRepo</code> metodlari override'dan
            yopildi, xulqi o'zgarsa hamma bolalar uchun yuradigan umumiy test qo'shildi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🚨", title: "Xato klasslari", body: "Exception, Error oilasi: catch tur bo'yicha ishlaydi." },
            { icon: "🏗️", title: "Framework klasslari", body: "Django View, Rails ApplicationRecord, Laravel Model: framework shuni kutadi." },
            { icon: "📋", title: "Shablon metod", body: "Tartib otada, bitta-ikkita qadam bolada (2-mashq)." },
            { icon: "🧪", title: "Umumiy testlar", body: "Bir interface'ning hamma varianti bitta test to'plamidan o'tadi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: eng mahkam bog'lanish">
        <Callout type="senior" title="Meros inkapsulyatsiyani teshadi">
          <p>
            Bola otaning faqat natijasiga emas, <strong>ichki chaqiruvlariga</strong> ham bog'lanib qoladi: qaysi metod qaysinisini chaqirishiga. Bu hech qayerda yozilmagan. Pastdagi "mo'rt
            asos klass" xatosi shundan. <code>protected</code> maydon ham aslida ochiq API: uni istalgan bola ishlatadi.
          </p>
        </Callout>
        <Callout type="senior" title="Merosga mo'ljallang yoki yoping">
          <p>
            Java'da metodlar sukut bo'yicha override qilinadi, <code>final</code> bilan yopiladi. Kotlin va C# teskarisini tanlagan: Kotlin'da klass yopiq, uni <code>open</code> bilan ochasiz,
            C#'da metodga <code>virtual</code> kerak. Yaxshi odat: override uchun mo'ljallangan metodlarni sanab bering, qolganini yoping.
          </p>
        </Callout>
        <Callout type="senior" title="Tarixdagi mashhur xato">
          <p>
            Java'da <code>Stack</code> klassi <code>Vector</code> dan meros olgan. Stek faqat tepasidan ishlashi kerak, lekin <code>Vector</code> ning <code>add(0, x)</code> metodi ham meros
            bo'lgan va o'rtasiga yozsa bo'ladi. Buni endi tuzatib bo'lmaydi: eski kod sinadi. Hujjatning o'zi <code>Deque</code> ni tavsiya qiladi.
          </p>
        </Callout>
        <Callout type="senior" title="Bir nechta ota: MRO">
          <p>Python'da klassning ikki otasi bo'lishi mumkin. Sovg'a o'rami ham, yetkazish ham bor buyurtma:</p>
        </Callout>
        <CodeBlock lang="python" title="mro.py" highlight={[6, 11, 16, 21]} code={`class Order:
    def total(self) -> int:
        return 420_000


class Delivery(Order):
    def total(self) -> int:
        return super().total() + 25_000


class GiftWrap(Order):
    def total(self) -> int:
        return super().total() + 10_000


class GiftDelivery(Delivery, GiftWrap):
    pass


print(GiftDelivery().total())
print(" -> ".join(c.__name__ for c in GiftDelivery.__mro__))`} output={`455000
GiftDelivery -> Delivery -> GiftWrap -> Order -> object`} />
        <p>
          <strong>MRO</strong> (method resolution order) — qidiruv tartibi, bitta qatorga yoyilgan daraxt. Diqqat qiling: <code>Delivery</code> ichidagi <code>super()</code> bu yerda{" "}
          <code>Order</code> ni emas, <code>GiftWrap</code> ni chaqirdi. Ya'ni <code>super</code> "ota" emas, <strong>"navbatdagi"</strong> degani. Shu tufayli ikkala qo'shimcha ham hisoblandi,
          asosiy summa esa bir marta.
        </p>
      </Section>

      <Section id="taqqoslash" title="Tillarda meros">
        <Compare
          head={["Til", "Nechta ota", "Umumiy kodni ulashning boshqa yo'li"]}
          rows={[
            ["Java, C#, Kotlin", "Bitta klass", "Interface'dagi tayyor (default) metodlar"],
            ["TypeScript, JavaScript", "Bitta klass", "Mixin: klass qaytaradigan funksiya"],
            ["PHP", "Bitta klass", "trait"],
            ["Ruby", "Bitta klass", "module (include)"],
            ["Python, C++", "Bir nechta", "Mixin klasslar"],
            ["Go", "Meros yo'q", "Embedding, funksiya"],
            ["Rust", "Meros yo'q", "trait'dagi tayyor metodlar"],
          ]}
        />
        <Compare
          head={["Vaziyat", "Meros kerakmi?"]}
          rows={[
            ["Framework klassidan boshlash shart", "Ha, lekin mantiqni o'z klassingizda saqlang"],
            ["\"X — bu Y\" rost va ota barqaror", "Ha, bir-ikki qavat"],
            ["Faqat kodni qayta ishlatmoqchiman", "Yo'q, funksiya yoki maydon"],
            ["Bola ba'zi metodlarni o'chirib qo'yadi", "Yo'q, bu \"o'sha\" emas ekan"],
            ["Ikki mustaqil belgi: tur va yetkazish usuli", "Yo'q, klasslar soni ko'payib ketadi (2.10)"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: kod uchun meros"
          goodLabel="Yaxshi: ichida saqlash"
          bad={<CodeBlock lang="ts" code={`
            class Cart extends Array<Item> {}

            const cart = new Cart();
            cart.length = 0; // savat bo'shadi
            cart.reverse();  // bu ham "API"
          `} />}
          good={<CodeBlock lang="ts" code={`
            class Cart {
              #items: Item[] = [];
              add(item: Item) { /* qoida */ }
            }
          `} />}
        />
        <DoDont
          badLabel="Yomon: tur bo'yicha if"
          goodLabel="Yaxshi: farq bolaning o'zida"
          bad={<CodeBlock lang="ts" code={`
            // Order ichida bolalar sanaladi
            total() {
              if (this instanceof DeliveryOrder)
                return this.items + this.fee;
              return this.items;
            }
          `} />}
          good={<CodeBlock lang="ts" code={`
            // ota bolalarini bilmaydi
            class DeliveryOrder extends Order {
              override total() {
                return super.total() + this.fee;
              }
            }
          `} />}
        />
        <ul>
          <li>Ikki qavatdan oshsa, to'xtab o'ylang.</li>
          <li><code>override</code> (TypeScript, Kotlin, C#) yoki <code>@Override</code> (Java) doim yozing. TypeScript'da <code>noImplicitOverride</code> uni majburiy qiladi.</li>
          <li>Otaning testlarini har bola uchun ham ishga tushiring.</li>
          <li>Bolani tekshirmang (<code>instanceof</code>), undan so'rang: metod chaqiring. Istisno — <code>catch</code>.</li>
          <li>Avval ikki klass yozing, umumiy qismi aniq ko'ringach otani ajrating. Teskarisi kamdan-kam to'g'ri chiqadi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Mo'rt asos klass">
          <p>
            Bola klass qo'shilgan tovarlarni sanaydi. Ota muallifi <code>addAll</code> ni chiroyliroq qilib yozdi. Uning xulqi o'zgarmadi, testlari yashil, bola esa buzildi:
          </p>
        </Callout>
        <CodeBlock lang="js" title="cart.mjs" highlight={[4, 10, 17]} code={`class CartV1 {
  items = [];
  add(item) { this.items.push(item); }
  addAll(list) { this.items.push(...list); }
}

class CartV2 {
  items = [];
  add(item) { this.items.push(item); }
  addAll(list) { for (const it of list) this.add(it); } // "toza" refactoring
}

// Bola klass: nechta tovar qo'shilganini sanaydi
const counting = (Base) => class extends Base {
  count = 0;
  add(item) { this.count++; super.add(item); }
  addAll(list) { this.count += list.length; super.addAll(list); }
};

for (const Base of [CartV1, CartV2]) {
  const cart = new (counting(Base))();
  cart.addAll(["Klaviatura", "Gilamcha", "Sichqoncha"]);
  console.log(Base.name, "tovarlar:", cart.items.length, "sanoq:", cart.count);
}`} output={`CartV1 tovarlar: 3 sanoq: 3
CartV2 tovarlar: 3 sanoq: 6`} />
        <p>
          Yangi <code>addAll</code> ichida <code>this.add</code> bor, <code>this</code> esa bola. Har tovar ikki marta sanaldi. Kim aybdor? Hech kim: bu bog'liqlik hech qayerda yozilmagan
          edi. (Bu yerda <code>counting</code> — mixin: klass olib, undan meros olgan klass qaytaradi.)
        </p>
        <Callout type="danger" title="Konstruktorda override qilingan metodni chaqirish">
          <p>Ota konstruktori ishlayotganda bola hali qurilmagan:</p>
        </Callout>
        <CodeBlock lang="js" title="order.mjs" highlight={[3, 9]} code={`class Order {
  constructor() {
    this.title = this.describe(); // bola klass metodi chaqiriladi
  }
  describe() { return "buyurtma"; }
}

class DeliveryOrder extends Order {
  city = "Toshkent"; // super() tugagandan keyin yoziladi
  describe() { return \`yetkazish: \${this.city}\`; }
}

const o = new DeliveryOrder();
console.log(o.title);
console.log(o.describe());`} output={`yetkazish: undefined
yetkazish: Toshkent`} />
        <p>
          Java'da ham shunday, u yerda <code>null</code> yoki <code>0</code> chiqadi. Yechim: konstruktorda faqat maydonlarni to'ldiring, qolganini alohida metod yoki getter qilsin.
        </p>
        <Callout type="warning" title="super() esdan chiqdi">
          <p>Python buni majburlamaydi, xato ancha keyin, boshqa joyda chiqadi:</p>
        </Callout>
        <CodeBlock lang="python" title="gift.py" highlight={[3, 8]} code={`class Order:
    def __init__(self):
        self.refunds = []


class GiftOrder(Order):
    def __init__(self, note):
        self.note = note  # super().__init__() esdan chiqdi


o = GiftOrder("Tug'ilgan kun bilan")
print(o.note)
try:
    o.refunds.append(60_000)
except AttributeError as e:
    print(e)`} output={`Tug'ilgan kun bilan
'GiftOrder' object has no attribute 'refunds'`} />
        <Callout type="warning" title="Utils otasi">
          <p>
            <code>BaseService</code> ichida log, sana, matn va HTTP yordamchilari yig'ilib qolgan, chunki "hamma undan meros oladi". Endi har bir servis hammasiga bog'liq.{" "}
            <strong>Yechim:</strong> yordamchilar — oddiy funksiyalar, log va client esa konstruktor orqali keladi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Meros nima va u nima beradi?", a: <p>Klass boshqasining maydon va metodlarini oladi va uning turi sifatida ishlatiladi. Faqat farqni yozish kifoya. Narxi — eng mahkam bog'lanish: ota o'zgarsa, hamma bolalar o'zgaradi, shuning uchun uni faqat haqiqiy "bu — o'sha" munosabatida ishlataman.</p> },
            { q: "LSP'ni misol bilan tushuntiring.", a: <p>Ota ishlatilgan joyga bola qo'yilsa, dastur to'g'ri ishlashda davom etishi kerak. Order'da ship() bor, GiftCardOrder esa unda xato tashlasa, buyurtmalarni aylanib chiqadigan kod sinadi. Bola ortiqcha talab qo'ymasligi va va'dani kamaytirmasligi kerak.</p> },
            { q: "Mo'rt asos klass muammosi nima?", a: <p>Otaning ichki o'zgarishi, tashqi xulqi bir xil qolsa ham, bolani buzadi. Masalan addAll endi add'ni chaqiradi va uni override qilgan bola ikki marta sanaydi. Himoya: override nuqtalarini cheklash, qolganini final qilish yoki meros o'rniga obyektni ichkarida saqlash.</p> },
            { q: "Overload va override farqi?", a: <p>Override — bola otaning shu imzoli metodini almashtiradi, tanlov ish vaqtida obyekt turiga qarab bo'ladi. Overload — bir nomli, parametrlari har xil metodlar, tanlov kompilyatsiyada argument turlariga qarab bo'ladi.</p> },
            { q: "Go'da meros bormi?", a: <p>Yo'q. Embedding maydon va metodlarni tashqi struct'ga ko'taradi, lekin ichki turning metodi tashqi turni bilmaydi, ya'ni override yo'q, va tashqi tur ichkisining o'rniga o'tmaydi. O'rniga qo'yish uchun interface ishlatiladi.</p> },
            { q: "Diamond muammosi nima?", a: <p>Klass ikki otadan, ular esa bitta bobodan meros olsa, bobo metodi qaysi yo'l bilan va necha marta chaqirilishi noaniq bo'ladi. Python MRO bilan bitta tartib belgilaydi va super() keyingisini chaqiradi. Java va C# bir nechta klassdan meros olishni taqiqlagan.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Order.receipt() ichida this.total() bor. DeliveryOrder total'ni override qilgan. new DeliveryOrder(…).receipt() qaysi total'ni chaqiradi?", options: ["Order.total", "DeliveryOrder.total", "Ikkalasini ketma-ket"], answer: 1, explain: "this — obyektning o'zi, qidiruv uning klassidan boshlanadi." },
            { q: "Xuddi shu holat Go'da embedding bilan. d.Receipt() ichidagi o.Total()?", options: ["Order.Total", "DeliveryOrder.Total", "Kompilyatsiya xatosi"], answer: 0, explain: "Ichki Order tashqi struct'ni bilmaydi. Yetkazish narxi jimgina yo'qoladi." },
            { q: "Bola klass otaning metodida \"qo'llab-quvvatlanmaydi\" deb xato tashlaydi. Bu nimaning belgisi?", options: ["Yaxshi himoya", "LSP buzilgan: meros noto'g'ri tanlangan", "Testlar kam"], answer: 1, explain: "Ota va'da bergan narsani bola bajarmayapti. Umumiy qismni boshqacha ajrating." },
            { q: "class GiftDelivery(Delivery, GiftWrap). Delivery ichidagi super() kimni chaqiradi?", options: ["Order", "GiftWrap", "object"], answer: 1, explain: "MRO bo'yicha navbatdagisi. super — \"ota\" emas, \"keyingi\"." },
            { q: "Qaysi holatda meros eng o'rinli?", options: ["Uch servisga bir xil log funksiyasi kerak", "Ilova xatolari uchun umumiy tur", "Savatga ro'yxat metodlari kerak"], answer: 1, explain: "\"OutOfStock — bu AppError\" rost va catch tur bo'yicha ishlaydi. Qolganiga funksiya yoki maydon yetadi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Va'dani tuzatish"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="ts" title="fulfil.ts" highlight={[4, 12, 16, 24]} code={`abstract class Order {
  readonly id: number;
  constructor(id: number) { this.id = id; }
  abstract fulfil(): string; // hamma buyurtma bajariladi, usuli har xil
}

class ParcelOrder extends Order {
  override fulfil(): string { return \`#\${this.id} kuryerga berildi\`; }
}

class GiftCardOrder extends Order {
  override fulfil(): string { return \`#\${this.id} kodi emailga ketdi\`; }
}

// Shartnoma testi: ota va'dasini har bola uchun bir xil tekshiramiz
function contract(make: (id: number) => Order): void {
  const text = make(5).fulfil();
  if (!text.startsWith("#5 ")) throw new Error(\`shartnoma buzildi: \${text}\`);
}
contract((id) => new ParcelOrder(id));
contract((id) => new GiftCardOrder(id));

const today: Order[] = [new ParcelOrder(7), new GiftCardOrder(8), new ParcelOrder(9)];
for (const o of today) console.log(o.fulfil());`} output={`#7 kuryerga berildi
#8 kodi emailga ketdi
#9 kuryerga berildi`} />
              <p>
                Xato <code>ship</code> ning ichida emas, <strong>nomida</strong> edi: ota hamma bajara olmaydigan narsani va'da qilgan. "Jo'natish" o'rniga umumiyroq "bajarish" olindi.{" "}
                <code>abstract</code> metodning tanasi yo'q, har bola uni yozishga majbur. <code>contract</code> esa har yangi tur uchun bir qator bilan qo'shiladi.
              </p>
            </>
          }
        >
          <p>
            Darsdagi <code>GiftCardOrder</code> kechki vazifani to'xtatib qo'ydi. <code>if</code> yoki <code>try/catch</code> qo'shmasdan, klasslarni shunday o'zgartiringki, uchala buyurtma ham
            bajarilsin: sovg'a kartasi kodi emailga ketsin. Ota va'dasini hamma bolalar uchun tekshiradigan kichik test ham yozing.
          </p>
        </Exercise>
        <Exercise
          title="2. Hisobot shabloni"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="python" title="report.py" highlight={[15, 16, 22, 25, 34]} code={`import csv
import io
import json
from abc import ABC, abstractmethod
from typing import final

ORDERS = [
    {"id": 7, "total": 420_000, "status": "paid"},
    {"id": 8, "total": 60_000, "status": "cancelled"},
    {"id": 9, "total": 120_000, "status": "paid"},
]


class Report(ABC):
    @final
    def run(self) -> str:  # tartib shu yerda va o'zgarmaydi
        rows = [o for o in ORDERS if self.include(o)]
        if not rows:
            return "bo'sh"
        return self.render(rows)

    def include(self, order: dict) -> bool:  # ixtiyoriy: xohlasa o'zgartiradi
        return order["status"] == "paid"

    @abstractmethod
    def render(self, rows: list[dict]) -> str: ...  # majburiy


class JsonReport(Report):
    def render(self, rows: list[dict]) -> str:
        return json.dumps([r["id"] for r in rows])


class CsvReport(Report):
    def include(self, order: dict) -> bool:
        return True

    def render(self, rows: list[dict]) -> str:
        out = io.StringIO()
        w = csv.writer(out, lineterminator="\\n")
        w.writerow(["id", "total"])
        w.writerows([r["id"], r["total"]] for r in rows)
        return out.getvalue().rstrip()


print(JsonReport().run())
print(CsvReport().run())
try:
    Report()
except TypeError as e:
    print(e)`} output={`[7, 9]
id,total
7,420000
8,60000
9,120000
Can't instantiate abstract class Report without an implementation for abstract method 'render'`} />
              <p>
                Bu <strong>Template Method</strong> andozasi: tartib otada va yopiq, bolaga ikkita aniq joy ochilgan. <code>@final</code> ni Python o'zi tekshirmaydi, uni mypy kabi vositalar
                ushlaydi. Yana bir nechta joy ochish kerak bo'lsa, bu meros emas, funksiyalarni parametr qilib berish vaqti kelganini bildiradi.
              </p>
            </>
          }
        >
          <p>
            <code>Report</code> otasini yozing: buyurtmalarni saralaydi, bo'sh bo'lsa <code>bo'sh</code> qaytaradi, aks holda formatlaydi. Tartibni bola o'zgartira olmasin. Saralash ixtiyoriy
            (sukut bo'yicha faqat <code>paid</code>), formatlash majburiy bo'lsin. JSON (faqat id'lar) va CSV (hamma buyurtma) variantlarini qiling.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Meros — farqnigina yozish: qolgani otadan qidiriladi.",
            "this doim obyektning haqiqiy klassidan qidiradi, super esa navbatdagisidan.",
            "Bola otaning o'rnida ishlay olsin (LSP). \"Qo'llab-quvvatlanmaydi\" — xavf belgisi.",
            "Ota o'zgarsa, tegilmagan bolalar ham o'zgaradi: mo'rt asos klass.",
            "Konstruktorda override qilinadigan metodni chaqirmang.",
            "Go'dagi embedding meros emas: override ham, o'rniga qo'yish ham yo'q.",
            "Sayoz daraxt va barqaror ota yaxshi, faqat kod uchun meros yomon.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-8">2.8 Polimorfizm</Link>.</p>
      </Section>
    </>
  );
}
