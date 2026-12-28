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
import { Gil } from "@/components/viz/1-13-gil";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.13",
  summary: "Python backend'da: tez yoziladi, kutubxonasi cheksiz, lekin hisobda sekin. GIL, asyncio, FastAPI, type hint va eng ko'p uchraydigan tuzoqlar.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["1-7", "1-9"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'kon rahbari so'raydi: "Tavsiyalar bo'limini sinab ko'raylik, ikki haftada chiqsin". Ma'lumotni tozalash, model o'qitish va uni API qilib berish kerak.
          Jamoa Python tanlaydi, chunki bu ishning <strong>katta qismi tayyor kutubxona</strong>. Olti oydan keyin esa o'sha servis yuklamani ko'tarolmayapti.
          Ikkala holat ham rost va ikkalasini oldindan bilish kerak.
        </p>
        <p>
          Python'ni Guido van Rossum yaratgan, birinchi versiyasi 1991-yilda chiqqan. Asosiy g'oyasi: <strong>kod yozilganidan ko'ra ko'proq o'qiladi</strong>.
          Hozir u ma'lumot tahlili va sun'iy intellektning asosiy tili, backend'da esa Django va FastAPI bilan mashhur.
        </p>
        <Callout type="info">
          <p>Python 2 qo'llab-quvvatlashi 2020-yilda tugagan. Har oktyabrda yangi 3.x chiqadi. Kodlar <strong>Python 3.14</strong> da ishga tushirilgan.</p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: dirijyor">
        <Callout type="analogy">
          <p>
            Python — orkestr dirijyori. O'zi skripka chalmaydi, lekin kim qachon chalishini oson va tushunarli ko'rsatadi. Musiqani esa ustalar chaladi: NumPy, PyTorch, baza
            drayverlari — C, C++ va Rust'da yozilgan tez kod.
          </p>
          <p>
            Dirijyorga "hamma notani o'zing chalib ber" desangiz, sekin chiqadi. Bu — og'ir hisobni oddiy Python siklida yozish. Va sahnada{" "}
            <strong>bitta tayoqcha</strong> bor: uni ushlab turgan odamgina boshqaradi. Bu — GIL, pastda ko'ramiz.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Python'ni Python qilgan to'rt narsa">
        <h3>1. Dinamik turlar, ixtiyoriy yozuv</h3>
        <p>
          Tur o'zgaruvchiga emas, qiymatga tegishli va ish vaqtida aniqlanadi. <strong>Type hint</strong> (<code>price: int</code>) yozish mumkin, lekin Python ularni{" "}
          <strong>tekshirmaydi</strong>. Tekshiruvni alohida vosita qiladi: <code>mypy</code> yoki <code>pyright</code>.
        </p>
        <h3>2. GIL: bir paytda bitta oqim</h3>
        <p>
          Odatdagi Python'da <strong>GIL</strong> (Global Interpreter Lock) degan qulf bor: Python kodini bir vaqtda faqat bitta oqim bajaradi. Kutish paytida qulf qo'yib yuboriladi.
          3.14 dan GIL'siz, <strong>free-threaded</strong> build rasman qo'llanadi, lekin u alohida o'rnatiladi va hamma kutubxona hali tayyor emas.
        </p>
        <h3>3. asyncio: bitta oqimda ko'p kutish</h3>
        <p>
          <code>async def</code> va <code>await</code> bor, ularni <strong>event loop</strong> boshqaradi: bitta oqim, minglab kutayotgan ish. C#'dan farqi: ortida oqimlar to'plami
          yo'q. Bitta funksiya loop'ni band qilsa, <strong>hamma</strong> to'xtaydi.
        </p>
        <h3>4. Ko'p process — odatdagi yechim</h3>
        <p>
          Bir nechta yadrodan foydalanish uchun servisning bir nechta nusxasi (<strong>worker</strong>) ochiladi. Har birining o'z xotirasi va o'z GIL'i bor. Demak, xotiradagi
          savat yoki hisoblagich nusxalar orasida umumiy emas: <Link href="/learn/1-6">1.6-darsdagi</Link> muammo bitta serverning o'zida paydo bo'ladi.
        </p>
      </Section>

      <Section id="vizual" title="GIL'ni o'z ko'zimiz bilan ko'ramiz">
        <Gil />
        <p>Xulosa: savol "ko'p oqim kerakmi?" emas, <strong>"ish qayerda bajariladi: Python kodida, C kodida yoki tashqarida?"</strong></p>
        <FlowDiagram
          title="Bitta server, uch worker"
          height={300}
          interval={2500}
          nodes={[
            { id: "c", label: "So'rovlar", icon: "📱", x: 11, y: 50 },
            { id: "m", label: "Uvicorn", icon: "🎛️", x: 40, y: 50 },
            { id: "w1", label: "Worker 1", icon: "🐍", x: 74, y: 17 },
            { id: "w2", label: "Worker 2", icon: "🐍", x: 74, y: 50 },
            { id: "w3", label: "Worker 3", icon: "🐍", x: 74, y: 83 },
          ]}
          steps={[
            { from: "c", to: "m", label: "GET /cart", note: "Bitta port, orqasida uchta alohida Python process." },
            { from: "m", to: "w1", label: "1-so'rov", note: "Har worker'da o'z event loop'i va o'z GIL'i bor: uch yadro band bo'la oladi." },
            { from: "c", to: "m", label: "GET /cart", note: "O'sha xaridorning keyingi so'rovi." },
            { from: "m", to: "w3", label: "savat yo'q", kind: "error", note: "Worker 3 ning xotirasi alohida. Savat Redis yoki bazada turishi kerak." },
            { from: "m", to: "w2", label: "boshqa so'rov", note: "Bitta worker yiqilsa, qolganlari ishlaydi, o'rniga yangisi ochiladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. To'liq kichik servis: FastAPI</h3>
        <p>
          <strong>FastAPI</strong> type hint'larni ishga soladi: ulardan kirish tekshiruvi, JSON va hujjat (<code>/docs</code> sahifasi) o'zi hosil bo'ladi. API oldingi
          darslardagidek.
        </p>
        <CodeTabs
          tabs={[
            { label: "Servis", content: <CodeBlock lang="python" title="shop.py" highlight={[17, 40, 54]} code={`import logging
from typing import Annotated, Protocol

from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel

log = logging.getLogger("shop")


class Product(BaseModel):
    id: str
    name: str
    price: int


class Store(Protocol):  # shu metodi bor har qanday klass yaraydi
    async def find(self, product_id: str) -> Product | None: ...


class MemoryStore:
    def __init__(self) -> None:
        self._data = {"kb-1": Product(id="kb-1", name="Klaviatura", price=350_000)}

    async def find(self, product_id: str) -> Product | None:
        return self._data.get(product_id)


store = MemoryStore()


def get_store() -> Store:
    return store


app = FastAPI(title="Do'kon")


@app.get("/api/products/{product_id}")
async def get_product(product_id: str, store: Annotated[Store, Depends(get_store)]) -> Product:
    product = await store.find(product_id)
    if product is None:
        raise HTTPException(404, "topilmadi")
    return product


@app.exception_handler(HTTPException)
async def http_error(_: Request, e: HTTPException) -> JSONResponse:
    return JSONResponse({"error": e.detail}, e.status_code)


@app.exception_handler(Exception)
async def broken(_: Request, e: Exception) -> JSONResponse:
    log.error("so'rov bajarilmadi", exc_info=e)  # tafsilot faqat logda
    return JSONResponse({"error": "ichki xato"}, 500)`} /> },
            { label: "Test", content: <CodeBlock lang="python" title="test_shop.py" highlight={[7, 22, 27]} code={`import pytest
from fastapi.testclient import TestClient

from shop import MemoryStore, Product, Store, app, get_store


class BrokenStore:
    async def find(self, product_id: str) -> Product | None:
        raise RuntimeError("baza javob bermadi: 10.0.0.5")


@pytest.mark.parametrize(
    ("store", "product_id", "code", "text"),
    [
        (MemoryStore(), "kb-1", 200, "Klaviatura"),
        (MemoryStore(), "zz", 404, "topilmadi"),
        (BrokenStore(), "kb-1", 500, "ichki xato"),
    ],
    ids=["bor", "yoq", "baza-yiqildi"],
)
def test_product(store: Store, product_id: str, code: int, text: str) -> None:
    app.dependency_overrides[get_store] = lambda: store
    client = TestClient(app, raise_server_exceptions=False)
    res = client.get(f"/api/products/{product_id}")
    assert res.status_code == code
    assert text in res.text
    assert "10.0.0.5" not in res.text  # ichki tafsilot tashqariga chiqmadi`} output={`test_shop.py::test_product[bor] PASSED
test_shop.py::test_product[yoq] PASSED
test_shop.py::test_product[baza-yiqildi] PASSED`} /> },
            { label: "pyproject.toml", content: <CodeBlock lang="toml" title="pyproject.toml" highlight={[11]} code={`[project]
name = "shop"
version = "1.0"
requires-python = ">=3.14"
dependencies = ["fastapi", "uvicorn"]

[dependency-groups]
dev = ["pytest", "httpx2", "mypy"]

[tool.mypy]
strict = true`} /> },
          ]}
        />
        <p>
          <code>Protocol</code> — Go'dagi interface kabi: <code>MemoryStore</code> hech narsadan meros olmagan, metodi mos kelgani uchun yaraydi. Buni ish vaqtida Python emas,{" "}
          <code>mypy</code> tekshiradi.
        </p>
        <CodeBlock lang="bash" title="o'rnatish va ishga tushirish" code={`
          uv sync                    # .venv ochadi, versiyalarni uv.lock ga yozadi
          uv run pytest -v
          uv run mypy shop.py test_shop.py
          uv run uvicorn shop:app --port 18080 &
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <p>
          <strong>Virtual muhit</strong> (<code>.venv</code>) — loyihaning o'z kutubxonalar papkasi. Usiz ikki loyiha bir xil kutubxonaning ikki versiyasini talashadi. <code>uv</code>{" "}
          uni o'zi boshqaradi, klassik yo'li <code>python -m venv</code> va <code>pip</code>.
        </p>

        <h3>2. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="python" title="quotes.py" highlight={[12, 22, 24]} code={`import asyncio
from dataclasses import dataclass


@dataclass(frozen=True)
class Quote:
    seller: str
    price: int


async def ask(seller: str, price: int, seconds: float) -> Quote:
    await asyncio.sleep(seconds)  # tarmoq o'rnida: event loop bo'sh
    return Quote(seller, price)


async def main() -> None:
    asks = [
        asyncio.create_task(ask("A do'kon", 355_000, 0.05)),
        asyncio.create_task(ask("B do'kon", 349_000, 0.12)),
        asyncio.create_task(ask("C do'kon", 310_000, 3)),  # juda sekin
    ]
    done, late = await asyncio.wait(asks, timeout=0.2)
    for task in late:
        task.cancel()  # wait o'zi bekor qilmaydi
    quotes = [task.result() for task in done]
    print("keldi:", len(quotes), "kechikdi:", len(late))
    print("eng arzoni:", min(quotes, key=lambda q: q.price))


asyncio.run(main())`} output={`keldi: 2 kechikdi: 1
eng arzoni: Quote(seller="B do'kon", price=349000)`} />
        <p><code>asyncio.wait</code> muddat tugagach kechikkanlarni shunchaki alohida to'plamda qaytaradi. Bekor qilish — sizning ishingiz, aks holda ular ishlayveradi.</p>

        <h3>3. Type hint nimani tekshiradi, nimani yo'q</h3>
        <CodeBlock lang="python" title="hints.py" highlight={[6]} code={`def total(price: int, qty: int) -> int:
    return price * qty


print(total(350_000, 2))
print(total("350", 2))  # tur noto'g'ri, lekin dastur ishlayveradi`} output={`700000
350350`} />
        <p>
          Ikkinchisi xato bermadi! Matnni 2 ga ko'paytirish Python'da takrorlash degani. Narx 350 350 bo'lib bazaga ketardi. <code>mypy</code> esa darrov topdi:
        </p>
        <CodeBlock lang="text" title="mypy hints.py" code={`
          hints.py:6: error: Argument 1 to "total" has incompatible type "str"; expected "int"  [arg-type]
        `} />
        <p>
          Lekin <code>mypy</code> tashqaridan kelgan JSON'ni ko'rmaydi. Chegarada <strong>Pydantic</strong> turadi: ma'lumotni ish vaqtida tekshiradi va aniq xato beradi.
        </p>
        <CodeBlock lang="python" title="order.py" highlight={[6, 11]} code={`from pydantic import BaseModel, Field, ValidationError


class Order(BaseModel):
    product_id: str
    qty: int = Field(gt=0, le=100)


print(Order.model_validate_json('{"product_id": "kb-1", "qty": 2}'))
try:
    Order.model_validate_json('{"product_id": "kb-1", "qty": -5}')
except ValidationError as e:
    print(e.errors()[0]["loc"], e.errors()[0]["msg"])`} output={`product_id='kb-1' qty=2
('qty',) Input should be greater than 0`} />
        <p>Qoida oddiy: ichkarida — mypy, chegarada — Pydantic.</p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Python sekinmi?</h3>
        <p>5 million qator uchun narx × soni yig'indisi. Bir xil natija, to'rt xil yozuv:</p>
        <BarChart
          title="5 000 000 qator bo'yicha tushum"
          source="O'z o'lchovimiz: Python 3.14, NumPy 2.5, Go 1.26, bitta oqim, 5 marta o'lchov medianasi. NumPy ma'lumoti oldindan massivga o'girilgan, o'girish vaqti kirmagan."
          unit="ms"
          data={[{ label: "Python, for sikli", value: 164 }, { label: "Python, sum()", value: 131 }, { label: "NumPy", value: 9.6 }, { label: "Go, for sikli", value: 3.5 }]}
        />
        <p>
          Oddiy sikl Go'dan taxminan 47 barobar sekin. Lekin ishni C kodiga topshirsangiz, farq 3 barobarga tushadi. ML shuning uchun Python'da: hisobni Python qilmaydi. Yaxshiroq
          muqobil ham bor: bunday yig'indini ko'pincha <strong>baza</strong>ning o'zi hisoblashi kerak.
        </p>
        <h3>Bitta time.sleep butun serverni to'xtatadi</h3>
        <LineChart
          title="Eng sekin so'rov qancha kutdi"
          source="O'z o'lchovimiz: FastAPI, Uvicorn, bitta worker, har so'rov 100 ms kutadi, hammasi bir vaqtda, 3 marta o'lchov medianasi."
          unit="ms"
          xLabel="Bir vaqtdagi so'rovlar"
          x={[10, 50, 100, 200]}
          series={[
            { name: "async + await", values: [108, 135, 171, 166] },
            { name: "async + time.sleep", values: [1009, 5046, 10088, 20170] },
            { name: "oddiy def + time.sleep", values: [141, 221, 340, 554] },
          ]}
        />
        <p>
          O'rtadagi holat eng yomoni: <code>async def</code> yozilgan, ichi esa bloklaydi. Bitta loop bor, so'rovlar <strong>birma-bir</strong> o'tdi. Oddiy <code>def</code> esa
          yaxshiroq chiqdi: FastAPI uni alohida oqimlarda (sukut bo'yicha 40 ta) bajaradi. Kutubxonangiz async emasmi? <code>def</code> yozing.
        </p>
        <p>
          Servis narxi: bitta worker ikki so'rovdan keyin <strong>58 MB</strong> xotira oldi, porti 0,67 s da ochildi. Go'da 8,6 MB, .NET'da 72 MB, Spring Boot'da 205 MB edi. Lekin yadrolar
          uchun worker'lar ko'paytirilsa, xotira ham shuncha marta ko'payadi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: tavsiyalar servisi (namunaviy)">
          <p>
            Model Python'da o'qitilgan, API ham FastAPI'da. Yuklama oshgach, p99 sakray boshladi. Profil ko'rsatdi: model tez ishlaydi, vaqtning ko'pi natijani Python siklida
            filtrlash va saralashga ketyapti, ustiga bu ish event loop ichida.
          </p>
          <p>
            <strong>Qaror:</strong> (1) filtr va saralash NumPy'ga ko'chirildi; (2) og'ir qism alohida process pool'ga chiqdi, loop bo'shadi; (3) mashhur tavsiyalar keshlanadi. Butun
            servisni Go'da qayta yozish taklifi rad etildi: model baribir Python'da qoladi.
          </p>
          <p>
            <strong>Chegara:</strong> savat, buyurtma va to'lov API'si boshqa tilda qoldi. Python kuchli joyda ishlatildi, hamma joyda emas.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🤖", title: "ML va LLM xizmatlari", body: "PyTorch, scikit-learn va deyarli har AI xizmatining rasmiy SDK'si Python'da birinchi chiqadi." },
            { icon: "📸", title: "Instagram", body: "Ommaga ma'lum eng yirik Django foydalanuvchilaridan biri. Python katta yuklamada ham ishlashi mumkin, lekin katta muhandislik evaziga." },
            { icon: "🧱", title: "Admin panel va CRUD", body: "Django bilan foydalanuvchilar, migratsiya va admin panel birinchi kuniyoq tayyor." },
            { icon: "🔧", title: "Skript va avtomatlashtirish", body: "Ma'lumot ko'chirish, hisobot, test vositalari. Kichik kod, tez natija." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: GIL nega bor va qayoqqa ketyapti?">
        <Callout type="senior">
          <p>
            <strong>Sababi — xotira.</strong> CPython har obyektda unga nechta havola borligini sanaydi (<strong>reference counting</strong>), nolga tushsa darrov o'chiradi. Ikki oqim bu
            sonni himoyasiz o'zgartirsa, hisob buziladi. Bitta umumiy qulf buni arzon hal qilgan va C kutubxonalar yozishni osonlashtirgan.
          </p>
          <p>
            <strong>GIL himoya emas.</strong> <code>count += 1</code> bir nechta amal, orada oqim almashishi mumkin. Umumiy holatga <code>threading.Lock</code> baribir kerak. Free-threaded
            build'da bunday yashirin xatolar tezroq yuzaga chiqadi.
          </p>
          <p>
            <strong>Free-threaded'ga o'tish kerakmi?</strong> Bizning sinovda bitta oqim tezligi deyarli bir xil chiqdi, 4 oqimda esa 4,5 barobar yutuq bo'ldi. Lekin bitta kutubxona ham unga
            tayyor bo'lmasa, import paytida GIL qayta yoqilishi mumkin. Avval barcha paketlarni tekshiring, <code>sys._is_gil_enabled()</code> bilan tasdiqlang.
          </p>
          <p>
            <strong>To'xtash.</strong> Uvicorn SIGTERM'da boshlangan so'rovni kutadi: 1,5 soniyalik so'rov ustida sinadik, javob 200 bilan yetib keldi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Python, qachon emas?">
        <Compare
          head={["Vaziyat", "Python mosmi?", "Sababi"]}
          rows={[
            ["ML, tahlil, LLM bilan ishlash", "Ha", "Ekotizimda raqobatchisi yo'q"],
            ["Tez prototip, ichki vosita", "Ha", "Kam kod, admin panel tayyor"],
            ["Ko'p kutadigan API", "Ha, async bilan", "Bloklaydigan chaqiruv bo'lmasa"],
            ["Sof Python'da og'ir hisob", "Yo'q", "NumPy, boshqa til yoki baza"],
            ["Yuz minglab doimiy ulanish", "Odatda yo'q", "Go yoki Elixir arzonroq"],
            ["Katta jamoa, uzoq umr", "Intizom bilan", "mypy strict va testlar shart"],
          ]}
        />
        <h3>FastAPI yoki Django?</h3>
        <Compare
          head={["Mezon", "FastAPI", "Django"]}
          rows={[
            ["Falsafa", "Kichik yadro, qolganini tanlaysiz", "Hammasi ichida"],
            ["Eng qulay ish", "API, ML modelini berish", "Admin panelli sayt, CRUD"],
            ["Baza", "SQLAlchemy yoki boshqasi", "O'z ORM'i va migratsiyasi"],
            ["Async", "Boshidan", "Bor, lekin hamma qismi emas"],
            ["Xavf", "Har loyiha har xil tuzilgan", "Framework yo'lidan chiqish qiyin"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: loop bloklanadi"
          goodLabel="Yaxshi: async client yoki oqim"
          bad={<CodeBlock lang="python" code={`
            @app.get("/stock/{id}")
            async def stock(id: str):
                # requests async emas:
                # hamma so'rov kutadi
                r = requests.get(url + id)
                return r.json()
          `} />}
          good={<CodeBlock lang="python" code={`
            @app.get("/stock/{id}")
            async def stock(id: str):
                r = await http.get(
                    url + id, timeout=2)
                return r.json()

            # async bo'lmasa:
            # await asyncio.to_thread(f, id)
          `} />}
        />
        <DoDont
          badLabel="Yomon: hamma narsani yutish"
          goodLabel="Yaxshi: aniq xato, sababi bilan"
          bad={<CodeBlock lang="python" code={`
            try:
                price = load_price(id)
            except:
                price = 0  # tekin sotdik
          `} />}
          good={<CodeBlock lang="python" code={`
            try:
                price = load_price(id)
            except TimeoutError as e:
                raise PriceUnavailable(id) from e
          `} />}
        />
        <ul>
          <li>Har loyihaga virtual muhit va lock fayl. Tizim Python'iga <code>pip install</code> qilmang.</li>
          <li>CI'da <code>mypy --strict</code> (yoki pyright), <code>ruff</code> va <code>pytest</code>.</li>
          <li>Pul uchun <code>int</code> yoki <code>Decimal</code>, hech qachon <code>float</code>.</li>
          <li>Worker soni protsessorga qarab tanlanadi, keyin xotira yetishini tekshiring.</li>
          <li>Og'ir ishni so'rov ichida emas, <Link href="/learn/1-7">navbat</Link> orqali bajaring: Celery, Dramatiq yoki RQ.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Umumiy sukut qiymati">
          <p>Python'ning eng mashhur tuzog'i. Ikki xil xaridor, lekin savat bitta:</p>
        </Callout>
        <CodeBlock lang="python" title="default.py" highlight={[1]} code={`def add(item, cart=[]):  # ro'yxat bir marta, def bajarilganda yaratiladi
    cart.append(item)
    return cart


print(add("kb-1"))
print(add("ms-1"))  # boshqa xaridor!`} output={`['kb-1']
['kb-1', 'ms-1']`} />
        <p>
          Sukut qiymati har chaqiruvda emas, funksiya e'lon qilinganda <strong>bir marta</strong> yaratiladi. Serverda bu bir foydalanuvchining ma'lumoti boshqasiga o'tishi degani.
        </p>
        <Callout type="warning" title="await unutildi, ish bajarilmadi">
          <p>Coroutine funksiyani chaqirish uni ishga tushirmaydi, faqat obyekt yaratadi:</p>
        </Callout>
        <CodeBlock lang="python" title="lost.py" highlight={[9]} code={`import asyncio


async def send_email() -> None:
    print("xat ketdi")


async def main() -> None:
    send_email()  # await unutildi
    print("buyurtma qabul qilindi")


asyncio.run(main())`} output={`RuntimeWarning: coroutine 'send_email' was never awaited
buyurtma qabul qilindi`} />
        <p>Xato emas, faqat ogohlantirish: logda ko'rinmay ketishi oson. Xat esa ketmadi. <code>mypy</code> buni ishga tushirmasdan topdi: <code>Are you missing an await?</code></p>
        <Callout type="warning" title="Worker'lar xotirasini umumiy deb o'ylash">
          <p>Bitta worker bilan sinalgan "oddiy lug'atdagi kesh" 4 worker'da to'rt xil javob beradi. Umumiy holat tashqarida tursin.</p>
        </Callout>
        <Callout type="warning" title="create_task natijasini tashlab yuborish">
          <p>
            Event loop vazifani kuchsiz havola bilan ushlaydi: o'zgaruvchida saqlanmagan vazifa yarim yo'lda yo'qolishi mumkin. Uni saqlang yoki <code>asyncio.TaskGroup</code> ishlating, u
            Kotlin'dagi <Link href="/learn/1-11">coroutineScope</Link> ga o'xshaydi.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "GIL nima va backend'ga qanday ta'sir qiladi?", a: <p>CPython'da bir paytda faqat bitta oqim Python bytecode'ini bajarishiga ruxsat beradigan qulf. I/O kutishda qo'yib yuboriladi, shuning uchun odatiy API'ga kam xalaqit beradi. Python'dagi og'ir hisobni oqimlar tezlashtirmaydi: process'lar, C kutubxona yoki free-threaded build kerak.</p> },
            { q: "threading, asyncio va multiprocessing: qachon qaysi biri?", a: <p>Ko'p tarmoq kutishi va async kutubxona bor — asyncio. Bloklaydigan eski kutubxona — oqimlar. Python'dagi hisob — process'lar. Ko'pincha aralashtiriladi: async servis, og'ir qismi process pool'da.</p> },
            { q: "FastAPI'da def va async def farqi?", a: <p>async def event loop'da bajariladi, ichida bloklaydigan chaqiruv bo'lmasligi kerak. Oddiy def alohida oqimlar to'plamida bajariladi, bloklasa ham loop bo'sh qoladi, lekin oqimlar soni cheklangan.</p> },
            { q: "Type hint'lar ish vaqtida ishlaydimi?", a: <p>O'zi tekshirmaydi, faqat ma'lumot sifatida saqlanadi. mypy va pyright ularni kod ishlamasdan tekshiradi, Pydantic va FastAPI esa ish vaqtida o'qib, kirish ma'lumotini tekshiradi.</p> },
            { q: "Generator nima va qachon foydali?", a: <p>yield bilan qiymatlarni bittadan beradigan funksiya. Hammasini xotiraga yig'maydi, shuning uchun katta fayl yoki baza natijasini qayta ishlashda qulay. Kamchiligi: bir marta aylanib chiqiladi.</p> },
            { q: "Python servisi sekin. Nimadan boshlaysiz?", a: <p>O'lchashdan: profiler bilan vaqt qayerga ketayotganini topaman. Ko'pincha bu baza so'rovlari yoki tashqi chaqiruv bo'ladi, til emas. Hisob bo'lsa, algoritm, NumPy, keyin faqat o'sha qismni boshqa tilga chiqarish.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Oddiy Python, 4 oqim, har biri og'ir for sikli. Bitta oqimga nisbatan?", options: ["4 barobar tez", "Tezlashmaydi, biroz sekinlashishi mumkin", "Xato beradi"], answer: 1, explain: "GIL bir paytda bitta oqimni qo'yadi. O'lchovda 1156 ms o'rniga 1414 ms chiqdi." },
            { q: "async def ichida time.sleep(0.1), bir vaqtda 100 so'rov, bitta worker. Oxirgisi qancha kutadi?", options: ["0,1 soniya", "Taxminan 10 soniya", "1 soniya"], answer: 1, explain: "Loop band, so'rovlar navbat bilan o'tadi: 100 × 0,1 s." },
            { q: "def total(price: int) ga matn berildi. Python nima qiladi?", options: ["TypeError beradi", "Tekshirmaydi, davom etadi", "Matnni songa o'giradi"], answer: 1, explain: "Type hint'ni mypy tekshiradi, Python'ning o'zi emas." },
            { q: "def add(item, cart=[]) nega xavfli?", options: ["Ro'yxat sekin", "Bitta ro'yxat hamma chaqiruvga umumiy", "Sintaksis xatosi"], answer: 1, explain: "U funksiya e'lon qilinganda bir marta yaratiladi. None va ichida yangi ro'yxat ishlating." },
            { q: "Hisoblagich xotirada, servis 4 worker bilan ishlayapti. Nima bo'ladi?", options: ["To'g'ri sanaydi", "Har worker o'zinikini sanaydi", "GIL sababli qotadi"], answer: 1, explain: "Worker — alohida process, xotirasi ham alohida." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Buzuq qatorlar bilan hisobot"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="python" title="lines.py" highlight={[9, 10]} code={`from collections import defaultdict
from collections.abc import Iterable, Iterator


def rows(lines: Iterable[str]) -> Iterator[tuple[str, int]]:
    for number, line in enumerate(lines, 1):
        try:
            category, total = line.strip().split(";")
            yield category, int(total)  # bitta qator beradi va kutadi
        except ValueError:
            print(f"{number}-qator buzuq: {line.strip()!r}")


def by_category(lines: Iterable[str]) -> dict[str, int]:
    totals: defaultdict[str, int] = defaultdict(int)
    for category, total in rows(lines):
        totals[category] += total
    return dict(totals)


print(by_category(["klaviatura;700000", "sichqoncha;360000", "xato", "klaviatura;500000"]))`} output={`3-qator buzuq: 'xato'
{'klaviatura': 1200000, 'sichqoncha': 360000}`} />
              <p>
                <code>rows</code> — generator: qatorni bittadan beradi. Ro'yxat o'rniga <code>open("savdo.csv")</code> bersangiz ham ishlaydi va gigabaytli fayl xotiraga to'liq
                yuklanmaydi.
              </p>
            </>
          }
        >
          <p>
            <code>turkum;summa</code> ko'rinishidagi qatorlardan har turkum jamini hisoblang. Buzuq qator dasturni to'xtatmasin, raqami bilan chop etilsin. O'qish uchun generator
            yozing.
          </p>
        </Exercise>
        <Exercise
          title="2. Muddatli kesh dekoratori"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="python" title="cached.py" highlight={[10, 15, 27]} code={`import time
from collections.abc import Callable
from functools import wraps


def cached[**P, T](ttl: float, clock: Callable[[], float] = time.monotonic):
    def decorate(func: Callable[P, T]) -> Callable[P, T]:
        data: dict[object, tuple[float, T]] = {}

        @wraps(func)  # asl nom va hujjat saqlanadi
        def wrapper(*args: P.args, **kwargs: P.kwargs) -> T:
            key = (args, tuple(sorted(kwargs.items())))
            if key in data and clock() < data[key][0]:
                return data[key][1]
            value = func(*args, **kwargs)  # xato chiqsa, keshga yozilmaydi
            data[key] = (clock() + ttl, value)
            return value

        return wrapper

    return decorate


now = 0.0  # testda soatni o'zimiz suramiz


@cached(ttl=60, clock=lambda: now)
def rate(currency: str) -> int:
    print(f"  bazaga borildi: {currency}")
    return 12_000


rate("USD")
rate("USD")
now = 61
rate("USD")
print(rate.__name__)`} output={`  bazaga borildi: USD
  bazaga borildi: USD
rate`} />
              <p>
                Uch chaqiruvdan ikkitasi bazaga bordi: ikkinchisi keshdan olindi, uchinchisida muddat o'tgan edi. Soatni parametr qilganimiz uchun test 60 soniya kutmadi. Cheklovi: eski
                kalitlar o'chirilmaydi va har worker'ning keshi alohida.
              </p>
            </>
          }
        >
          <p>
            <strong>Dekorator</strong> — funksiyani o'rab, unga xulq qo'shadigan funksiya, <code>@nom</code> bilan yoziladi. <code>@cached(ttl=60)</code> yozing: bir xil argument
            bilan 60 soniya ichida asl funksiya qayta chaqirilmasin. Xato keshlanmasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Python tez yoziladi va ML dunyosining asosiy tili, sof hisobda esa sekin: og'ir ishni C kutubxonaga bering.",
            "GIL kutishga xalaqit bermaydi, Python'dagi hisobni parallel qilmaydi.",
            "Yadrolar uchun bir nechta worker ochiladi, xotirasi umumiy emas.",
            "async ichida bloklaydigan chaqiruv butun worker'ni to'xtatadi.",
            "Type hint'ni mypy tekshiradi, tashqi ma'lumotni Pydantic.",
            "Sukut qiymatiga ro'yxat yoki lug'at qo'ymang.",
            "Virtual muhit va lock fayl — har loyihada birinchi qadam.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-14">1.14 JavaScript / TypeScript (Node.js)</Link>.</p>
      </Section>
    </>
  );
}
