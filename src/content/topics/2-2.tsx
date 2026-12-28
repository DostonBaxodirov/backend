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
  Quiz,
  Section,
  UseCases,
} from "@/components/lesson";
import { Objects } from "@/components/viz/2-2-objects";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.2",
  summary: "OOP: ma'lumot va uning qoidalari bitta obyektda. Klass, obyekt, metod, to'rt tamoyil tanishuvi, Go'dagi klasssiz OOP va backend'da boy domen modeli.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["2-1"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          <Link href="/learn/2-1">Oldingi darsdagi</Link> chek kodi toza edi. Endi talab keldi: <strong>to'langan savatni o'zgartirib bo'lmasin</strong>. Savatga tovar qo'shadigan joylar
          esa beshta: sayt, mobil API, operator paneli, import, aksiya skripti. Tekshiruvni beshalasiga yozdingiz. Oltinchisini yangi dasturchi yozdi va tekshiruvni bilmadi.
        </p>
        <p>
          Muammo tekshiruvda emas, uning <strong>joyida</strong>. Ma'lumot ochiq yotibdi va uni istalgan kod o'zgartira oladi. <strong>Obyektga yo'naltirilgan dasturlash</strong> (OOP)
          boshqacha taklif qiladi: ma'lumotni qoidalari bilan birga bitta <strong>obyektga</strong> joylang va unga faqat shu obyekt orqali murojaat qiling.
        </p>
        <Callout type="info">
          <p>
            OOP to'rt tamoyil bilan mashhur. Bu yerda ularni faqat tanishtiramiz: har biriga alohida dars bor (2.6–2.9). Bugungi asosiy savol: obyekt o'zi nima va u nimani yaxshilaydi?
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: bankomat">
        <Callout type="analogy">
          <p>
            Bankomat ichida pul bor, lekin siz qo'lingizni tiqib olmaysiz. Unda bir nechta <strong>tugma</strong> bor: yechish, qoldiqni ko'rish. "1 million bering" deysiz, u esa{" "}
            <strong>o'zi</strong> tekshiradi: kod to'g'rimi, hisobda bormi. Kim bossa ham qoida bitta.
          </p>
          <p>
            Bankomat — <strong>obyekt</strong>, ichidagi pul — <strong>holat</strong>, tugmalar — <strong>metodlar</strong>. Zavoddagi chizma — <strong>klass</strong>: chizma bitta, u bo'yicha
            yasalgan bankomatlar minglab va har birining puli alohida.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Obyekt = holat + xulq + shaxs</h3>
        <p>
          <strong>Holat</strong> — maydonlar: tovarlar, promokod. <strong>Xulq</strong> — metodlar: qo'sh, to'la. <strong>Shaxs</strong> — ichi bir xil bo'lsa ham, Ali va Valining savati ikki
          boshqa obyekt.
        </p>
        <h3>2. Klass va konstruktor</h3>
        <p>
          <strong>Klass</strong> — obyekt chizmasi. <strong>Konstruktor</strong> undan yangi, <em>to'g'ri holatdagi</em> obyekt yaratadi. Go'da "klass" so'zi yo'q: o'rnida{" "}
          <code>struct</code>, unga bog'langan metodlar va oddiy <code>New</code> funksiyasi.
        </p>
        <h3>3. So'rama, ayt</h3>
        <p>
          Protsedurali kod obyektdan ma'lumotni <strong>so'rab olib</strong>, tashqarida qaror qiladi. OOP'da obyektga nima qilishni <strong>aytasiz</strong>, qarorni u chiqaradi. Bu qoida{" "}
          <strong>Tell, Don't Ask</strong> deyiladi.
        </p>
        <h3>4. To'rt tamoyil, bir jumladan</h3>
        <Compare
          head={["Tamoyil", "Ma'nosi", "Savatda"]}
          rows={[
            [<Link key="e" href="/learn/2-6">Inkapsulyatsiya</Link>, "Ichki holat yashirin, kirish faqat metod orqali", "items ga tashqaridan yozib bo'lmaydi"],
            [<Link key="a" href="/learn/2-9">Abstraksiya</Link>, "Nima qilishi ko'rinadi, qandayligi yo'q", "Total() chegirmani o'zi hisoblaydi"],
            [<Link key="p" href="/learn/2-8">Polimorfizm</Link>, "Bitta chaqiruv, har xil bajarilish", "Kuryer va pochta bir xil Price() ga javob beradi"],
            [<Link key="i" href="/learn/2-7">Meros</Link>, "Klass boshqasining kodini oladi", "Ko'p hollarda kompozitsiya yaxshiroq"],
          ]}
        />
      </Section>

      <Section id="vizual" title="Obyektlar bilan gaplashamiz">
        <p>
          Ali va Valining savati bitta klassdan yaratilgan. <code>kassir := ali</code> esa yangi savat emas, balki o'sha obyektning <strong>ikkinchi nomi</strong>. Kassir to'lovni qabul
          qilsa, Aliga nima bo'ladi?
        </p>
        <Objects />
        <FlowDiagram
          title="Service tartibni biladi, obyekt — qoidani"
          height={300}
          interval={2500}
          nodes={[
            { id: "h", label: "Handler", icon: "🌐", x: 12, y: 28 },
            { id: "s", label: "Service", icon: "🧭", x: 48, y: 28 },
            { id: "o", label: "Order", icon: "🧾", x: 85, y: 28 },
            { id: "r", label: "Repo (baza)", icon: "🗄️", x: 48, y: 80 },
          ]}
          steps={[
            { from: "h", to: "s", label: "bekor qil: 7", note: "Handler HTTP'ni biladi, qoidani emas." },
            { from: "s", to: "r", label: "Get(7)", note: "Baza qatori Order obyektiga aylanadi." },
            { from: "s", to: "o", label: "Cancel(now)", note: "Service holatni so'ramaydi, shunchaki aytadi. Muddatni Order o'zi tekshiradi." },
            { from: "o", to: "s", label: "bo'ldi / kech", note: "Qoida buzilsa, xato qaytadi va hech narsa saqlanmaydi." },
            { from: "s", to: "r", label: "Save", note: "Faqat to'g'ri holatdagi obyekt bazaga yoziladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. O'sha chek, endi obyekt bilan</h3>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="go" title="cart/cart.go" highlight={[19, 25, 27, 46]} code={`package cart

import "errors"

var (
	ErrPaid  = errors.New("to'langan savat o'zgarmaydi")
	ErrEmpty = errors.New("savat bo'sh")
	ErrCount = errors.New("soni musbat bo'lsin")
)

type Item struct {
	Name  string
	Price int
	Count int
}

// Cart — savat: holati ham, qoidalari ham shu yerda.
// Maydonlar kichik harf bilan: paketdan tashqarida ko'rinmaydi.
type Cart struct {
	items []Item
	code  string
	paid  bool
}

func New() *Cart { return &Cart{} }

func (c *Cart) Add(it Item) error {
	if c.paid {
		return ErrPaid
	}
	if it.Count <= 0 {
		return ErrCount
	}
	c.items = append(c.items, it)
	return nil
}

func (c *Cart) ApplyCode(code string) error {
	if c.paid {
		return ErrPaid
	}
	c.code = code
	return nil
}

func (c *Cart) Total() int {
	sum := 0
	for _, it := range c.items {
		sum += it.Price * it.Count
	}
	return sum - c.discount(sum)
}

func (c *Cart) Pay() error {
	if c.paid {
		return ErrPaid
	}
	if len(c.items) == 0 {
		return ErrEmpty
	}
	c.paid = true
	return nil
}

func (c *Cart) discount(sum int) int {
	if c.code != "SALE50" || sum < 100_000 {
		return 0
	}
	return 50_000
}`} /> },
            { label: "TypeScript", content: <CodeBlock lang="ts" title="cart.ts" highlight={[3, 4, 19]} code={`type Item = { name: string; price: number; count: number };

class Cart {
  #items: Item[] = [];
  #code = "";
  #paid = false;

  add(item: Item): void {
    if (this.#paid) throw new Error("to'langan savat o'zgarmaydi");
    if (item.count <= 0) throw new Error("soni musbat bo'lsin");
    this.#items.push({ ...item });
  }

  applyCode(code: string): void {
    if (this.#paid) throw new Error("to'langan savat o'zgarmaydi");
    this.#code = code;
  }

  get total(): number {
    const sum = this.#items.reduce((s, it) => s + it.price * it.count, 0);
    return this.#code === "SALE50" && sum >= 100_000 ? sum - 50_000 : sum;
  }

  pay(): void {
    if (this.#paid) throw new Error("to'langan savat o'zgarmaydi");
    if (this.#items.length === 0) throw new Error("savat bo'sh");
    this.#paid = true;
  }
}

const ali = new Cart();
ali.add({ name: "Klaviatura", price: 350_000, count: 1 });
ali.add({ name: "Gilamcha", price: 60_000, count: 2 });
ali.applyCode("SALE50");
console.log("Jami:", ali.total);

ali.pay();
try {
  ali.add({ name: "Quloqchin", price: 280_000, count: 1 });
} catch (e) {
  console.log((e as Error).message);
}`} output={`Jami: 420000
to'langan savat o'zgarmaydi`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="cart.py" highlight={[11, 13, 30]} code={`from dataclasses import dataclass


@dataclass(frozen=True)
class Item:
    name: str
    price: int
    count: int


class Cart:
    def __init__(self) -> None:
        self._items: list[Item] = []
        self._code = ""
        self._paid = False

    def add(self, item: Item) -> None:
        if self._paid:
            raise ValueError("to'langan savat o'zgarmaydi")
        if item.count <= 0:
            raise ValueError("soni musbat bo'lsin")
        self._items.append(item)

    def apply_code(self, code: str) -> None:
        if self._paid:
            raise ValueError("to'langan savat o'zgarmaydi")
        self._code = code

    @property
    def total(self) -> int:
        amount = sum(it.price * it.count for it in self._items)
        if self._code == "SALE50" and amount >= 100_000:
            return amount - 50_000
        return amount

    def pay(self) -> None:
        if self._paid:
            raise ValueError("to'langan savat o'zgarmaydi")
        if not self._items:
            raise ValueError("savat bo'sh")
        self._paid = True


ali = Cart()
ali.add(Item("Klaviatura", 350_000, 1))
ali.add(Item("Gilamcha", 60_000, 2))
ali.apply_code("SALE50")
print("Jami:", ali.total)

ali.pay()
try:
    ali.add(Item("Quloqchin", 280_000, 1))
except ValueError as e:
    print(e)`} output={`Jami: 420000
to'langan savat o'zgarmaydi`} /> },
            { label: "Test (Go)", content: <CodeBlock lang="go" title="cart/cart_test.go" highlight={[18]} code={`package cart

import (
	"errors"
	"testing"
)

func TestTotalWithCode(t *testing.T) {
	c := New()
	c.ApplyCode("SALE50") // kod tovardan oldin kelsa ham to'g'ri
	c.Add(Item{"Klaviatura", 350_000, 1})
	c.Add(Item{"Gilamcha", 60_000, 2})
	if got := c.Total(); got != 420_000 {
		t.Errorf("Total() = %d, kutilgan 420000", got)
	}
}

func TestPaidCartIsFrozen(t *testing.T) {
	c := New()
	c.Add(Item{"Gilamcha", 60_000, 1})
	if err := c.Pay(); err != nil {
		t.Fatal(err)
	}
	if err := c.Add(Item{"Klaviatura", 350_000, 1}); !errors.Is(err, ErrPaid) {
		t.Errorf("ErrPaid kutilgan edi, keldi: %v", err)
	}
	if c.Total() != 60_000 {
		t.Errorf("summa o'zgarib ketdi: %d", c.Total())
	}
}

func TestEmptyCartCannotBePaid(t *testing.T) {
	if err := New().Pay(); !errors.Is(err, ErrEmpty) {
		t.Errorf("ErrEmpty kutilgan edi, keldi: %v", err)
	}
}`} output={`--- PASS: TestTotalWithCode
--- PASS: TestPaidCartIsFrozen
--- PASS: TestEmptyCartCannotBePaid`} /> },
          ]}
        />
        <p>
          Qoida endi <strong>bir joyda</strong>. Oltinchi dasturchi uni bilmasa ham, buza olmaydi. <code>Total()</code> saqlanmaydi, har safar hisoblanadi: promokod tovardan oldin kelsa ham
          natija to'g'ri.
        </p>
        <CodeBlock lang="go" title="main.go" highlight={[10, 18]} code={`package main

import (
	"fmt"

	"shop/cart"
)

func main() {
	ali, vali := cart.New(), cart.New()
	ali.Add(cart.Item{Name: "Klaviatura", Price: 350_000, Count: 1})
	ali.Add(cart.Item{Name: "Gilamcha", Price: 60_000, Count: 2})
	ali.ApplyCode("SALE50")
	vali.Add(cart.Item{Name: "Gilamcha", Price: 60_000, Count: 1})

	fmt.Println("Ali:", ali.Total(), "Vali:", vali.Total())

	kassir := ali // yangi savat emas, o'sha savatning ikkinchi nomi
	fmt.Println("to'lov:", kassir.Pay())
	fmt.Println("Ali yana qo'shmoqchi:", ali.Add(cart.Item{Name: "Quloqchin", Price: 280_000, Count: 1}))
	fmt.Println("Vali qo'shmoqchi:", vali.Add(cart.Item{Name: "Quloqchin", Price: 280_000, Count: 1}))
}`} output={`Ali: 420000 Vali: 60000
to'lov: <nil>
Ali yana qo'shmoqchi: to'langan savat o'zgarmaydi
Vali qo'shmoqchi: <nil>`} />

        <h3>2. Shaxs yoki qiymat?</h3>
        <CodeBlock lang="go" title="main.go" highlight={[5, 10, 20]} code={`package main

import "fmt"

type Money struct { // qiymat: ichi bir xil bo'lsa, teng
	Amount   int
	Currency string
}

type Order struct { // shaxs: ichi bir xil bo'lsa ham, boshqa buyurtma
	ID    int64
	Total Money
}

func main() {
	fmt.Println(Money{420_000, "UZS"} == Money{420_000, "UZS"})

	a := &Order{ID: 7, Total: Money{420_000, "UZS"}}
	b := &Order{ID: 7, Total: Money{420_000, "UZS"}}
	fmt.Println(a == b, a.ID == b.ID)
}`} output={`true
false true`} />
        <p>
          Pul — <strong>value object</strong>: ichi teng bo'lsa, o'zi teng. Buyurtma — <strong>entity</strong>: uni <code>ID</code> si belgilaydi. Go'da ko'rsatkichlar (<code>*Order</code>)
          solishtirilsa, "bitta obyektmi?" degan savolga javob chiqadi, shuning uchun buyurtmalarni ID bo'yicha solishtiring.
        </p>

        <h3>3. Real loyiha: buyurtmani bekor qilish</h3>
        <p>
          Qoida: jo'natilmagan bo'lsa va to'lovdan bir soat o'tmagan bo'lsa, bekor qilinadi va pul to'liq qaytadi.
        </p>
        <CodeTabs
          tabs={[
            { label: "order.go", content: <CodeBlock lang="go" title="order/order.go" highlight={[47, 53, 74, 79]} code={`package order

import (
	"context"
	"errors"
	"time"
)

var (
	ErrSent = errors.New("buyurtma jo'natilgan")
	ErrLate = errors.New("bekor qilish muddati o'tgan")
)

type Status string

const (
	Paid      Status = "paid"
	Sent      Status = "sent"
	Cancelled Status = "cancelled"
)

type Order struct {
	id     int64
	status Status
	paidAt time.Time
	total  int
	refund int
}

func NewPaid(id int64, total int, at time.Time) *Order {
	return &Order{id: id, status: Paid, paidAt: at, total: total}
}

func (o *Order) ID() int64      { return o.id }
func (o *Order) Status() Status { return o.status }
func (o *Order) Refund() int    { return o.refund }

func (o *Order) Send() error {
	if o.status != Paid {
		return errors.New("faqat to'langan buyurtma jo'natiladi")
	}
	o.status = Sent
	return nil
}

// Cancel — qoida bitta joyda. Vaqt tashqaridan beriladi, test oson bo'ladi.
func (o *Order) Cancel(now time.Time) error {
	switch {
	case o.status == Cancelled:
		return nil // ikkinchi bosish zarar qilmaydi
	case o.status == Sent:
		return ErrSent
	case now.Sub(o.paidAt) > time.Hour:
		return ErrLate
	}
	o.status = Cancelled
	o.refund = o.total
	return nil
}

type Repo interface {
	Get(ctx context.Context, id int64) (*Order, error)
	Save(ctx context.Context, o *Order) error
}

type Service struct {
	repo Repo
	now  func() time.Time
}

func NewService(r Repo, now func() time.Time) *Service { return &Service{r, now} }

// Cancel — faqat tartib: ol, ayt, saqla. Qoida bu yerda yo'q.
func (s *Service) Cancel(ctx context.Context, id int64) error {
	o, err := s.repo.Get(ctx, id)
	if err != nil {
		return err
	}
	if err := o.Cancel(s.now()); err != nil {
		return err
	}
	return s.repo.Save(ctx, o)
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="order/order_test.go" highlight={[21, 41]} code={`package order

import (
	"context"
	"errors"
	"testing"
	"time"
)

var noon = time.Date(2026, 1, 10, 12, 0, 0, 0, time.UTC)

func TestCancel(t *testing.T) {
	cases := []struct {
		name   string
		sent   bool
		after  time.Duration
		want   error
		refund int
	}{
		{"30 daqiqada", false, 30 * time.Minute, nil, 420_000},
		{"roppa-rosa 1 soat", false, time.Hour, nil, 420_000},
		{"2 soatdan keyin", false, 2 * time.Hour, ErrLate, 0},
		{"jo'natilgan", true, time.Minute, ErrSent, 0},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			o := NewPaid(7, 420_000, noon)
			if c.sent {
				o.Send()
			}
			if err := o.Cancel(noon.Add(c.after)); !errors.Is(err, c.want) {
				t.Fatalf("xato %v, kutilgan %v", err, c.want)
			}
			if o.Refund() != c.refund {
				t.Errorf("qaytarish %d, kutilgan %d", o.Refund(), c.refund)
			}
		})
	}
}

type memRepo map[int64]*Order

func (m memRepo) Get(_ context.Context, id int64) (*Order, error) { return m[id], nil }
func (m memRepo) Save(_ context.Context, o *Order) error          { m[o.ID()] = o; return nil }

func TestServiceCancels(t *testing.T) {
	repo := memRepo{7: NewPaid(7, 420_000, noon)}
	s := NewService(repo, func() time.Time { return noon.Add(time.Minute) })
	if err := s.Cancel(t.Context(), 7); err != nil {
		t.Fatal(err)
	}
	if repo[7].Status() != Cancelled {
		t.Errorf("holat: %s", repo[7].Status())
	}
}`} output={`--- PASS: TestCancel
    --- PASS: TestCancel/30_daqiqada
    --- PASS: TestCancel/roppa-rosa_1_soat
    --- PASS: TestCancel/2_soatdan_keyin
    --- PASS: TestCancel/jo'natilgan
--- PASS: TestServiceCancels`} /> },
          ]}
        />
        <p>
          Qoidani sinash uchun baza ham, HTTP ham kerak bo'lmadi. <code>Repo</code> — <strong>interface</strong>: haqiqiysi PostgreSQL, testdagisi oddiy map. Vaqt ham tashqaridan beriladi,
          testda bir soat kutmaysiz.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Metodlar har obyektda nusxalanadimi?</h3>
        <p>
          Yo'q. Obyekt faqat <strong>maydonlarini</strong> saqlaydi, metodlar klassda bitta. JavaScript'da esa metodni konstruktor ichida yaratib qo'yish oson. 100 000 ta obyekt, 5 ta metod:
        </p>
        <BarChart
          title="100 000 ta obyekt xotirasi"
          source="O'z o'lchovimiz: Node 24, heapUsed farqi, GC'dan keyin; ikki marta o'lchandi, natija bir xil. Har obyektda bitta son maydoni."
          unit="MB"
          data={[{ label: "Metodlar klassda", value: 4 }, { label: "Metodlar konstruktorda (arrow)", value: 40 }]}
        />
        <p>
          <code>this.add = () {"=>"} …</code> har obyektga yangi funksiya yaratadi: 10 barobar farq. Bitta servis obyekti uchun ahamiyatsiz, minglab ma'lumot obyekti uchun sezilarli.
        </p>
        <h3>Metod chaqirish narxi</h3>
        <Compare
          head={["Go 1.26, bitta chaqiruv", "Vaqt"]}
          rows={[
            ["Kichik metod (inline bo'ladi)", "0,25 ns"],
            ["Metod, inline taqiqlangan", "0,70 ns"],
            ["Interface orqali, ikki xil tur aralash", "1,59 ns"],
          ]}
        />
        <p>
          Interface orqali qaysi metod kerakligi ish vaqtida topiladi, shuning uchun biroz qimmat. Backend uchun bu shovqin: bazaga borish undan yuz minglab marta uzoq. (i5-12400, 3 marta
          mediana.)
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: ikki marta qaytarilgan pul (namunaviy)">
          <p>
            Do'konda bekor qilish qoidasi to'rt joyda yozilgan: sayt, operator paneli, bot va tungi skript. Muddat 24 soatdan 1 soatga o'zgardi, skript <strong>esdan chiqdi</strong>. U yana
            bir hafta eski qoida bilan pul qaytardi, ba'zi buyurtmada esa ikkinchi marta.
          </p>
          <p>
            <strong>Yechim:</strong> <code>status</code> maydoni yopildi, uni faqat <code>Order.Cancel</code> va <code>Order.Send</code> o'zgartiradi. Kompilyator eski to'rt joyni o'zi
            ko'rsatdi, chunki ular endi yig'ilmay qoldi. Takroriy bekor qilish xavfsiz bo'ldi.
          </p>
          <p>
            <strong>Yetmagan qism:</strong> ikki server bir vaqtda bitta buyurtmani o'qisa, xotirada <strong>ikkita</strong> Order obyekti bo'ladi va ikkalasi ham "mumkin" deydi. Obyekt
            qoidasi bitta process ichida ishlaydi. Shuning uchun jadvalga <code>version</code> ustuni qo'shildi: saqlashda u o'zgargan bo'lsa, amal rad etiladi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🏦", title: "Qoidasi ko'p modellar", body: "Buyurtma, hisob, obuna: holat o'zgarishi qat'iy tartibda." },
            { icon: "🔌", title: "Tashqi ulanishlar", body: "Baza pool'i, HTTP client: ichida holat bor, tashqarida ikki-uch metod." },
            { icon: "🧩", title: "Framework'lar", body: "Spring, ASP.NET, Rails, Laravel OOP atrofida qurilgan." },
            { icon: "🎛️", title: "Almashtiriladigan qismlar", body: "Bir nechta to'lov yoki yetkazish turi bitta interface ortida." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: boy va kambag'al model">
        <Callout type="senior">
          <p>
            <strong>Anemic model</strong> — faqat maydon va get/set, hamma mantiq <code>OrderService</code> da. Tashqaridan OOP, aslida protsedurali kod. Bu har doim ham yomon emas: qoidasi
            yo'q CRUD jadval uchun ayni muddao. Muammo qoida ko'payganda boshlanadi: setter orqali uni chetlab o'tish mumkin.
          </p>
          <p>
            <strong>Rich model</strong> — qoida obyekt ichida. Chegarasi bor: obyekt baza yoki tarmoqqa bormasin. <code>order.Cancel()</code> ichidan SMS yuborilsa, qoidani sinash yana
            qiyinlashadi. Tashqi ishni service qiladi.
          </p>
        </Callout>
        <Callout type="senior" title="Go'da OOP bormi?">
          <p>
            Klass va meros yo'q, lekin obyekt bor: maydon, metod, yashirish (kichik harf — <strong>paket</strong> darajasida) va interface. Meros o'rnida <strong>embedding</strong>: bir struct
            ikkinchisining ichiga qo'yiladi. Java'dan kelganlar har narsaga klass va getter yozadi, Go'da esa oddiy funksiya yetsa, funksiya yoziladi.
          </p>
        </Callout>
        <Callout type="senior" title="Obyekt va jadval bir xil emas">
          <p>
            Bazada qatorlar va tashqi kalitlar, xotirada havolalar va qoidalar. Bu nomuvofiqlik <strong>object-relational mismatch</strong> deyiladi, uni ORM yashiradi, lekin yo'qotmaydi:{" "}
            <Link href="/learn/1-16">N+1</Link> aynan shu yerdan chiqadi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Protsedurali yoki OOP?">
        <Compare
          head={["Savol", "Protsedurali (2.1)", "OOP (2.2)"]}
          rows={[
            ["Qoida qayerda?", "Funksiyada, uni chaqirish esda tursin", "Obyektda, chetlab o'tib bo'lmaydi"],
            ["Noto'g'ri holat", "Istalgan joyda paydo bo'ladi", "Metod rad etadi"],
            ["Kod hajmi", "Kamroq", "Ko'proq: konstruktor, metodlar"],
            ["O'qish", "Yuqoridan pastga", "Obyektlar orasida sakrash kerak"],
            ["Eng mos joyi", "Jarayon: tartib muhim", "Holat: qoida muhim"],
          ]}
        />
        <Compare
          head={["Vaziyat", "OOP kerakmi?"]}
          rows={[
            ["Holat bor va uni himoyalash kerak", "Ha"],
            ["Bitta vazifaning bir nechta varianti bor", "Ha, interface bilan"],
            ["Kirish bor, chiqish bor, holat yo'q", "Yo'q, oddiy funksiya yetadi"],
            ["Bir martalik skript", "Yo'q"],
            ["Tashqaridan kelgan JSON shakli (DTO)", "Yo'q, ochiq maydonli struct"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: so'rab olib, tashqarida qaror"
          goodLabel="Yaxshi: obyektga aytish"
          bad={<CodeBlock lang="ts" code={`
            if (order.getStatus() === "paid"
                && order.getAge() < HOUR) {
              order.setStatus("cancelled");
              order.setRefund(order.getTotal());
            }
          `} />}
          good={<CodeBlock lang="ts" code={`
            order.cancel(now);
            // qoida o'zgarsa,
            // faqat bitta joy o'zgaradi
          `} />}
        />
        <DoDont
          badLabel="Yomon: chala obyekt"
          goodLabel="Yaxshi: yaratilgan zahoti to'g'ri"
          bad={<CodeBlock lang="ts" code={`
            const card = new BonusCard();
            card.setOwner("Ali");
            card.init();
            // init() esdan chiqsa-chi?
          `} />}
          good={<CodeBlock lang="ts" code={`
            // ega bo'lmasa, obyekt ham yo'q
            const card = new BonusCard("Ali");
          `} />}
        />
        <ul>
          <li>Metod nomi biznes tilida: <code>cancel</code>, <code>pay</code>, <code>setStatus</code> emas.</li>
          <li>Klass bitta gapda tushuntirilsin. "va" so'zi ko'p chiqsa, bo'ling.</li>
          <li>Setter'ni avtomatik yozmang. Avval so'rang: kim va nima uchun o'zgartiradi?</li>
          <li>Bog'liqliklar (baza, vaqt) konstruktordan kirsin, metod ichida yaratilmasin.</li>
          <li>Holati yo'q klass — aslida funksiya. Shundayligicha yozing.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Python: klassdagi ro'yxat hammaga umumiy">
          <p>Ali klaviatura qo'shdi, u Valining savatida ham paydo bo'ldi:</p>
        </Callout>
        <CodeBlock lang="python" title="cart.py" highlight={[2]} code={`class Cart:
    items = []  # klassga tegishli, hammaga bitta

    def add(self, name):
        self.items.append(name)


ali, vali = Cart(), Cart()
ali.add("Klaviatura")
print(vali.items)`} output={`['Klaviatura']`} />
        <p>
          <code>items = []</code> klass yaratilayotganda <strong>bir marta</strong> ishlaydi. Yechim: ro'yxatni <code>__init__</code> ichida <code>self.items = []</code> deb yarating. Web serverda
          bu xato bir xaridorning savatini boshqasiga ko'rsatadi.
        </p>
        <Callout type="warning" title="Go: metod nusxani o'zgartirdi">
          <p>Ball qo'shildi, lekin hech qayerda yo'q, xato ham chiqmadi:</p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[7, 8]} code={`package main

import "fmt"

type Card struct{ points int }

func (c Card) AddWrong(n int) { c.points += n } // nusxa ustida ishlaydi
func (c *Card) Add(n int)     { c.points += n } // obyektning o'zi

func main() {
	card := Card{}
	card.AddWrong(100)
	fmt.Println(card.points)
	card.Add(100)
	fmt.Println(card.points)
}`} output={`0
100`} />
        <p>
          <code>(c Card)</code> — metodga obyektning <strong>nusxasi</strong> keladi. Holatni o'zgartiradigan metodga <code>*Card</code> kerak. Oddiy qoida: bitta metod ko'rsatkich olsa,
          hammasi olsin.
        </p>
        <Callout type="warning" title="JavaScript: this yo'qoldi">
          <p>Metodni o'zgaruvchiga olib, keyin chaqirsangiz, u qaysi obyektniki ekanini unutadi:</p>
        </Callout>
        <CodeBlock lang="js" title="this.js" highlight={[11, 18]} code={`class Cart {
  total = 420_000;
  show() {
    return this.total;
  }
}

const cart = new Cart();
console.log(cart.show());

const show = cart.show; // metod obyektidan ajraldi
try {
  show();
} catch (e) {
  console.log(e.message);
}

const bound = () => cart.show();
console.log(bound());`} output={`420000
Cannot read properties of undefined (reading 'total')
420000`} />
        <p>
          Bu ko'pincha handler ulashda uchraydi: <code>app.get("/cart", cart.show)</code>. Yechim: <code>() {"=>"} cart.show()</code>.
        </p>
        <Callout type="warning" title="God object">
          <p>
            <code>OrderManager</code>: 60 metod, to'lov, SMS, hisobot — hammasi unda. Har o'zgarish unga tegadi va jamoa bir-birining kodini buzadi. <strong>Yechim:</strong> birga o'zgaradigan
            maydon va metodlarni toping, ular alohida klassga chiqishni so'rayapti.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "OOP nima va qanday muammoni hal qiladi?", a: <p>Ma'lumot va uni o'zgartiradigan qoidalarni bitta obyektga birlashtirish. Holat metodlar orqali o'zgargani uchun qoida bir joyda turadi va uni chetlab o'tib bo'lmaydi. Shuningdek, bir xil interface ortidagi qismlarni almashtirish osonlashadi.</p> },
            { q: "Klass va obyekt farqi?", a: <p>Klass — chizma: qanday maydon va metodlar bo'ladi. Obyekt — shu chizma bo'yicha xotirada yaratilgan aniq nusxa, o'z holati va shaxsi bilan. Metodlar kodi hamma obyektga bitta.</p> },
            { q: "OOP'ning to'rt tamoyilini misol bilan ayting.", a: <p>Savatda: items yopiq va faqat add orqali o'zgaradi — inkapsulyatsiya; total chegirmani qanday hisoblashini bilish shart emas — abstraksiya; kuryer ham, pochta ham price metodiga ega — polimorfizm; umumiy klassdan kod olish — meros, uni ehtiyotkorlik bilan, ko'pincha kompozitsiya bilan almashtirib ishlataman.</p> },
            { q: "Anemic model nima, u doim yomonmi?", a: <p>Faqat ma'lumot saqlaydigan, qoidasi service'larda bo'lgan obyekt. Oddiy CRUD'da mos, chunki himoya qiladigan qoida yo'q. Qoidalar ko'paysa, ular service'larga tarqaladi va buziladi, shunda mantiqni obyektga ko'chiraman.</p> },
            { q: "Entity va value object farqi?", a: <p>Entity ID bilan aniqlanadi va vaqt o'tishi bilan o'zgaradi: buyurtma, foydalanuvchi. Value object qiymati bilan aniqlanadi va o'zgarmaydi: pul, manzil. Value object'ni bemalol nusxalash va solishtirish mumkin.</p> },
            { q: "Go obyektga yo'naltirilgan tilmi?", a: <p>Qisman. Metodlar, paket darajasida yashirish va interface orqali polimorfizm bor, klass va meros yo'q. Kod qayta ishlatish uchun embedding va kompozitsiya ishlatiladi. Interface'ni tur e'lon qilib o'tirmaydi, metodlari mos kelsa yetarli.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "kassir := ali (ali — *Cart). kassir.Pay() dan keyin ali.Add(…) nima qaytaradi?", options: ["nil, ali alohida savat", "ErrPaid", "Kompilyatsiya xatosi"], answer: 1, explain: "Ikkala nom bitta obyektni ko'rsatadi, u to'langan holatda." },
            { q: "Go'da func (c Card) Add(n int) { c.points += n } chaqirildi. card.points?", options: ["Oshadi", "O'zgarmaydi", "panic"], answer: 1, explain: "Metod nusxa ustida ishladi. *Card kerak." },
            { q: "\"To'langan savat o'zgarmaydi\" qoidasi uchun eng yaxshi joy?", options: ["Har handler'da if", "Cart metodlari ichida", "Hujjatda"], answer: 1, explain: "Shunda yangi yozilgan kod ham qoidani chetlab o'ta olmaydi." },
            { q: "Ikki server bir buyurtmani bir vaqtda bekor qilyapti. Order.Cancel yetarlimi?", options: ["Ha, qoida obyekt ichida", "Yo'q, har serverda o'z obyekti bor, bazada ham himoya kerak"], answer: 1, explain: "version ustuni yoki WHERE status = 'paid' sharti bilan saqlash kerak." },
            { q: "Qaysi biri uchun klass ortiqcha?", options: ["Holati o'zgaradigan obuna", "QQS hisoblaydigan formula", "Baza ulanishlari to'plami"], answer: 1, explain: "Holat yo'q, kirish va chiqish bor: oddiy funksiya yetadi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Bonus karta"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[15, 29, 30]} code={`package main

import (
	"errors"
	"fmt"
)

var ErrPoints = errors.New("ball yetarli emas")

type BonusCard struct {
	owner  string
	points int
}

func NewBonusCard(owner string) (*BonusCard, error) {
	if owner == "" {
		return nil, errors.New("egasi ko'rsatilmagan")
	}
	return &BonusCard{owner: owner}, nil
}

// Earn — har to'liq 10 000 so'mga 1 ball.
func (c *BonusCard) Earn(paid int) {
	if paid > 0 {
		c.points += paid / 10_000
	}
}

func (c *BonusCard) Spend(points int) error {
	if points <= 0 || points > c.points {
		return ErrPoints
	}
	c.points -= points
	return nil
}

func (c *BonusCard) Points() int { return c.points }

func main() {
	card, _ := NewBonusCard("Ali")
	card.Earn(420_000)
	fmt.Println(card.Points())
	fmt.Println(card.Spend(50), card.Points())
	fmt.Println(card.Spend(40), card.Points())
	fmt.Println(card.Spend(-5), card.Points())
}`} output={`42
ball yetarli emas 42
<nil> 2
ball yetarli emas 2`} />
              <p>
                Oxirgi qator muhim: <code>Spend(-5)</code> rad etilmasa, ball <strong>ko'payib</strong> ketardi. Tashqaridan faqat uch amal ko'rinadi, <code>points</code> ga to'g'ridan-to'g'ri
                yozib bo'lmaydi.
              </p>
            </>
          }
        >
          <p>
            <code>BonusCard</code> yozing: egasisiz yaratilmasin, har to'liq 10 000 so'mga 1 ball bersin, boridan ko'p yoki manfiy ball yechilmasin. Ball soni tashqaridan faqat o'qilsin.
          </p>
        </Exercise>
        <Exercise
          title="2. Ombor obyekti"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="main.go" highlight={[12, 22, 29]} code={`package main

import (
	"errors"
	"fmt"
	"sync"
)

var ErrSoldOut = errors.New("tovar yetarli emas")

type Stock struct {
	mu       sync.Mutex
	total    int
	reserved int
}

func NewStock(total int) *Stock { return &Stock{total: total} }

func (s *Stock) Reserve(n int) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	if n <= 0 || s.total-s.reserved < n {
		return ErrSoldOut
	}
	s.reserved += n
	return nil
}

func (s *Stock) Release(n int) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.reserved -= min(max(n, 0), s.reserved)
}

func (s *Stock) Available() int {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.total - s.reserved
}

func main() {
	s := NewStock(3)
	var wg sync.WaitGroup
	results := make(chan error, 100)
	for range 100 {
		wg.Go(func() { results <- s.Reserve(1) })
	}
	wg.Wait()
	close(results)

	ok := 0
	for err := range results {
		if err == nil {
			ok++
		}
	}
	fmt.Println("sotildi:", ok, "qoldi:", s.Available())
	s.Release(1)
	fmt.Println("bittasi qaytdi:", s.Available())
}`} output={`sotildi: 3 qoldi: 0
bittasi qaytdi: 1`} />
              <p>
                Qulf ham obyekt ichida: chaqiruvchi u haqda bilmaydi va unutib ham qo'ymaydi. Tekshirish va o'zgartirish <strong>bitta metodda</strong> turishi shart. Alohida{" "}
                <code>Available()</code>, keyin <code>Reserve()</code> qilinsa, orasiga boshqa xaridor kirib oladi.
              </p>
            </>
          }
        >
          <p>
            <code>Stock</code> yozing: <code>Reserve(n)</code>, <code>Release(n)</code>, <code>Available()</code>. 3 ta tovarga 100 ta parallel xaridor kelsa, aynan 3 tasi olsin (
            <code>go run -race</code> bilan tekshiring). Ortiqcha <code>Release</code> omborni kattalashtirmasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Obyekt — holat, xulq va shaxs. Klass — uning chizmasi.",
            "Asosiy foyda: qoida ma'lumot yonida turadi va uni chetlab o'tib bo'lmaydi.",
            "So'rama, ayt: qarorni obyekt chiqarsin, tartibni service bilsin.",
            "Entity ID bilan, value object qiymati bilan tenglashadi.",
            "Holat yo'q bo'lsa, klass shart emas: funksiya yetadi.",
            "Obyekt qoidasi bitta process ichida ishlaydi, parallel serverlarga bazada himoya kerak.",
            "Tuzoqlar: Python'da klassdagi ro'yxat, Go'da nusxa receiver, JavaScript'da yo'qolgan this.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-3">2.3 Funksional dasturlash</Link>.</p>
      </Section>
    </>
  );
}
