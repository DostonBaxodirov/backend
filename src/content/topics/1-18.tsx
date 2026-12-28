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
import { SupervisorTree } from "@/components/viz/1-18-supervisor";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.18",
  summary: "Elixir va BEAM: millionlab yengil process, xabarlar, supervisor va \"yiqilsa yiqilsin\" falsafasi. Phoenix servisi, GenServer tuzog'i va qachon tanlash.",
  level: "o'rta",
  minutes: 40,
  prerequisites: ["1-6", "1-9"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Chat serverida 100 000 kishi ulangan. Bittasining xabari dasturdagi xatoni uyg'otdi. Ko'p tillarda savol shunday: butun server yiqiladimi? Elixir'da esa javob oddiy: o'sha
          bitta odamning ulanishi uziladi va qayta tiklanadi, qolgan 99 999 kishi <strong>hech narsa sezmaydi</strong>.
        </p>
        <p>
          Buning ildizi telefoniyada. 1980-yillarda Ericsson telefon stansiyalari uchun <strong>Erlang</strong> tilini yaratgan: minglab qo'ng'iroq birga ketadi, biri uzilsa, boshqasiga
          tegmasligi shart. <strong>Elixir</strong> ni José Valim 2010-yillar boshida shu mashina (<strong>BEAM</strong>) ustiga qurgan: poydevor eski va sinalgan, sintaksis zamonaviy.
        </p>
        <Callout type="info">
          <p>
            Dars bitta savol atrofida: <strong>xatoni oldini olish o'rniga, undan tez tiklansak-chi?</strong> Kodlar Elixir 1.20 va Phoenix'da ishga tushirilgan.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: call-markaz">
        <Callout type="analogy">
          <p>
            Call-markazda har operatorning o'z stoli va daftari bor. Birovning daftariga <strong>yozib bo'lmaydi</strong>, faqat xat tashlash mumkin. Operator xatlarni navbat bilan
            o'qiydi. Birining tobi qochsa, boshliq o'rniga darrov yangi odam o'tqazadi, zal ishlashda davom etadi.
          </p>
          <p>
            Operator — <strong>process</strong>, daftar — uning xotirasi, xat — xabar, boshliq — <strong>supervisor</strong>. Bir narsaga e'tibor bering: yangi operator{" "}
            <strong>toza daftar</strong> bilan keladi. Muhim yozuvlar arxivda, ya'ni bazada turishi kerak.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Elixir'ni Elixir qilgan to'rt narsa">
        <h3>1. Yengil process'lar</h3>
        <p>
          Bu operatsion tizim process'i emas, BEAM ichidagi kichik birlik. Har birining <strong>o'z xotirasi va o'z GC'si</strong> bor. Go'dagi{" "}
          <Link href="/learn/1-9">goroutine</Link> dan asosiy farqi shu: umumiy xotira yo'q, demak data race ham yo'q.
        </p>
        <h3>2. Xabarlar</h3>
        <p>
          Process'lar faqat <strong>xabar</strong> orqali gaplashadi. Xabar nusxalanib, qabul qiluvchining pochta qutisiga (mailbox) tushadi. U xatlarni bittadan ishlaydi, qulf (mutex)
          kerak emas.
        </p>
        <h3>3. Let it crash</h3>
        <p>
          "Yiqilsa yiqilsin" beparvolik emas. Kutilgan xato (mahsulot topilmadi) oddiy qiymat bilan qaytariladi. <strong>Kutilmagan</strong> xatoda esa buzuq holat bilan davom etish
          o'rniga process o'chadi va supervisor uni toza holatda qayta ochadi.
        </p>
        <h3>4. O'zgarmas ma'lumot va moslashtirish</h3>
        <p>
          Ma'lumot hech qachon joyida o'zgarmaydi, har amal yangisini qaytaradi. <strong>Pattern matching</strong> esa ma'lumotning shaklini <code>=</code>, <code>case</code> va funksiya
          boshida to'g'ridan-to'g'ri tekshiradi. <code>|{">"}</code> belgisi chapdagi natijani keyingi funksiyaga birinchi argument qilib beradi.
        </p>
      </Section>

      <Section id="vizual" title="Yiqilgandan keyin nima bo'ladi?">
        <FlowDiagram
          title="Phoenix'da xatoli so'rov"
          height={300}
          interval={2600}
          nodes={[
            { id: "a", label: "Ali", icon: "📱", x: 11, y: 24 },
            { id: "v", label: "Vali", icon: "📱", x: 11, y: 80 },
            { id: "pa", label: "Ali process'i", icon: "⚙️", x: 48, y: 24 },
            { id: "pv", label: "Vali process'i", icon: "⚙️", x: 48, y: 80 },
            { id: "s", label: "Supervisor", icon: "🛡️", x: 86, y: 52 },
          ]}
          steps={[
            { from: "a", to: "pa", label: "ulanish", note: "Har ulanishga alohida process ochiladi." },
            { from: "v", to: "pv", label: "ulanish", note: "Valiniki boshqa: xotirasi va GC'si ham alohida." },
            { from: "pa", to: "s", label: "💥 yiqildi", note: "Ali kodida kutilmagan xato chiqdi. Process o'ladi, xotirasi darrov bo'shaydi." },
            { from: "pv", to: "v", label: "javob", note: "Vali hech narsa sezmadi: umumiy xotira yo'q, buziladigan narsa ham yo'q." },
            { from: "a", to: "pa", label: "qayta ulandi", note: "Ali yangi, toza process bilan davom etadi. Xato jurnalda qoldi." },
          ]}
        />
        <p>
          Uzoq yashaydigan process'larni (kesh, ulanishlar) <strong>supervisor</strong> kuzatadi. Biri yiqilsa, kimlarni birga yangilash <strong>strategiyaga</strong> bog'liq.
          Ro'yxatdagi tartib ham muhim:
        </p>
        <SupervisorTree />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Moslashtirish va quvur</h3>
        <CodeTabs
          tabs={[
            { label: "Buyurtma", content: <CodeBlock lang="elixir" title="order.exs" highlight={[2, 4, 9]} code={`defmodule Order do
  def total(%{items: items} = order) do
    items
    |> Enum.map(fn {price, qty} -> price * qty end)
    |> Enum.sum()
    |> discount(order)
  end

  defp discount(sum, %{code: "SALE50"}) when sum >= 100_000, do: sum - 50_000
  defp discount(sum, _order), do: sum
end

IO.puts(Order.total(%{items: [{350_000, 1}, {60_000, 2}], code: "SALE50"}))
IO.puts(Order.total(%{items: [{60_000, 1}], code: "SALE50"}))
IO.puts(Order.total(%{items: [{60_000, 1}]}))`} output={`420000
60000
60000`} /> },
            { label: "O'zgarmaslik", content: <CodeBlock lang="elixir" title="immutable.exs" highlight={[2, 8, 11]} code={`cart = ["kb-1"]
bigger = ["ms-2" | cart]

IO.inspect(cart)
IO.inspect(bigger)

total = 0
Enum.each([350_000, 60_000], fn price -> total = total + price end)
IO.inspect(total)

IO.inspect(Enum.reduce([350_000, 60_000], 0, fn price, sum -> sum + price end))`} output={`["kb-1"]
["ms-2", "kb-1"]
0
410000`} /> },
          ]}
        />
        <p>
          <code>discount</code> ikki marta yozilgan: promokod bor va summa yetarli bo'lsa birinchisi, aks holda ikkinchisi. <code>if</code> yo'q. Ikkinchi tabda{" "}
          <code>total</code> <strong>0</strong> bo'lib qoldi: ichkaridagi <code>total</code> — yangi o'zgaruvchi, tashqisiga tegmaydi. Yig'ish uchun <code>Enum.reduce</code>.
        </p>

        <h3>2. Process va xabar</h3>
        <CodeBlock lang="elixir" title="process.exs" highlight={[4, 10, 14]} code={`parent = self()

pid =
  spawn(fn ->
    receive do
      {:price, id, from} -> send(from, {:ok, id, 350_000})
    end
  end)

send(pid, {:price, "kb-1", parent})

receive do
  {:ok, id, price} -> IO.puts("#{id}: #{price}")
after
  1_000 -> IO.puts("javob kelmadi")
end

IO.puts("tirikmi: #{Process.alive?(pid)}")`} output={`kb-1: 350000
tirikmi: false`} />
        <p>
          Ishini tugatgan process o'zi yo'qoladi. Amalda <code>spawn</code> va <code>receive</code> qo'lda kam yoziladi, tayyor qolip bor.
        </p>

        <h3>3. GenServer: holatni egallagan process</h3>
        <p>
          <strong>GenServer</strong> — holat saqlaydigan va savollarga javob beradigan process qolipi. 3 ta tovar, 1000 ta parallel xaridor:
        </p>
        <CodeBlock lang="elixir" title="stock.exs" highlight={[6, 13, 14]} code={`defmodule Stock do
  use GenServer

  # Tashqi API: chaqiruvchining process'ida ishlaydi
  def start_link(count), do: GenServer.start_link(__MODULE__, count, name: __MODULE__)
  def take, do: GenServer.call(__MODULE__, :take)

  # Ichki qism: Stock process'ida, xabarlar navbat bilan
  @impl true
  def init(count), do: {:ok, count}

  @impl true
  def handle_call(:take, _from, 0), do: {:reply, {:error, :sold_out}, 0}
  def handle_call(:take, _from, count), do: {:reply, :ok, count - 1}
end

{:ok, _} = Stock.start_link(3)

1..1000
|> Task.async_stream(fn _ -> Stock.take() end, max_concurrency: 1000)
|> Enum.frequencies_by(fn {:ok, reply} -> reply end)
|> IO.inspect()`} output={`%{:ok => 3, {:error, :sold_out} => 997}`} />
        <p>
          Qulfsiz ham aynan 3 ta sotildi, chunki xabarlar bittadan ishlandi. Lekin bu <strong>bitta serverda</strong> to'g'ri. Ikki nusxa ishlasa, har birida o'z ombori bo'ladi, shuning
          uchun haqiqiy sotuvda bazaga tayaning.
        </p>

        <h3>4. Supervisor ishda</h3>
        <CodeBlock lang="elixir" title="supervisor.exs" highlight={[9, 15]} code={`Logger.configure(level: :none)

defmodule Counter do
  use Agent
  def start_link(_), do: Agent.start_link(fn -> 0 end, name: __MODULE__)
  def add, do: Agent.get_and_update(__MODULE__, &{&1 + 1, &1 + 1})
end

{:ok, _} = Supervisor.start_link([Counter], strategy: :one_for_one)

Counter.add()
IO.puts("oldin: #{Counter.add()}")
old = Process.whereis(Counter)

Process.exit(old, :kill)
Process.sleep(50)

IO.puts("yangi process: #{Process.whereis(Counter) != old}")
IO.puts("keyin: #{Counter.add()}")`} output={`oldin: 2
yangi process: true
keyin: 1`} />
        <p>Process o'zi qaytdi, lekin hisob <strong>yana 1 dan</strong> boshlandi. Yo'qolmasligi kerak bo'lgan holatni bazaga yozing.</p>

        <h3>5. To'liq kichik servis: Phoenix</h3>
        <p>
          <strong>Phoenix</strong> — Elixir'ning asosiy web framework'i. Bu yerda ham kutilgan xato qiymat bo'lib qaytadi, uni <code>FallbackController</code> javobga aylantiradi:
        </p>
        <CodeTabs
          tabs={[
            { label: "Controller", content: (
              <>
                <CodeBlock lang="elixir" title="product_controller.ex" highlight={[4, 7, 16]} code={`defmodule ShopWeb.ProductController do
  use ShopWeb, :controller

  action_fallback ShopWeb.FallbackController

  def show(conn, %{"id" => id}) do
    with {:ok, product} <- Shop.Store.find(id) do
      json(conn, product)
    end
  end
end

defmodule ShopWeb.FallbackController do
  use ShopWeb, :controller

  def call(conn, {:error, :not_found}) do
    conn |> put_status(404) |> json(%{error: "topilmadi"})
  end
end`} />
                <CodeBlock lang="elixir" title="error_json.ex" highlight={[3]} code={`defmodule ShopWeb.ErrorJSON do
  # Kutilmagan xatoda Phoenix shu yerga keladi, tafsilot faqat jurnalda
  def render("500.json", _assigns), do: %{error: "ichki xato"}

  def render(template, _assigns) do
    %{error: Phoenix.Controller.status_message_from_template(template)}
  end
end`} />
              </>
            ) },
            { label: "Ombor", content: <CodeBlock lang="elixir" title="store.ex" highlight={[2, 16]} code={`defmodule Shop.Store do
  @callback find(id :: String.t()) :: {:ok, map()} | {:error, :not_found}

  # Testda config orqali boshqasi qo'yiladi
  def find(id), do: impl().find(id)
  defp impl, do: Application.get_env(:shop, :store, Shop.MemoryStore)
end

defmodule Shop.MemoryStore do
  @behaviour Shop.Store
  @products %{"kb-1" => %{id: "kb-1", name: "Klaviatura", price: 350_000}}

  @impl true
  def find(id) do
    case @products do
      %{^id => product} -> {:ok, product}
      _ -> {:error, :not_found}
    end
  end
end`} /> },
            { label: "Marshrut", content: <CodeBlock lang="elixir" title="router.ex" highlight={[10]} code={`defmodule ShopWeb.Router do
  use ShopWeb, :router

  pipeline :api do
    plug :accepts, ["json"]
  end

  scope "/api", ShopWeb do
    pipe_through :api
    get "/products/:id", ProductController, :show
  end
end`} /> },
            { label: "Test", content: <CodeBlock lang="elixir" title="product_controller_test.exs" highlight={[4, 25, 28]} code={`defmodule ShopWeb.ProductControllerTest do
  use ShopWeb.ConnCase

  defmodule BrokenStore do
    @behaviour Shop.Store
    @impl true
    def find(_id), do: raise("10.0.0.5 ulanmadi")
  end

  test "bor mahsulot", %{conn: conn} do
    conn = get(conn, "/api/products/kb-1")
    assert %{"price" => 350_000} = json_response(conn, 200)
  end

  test "yoq mahsulot", %{conn: conn} do
    conn = get(conn, "/api/products/zz")
    assert json_response(conn, 404) == %{"error" => "topilmadi"}
  end

  test "baza yiqilsa sir chiqmaydi", %{conn: conn} do
    Application.put_env(:shop, :store, BrokenStore)
    on_exit(fn -> Application.delete_env(:shop, :store) end)

    {500, _headers, body} =
      assert_error_sent(500, fn -> get(conn, "/api/products/kb-1") end)

    assert body =~ "ichki xato"
    refute body =~ "10.0.0.5"
  end
end`} output={`* test yoq mahsulot (13.8ms)
* test baza yiqilsa sir chiqmaydi (1.8ms)
* test bor mahsulot (0.1ms)

Result: 3 passed`} /> },
          ]}
        />
        <CodeBlock lang="bash" title="sinaymiz" code={`
          mix archive.install hex phx_new      # mix — yig'uvchi, hex — paketlar ombori
          mix phx.new shop --no-ecto --no-html --no-assets --no-mailer
          mix test
          MIX_ENV=prod mix release             # Elixir'siz ham ishlaydigan papka
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <p>
          <code>^id</code> — "yangi qiymat berma, bor <code>id</code> bilan solishtir" degani. Kontrollerda <code>try</code> yo'q: ombor yiqilsa, faqat shu so'rovning process'i to'xtaydi va
          Phoenix 500 qaytaradi.
        </p>

        <h3>6. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="elixir" title="quotes.exs" highlight={[10, 11]} code={`fetch = fn {name, delay, price} ->
  Process.sleep(delay) # tarmoq o'rnida
  {name, price}
end

sellers = [{"A do'kon", 50, 352_000}, {"B do'kon", 120, 349_000}, {"C do'kon", 2_000, 340_000}]

quotes =
  sellers
  |> Enum.map(&Task.async(fn -> fetch.(&1) end))
  |> Task.yield_many(timeout: 200, on_timeout: :kill_task)
  |> Enum.flat_map(fn
    {_task, {:ok, quote}} -> [quote]
    {_task, _} -> []
  end)

{name, price} = Enum.min_by(quotes, &elem(&1, 1))
IO.puts("keldi: #{length(quotes)} kechikdi: #{length(sellers) - length(quotes)}")
IO.puts("eng arzoni: #{name} #{price}")`} output={`keldi: 2 kechikdi: 1
eng arzoni: B do'kon 349000`} />
        <p>
          <code>on_timeout: :kill_task</code> kechikkan process'ni butunlay o'chiradi. Xotira umumiy bo'lmagani uchun uni istalgan joyda to'xtatish boshqalarning ma'lumotini buzmaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Og'ir ish yengilini to'sadimi?</h3>
        <p>
          BEAM har process'ga kichik ulush beradi va u tugasa, majburan almashtiradi (<strong>preemptive</strong> rejalash). 2 ta oqim, 4 ta og'ir hisob; 20 ms dan keyin bitta juda
          yengil ish yuborildi:
        </p>
        <CodeBlock lang="elixir" title="fair.exs" highlight={[9, 12]} code={`defmodule Heavy do
  def fib(n) when n < 2, do: n
  def fib(n), do: fib(n - 1) + fib(n - 2)
end

ms = fn -> System.monotonic_time(:millisecond) end
start = ms.()

heavy = for _ <- 1..4, do: Task.async(fn -> Heavy.fib(38) end)
Process.sleep(20)

Task.await(Task.async(fn -> :ok end)) # eng yengil so'rov
IO.puts("yengil so'rov: #{ms.() - start} ms")

Task.await_many(heavy)
IO.puts("og'ir ishlar: #{ms.() - start} ms")`} output={`yengil so'rov: 22 ms
og'ir ishlar: 678 ms`} />
        <p>
          Yengil ish 2 ms da bajarildi, og'irlari esa hali yarmiga ham yetmagan edi. <Link href="/learn/1-17">Rust darsida</Link> shunday vaziyatda bloklangan Tokio oqimlari uni 600 ms
          kuttirgan edi. Elixir'ning kuchi — tezlik emas, <strong>tekis kechikish</strong>.
        </p>
        <h3>GenServer — bitta kassa</h3>
        <p>Har so'rovga 10 ms ish. Hammasi bitta GenServer orqali o'tsa va har biri o'z process'ida ishlasa:</p>
        <LineChart
          title="Hamma so'rov qachon tugadi"
          source="O'z o'lchovimiz: Elixir 1.20, Docker (Alpine), i5-12400, har ish 10 ms kutish, 3 marta o'lchov medianasi."
          unit="ms"
          xLabel="Bir vaqtdagi so'rovlar"
          x={[1, 10, 50, 100]}
          series={[
            { name: "Bitta GenServer", values: [11, 110, 550, 1100] },
            { name: "Har biri o'z process'ida", values: [11, 11, 11, 12] },
          ]}
        />
        <h3>Narxi: hisob va xotira</h3>
        <BarChart
          title="5 million qator yig'indisi"
          source="O'z o'lchovlarimiz, i5-12400, bitta oqim. Elixir'da ro'yxat, Go va Node'da massiv ustida; Python — oddiy sikl."
          unit="ms"
          data={[{ label: "Go", value: 3.5 }, { label: "Node.js", value: 7.3 }, { label: "Elixir", value: 22 }, { label: "Python", value: 164 }]}
        />
        <p>
          Phoenix servisi 164 MB xotira oldi va 0,6 soniyada tayyor bo'ldi. Kutib turgan 100 000 ta process 267 MB: bittasiga 2,7 KB, Rust vazifasidan ancha qimmat, lekin har biri to'liq
          himoyalangan. SHA-256 ishi esa Go bilan bir xil darajada (12 oqimda 82 ms), chunki uni C kutubxonasi bajaradi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: kuryerni xaritada kuzatish (namunaviy)">
          <p>
            Do'kon xaridorga kuryerni jonli ko'rsatmoqchi: 30 000 ochiq ulanish, kuryerlar har 3 soniyada joyini yuboradi. Birinchi variantda telefonlar har 3 soniyada so'rov yuborardi,
            ya'ni soniyasiga 10 000 so'rov, ko'pida yangilik yo'q.
          </p>
          <p>
            <strong>Yechim:</strong> Phoenix Channels. Har ulanish — bitta process, har yetkazish — bitta mavzu (<code>delivery:7</code>). Kuryer yozadi, PubSub faqat shu mavzuga
            obunachilarga tarqatadi. Serverlar bir-biriga ulangan, xaridor va kuryer turli serverda bo'lsa ham ishlaydi.
          </p>
          <p>
            <strong>Tuzoq:</strong> dastlab hamma joylashuv bitta GenServer'dan o'tardi. Kechki payt uning pochta qutisi 200 000 xabarga yetdi va xarita bir daqiqaga orqada qoldi.
            Har yetkazishga alohida process ochilgach, navbat yo'qoldi. Endi mailbox uzunligi monitoringda.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "💬", title: "Chat", body: "WhatsApp serverlari Erlang'da, Discord esa Elixir'dan keng foydalanadi." },
            { icon: "📡", title: "Jonli sahifa", body: "LiveView: interaktiv sahifa, JavaScript juda kam, holat serverda." },
            { icon: "🐇", title: "Infratuzilma", body: "RabbitMQ xabar brokeri Erlang'da yozilgan." },
            { icon: "🔌", title: "IoT", body: "Minglab qurilma bilan doimiy aloqa, Nerves bilan qurilmaning o'zida ham." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: chegaralar">
        <Callout type="senior" title="Qayta ishga tushirish cheksiz emas">
          <p>
            Sukut bo'yicha 5 soniyada 3 marta. Sinovda 4-yiqilishda supervisor o'zi ham to'xtadi va xato bir pog'ona yuqoriga chiqdi. Eng yuqorisi to'xtasa, butun dastur o'chadi. Demak,
            "baza o'chiq" kabi <strong>doimiy</strong> xatoni yiqilish bilan hal qilib bo'lmaydi: process ichida kutib, qayta ulaning.
          </p>
        </Callout>
        <Callout type="senior" title="Umumiy o'qish uchun ETS">
          <p>
            Ko'p o'qiladigan keshni GenServer orqali bersangiz, u torayib qoladi. <strong>ETS</strong> — BEAM ichidagi xotira jadvali, undan hamma process to'g'ridan-to'g'ri o'qiydi.
            GenServer faqat yozish uchun qoladi.
          </p>
        </Callout>
        <Callout type="senior" title="Muloyim to'xtash va klaster">
          <p>
            1,5 soniyalik so'rov paytida <code>SIGTERM</code> yubordik: 3 martada ham <code>200</code> keldi, qo'shimcha sozlamasiz. Ochiq WebSocket'lar esa baribir uziladi: hamma
            birdan qayta ulanmasligi uchun client tasodifiy kutish qo'shsin.
          </p>
          <p>
            BEAM serverlarini bitta klasterga ulash oson, lekin ular orasidagi tarmoq ishonchli va <strong>yopiq</strong> bo'lishi shart: ulangan tugun boshqasida istalgan kodni bajara
            oladi.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Elixir, qachon emas?">
        <Compare
          head={["Vaziyat", "Elixir mosmi?", "Sababi"]}
          rows={[
            ["Chat, jonli xarita, bildirishnoma", "Juda mos", "Har ulanishga arzon va himoyalangan process"],
            ["Uzoq ishlaydigan, to'xtamasligi kerak tizim", "Ha", "Supervisor daraxti"],
            ["Interaktiv sahifa, kichik jamoa", "Ha", "LiveView frontend ishini kamaytiradi"],
            ["Oddiy CRUD", "Bo'ladi", "Phoenix qulay, lekin Rails yoki Laravel'da mutaxassis ko'p"],
            ["Og'ir hisob, ML", "Odatda yo'q", "Hisob sekin, C yoki Rust qismini ulash kerak"],
            ["Tez odam yollash kerak", "O'ylab ko'ring", "Bozor kichik, o'rgatish vaqti kerak"],
          ]}
        />
        <h3>Bir vaqtda ko'p ish: uch yondashuv</h3>
        <Compare
          head={["Mezon", "Elixir", "Go", "Node.js"]}
          rows={[
            ["Birlik", "Process", "Goroutine", "Callback / async"],
            ["Xotira", "Har biriniki alohida", "Umumiy", "Umumiy, bitta oqim"],
            ["Bittasi yiqilsa", "Faqat o'zi", "recover bo'lmasa, dastur", "Ushlanmasa, dastur"],
            ["Og'ir hisob boshqasini to'sadimi", "Yo'q", "Deyarli yo'q", "Ha"],
            ["Tayyor nazorat", "Supervisor", "O'zingiz yozasiz", "Tashqarida"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: hamma narsaga GenServer"
          goodLabel="Yaxshi: holat yo'q — oddiy funksiya"
          bad={<CodeBlock lang="elixir" code={`
            defmodule Tax do
              use GenServer
              # hisob uchun navbat yaratdik
              def handle_call({:vat, sum}, _, s),
                do: {:reply, div(sum * 12, 100), s}
            end
          `} />}
          good={<CodeBlock lang="elixir" code={`
            defmodule Tax do
              # har kim o'z process'ida hisoblaydi
              def vat(sum), do: div(sum * 12, 100)
            end
          `} />}
        />
        <DoDont
          badLabel="Yomon: hamma xatoni yutish"
          goodLabel="Yaxshi: kutilgani — qiymat, qolgani — yiqilsin"
          bad={<CodeBlock lang="elixir" code={`
            try do
              save(order)
            rescue
              _ -> :ok   # nima bo'ldi?
            end
          `} />}
          good={<CodeBlock lang="elixir" code={`
            case save(order) do
              {:ok, saved} -> saved
              {:error, :sold_out} -> refund(order)
            end
            # boshqa xato — process yiqiladi va jurnalga tushadi
          `} />}
        />
        <ul>
          <li>Process'ni supervisor ostida oching. Yetim <code>spawn</code> yiqilsa, hech kim bilmaydi.</li>
          <li>Yo'qolmasligi kerak holat — bazada. Process xotirasi — tezlik uchun nusxa.</li>
          <li>Mailbox uzunligi, process'lar soni va xotirani monitoringga qo'shing.</li>
          <li>CI'da <code>mix format --check-formatted</code>, <code>mix test</code>, <code>mix compile --warnings-as-errors</code>.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Foydalanuvchi matnidan atom yasash">
          <p>
            <strong>Atom</strong> (<code>:ok</code>) — nomli doimiy qiymat. Atomlar <strong>hech qachon tozalanmaydi</strong> va chegarasi bor, bizda 1 048 576 ta. So'rovdagi har kalitga{" "}
            <code>String.to_atom</code> qilsangiz, hujumchi tasodifiy kalitlar bilan butun BEAM'ni yiqitadi, supervisor ham yordam bermaydi. Matnni matn holicha qoldiring yoki{" "}
            <code>String.to_existing_atom</code> ishlating.
          </p>
        </Callout>
        <Callout type="warning" title="Sekin ish GenServer ichida">
          <p>Hisobot 300 ms ketadi. Shu payt juda oddiy <code>:ping</code> ham javobsiz qoldi:</p>
        </Callout>
        <CodeBlock lang="elixir" title="timeout.exs" highlight={[8, 20]} code={`Logger.configure(level: :none)

defmodule Report do
  use GenServer
  def init(_), do: {:ok, nil}

  def handle_call(:build, _from, state) do
    Process.sleep(300) # og'ir hisobot
    {:reply, :ready, state}
  end

  def handle_call(:ping, _from, state), do: {:reply, :pong, state}
end

{:ok, pid} = GenServer.start(Report, nil)
Task.start(fn -> GenServer.call(pid, :build) end)
Process.sleep(10)

try do
  GenServer.call(pid, :ping, 100)
catch
  :exit, {reason, _} -> IO.inspect(reason)
end`} output={`:timeout`} />
        <p>
          Sukutdagi muddat 5 soniya, tugasa <strong>chaqiruvchi</strong> yiqiladi. GenServer esa bundan bexabar, ishni oxirigacha bajaradi. Og'ir ishni <code>Task</code> ga bering.
        </p>
        <Callout type="warning" title="Kichik tuzoqlar">
          <p>Bo'lish doim kasr qaytaradi, bayt va harf soni esa har xil:</p>
        </Callout>
        <CodeBlock lang="elixir" title="small.exs" code={`
          IO.inspect(7 / 2)
          IO.inspect(div(7, 2))
          IO.inspect(String.length("Клава"))
          IO.inspect(byte_size("Клава"))
          IO.inspect("kb-1" == 'kb-1')
        `} output={`3.5
3
5
10
false`} />
        <p>
          Oxirgi qatorda bir tirnoqli yozuv — matn emas, sonlar ro'yxati (charlist). Yangi versiyalar bunga ogohlantirish beradi, matnga doim qo'sh tirnoq ishlating.
        </p>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "BEAM process'i OS oqimi va goroutine'dan nimasi bilan farq qiladi?", a: <p>U BEAM ichida, bir necha kilobayt xotira bilan boshlanadi, shuning uchun yuz minglab ochish mumkin. Goroutine ham yengil, lekin umumiy xotirada ishlaydi. BEAM process'ining xotirasi va GC'si alohida, faqat xabar almashadi, shu sababli biri yiqilsa boshqasi buzilmaydi.</p> },
            { q: "\"Let it crash\" nimani anglatadi va nimani anglatmaydi?", a: <p>Kutilmagan xatoda noma'lum holat bilan davom etmaymiz: process o'chadi, supervisor toza holatda ochadi. Bu kutilgan xatolarni ishlamaslik degani emas, ular {"{:error, sabab}"} bo'lib qaytadi. Doimiy xatoni ham qayta ishga tushirish tuzatmaydi.</p> },
            { q: "Supervisor strategiyalarini aytib bering.", a: <p>one_for_one — faqat yiqilgani; one_for_all — hammasi; rest_for_one — yiqilgani va undan keyin ishga tushganlari. Process'lar bir-biriga qanchalik bog'liqligiga qarab tanlayman. Chegaradan ko'p yiqilsa, supervisor o'zi to'xtaydi.</p> },
            { q: "GenServer qachon muammoga aylanadi?", a: <p>U xabarlarni bittadan ishlaydi, demak butun tizimning tor joyi bo'lishi mumkin. Belgilari: mailbox o'sishi va call timeout'lari. Yechim: ishni chaqiruvchi process'da yoki Task'da bajarish, kalit bo'yicha bo'lish, o'qish uchun ETS.</p> },
            { q: "call va cast farqi?", a: <p>call javobni kutadi, muddati bor va tabiiy backpressure beradi. cast yuborib ketadi: yetganini bilmaysiz va tez yuboruvchi mailbox'ni to'ldirib yuborishi mumkin. Shubha bo'lsa, call.</p> },
            { q: "Elixir'da data race yo'q, demak poyga umuman bo'lmaydimi?", a: <p>Bo'ladi. Avval get, keyin put deb ikki alohida xabar yuborilsa, orasiga boshqa process kiradi. Tekshirish va o'zgartirishni bitta handle_call ichida qilaman, bir nechta server bo'lsa, bazadagi tranzaksiyaga tayanaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Tartib: Connection, Cache, Orders. Strategiya rest_for_one, Cache yiqildi. Kimlar yangilanadi?", options: ["Faqat Cache", "Cache va Orders", "Uchalasi"], answer: 1, explain: "Yiqilgani va undan keyin ishga tushganlari. Connection oldin turibdi, unga tegilmaydi." },
            { q: "Supervisor hisoblagich process'ini qayta ochdi. Undagi son nima bo'ladi?", options: ["Oldingi qiymat", "Boshlang'ich qiymat", "nil"], answer: 1, explain: "Holat process bilan birga yo'qoladi va init qaytadan ishlaydi." },
            { q: "50 ta so'rov bitta GenServer'ga keldi, har biriga 10 ms. Oxirgisi qancha kutadi?", options: ["10 ms", "Taxminan 100 ms", "Taxminan 500 ms"], answer: 2, explain: "Xabarlar bittadan ishlanadi. O'lchovda 550 ms chiqdi." },
            { q: "Enum.each ichida total = total + price yozdik. Tashqaridagi total?", options: ["Yig'indi", "O'zgarmaydi", "Xato beradi"], answer: 1, explain: "Ichkarida yangi o'zgaruvchi paydo bo'ladi. Enum.reduce yoki Enum.sum ishlating." },
            { q: "Nega String.to_atom(params[\"key\"]) xavfli?", options: ["Sekin", "Atomlar tozalanmaydi va chegarasi bor", "Harf kattaligini yo'qotadi"], answer: 1, explain: "Chegara to'lsa, butun virtual mashina to'xtaydi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Shaharlar bo'yicha tushum"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="elixir" title="group.exs" highlight={[10, 12]} code={`orders = [
  %{city: "Toshkent", total: 350_000, paid: true},
  %{city: "Samarqand", total: 120_000, paid: true},
  %{city: "Toshkent", total: 60_000, paid: false},
  %{city: "Toshkent", total: 280_000, paid: true}
]

orders
|> Enum.filter(& &1.paid)
|> Enum.group_by(& &1.city, & &1.total)
|> Enum.map(fn {city, totals} -> {city, Enum.sum(totals)} end)
|> Enum.sort_by(fn {_city, sum} -> sum end, :desc)
|> Enum.each(fn {city, sum} -> IO.puts("#{city}: #{sum}") end)`} output={`Toshkent: 630000
Samarqand: 120000`} />
              <p>
                <code>& &1.paid</code> — <code>fn x -{">"} x.paid end</code> ning qisqa yozuvi. Quvurni yuqoridan pastga o'qisangiz, masalaning o'zi chiqadi: tanla, guruhla, yig', sarala.
              </p>
            </>
          }
        >
          <p>
            Buyurtmalar ro'yxati berilgan: shahar, summa, to'langanmi. Faqat to'langanlarini shahar bo'yicha yig'ing va eng katta tushumdan boshlab chiqaring. Bitta{" "}
            <code>|{">"}</code> quvuri bo'lsin.
          </p>
        </Exercise>
        <Exercise
          title="2. Muddatli kesh"
          level="murakkab"
          solution={
            <>
              <CodeBlock lang="elixir" title="cache.exs" highlight={[13, 14, 30]} code={`defmodule Cache do
  use GenServer

  def start_link(ttl), do: GenServer.start_link(__MODULE__, ttl, name: __MODULE__)
  def put(key, value), do: GenServer.cast(__MODULE__, {:put, key, value})
  def get(key), do: GenServer.call(__MODULE__, {:get, key})

  @impl true
  def init(ttl), do: {:ok, %{ttl: ttl, data: %{}}}

  @impl true
  def handle_cast({:put, key, value}, state) do
    ref = make_ref()
    Process.send_after(self(), {:expire, key, ref}, state.ttl)
    {:noreply, put_in(state.data[key], {value, ref})}
  end

  @impl true
  def handle_call({:get, key}, _from, state) do
    case state.data do
      %{^key => {value, _ref}} -> {:reply, {:ok, value}, state}
      _ -> {:reply, :miss, state}
    end
  end

  # Faqat o'sha yozuvning taymeri o'chira oladi, eskisiniki emas
  @impl true
  def handle_info({:expire, key, ref}, state) do
    case state.data do
      %{^key => {_value, ^ref}} -> {:noreply, %{state | data: Map.delete(state.data, key)}}
      _ -> {:noreply, state}
    end
  end
end

{:ok, _} = Cache.start_link(100)

Cache.put("kb-1", 350_000)
Process.sleep(60)
Cache.put("kb-1", 300_000)
Process.sleep(60)
IO.inspect(Cache.get("kb-1"))
Process.sleep(60)
IO.inspect(Cache.get("kb-1"))`} output={`{:ok, 300000}
:miss`} />
              <p>
                Asosiy tuzoq — eski taymer. <code>ref</code> tekshiruvi bo'lmasa, 100-millisoniyada birinchi yozuvning taymeri <strong>yangi</strong> narxni o'chirib yuborardi. Har{" "}
                <code>put</code> o'z belgisini oladi va faqat o'shani o'chiradi. Ko'p o'qiladigan keshda <code>get</code> ni ETS'ga ko'chiring.
              </p>
            </>
          }
        >
          <p>
            <code>Cache</code> GenServer'ini yozing: <code>put</code>, <code>get</code> va yozuv 100 ms dan keyin o'zi yo'qolsin (<code>Process.send_after</code>). Kalit muddat tugamasdan
            qayta yozilsa, vaqt <strong>yangidan</strong> hisoblansin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "BEAM process'i arzon va yakkalangan: umumiy xotira yo'q, faqat xabar.",
            "Kutilgan xato — qiymat, kutilmagani — yiqilish. Supervisor toza holatda qayta ochadi.",
            "Qayta ochilgan process eslamaydi: muhim holat bazada tursin.",
            "GenServer xabarlarni bittadan ishlaydi: tartib beradi, lekin tor joy bo'lishi mumkin.",
            "Kuchi — og'ir yuklamada ham tekis kechikish, zaifi — hisob tezligi.",
            "Doimiy ulanishlar ko'p bo'lsa, Phoenix birinchi nomzodlardan.",
            "Foydalanuvchi matnidan atom yasamang.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-19">1.19 Til tanlash mezonlari</Link>.</p>
      </Section>
    </>
  );
}
