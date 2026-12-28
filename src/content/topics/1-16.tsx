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
import { NPlusOne } from "@/components/viz/1-16-n-plus-one";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.16",
  summary: "Ruby va Rails: hamma narsa obyekt, bloklar, kod yozadigan kod. Kelishuvlar tufayli kam kod, N+1 tuzog'i, Puma oqimlari va Sidekiq navbati.",
  level: "boshlang'ich",
  minutes: 40,
  prerequisites: ["1-7", "1-13"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Sizda g'oya bor va uch hafta vaqt. Login, buyurtma, xat yuborish, admin sahifa kerak. Har birini noldan yig'sangiz, uch hafta sozlashga ketadi. <strong>Ruby on Rails</strong>{" "}
          aynan shu muammoga javob bo'lib chiqqan: ko'p qaror siz uchun oldindan qabul qilingan.
        </p>
        <p>
          Ruby'ni Yukihiro Matsumoto yaratgan, birinchi versiyasi 1995-yilda chiqqan. Uning maqsadi g'alati eshitiladi: til mashinaga emas, <strong>dasturchiga</strong> qulay bo'lsin.
          Rails 2004-yilda paydo bo'ldi va boshqa tillardagi ko'p framework undan ilhomlangan, <Link href="/learn/1-15">Laravel</Link> ham shular qatorida. GitHub va Shopify Rails'da boshlangan.
        </p>
        <Callout type="info">
          <p>
            Darsdagi kodlar <strong>Ruby 4.0</strong> va <strong>Rails 8.1</strong> da ishga tushirilgan. Asosiy savolimiz: kam kod yozishning <strong>narxi</strong> nimada?
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: jihozlangan oshxona">
        <Callout type="analogy">
          <p>
            Tajribali oshpaz boshqa restoranga keldi. Pichoq chap tortmada, tuz plita yonida, idishlar tepada — hamma joyda bir xil tartib. U <strong>so'ramasdan</strong> ishga
            kirishadi. Lekin tuzni boshqa joyga qo'ysangiz, hamma adashadi.
          </p>
          <p>
            Rails ham shunday. <code>Order</code> klassi <code>orders</code> jadvaliga, <code>/orders</code> manzili <code>OrdersController</code> ga bog'lanadi, buni hech qayerga
            yozmaysiz. Oshxona — loyiha papkalari, tartib — kelishuvlar, oshpaz — dasturchi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Ruby'ni Ruby qilgan to'rt narsa">
        <h3>1. Hamma narsa obyekt</h3>
        <p>
          Son ham, <code>nil</code> (qiymat yo'q) ham obyekt va metodlari bor: <code>3.times</code>, <code>nil.to_a</code>. <code>5 + 3</code> aslida <code>5</code> ga <code>+</code>{" "}
          degan xabar yuborish. Oxirgi ifoda o'zi qaytadi, <code>return</code> yozish shart emas.
        </p>
        <h3>2. Blok: metodga kod berish</h3>
        <p>
          <strong>Blok</strong> — <code>{"{ … }"}</code> yoki <code>do … end</code> ichidagi kod bo'lagi, uni metodga qo'shib yuborasiz. Metod uni <code>yield</code> bilan chaqiradi.
          Sikl, tranzaksiya, fayl ochish — hammasi shu usulda yoziladi.
        </p>
        <h3>3. Metaprogramming: kod yozadigan kod</h3>
        <p>
          Klass dastur ishlayotganda ham o'zgaradi: yangi metod qo'shish, hatto <code>Integer</code> ni kengaytirish mumkin. Rails'dagi <code>has_many :orders</code> kalit so'z emas,
          <strong> oddiy metod</strong>: u sizning klassingizga <code>orders</code> metodini yozib beradi.
        </p>
        <h3>4. Kelishuv sozlamadan ustun</h3>
        <p>
          <strong>Convention over configuration</strong>: nomlar qoidaga mos bo'lsa, sozlama kerak emas. Foydasi — har Rails loyihasi bir-biriga o'xshaydi. Narxi — qoidani bilmagan
          odamga kod "sehr"dek ko'rinadi.
        </p>
      </Section>

      <Section id="vizual" title="Bitta qatorning orqasida nima bor?">
        <FlowDiagram
          title="Rails'da so'rovning yo'li"
          height={300}
          interval={2500}
          nodes={[
            { id: "c", label: "Xaridor", icon: "📱", x: 11, y: 28 },
            { id: "p", label: "Puma oqimi", icon: "🧵", x: 42, y: 28 },
            { id: "k", label: "Controller", icon: "💎", x: 76, y: 28 },
            { id: "m", label: "ActiveRecord", icon: "📦", x: 76, y: 80 },
            { id: "d", label: "Baza", icon: "🗄️", x: 42, y: 80 },
          ]}
          steps={[
            { from: "c", to: "p", label: "GET", note: "Puma — Rails'ning veb-serveri. Bo'sh oqim so'rovni oladi, sukut bo'yicha ular 3 ta." },
            { from: "p", to: "k", label: "routes.rb", note: "Manzil nomidan controller va metod topiladi: products → ProductsController#show." },
            { from: "k", to: "m", label: "Product.find", note: "Controller SQL yozmaydi, modeldan so'raydi." },
            { from: "m", to: "d", label: "SELECT", note: "ActiveRecord SQL'ni o'zi tuzadi. Ustunlar nomini ham bazadan o'qib oladi." },
            { from: "k", to: "c", label: "JSON", note: "Kod qisqa chiqdi. Lekin nechta SQL ketganini kodning o'zidan ko'rmaysiz." },
          ]}
        />
        <p>
          <strong>ActiveRecord</strong> — Rails'ning ORM'i: jadval qatori obyekt bo'lib keladi. <code>order.customer.name</code> oddiy maydonga o'xshaydi, aslida bazaga boradi.
          Ro'yxatda bu <strong>N+1</strong> muammosiga aylanadi: 1 ta ro'yxat so'rovi va har element uchun yana bittadan.
        </p>
        <NPlusOne />
        <p>Quyidagi kod bo'limida shu sonlarni haqiqiy Rails'da sanaymiz.</p>
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Obyektlar va bloklar</h3>
        <CodeTabs
          tabs={[
            { label: "Obyekt", content: <CodeBlock lang="ruby" title="money.rb" highlight={[1, 5]} code={`class Integer
  def som = "#{to_s.reverse.scan(/\\d{1,3}/).join(' ').reverse} so'm"
end

puts 350_000.som
puts 3.times.map { |i| i * 10 }.inspect
puts nil.to_a.inspect
puts 5.class`} output={`350 000 so'm
[0, 10, 20]
[]
Integer`} /> },
            { label: "Blok", content: <CodeBlock lang="ruby" title="blocks.rb" highlight={[3, 7]} code={`def timed(name)
  start = Process.clock_gettime(Process::CLOCK_MONOTONIC)
  result = yield
  ms = (Process.clock_gettime(Process::CLOCK_MONOTONIC) - start) * 1000
  puts "#{name}: #{ms >= 50 ? 'sekin' : 'tez'}"
  result
ensure
  puts "#{name}: tugadi"
end

sum = timed("hisob") { [350_000, 120_000].sum }
puts sum

begin
  timed("baza") { raise IOError, "ulanmadi" }
rescue IOError => e
  puts "xato: #{e.message}"
end`} output={`hisob: tez
hisob: tugadi
470000
baza: tugadi
xato: ulanmadi`} /> },
          ]}
        />
        <p>
          <code>ensure</code> xato bo'lsa ham bajariladi. Shu sababli <code>File.open(…) {"{ … }"}</code> faylni o'zi yopadi, <code>transaction do</code> esa xatoda hammasini bekor qiladi.
          Tayyor klassni kengaytirish (<strong>monkey patching</strong>) chiroyli, lekin butun dasturga ta'sir qiladi: ikki kutubxona bitta metodni yozsa, oxirgisi yutadi.
        </p>

        <h3>2. "Sehr"ni o'zimiz yozamiz</h3>
        <p>Rails'ning <code>validates</code> i qanday ishlashini 10 qatorda takrorlash mumkin:</p>
        <CodeBlock lang="ruby" title="meta.rb" highlight={[3, 13]} code={`class Model
  def self.validates_presence(*fields)
    define_method(:errors) do
      fields.select { |f| public_send(f).to_s.strip.empty? }
            .map { |f| "#{f} bo'sh" }
    end
  end
end

class Product < Model
  attr_accessor :name, :price

  validates_presence :name, :price
end

product = Product.new
product.name = "Klaviatura"
puts product.errors.inspect
puts product.respond_to?(:errors)`} output={`["price bo'sh"]
true`} />
        <p>
          <code>errors</code> metodi kodda yozilmagan, u klass yuklanayotganda paydo bo'ldi. Shuning uchun Ruby loyihasida qidiruv ba'zan metodni <strong>topolmaydi</strong>. Yordam:{" "}
          <code>obj.method(:errors).source_location</code> uning qayerda yaratilganini aytadi.
        </p>

        <h3>3. To'liq kichik servis: Rails</h3>
        <CodeTabs
          tabs={[
            { label: "Controller", content: (
              <>
                <CodeBlock lang="ruby" title="app/controllers/api/products_controller.rb" highlight={[3, 4]} code={`class Api::ProductsController < ApplicationController
  def show
    product = Product.find(params[:id])
    render json: product.as_json(only: %i[id name price])
  end
end`} />
                <CodeBlock lang="ruby" title="app/controllers/application_controller.rb" highlight={[2, 8]} code={`class ApplicationController < ActionController::API
  rescue_from StandardError do |error|
    Rails.logger.error("#{error.class}: #{error.message}")
    render json: { error: "ichki xato" }, status: :internal_server_error
  end

  # Keyin yozilgani birinchi tekshiriladi, shuning uchun aniqrog'i pastda.
  rescue_from ActiveRecord::RecordNotFound do
    render json: { error: "topilmadi" }, status: :not_found
  end
end`} />
              </>
            ) },
            { label: "Marshrut va model", content: (
              <>
                <CodeBlock lang="ruby" title="config/routes.rb" highlight={[3]} code={`Rails.application.routes.draw do
  namespace :api do
    resources :products, only: :show
  end
end`} />
                <CodeBlock lang="ruby" title="app/models/product.rb" highlight={[3]} code={`class Product < ApplicationRecord
  validates :name, presence: true
  validates :price, numericality: { only_integer: true, greater_than: 0 }
end`} />
              </>
            ) },
            { label: "Migration", content: <CodeBlock lang="ruby" title="db/migrate/20261228000001_create_shop.rb" highlight={[3, 14]} code={`class CreateShop < ActiveRecord::Migration[8.1]
  def change
    create_table :products, id: :string do |t|
      t.string :name, null: false
      t.integer :price, null: false
      t.timestamps
    end

    create_table :customers do |t|
      t.string :name, null: false
    end

    create_table :orders do |t|
      t.references :customer, null: false, foreign_key: true
      t.integer :status, null: false, default: 0
      t.integer :total, null: false
      t.timestamps
    end
  end
end`} /> },
            { label: "Test", content: <CodeBlock lang="ruby" title="test/integration/products_test.rb" highlight={[4, 21, 23]} code={`require "test_helper"
require "minitest/mock"

class ProductsTest < ActionDispatch::IntegrationTest
  setup { Product.create!(id: "kb-1", name: "Klaviatura", price: 350_000) }

  test "bor mahsulot" do
    get "/api/products/kb-1"
    assert_response :ok
    assert_equal 350_000, response.parsed_body["price"]
  end

  test "yoq mahsulot" do
    get "/api/products/zz"
    assert_response :not_found
    assert_equal "topilmadi", response.parsed_body["error"]
  end

  test "baza yiqilsa sir chiqmaydi" do
    broken = ->(*) { raise IOError, "10.0.0.5 ulanmadi" }
    Product.stub(:find, broken) { get "/api/products/kb-1" }
    assert_response :internal_server_error
    assert_not_includes response.body, "10.0.0.5"
  end
end`} output={`3 runs, 7 assertions, 0 failures, 0 errors, 0 skips`} /> },
          ]}
        />
        <CodeBlock lang="bash" title="sinaymiz" code={`
          gem install rails                # gem — Ruby paketi
          rails new shop --api --minimal
          bin/rails db:migrate
          bin/rails test
          bin/rails runner 'Product.create!(id: "kb-1", name: "Klaviatura", price: 350_000)'
          bin/rails server -d
          curl localhost:3000/api/products/kb-1
          curl localhost:3000/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <p>
          <strong>Migration</strong> — baza tuzilishini o'zgartiradigan, git'da saqlanadigan fayl. Controller'da esa xatoni ushlash yo'q: <code>find</code> topolmasa{" "}
          <code>RecordNotFound</code> otadi, uni bitta umumiy joy 404 ga aylantiradi. Testda <code>stub</code> uchun <code>minitest-mock</code> gem'i kerak bo'ldi.
        </p>

        <h3>4. N+1 ni sanaymiz va taqiqlaymiz</h3>
        <CodeBlock lang="ruby" title="app/models/order.rb" highlight={[2, 5]} code={`class Order < ApplicationRecord
  belongs_to :customer

  enum :status, { fresh: 0, paid: 1, sent: 2 }
  scope :recent, -> { order(created_at: :desc).limit(100) }
end`} />
        <CodeBlock lang="ruby" title="n1.rb" highlight={[12, 13, 17]} code={`def count_sql
  n = 0
  sub = ActiveSupport::Notifications.subscribe("sql.active_record") do |event|
    n += 1 unless event.payload[:name] == "SCHEMA"
  end
  yield
  n
ensure
  ActiveSupport::Notifications.unsubscribe(sub)
end

bad  = count_sql { Order.recent.map { |o| o.customer.name } }
good = count_sql { Order.recent.includes(:customer).map { |o| o.customer.name } }
puts "includes'siz: #{bad}, includes bilan: #{good}"

begin
  Order.strict_loading.first.customer
rescue ActiveRecord::StrictLoadingViolationError => e
  puts e.class
end`} output={`includes'siz: 101, includes bilan: 2
ActiveRecord::StrictLoadingViolationError`} />
        <p>
          <code>strict_loading</code> yashirin so'rovni xatoga aylantiradi. Bitta mashinadagi SQLite'da ham farq 9 barobar bo'ldi: 5,0 ms va 0,5 ms. Baza tarmoq ortida bo'lsa, farq
          simulyatordagidek kattalashadi.
        </p>

        <h3>5. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="ruby" title="quotes.rb" highlight={[12, 16, 14]} code={`require "timeout"

SELLERS = { "A do'kon" => [0.05, 352_000], "B do'kon" => [0.12, 349_000], "C do'kon" => [2.0, 340_000] }

def fetch_quote(name)
  delay, price = SELLERS.fetch(name)
  sleep delay # tarmoq o'rnida
  [name, price]
end

deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + 0.2
threads = SELLERS.keys.map { |name| Thread.new { fetch_quote(name) } }

quotes = threads.filter_map do |t|
  left = deadline - Process.clock_gettime(Process::CLOCK_MONOTONIC)
  t.join([left, 0].max)&.value
end
threads.each(&:kill)

name, price = quotes.min_by(&:last)
puts "keldi: #{quotes.size} kechikdi: #{SELLERS.size - quotes.size}"
puts "eng arzoni: #{name} #{price}"`} output={`keldi: 2 kechikdi: 1
eng arzoni: B do'kon 349000`} />
        <p>
          Umumiy muddat bitta, har oqimga <strong>qolgan</strong> vaqt beriladi. <code>Timeout.timeout</code> dan qoching: u kodni istalgan qatorda uzadi va ulanishni chala qoldirishi
          mumkin. Haqiqiy so'rovda HTTP client'ning o'z timeout'ini qo'ying.
        </p>

        <h3>6. Navbat: Sidekiq</h3>
        <p>
          Chek yuborish javobni kechiktirmasligi kerak. Rails dunyosida keng tarqalgan yechim — <strong>Sidekiq</strong>: topshiriq Redis'ga yoziladi, alohida process uni oqimlarda
          bajaradi, xato bo'lsa keyinroq qayta uradi.
        </p>
        <CodeBlock lang="ruby" title="app/sidekiq/receipt_job.rb" highlight={[3, 7]} code={`class ReceiptJob
  include Sidekiq::Job
  sidekiq_options retry: 5

  def perform(order_id)
    order = Order.find(order_id)
    return if order.sent? # qayta ishga tushsa, ikkinchi marta yuborilmaydi

    logger.info("chek yuborildi: #{order.id}")
    order.sent!
  end
end`} output={`ReceiptJob: start
chek yuborildi: 1
ReceiptJob elapsed=0.024: done`} />
        <p>
          Natija — Sidekiq jurnalidan qisqartirilgan. Bitta buyurtmani ikki marta navbatga qo'ydik, chek bir marta ketdi. Lekin bu to'liq himoya emas: ikki nusxa <strong>aynan bir paytda</strong> tekshirsa, ikkalasi ham o'tadi.
          Pul bilan ishlaganda bazada noyob kalit kerak. Navbatga obyekt emas, <strong>id</strong> bering: u bajarilguncha ma'lumot eskiradi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Oqim qo'shish qachon yordam beradi?</h3>
        <p>
          Ruby'da ham <Link href="/learn/1-13">Python</Link>'dagidek qulf bor, nomi <strong>GVL</strong>: bir process'da bir lahzada bitta oqim Ruby kodini bajaradi. Kutish paytida esa qulf
          bo'shaydi. Puma'ga bir vaqtda 20 ta so'rov yubordik:
        </p>
        <LineChart
          title="Eng sekin so'rov qancha kutdi"
          source="O'z o'lchovimiz: Rails 8.1, Puma 8.2, bitta process, Docker, i5-12400; 5 marta o'lchov medianasi. Kutish — 100 ms sleep, hisob — taxminan 25 ms Ruby kodi."
          unit="ms"
          xLabel="Puma oqimlari"
          x={[1, 3, 10, 20]}
          series={[
            { name: "Bazani kutadigan", values: [2016, 709, 208, 111] },
            { name: "Hisoblaydigan", values: [514, 495, 489, 490] },
          ]}
        />
        <p>
          Kutadigan ishda oqimlar 18 barobar yordam berdi, hisobda esa <strong>umuman</strong>. Hisobni tezlatish uchun process kerak: 4 ta Puma worker'i bilan 495 ms o'rniga 190 ms.
          Oqimlar ko'payganda har so'rov navbat uchun kurashadi, shu sababli Rails'da sukut bo'yicha 3 ta.
        </p>
        <h3>YJIT, xotira va start</h3>
        <Compare
          head={["O'lchov", "YJIT'siz", "YJIT bilan"]}
          rows={[
            ["Bitta mahsulot so'rovi (Rails, SQLite)", "0,65 ms", "0,43 ms"],
            ["5 million qator yig'indisi", "138 ms", "104 ms"],
            ["Yuklamadan keyin xotira", "120 MB", "128 MB"],
          ]}
        />
        <p>
          <strong>YJIT</strong> — Ruby ichidagi JIT kompilyator, Rails 8 uni production'da o'zi yoqadi. Servis 1,1 soniyada tayyor bo'ldi. O'sha yig'indi Node'da 7,3 ms, Go'da 3,5 ms edi: og'ir hisob
          Ruby'ning ishi emas.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: sekinlashgan buyurtmalar sahifasi (namunaviy)">
          <p>
            Do'konning admin sahifasi 100 ta buyurtmani mijozi, mahsuloti va kuryeri bilan ko'rsatadi. Ishga tushganda 80 ms edi, bir yildan keyin 1,5 soniya. Baza yuklamasi ham oshgan,
            lekin sekin so'rovlar jurnali <strong>bo'sh</strong>.
          </p>
          <p>
            <strong>Sabab:</strong> har qatorga yangi ustun qo'shilgan sari yana 100 ta so'rov qo'shilgan. Jami 301 ta, har biri 1 ms dan kam, shuning uchun jurnalga tushmagan. Qolgan vaqt
            yo'lda ketgan.
          </p>
          <p>
            <strong>Yechim:</strong> (1) <code>includes(:customer, :product, :courier)</code>, endi 4 ta so'rov; (2) testda so'rovlar soniga chegara; (3) development'da{" "}
            <code>strict_loading</code>; (4) monitoringda har sahifa uchun <strong>so'rovlar soni</strong>, faqat vaqti emas.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🚀", title: "Startap mahsuloti", body: "Kichik jamoa bir necha haftada to'liq ilova chiqaradi." },
            { icon: "🛒", title: "Savdo va SaaS", body: "Ko'p forma, holat va qoida bor tizimlar. Shopify asosi Rails." },
            { icon: "🧰", title: "Ichki asboblar", body: "Admin panel, hisobot, jarayonlarni boshqarish." },
            { icon: "⚙️", title: "Avtomatlashtirish", body: "Homebrew formulalari va Chef retseptlari Ruby'da yoziladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: Puma'ni sozlash">
        <Callout type="senior">
          <p>
            <strong>Worker va oqim.</strong> Worker — alohida process (hisob uchun), oqim — uning ichida (kutish uchun). Odatdagi boshlang'ich nuqta: worker = yadro soni, oqim = 3–5.
            Keyin o'lchab o'zgartiring.
          </p>
          <p>
            <strong>Baza ulanishlari.</strong> Eng ko'p ulanish = server × worker × oqim. 4 server, 4 worker, 5 oqim — 80 ta, Sidekiq oqimlari bunga qo'shiladi. PostgreSQL'ning sukutdagi chegarasi 100 ta.
          </p>
          <p>
            <strong>Navbat ko'rinmaydi.</strong> 4 worker × 3 oqim bilan 20 ta kutuvchi so'rov 2 davrada (200 ms) tugashi kerak edi, 316 ms chiqdi: so'rovlar worker'larga teng
            bo'linmadi. Shuning uchun so'rovning <strong>navbatda kutgan vaqtini</strong> alohida o'lchang.
          </p>
        </Callout>
        <Callout type="senior" title="Muloyim to'xtash">
          <p>
            1,5 soniyalik so'rov paytida <code>SIGTERM</code> yubordik: Puma uni kutdi va 3 marta ham <code>200</code> yetib keldi, qo'shimcha sozlamasiz. Sidekiq esa tugamagan ishni
            muddatdan keyin navbatga qaytaradi. Demak, har topshiriq <strong>ikki marta</strong> bajarilishga tayyor bo'lsin.
          </p>
        </Callout>
        <Callout type="senior" title="Turlar">
          <p>
            Ruby'da turlar ish vaqtida ham tekshirilmaydi, xato faqat metod chaqirilganda chiqadi. Katta jamoalar <strong>Sorbet</strong> yoki RBS bilan tur qo'shadi. Ularsiz asosiy
            himoya — testlar, shuning uchun Ruby jamoalarida test madaniyati kuchli.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Ruby, qachon emas?">
        <Compare
          head={["Vaziyat", "Ruby mosmi?", "Sababi"]}
          rows={[
            ["Yangi mahsulot, kichik jamoa", "Ha", "Rails'da ko'p narsa tayyor va bir-biriga mos"],
            ["Forma va qoidalarga boy tizim", "Ha", "ActiveRecord, validatsiya, migration"],
            ["Mavjud Rails tizimi", "Ha", "Yangilash odatda qayta yozishdan arzon"],
            ["Minglab doimiy ulanish", "Ehtiyot bo'ling", "Action Cable bor, lekin Go yoki Elixir qulayroq"],
            ["Og'ir hisob, ML", "Yo'q", "Sekin va kutubxona kam"],
            ["Jamoada Ruby biladigan yo'q", "O'ylab ko'ring", "Mahalliy bozorda mutaxassis topish qiyin bo'lishi mumkin"],
          ]}
        />
        <h3>Rails va uning yaqinlari</h3>
        <Compare
          head={["Mezon", "Rails", "Laravel", "Go (net/http)"]}
          rows={[
            ["Tayyor narsalar", "Juda ko'p", "Juda ko'p", "Kam, o'zingiz tanlaysiz"],
            ["So'rovdan keyin xotira", "Saqlanadi", "FPM'da tozalanadi", "Saqlanadi"],
            ["Kodda nima bo'layotgani", "Ko'pi yashirin", "Bir qismi yashirin", "Ochiq yozilgan"],
            ["Xato qachon chiqadi", "Ishlayotganda", "Ishlayotganda", "Ko'pi kompilyatsiyada"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: hamma ish controller'da"
          goodLabel="Yaxshi: alohida klass"
          bad={<CodeBlock lang="ruby" code={`
            def create
              order = Order.create!(order_params)
              charge(order)
              send_sms(order)
              update_stock(order)
              render json: order
            end
          `} />}
          good={<CodeBlock lang="ruby" code={`
            def create
              order = PlaceOrder.call(order_params)
              render json: order, status: :created
            end
            # PlaceOrder HTTP'siz ham
            # sinaladi va qayta ishlatiladi
          `} />}
        />
        <DoDont
          badLabel="Yomon: callback'da yashirin ish"
          goodLabel="Yaxshi: ochiq chaqiruv"
          bad={<CodeBlock lang="ruby" code={`
            class Order < ApplicationRecord
              # har saqlashda, testda va
              # skriptda ham SMS ketadi
              after_save :send_sms
            end
          `} />}
          good={<CodeBlock lang="ruby" code={`
            order.save!
            SmsJob.perform_async(order.id)
          `} />}
        />
        <ul>
          <li>Muhim qoida bazada ham tursin: <code>null: false</code>, noyob indeks, <code>foreign_key</code>.</li>
          <li><code>Gemfile.lock</code> git'da. CI'da RuboCop (uslub) va Brakeman (xavfsizlik).</li>
          <li>Foydalanuvchi maydonlarini <code>params.expect</code> yoki <code>permit</code> bilan cheklang, aks holda u <code>admin: true</code> yuborishi mumkin.</li>
          <li>Ko'p yozuvda <code>all.each</code> emas, <code>find_each</code>: u 1000 tadan olib keladi.</li>
          <li>Metaprogramming'ni kutubxonaga qoldiring, biznes kodda oddiy metod yozing.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Validatsiyani aylanib o'tadigan metodlar">
          <p>
            <code>price</code> musbat bo'lishi shart deb yozdik. <code>update(price: -7)</code> rad etildi, <code>update_column(:price, -5)</code> esa manfiy narxni bazaga{" "}
            <strong>yozib qo'ydi</strong>. <code>update_all</code> va <code>insert_all</code> ham modelni so'ramaydi. Oxirgi himoya — bazadagi <code>CHECK</code> cheklovi.
          </p>
        </Callout>
        <Callout type="warning" title="Hash.new([]) hammaga bitta savat beradi">
          <p>Ali va Valiga alohida mahsulot qo'shdik. Gulining bo'sh savatida esa ikkalasi ham bor:</p>
        </Callout>
        <CodeBlock lang="ruby" title="default.rb" highlight={[1, 8]} code={`cart = Hash.new([])
cart[:ali] << "kb-1"
cart[:vali] << "ms-2"

p cart[:guli]
p cart.size

safe = Hash.new { |hash, key| hash[key] = [] }
safe[:ali] << "kb-1"
safe[:vali] << "ms-2"

p safe[:ali]
p safe.size`} output={`["kb-1", "ms-2"]
0
["kb-1"]
2`} />
        <p>
          Sukut qiymati <strong>bitta</strong> massiv, unga hamma yozdi, hash'ning o'zi esa bo'sh qoldi. Blokli shaklda har kalitga yangi massiv yaratiladi.
        </p>
        <Callout type="warning" title="rescue => e imlo xatosini ham yutadi">
          <p><code>round</code> o'rniga <code>rond</code> yozilgan. Dastur yiqilmadi, narx jimgina 0 bo'ldi:</p>
        </Callout>
        <CodeBlock lang="ruby" title="rescue.rb" highlight={[2, 11]} code={`def bad(price)
  price.rond(2) # imlo xatosi
rescue => e
  0
end

p bad(350_000.5)

def good(text)
  Integer(text)
rescue ArgumentError
  nil
end

p good("350000")
p good("uch yuz")`} output={`0
350000
nil`} />
        <p>Faqat kutgan xatongizni nomi bilan ushlang.</p>
        <Callout type="warning" title="to_i hech qachon shikoyat qilmaydi">
          <p>Narxga nol o'rniga "o" harfi tushib qolgan. 35 ming emas, 35 so'm bo'ldi:</p>
        </Callout>
        <CodeBlock lang="ruby" title="to_i.rb" highlight={[1, 5]} code={`p "35o000".to_i  # nol o'rniga "o" harfi
p "narx".to_i

begin
  Integer("35o000")
rescue ArgumentError => e
  puts e.message
end`} output={`35
0
invalid value for Integer(): "35o000"`} />
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "N+1 nima va uni qanday topasiz?", a: <p>Ro'yxat bitta so'rov bilan, bog'liq ma'lumot esa har element uchun alohida so'rov bilan olinadi. 100 ta buyurtmada 101 ta. includes bilan 2 taga tushiraman. Topish uchun so'rovlar sonini log va monitoringda kuzataman, strict_loading yoki testdagi chegara bilan qaytishining oldini olaman.</p> },
            { q: "Ruby'da oqimlar bor-u, nega hisob tezlashmaydi?", a: <p>GVL tufayli bitta process'da bir lahzada bitta oqim Ruby kodini bajaradi. Baza yoki tarmoqni kutganda qulf bo'shaydi, shuning uchun kutishda oqim foydali. Hisob uchun Puma worker'larini, ya'ni process'larni ko'paytiraman.</p> },
            { q: "Convention over configuration afzalligi va narxi?", a: <p>Kam sozlama, bir xil tuzilgan loyihalar, yangi odam tez kirishadi. Narxi: bog'lanishlar kodda ko'rinmaydi, qoidadan chiqish qiyin va qoidani bilmagan odam adashadi.</p> },
            { q: "Blok, proc va lambda farqi?", a: <p>Blok — metodga beriladigan kod bo'lagi, obyekt emas. Proc — uni obyekt qilib saqlash. Lambda — qat'iyroq proc: argumentlar sonini tekshiradi va ichidagi return faqat o'zidan chiqadi, oddiy proc'da esa o'rab turgan metoddan.</p> },
            { q: "Sidekiq topshirig'i nega idempotent bo'lishi kerak?", a: <p>Xatoda va to'xtashda topshiriq qayta bajariladi, demak bir martadan ko'p ishlashi mumkin. Argument sifatida id beraman, holatni tekshiraman, pul amallarida esa noyob kalit bilan bazaga tayanaman.</p> },
            { q: "ActiveRecord validatsiyasi yetarlimi?", a: <p>Yo'q. update_column va insert_all uni chetlab o'tadi, noyoblik tekshiruvida esa ikki parallel so'rov orasida poyga bor. Validatsiya foydalanuvchiga chiroyli xabar uchun, kafolat uchun bazadagi cheklov kerak.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Sahifada 50 ta buyurtma, har birida order.customer.name. includes yo'q. Nechta so'rov?", options: ["2", "50", "51"], answer: 2, explain: "1 ta ro'yxat va 50 ta mijoz. includes(:customer) bilan 2 ta bo'ladi." },
            { q: "So'rovlar asosan Ruby'da og'ir hisob qiladi. Nima yordam beradi?", options: ["Oqimni 3 dan 20 ga oshirish", "Puma worker'larini oshirish", "Baza ulanishlarini oshirish"], answer: 1, explain: "GVL oqimlarni navbatga qo'yadi. O'lchovda oqim foyda bermadi, 4 ta process esa vaqtni 495 dan 190 ms ga tushirdi." },
            { q: "Rails'dagi has_many :orders nima?", options: ["Tilning kalit so'zi", "Klassga metod qo'shadigan oddiy metod", "Bazadagi cheklov"], answer: 1, explain: "U klass yuklanayotganda ishlaydi va orders metodini yaratadi. Bazada cheklov uchun foreign_key alohida yoziladi." },
            { q: "\"35o000\".to_i nima qaytaradi?", options: ["35000", "35", "ArgumentError"], answer: 1, explain: "Birinchi raqam bo'lmagan belgigacha o'qiydi. Qat'iy tekshirish uchun Integer(...)." },
            { q: "Chek yuborish uchun navbatga nimani berish kerak?", options: ["Butun order obyektini", "order.id ni", "Tayyor HTML'ni"], answer: 1, explain: "Topshiriq bajarilguncha obyekt eskirishi mumkin. Id bilan yangi holat bazadan olinadi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Eng arzon mahsulotlar"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="ruby" title="discount.rb" highlight={[2, 4]} code={`def cheapest(products, limit:)
  products.select { |p| p[:stock].positive? }
          .sort_by { |p| p[:price] }
          .first(limit)
          .map { |p| "#{p[:name]}: #{p[:price]}" }
end

products = [
  { name: "Klaviatura", price: 350_000, stock: 3 },
  { name: "Sichqoncha", price: 120_000, stock: 0 },
  { name: "Quloqchin", price: 280_000, stock: 5 },
  { name: "Gilamcha", price: 60_000, stock: 9 }
]

puts cheapest(products, limit: 2)`} output={`Gilamcha: 60000
Quloqchin: 280000`} />
              <p>
                Har qadam yangi massiv qaytaradi, shuning uchun ularni zanjir qilib ulash mumkin. Ma'lumot bazada bo'lsa, buni SQL qilsin: <code>where</code>, <code>order</code>,{" "}
                <code>limit</code>.
              </p>
            </>
          }
        >
          <p>
            Mahsulotlar ro'yxatidan omborda bori, eng arzon ikkitasini <code>nom: narx</code> ko'rinishida chiqaring. <code>if</code> va sikl ishlatmang, faqat bloklar.
          </p>
        </Exercise>
        <Exercise
          title="2. Qayta urinish metodi"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="ruby" title="retry.rb" highlight={[5, 7, 9]} code={`def with_retry(times:, on:)
  attempt = 0
  begin
    attempt += 1
    yield attempt
  rescue on => e
    raise if attempt >= times
    puts "#{attempt}-urinish: #{e.message}"
    sleep 0.05 * 2**(attempt - 1)
    retry
  end
end

result = with_retry(times: 3, on: IOError) do |n|
  raise IOError, "ulanmadi" if n < 3
  "saqlandi"
end
puts result

begin
  with_retry(times: 3, on: IOError) { raise ArgumentError, "narx manfiy" }
rescue ArgumentError => e
  puts "qayta urinilmadi: #{e.message}"
end`} output={`1-urinish: ulanmadi
2-urinish: ulanmadi
saqlandi
qayta urinilmadi: narx manfiy`} />
              <p>
                <code>retry</code> — Ruby'ning tayyor kalit so'zi, <code>begin</code> ni boshidan bajaradi. Qaysi xatoda qayta urinishni chaqiruvchi tanlaydi: noto'g'ri narxni uch marta
                yuborishdan foyda yo'q. Kutish har safar ikki barobar oshadi.
              </p>
            </>
          }
        >
          <p>
            <code>with_retry(times: 3, on: IOError) {"{ … }"}</code> metodini yozing. Blok ko'rsatilgan xatoni bersa, kutib qayta urinsin; urinishlar tugasa, xatoni yuqoriga chiqarsin.
            Boshqa turdagi xatoda umuman qayta urinmasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Ruby dasturchi qulayligi uchun yaratilgan: hamma narsa obyekt, bloklar kodni qisqartiradi.",
            "Rails'da nomlar sozlama o'rnini bosadi. Tez boshlaysiz, lekin qoidalarni bilish shart.",
            "Rails \"sehri\" — oddiy metaprogramming: metodlar klass yuklanayotganda yaratiladi.",
            "N+1 ni so'rovlar sonidan toping: includes tuzatadi, strict_loading qaytishiga yo'l qo'ymaydi.",
            "Oqim kutishni, process hisobni tezlashtiradi. Baza ulanishlarini hisoblab qo'ying.",
            "Sidekiq topshirig'iga id bering va ikki marta bajarilishiga tayyor bo'ling.",
            "Kafolat bazada: validatsiyani update_column va insert_all chetlab o'tadi.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-17">1.17 Rust</Link>.</p>
      </Section>
    </>
  );
}
