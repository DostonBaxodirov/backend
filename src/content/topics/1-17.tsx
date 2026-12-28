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
import { BorrowChecker } from "@/components/viz/1-17-borrow";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.17",
  summary: "Rust: axlat yig'uvchisiz xavfsiz xotira. Egalik va qarz qoidalari, Result va match, axum bilan servis, Tokio tuzoqlari va qachon Go o'rniga Rust tanlash.",
  level: "o'rta",
  minutes: 45,
  prerequisites: ["1-9"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Dastur xotira oladi, ishlatadi, qaytaradi. Uni kim qaytaradi? C'da — <strong>siz</strong>: adashsangiz, dastur yiqiladi yoki xavfsizlik teshigi ochiladi. Go va Java'da —{" "}
          <strong>axlat yig'uvchi</strong> (garbage collector, GC): xavfsiz, lekin u ham protsessor va xotira oladi, ba'zan ishni to'xtatib turadi.
        </p>
        <p>
          Rust uchinchi yo'lni taklif qiladi: xotira qachon bo'shashini <strong>kompilyator</strong> hisoblab chiqadi. GC yo'q, qo'lda bo'shatish ham yo'q. Buning evaziga siz kodni
          ma'lum qoidalar bilan yozasiz. Til Mozilla'da rivojlangan, 1.0 versiyasi 2015-yilda chiqqan.
        </p>
        <Callout type="info">
          <p>
            Rust boshida qiyin, buni yashirmaymiz. Dars maqsadi sizni Rust dasturchisi qilish emas, balki asosiy g'oyani tushunish va <strong>qachon arzishini</strong> bilish. Kodlar
            Rust 1.94 da ishga tushirilgan.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: bitta nusxadagi hujjat">
        <Callout type="analogy">
          <p>
            Idorada muhim hujjat bor, asli bitta. Uni <strong>berib yuborsangiz</strong>, sizda qolmaydi. Bir necha kishiga <strong>o'qishga</strong> ko'rsatish mumkin. Lekin birov unga
            tuzatish kiritayotgan bo'lsa, boshqalar kutadi, aks holda yarim yozilgan gapni o'qib qoladi.
          </p>
          <p>
            Oxirgi egasi ishdan ketganda hujjat maydalagichga tushadi. Hujjat — xotiradagi qiymat, berib yuborish — egalikni ko'chirish, ko'rsatish — <code>&</code>, tuzatishga berish —{" "}
            <code>&mut</code>. Arxivchi — kompilyator: u qoidani kod <strong>ishlashidan oldin</strong> tekshiradi.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Rust'ni Rust qilgan to'rt narsa">
        <h3>1. Egalik (ownership)</h3>
        <p>
          Har qiymatning <strong>bitta egasi</strong> bor. Egasi doiradan (<code>{"{ }"}</code>) chiqsa, qiymat o'chadi. Boshqa o'zgaruvchiga bersangiz, egalik <strong>ko'chadi</strong>{" "}
          va eski nom ishlamaydi. Son kabi kichik turlar esa shunchaki nusxalanadi.
        </p>
        <h3>2. Qarz (borrowing)</h3>
        <p>
          Egalikni bermasdan <strong>havola</strong> berish mumkin. Qoida bitta: bir vaqtda yo <strong>istalgancha o'quvchi</strong> (<code>&T</code>), yo <strong>bitta yozuvchi</strong>{" "}
          (<code>&mut T</code>). Buni tekshiradigan qism <strong>borrow checker</strong> deyiladi.
        </p>
        <h3>3. null va exception yo'q</h3>
        <p>
          Qiymat bo'lmasligi mumkin bo'lsa — <code>Option</code>, amal xato bersa — <code>Result</code>. Ikkalasi ham oddiy tur, ichini ochmasdan qiymatni ololmaysiz. <code>?</code>{" "}
          belgisi "xato bo'lsa, shu yerdan qaytar" degani.
        </p>
        <h3>4. Bepul mavhumlik</h3>
        <p>
          <code>filter</code>, <code>map</code> kabi zanjirlar qo'lda yozilgan sikldek tez kodga aylanadi. Narxini <strong>kompilyatsiya vaqti</strong> bilan to'laysiz.
        </p>
      </Section>

      <Section id="vizual" title="Borrow checker nimani tekshiradi?">
        <FlowDiagram
          title="Bitta qiymatning umri"
          height={300}
          interval={2600}
          nodes={[
            { id: "m", label: "main()", icon: "🧑", x: 13, y: 28 },
            { id: "v", label: "Xotira: savat", icon: "📦", x: 50, y: 78 },
            { id: "r", label: "count(&cart)", icon: "👀", x: 50, y: 24 },
            { id: "a", label: "archive(cart)", icon: "🗄️", x: 86, y: 28 },
          ]}
          steps={[
            { from: "m", to: "v", label: "vec![…]", note: "Savat xotirada yaratildi, egasi — main ichidagi cart." },
            { from: "m", to: "r", label: "&cart", note: "Funksiyaga faqat qarab turish huquqi berildi. Egasi o'zgarmadi." },
            { from: "r", to: "m", label: "qarz tugadi", note: "Funksiya qaytdi, main savatni yana o'zgartira oladi." },
            { from: "m", to: "a", label: "egalik", note: "Endi savat archive'niki. main undan foydalansa, kod kompilyatsiya bo'lmaydi." },
            { from: "a", to: "v", label: "drop", note: "archive tugadi, egasi yo'qoldi: xotira shu zahoti bo'shaydi. GC kerak emas." },
          ]}
        />
        <p>Endi qoidani o'zingiz sinang. Har birikma uchun hukm haqiqiy kompilyatornikiga mos:</p>
        <BorrowChecker />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Ko'chirish va qarz</h3>
        <CodeTabs
          tabs={[
            { label: "Xato", content: <CodeBlock lang="rust" title="archive.rs" highlight={[7, 8]} code={`fn archive(cart: Vec<&str>) {
    println!("arxivda {} ta", cart.len());
}

fn main() {
    let cart = vec!["kb-1", "ms-2"];
    archive(cart);
    println!("{}", cart.len());
}`} output={`error[E0382]: borrow of moved value: \`cart\`
7 |     archive(cart);
  |             ---- value moved here
8 |     println!("{}", cart.len());
  |                    ^^^^ value borrowed here after move

note: consider changing this parameter type in function \`archive\` to borrow`} /> },
            { label: "Tuzatilgan", content: <CodeBlock lang="rust" title="archive.rs" highlight={[1, 7]} code={`fn archive(cart: &[&str]) {
    println!("arxivda {} ta", cart.len());
}

fn main() {
    let cart = vec!["kb-1", "ms-2"];
    archive(&cart);
    println!("{}", cart.len());
}`} output={`arxivda 2 ta
2`} /> },
          ]}
        />
        <p>
          Xato matnini o'qing: kompilyator <strong>nima uchun</strong> va <strong>qanday tuzatishni</strong> ham aytadi. Rust o'rganishda u eng yaxshi ustoz. Amaliy qoida: funksiya
          faqat o'qisa, <code>&</code> oling.
        </p>

        <h3>2. enum va match: unutib bo'lmaydi</h3>
        <CodeBlock lang="rust" title="order.rs" highlight={[4, 9]} code={`#[derive(Debug)]
enum Status {
    New,
    Paid { receipt: String },
    Cancelled { reason: String },
}

fn label(status: &Status) -> String {
    match status {
        Status::New => "Yangi".to_string(),
        Status::Paid { receipt } => format!("To'langan, chek {receipt}"),
        Status::Cancelled { reason } => format!("Bekor: {reason}"),
    }
}

fn main() {
    let orders = [
        Status::New,
        Status::Paid { receipt: "A-17".into() },
        Status::Cancelled { reason: "omborda yo'q".into() },
    ];
    for order in &orders {
        println!("{}", label(order));
    }
}`} output={`Yangi
To'langan, chek A-17
Bekor: omborda yo'q`} />
        <p>
          Har holat o'z ma'lumotini olib yuradi: chek raqami faqat to'langan buyurtmada bor. Yangi holat qo'shib, <code>match</code> da unutsangiz,{" "}
          <code>non-exhaustive patterns</code> xatosi chiqadi. Kompilyator tuzatish kerak bo'lgan <strong>hamma joyni</strong> ko'rsatadi.
        </p>

        <h3>3. Xatolar bilan ishlash</h3>
        <CodeBlock lang="rust" title="price.rs" highlight={[8, 24, 36]} code={`use std::{fmt, num::ParseIntError};

enum PriceError {
    NotNumber(ParseIntError),
    Zero,
}

impl From<ParseIntError> for PriceError {
    fn from(e: ParseIntError) -> Self {
        PriceError::NotNumber(e)
    }
}

impl fmt::Display for PriceError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            PriceError::NotNumber(e) => write!(f, "son emas: {e}"),
            PriceError::Zero => write!(f, "nol bo'lishi mumkin emas"),
        }
    }
}

fn total(price: &str, qty: &str) -> Result<u64, PriceError> {
    let price: u64 = price.trim().parse()?; // xato bo'lsa, shu yerdan qaytadi
    let qty: u64 = qty.trim().parse()?;
    if price == 0 || qty == 0 {
        return Err(PriceError::Zero);
    }
    Ok(price * qty)
}

fn main() {
    for (price, qty) in [("350000", "2"), ("35o000", "2"), ("350000", "0")] {
        match total(price, qty) {
            Ok(sum) => println!("jami: {sum}"),
            Err(e) => println!("xato: {e}"),
        }
    }
}`} output={`jami: 700000
xato: son emas: invalid digit found in string
xato: nol bo'lishi mumkin emas`} />
        <p>
          Go'dagi <code>if err != nil</code> o'rnida bitta <code>?</code>. U xatoni <code>From</code> orqali sizning turingizga ham aylantiradi. Amalda bu ortiqcha yozuvni{" "}
          <code>thiserror</code> (kutubxona uchun) va <code>anyhow</code> (dastur uchun) kamaytiradi.
        </p>

        <h3>4. To'liq kichik servis: axum</h3>
        <p>
          Rust'ning o'zida async bor, lekin uni bajaruvchi dvigatel yo'q. Odatda <strong>Tokio</strong> olinadi: u vazifalarni oqimlarga bo'ladi, g'oyasi{" "}
          <Link href="/learn/1-9">goroutine</Link> ga yaqin. <strong>axum</strong> — shu jamoaning web framework'i.
        </p>
        <CodeTabs
          tabs={[
            { label: "Handler", content: <CodeBlock lang="rust" title="src/lib.rs" highlight={[14, 25, 42]} code={`use std::{io, sync::Arc};

use axum::{
    Json, Router,
    extract::{Path, State},
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::get,
};

pub mod store;
use store::{Product, Store};

pub enum ApiError {
    NotFound,
    Internal(io::Error),
}

impl From<io::Error> for ApiError {
    fn from(e: io::Error) -> Self {
        ApiError::Internal(e)
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let (status, text) = match self {
            ApiError::NotFound => (StatusCode::NOT_FOUND, "topilmadi"),
            ApiError::Internal(e) => {
                eprintln!("ichki xato: {e}"); // tafsilot faqat jurnalda
                (StatusCode::INTERNAL_SERVER_ERROR, "ichki xato")
            }
        };
        (status, Json(std::collections::HashMap::from([("error", text)]))).into_response()
    }
}

async fn show(
    State(store): State<Arc<dyn Store>>,
    Path(id): Path<String>,
) -> Result<Json<Product>, ApiError> {
    let product = store.find(&id)?.ok_or(ApiError::NotFound)?;
    Ok(Json(product))
}

pub fn app(store: Arc<dyn Store>) -> Router {
    Router::new()
        .route("/api/products/{id}", get(show))
        .with_state(store)
}`} /> },
            { label: "Ombor", content: <CodeBlock lang="rust" title="src/store.rs" highlight={[5, 13]} code={`use std::{collections::HashMap, io};

use serde::Serialize;

#[derive(Clone, Serialize)]
pub struct Product {
    pub id: String,
    pub name: String,
    pub price: u64,
}

/// Haqiqiy baza ham, testdagi soxtasi ham shu xulqni bajaradi.
pub trait Store: Send + Sync {
    fn find(&self, id: &str) -> io::Result<Option<Product>>;
}

pub struct MemoryStore(pub HashMap<String, Product>);

impl Store for MemoryStore {
    fn find(&self, id: &str) -> io::Result<Option<Product>> {
        Ok(self.0.get(id).cloned())
    }
}`} /> },
            { label: "main", content: <CodeBlock lang="rust" title="src/main.rs" highlight={[12, 20]} code={`use std::{collections::HashMap, sync::Arc};

use shop::{
    app,
    store::{MemoryStore, Product},
};
use tokio::{
    net::TcpListener,
    signal::unix::{SignalKind, signal},
};

#[tokio::main]
async fn main() -> std::io::Result<()> {
    let kb = Product { id: "kb-1".into(), name: "Klaviatura".into(), price: 350_000 };
    let store = MemoryStore(HashMap::from([(kb.id.clone(), kb)]));

    let mut term = signal(SignalKind::terminate())?;
    let listener = TcpListener::bind("127.0.0.1:18080").await?;
    axum::serve(listener, app(Arc::new(store)))
        .with_graceful_shutdown(async move {
            term.recv().await;
        })
        .await
}`} /> },
            { label: "Test", content: <CodeBlock lang="rust" title="tests/api.rs" highlight={[10, 18, 47]} code={`use std::{collections::HashMap, io, sync::Arc};

use axum::{body::Body, http::{Request, StatusCode}};
use http_body_util::BodyExt;
use shop::{app, store::{MemoryStore, Product, Store}};
use tower::ServiceExt;

struct BrokenStore;

impl Store for BrokenStore {
    fn find(&self, _: &str) -> io::Result<Option<Product>> {
        Err(io::Error::other("10.0.0.5 ulanmadi"))
    }
}

async fn call(store: Arc<dyn Store>, uri: &str) -> (StatusCode, String) {
    let request = Request::get(uri).body(Body::empty()).unwrap();
    let response = app(store).oneshot(request).await.unwrap();
    let status = response.status();
    let bytes = response.into_body().collect().await.unwrap().to_bytes();
    (status, String::from_utf8(bytes.to_vec()).unwrap())
}

fn memory() -> Arc<dyn Store> {
    let kb = Product { id: "kb-1".into(), name: "Klaviatura".into(), price: 350_000 };
    Arc::new(MemoryStore(HashMap::from([(kb.id.clone(), kb)])))
}

#[tokio::test]
async fn bor_mahsulot() {
    let (status, body) = call(memory(), "/api/products/kb-1").await;
    assert_eq!(status, StatusCode::OK);
    assert!(body.contains("350000"));
}

#[tokio::test]
async fn yoq_mahsulot() {
    let (status, body) = call(memory(), "/api/products/zz").await;
    assert_eq!(status, StatusCode::NOT_FOUND);
    assert!(body.contains("topilmadi"));
}

#[tokio::test]
async fn baza_yiqilsa_sir_chiqmaydi() {
    let (status, body) = call(Arc::new(BrokenStore), "/api/products/kb-1").await;
    assert_eq!(status, StatusCode::INTERNAL_SERVER_ERROR);
    assert!(!body.contains("10.0.0.5"));
}`} output={`test baza_yiqilsa_sir_chiqmaydi ... ok
test bor_mahsulot ... ok
test yoq_mahsulot ... ok

test result: ok. 3 passed; 0 failed`} /> },
            { label: "Cargo.toml", content: <CodeBlock lang="toml" title="Cargo.toml" highlight={[7]} code={`[package]
name = "shop"
version = "0.1.0"
edition = "2024"

[dependencies]
axum = "0.8.9"
serde = { version = "1.0.230", features = ["derive"] }
tokio = { version = "1.55.1", features = ["macros", "rt-multi-thread", "signal", "time", "net"] }

[dev-dependencies]
http-body-util = "0.1.5"
tower = { version = "0.5.3", features = ["util"] }`} /> },
          ]}
        />
        <CodeBlock lang="bash" title="sinaymiz" code={`
          cargo test                  # Cargo — yig'uvchi, test va paket menejeri birga
          cargo build --release       # production uchun faqat release
          ./target/release/shop &
          curl localhost:18080/api/products/kb-1
          curl localhost:18080/api/products/zz
        `} output={`{"id":"kb-1","name":"Klaviatura","price":350000}
{"error":"topilmadi"}`} />
        <p>
          <strong>trait</strong> — xulq ro'yxati, Go'dagi interface'ga o'xshaydi. <code>Arc</code> — bir necha oqim birga egalik qiladigan ko'rsatkich: oxirgi egasi ketganda qiymat
          o'chadi. Handler esa <code>Result</code> qaytaradi, xatoni HTTP javobga bitta joy aylantiradi.
        </p>

        <h3>5. Uch sotuvchi va 200 ms muddat</h3>
        <CodeBlock lang="rust" title="quotes.rs" highlight={[12, 2, 26]} code={`use std::time::Duration;
use tokio::{task::JoinSet, time::{Instant, sleep, timeout_at}};

async fn fetch_quote(name: &'static str, delay: u64, price: u64) -> (&'static str, u64) {
    sleep(Duration::from_millis(delay)).await; // tarmoq o'rnida
    (name, price)
}

#[tokio::main]
async fn main() {
    let deadline = Instant::now() + Duration::from_millis(200);
    let mut tasks = JoinSet::new();
    tasks.spawn(fetch_quote("A do'kon", 50, 352_000));
    tasks.spawn(fetch_quote("B do'kon", 120, 349_000));
    tasks.spawn(fetch_quote("C do'kon", 2_000, 340_000));

    let mut quotes = Vec::new();
    while let Ok(Some(Ok(quote))) = timeout_at(deadline, tasks.join_next()).await {
        quotes.push(quote);
    }

    println!("keldi: {} kechikdi: {}", quotes.len(), tasks.len());
    if let Some((name, price)) = quotes.iter().min_by_key(|q| q.1) {
        println!("eng arzoni: {name} {price}");
    }
} // tasks shu yerda o'chadi va kechikkan so'rov bekor bo'ladi`} output={`keldi: 2 kechikdi: 1
eng arzoni: B do'kon 349000`} />
        <p>
          Bekor qilish uchun alohida kod yo'q: <code>JoinSet</code> o'chsa, ichidagi vazifalar ham bekor bo'ladi. Qulay, lekin ehtiyot bo'ling: vazifa istalgan <code>.await</code> da
          to'xtab qolishi mumkin, yarim bajarilgan to'lov ham shu qatorda.
        </p>

        <h3>6. Data race kompilyatsiya bo'lmaydi</h3>
        <CodeTabs
          tabs={[
            { label: "Himoyasiz", content: <CodeBlock lang="rust" title="counter.rs" highlight={[8]} code={`use std::thread;

fn main() {
    let mut sold = 0;

    thread::scope(|s| {
        for _ in 0..8 {
            s.spawn(|| sold += 1);
        }
    });
    println!("{sold}");
}`} output={`error[E0499]: cannot borrow \`sold\` as mutable more than once at a time`} /> },
            { label: "Mutex bilan", content: <CodeBlock lang="rust" title="counter.rs" highlight={[4, 10]} code={`use std::{sync::Mutex, thread};

fn main() {
    let sold = Mutex::new(0);

    thread::scope(|s| {
        for _ in 0..8 {
            s.spawn(|| {
                for _ in 0..10_000 {
                    *sold.lock().unwrap() += 1;
                }
            });
        }
    });

    println!("{}", sold.lock().unwrap());
}`} output={`80000`} /> },
          ]}
        />
        <p>
          <code>Mutex</code> qiymatni <strong>ichida</strong> saqlaydi: qulflamasdan unga yetib bo'lmaydi. Go'da bunday xatoni <code>-race</code> bilan test paytida topasiz, agar o'sha
          yo'l testda ishlasa. Bu himoya faqat data race'dan: mantiqiy poyga va deadlock Rust'da ham bo'ladi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>Xotira</h3>
        <p>Bir xil kichik servis, birinchi so'rovdan keyingi xotira. Boshqa tillar raqami oldingi darslardagi o'z o'lchovlarimiz:</p>
        <BarChart
          title="Servis xotirasi"
          source="O'z o'lchovimiz, Linux, i5-12400: process RSS xotirasi. Rust 1.94 + axum, Go 1.26 net/http, Node 24 + Fastify, JDK 25 + Spring Boot. Framework'lar imkoniyati teng emas."
          unit="MB"
          data={[{ label: "Rust", value: 4.3 }, { label: "Go", value: 8.6 }, { label: "Node.js", value: 90 }, { label: "Java", value: 205 }]}
        />
        <p>
          50 ta parallel client'dan keyin Rust servisi 5,1 MB bo'ldi. Kutib turgan 100 000 ta Tokio vazifasi 40 MB oldi. Fayl hajmi 2 MB, start o'nlab millisoniya ichida.
        </p>
        <h3>Hisob: Go'dan farqi katta emas</h3>
        <Compare
          head={["Ish", "Rust", "Go"]}
          rows={[
            ["5 million qator yig'indisi", "3,3 ms", "3,5 ms"],
            ["24 ta SHA-256 ishi, 1 oqim", "519 ms", "672 ms"],
            ["24 ta SHA-256 ishi, 6 oqim", "108 ms", "120 ms"],
            ["24 ta SHA-256 ishi, 12 oqim", "79 ms", "78 ms"],
          ]}
        />
        <p>
          Oddiy backend ishida Go'dan Rust'ga o'tib katta tezlik kutmang. Rust kuchi boshqa joyda: xotira kam, GC pauzasi yo'q, xotira joylashuvi to'liq sizning qo'lingizda.
        </p>
        <h3>Narxi: kutish</h3>
        <BarChart
          title="Kichik servisni yig'ish vaqti"
          source="O'z o'lchovimiz: yuqoridagi axum servisi, 12 oqimli i5-12400, 2 marta o'lchov (natijalar deyarli bir xil). Katta loyihada vaqt bir necha barobar ko'p."
          unit="s"
          data={[{ label: "check, o'zgarishdan keyin", value: 0.12 }, { label: "debug, o'zgarishdan keyin", value: 0.27 }, { label: "release, o'zgarishdan keyin", value: 1.1 }, { label: "debug, noldan", value: 7.2 }, { label: "release, noldan", value: 8.8 }]}
        />
        <p>
          Kundalik ishda <code>cargo check</code> ishlating: u faqat tekshiradi, fayl yig'maydi. CI'da esa bog'liqliklarni keshlang. <code>target</code> papkasi shu kichik loyihada ham
          402 MB joy oldi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: bitta servisni ko'chirish (namunaviy)">
          <p>
            Do'kon Go'da ishlaydi. Tavsiya servisi xotirada 40 million yozuvli jadval ushlab turadi va har so'rovda minglab yozuvni ko'radi. Xotira 24 GB, GC protsessorning sezilarli
            qismini oladi, p99 vaqti sakrab turadi.
          </p>
          <p>
            <strong>Avval arzon yechim:</strong> jamoa profil oldi, ko'rsatkichlarni kamaytirdi, <code>GOMEMLIMIT</code> ni sozladi. Yaxshilandi, lekin maqsadga yetmadi.
          </p>
          <p>
            <strong>Qaror:</strong> faqat <strong>shu servis</strong> Rust'da yozildi, API o'zgarmadi. Eski va yangisi ikki hafta yonma-yon ishlab, javoblari solishtirildi. Qolgan 14 ta
            servis Go'da qoldi: ularda vaqtning ko'pi bazani kutishga ketadi va Rust hech narsa bermas edi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🌐", title: "Proxy va tarmoq", body: "Cloudflare o'z proxy'sini Rust'da yozib, Pingora nomi bilan ochgan." },
            { icon: "🧱", title: "Infratuzilma", body: "AWS Firecracker: Lambda ostidagi yengil virtual mashinalar." },
            { icon: "🛠️", title: "Tez asboblar", body: "Python uchun uv va Ruff, qidiruv uchun ripgrep." },
            { icon: "🧩", title: "Boshqa til ichida", body: "Python yoki Node loyihasining eng sekin joyi alohida modul qilib yoziladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: qoidalar chegarasi">
        <Callout type="senior" title="unsafe">
          <p>
            <code>unsafe</code> borrow checker'ni o'chirmaydi. U xom ko'rsatkichni o'qish va C funksiyasini chaqirish kabi <strong>bir nechta qo'shimcha</strong> amalga ruxsat beradi,
            to'g'riligiga esa siz javob berasiz. Oddiy backend kodida u deyarli kerak emas. Ko'rsangiz, izoh va sabab talab qiling.
          </p>
        </Callout>
        <Callout type="senior" title="Generic yoki dyn">
          <p>
            Servisda <code>Arc{"<"}dyn Store{">"}</code> ishlatdik: qaysi ombor ekani ish vaqtida aniqlanadi. Generic (<code>S: Store</code>) da esa kompilyator har tur uchun alohida nusxa
            yozadi: biroz tezroq, lekin yig'ish sekin va xato matnlari uzun. Bazaga boradigan kodda farq sezilmaydi, soddasini oling.
          </p>
        </Callout>
        <Callout type="senior" title="Muloyim to'xtash">
          <p>
            1,5 soniyalik so'rov paytida <code>SIGTERM</code> yubordik. <code>with_graceful_shutdown</code> bilan 3 martada ham <code>200</code> keldi, usiz 2 martada ham ulanish uzildi.
            Bu metodda <strong>muddat yo'q</strong>: osilib qolgan so'rov to'xtashni cheksiz kechiktiradi. Ustiga o'z chegarangizni qo'ying.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Qachon Rust, qachon Go?">
        <Compare
          head={["Vaziyat", "Tanlov", "Sababi"]}
          rows={[
            ["CRUD, bazani kutadigan API", "Go yoki boshqa til", "Vaqt kutishga ketadi, Rust tezligi ko'rinmaydi"],
            ["Yangi mahsulot, talab har hafta o'zgaradi", "Rust emas", "Tuzilmani qayta yozish qimmat"],
            ["Proxy, baza dvigateli, oqim qayta ishlash", "Rust", "Xotira va kechikish to'liq nazoratda"],
            ["GC pauzasi maqsadga xalal beryapti", "Avval sozlash, keyin Rust", "Profil isbotlagan bo'lsin"],
            ["Ko'p nusxada ishlaydigan agent", "Rust yoki Go", "Har MB nusxalar soniga ko'payadi"],
            ["Xavfsizlik juda muhim quyi daraja kod", "Rust", "C va C++ dagi xotira xatolarining katta sinfi yo'q"],
          ]}
        />
        <h3>Uch yondashuv</h3>
        <Compare
          head={["Mezon", "C / C++", "Go", "Rust"]}
          rows={[
            ["Xotirani kim bo'shatadi", "Dasturchi", "GC", "Kompilyator hisoblaydi"],
            ["Data race", "O'zingiz topasiz", "Race detector bilan", "Kompilyatsiya bo'lmaydi"],
            ["O'rganish", "Qiyin", "Bir necha hafta", "Bir necha oy"],
            ["Yig'ish tezligi", "Sekin", "Juda tez", "Sekin"],
            ["null", "Bor", "nil bor", "Yo'q, Option"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: unwrap bilan umid qilish"
          goodLabel="Yaxshi: xatoni qaytarish"
          bad={<CodeBlock lang="rust" code={`
            let id = header.unwrap();
            let user = db.find(id).unwrap();
            // bittasi bo'sh — panic
          `} />}
          good={<CodeBlock lang="rust" code={`
            let id = header.ok_or(ApiError::NoAuth)?;
            let user = db
                .find(id)?
                .ok_or(ApiError::NotFound)?;
          `} />}
        />
        <DoDont
          badLabel="Yomon: ortiqcha egalik"
          goodLabel="Yaxshi: kerakli darajada so'rash"
          bad={<CodeBlock lang="rust" code={`
            // chaqiruvchi nusxa olishga majbur
            fn is_valid(code: String) -> bool {
                code.len() == 6
            }
          `} />}
          good={<CodeBlock lang="rust" code={`
            // String ham, "matn" ham yaraydi
            fn is_valid(code: &str) -> bool {
                code.len() == 6
            }
          `} />}
        />
        <ul>
          <li>CI'da <code>cargo fmt --check</code>, <code>cargo clippy -- -D warnings</code> va <code>cargo test</code>.</li>
          <li>Boshida <code>clone()</code> dan uyalmang. Avval ishlasin, keyin profil ko'rsatgan joyni tuzating.</li>
          <li><code>Cargo.lock</code> git'da. <code>cargo audit</code> ma'lum zaifliklarni tekshiradi.</li>
          <li>Bir-biriga ko'rsatadigan obyektlar to'ri o'rniga <strong>id</strong> saqlang: borrow checker bilan kurash kamayadi.</li>
          <li><code>unwrap()</code> test va misolda bo'lsin. Production'da sababi aniq joyga <code>expect("…")</code>.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Release'da son jimgina aylanib ketadi">
          <p>Omborda 2 ta qoldi, xaridor 3 ta so'radi. Debug'da dastur panic berdi, testlar shuni ko'radi. Release'da esa omborda 4 milliard tovar paydo bo'ldi:</p>
        </Callout>
        <CodeBlock lang="rust" title="overflow.rs" highlight={[5, 6]} code={`fn main() {
    let stock: u32 = std::env::args().count() as u32 + 1; // 2 ta qoldi
    let wanted = 3;

    println!("{:?}", stock.checked_sub(wanted));
    println!("{}", stock - wanted);
}`} output={`# cargo run
None
panicked: attempt to subtract with overflow

# cargo run --release
None
4294967295`} />
        <p>
          Pul va ombor hisobida <code>checked_sub</code>, <code>checked_mul</code> ishlating yoki <code>Cargo.toml</code> da <code>overflow-checks = true</code> qiling. Birinchi bo'limdagi{" "}
          <code>price * qty</code> da ham shu xavf bor.
        </p>
        <Callout type="warning" title="async ichida bloklash">
          <p>2 ta Tokio oqimi, 4 ta og'ir vazifa va bitta juda yengil so'rov. <code>std::thread::sleep</code> bilan u 600 ms kutdi, <code>tokio::time::sleep</code> bilan 21 ms:</p>
        </Callout>
        <CodeBlock lang="rust" title="block.rs" highlight={[11, 13]} code={`use std::time::{Duration, Instant};

#[tokio::main(worker_threads = 2)]
async fn main() {
    for good in [false, true] {
        let start = Instant::now();
        let heavy: Vec<_> = (0..4)
            .map(|_| {
                tokio::spawn(async move {
                    if good {
                        tokio::time::sleep(Duration::from_millis(300)).await;
                    } else {
                        std::thread::sleep(Duration::from_millis(300)); // oqimni band qiladi
                    }
                })
            })
            .collect();
        tokio::time::sleep(Duration::from_millis(20)).await;
        tokio::spawn(async {}).await.unwrap(); // eng yengil so'rov
        println!("yengil so'rov: {} ms", start.elapsed().as_millis());
        for h in heavy {
            h.await.unwrap();
        }
    }
}`} output={`yengil so'rov: 600 ms
yengil so'rov: 21 ms`} />
        <p>
          Kompilyator bundan ogohlantirmaydi. Og'ir hisob yoki sinxron baza driver'i uchun <code>tokio::task::spawn_blocking</code> bor.
        </p>
        <Callout type="warning" title="Matnni bayt bo'yicha kesish">
          <p>Kirill harfi 2 bayt oladi. Dastlabki 3 baytni kesish harfning o'rtasiga tushdi va dastur yiqildi:</p>
        </Callout>
        <CodeBlock lang="rust" title="slice.rs" highlight={[4, 5]} code={`fn main() {
    let name = "Клавиатура";
    println!("{} bayt, {} harf", name.len(), name.chars().count());
    println!("{}", name.chars().take(3).collect::<String>());
    println!("{}", &name[0..3]);
}`} output={`20 bayt, 10 harf
Кла
panicked: byte index 3 is not a char boundary; it is inside 'л'`} />
        <Callout type="warning" title="Qulfni .await ustidan ushlab turish">
          <p>
            <code>std::sync::Mutex</code> qulfini ochmasdan <code>.await</code> qilsangiz, <code>tokio::spawn</code> <strong>future cannot be sent between threads safely</strong> deydi.
            Xato matni qo'rqinchli, yechimi oddiy: qulfni <code>.await</code> dan oldin yoping, buning uchun uni alohida <code>{"{ }"}</code> ichiga oling.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Rust GC'siz xotirani qanday xavfsiz boshqaradi?", a: <p>Har qiymatning bitta egasi bor va u doiradan chiqqanda qiymat o'chadi. Havolalar egasidan uzoq yashamasligini va yozish paytida boshqa havola yo'qligini kompilyator tekshiradi. Shu tufayli ishlatib bo'lingan xotiraga murojaat va ikki marta bo'shatish oddiy kodda bo'lmaydi.</p> },
            { q: "Qarz qoidalari qanday va nega aynan shunday?", a: <p>Bir vaqtda yo ko'p o'quvchi, yo bitta yozuvchi. O'qish paytida ma'lumot o'zgarsa, masalan ro'yxat kattalashib boshqa joyga ko'chsa, eski havola buziladi. Shu qoida oqimlar orasidagi data race'ni ham yo'q qiladi.</p> },
            { q: "Rust'da xotira oqishi bo'lishi mumkinmi?", a: <p>Ha. Bir-biriga qaragan ikki Rc yoki cheksiz o'sadigan kesh oqadi. Rust noto'g'ri xotiraga murojaatdan himoya qiladi, oqish esa xavfsizlik buzilishi hisoblanmaydi. Halqa uchun Weak ishlatiladi.</p> },
            { q: "Result va panic qachon?", a: <p>Kutiladigan xato, masalan noto'g'ri kirish yoki baza uzilishi — Result. Panic dasturchi xatosi va davom etib bo'lmaydigan holat uchun. Kutubxona kodi odatda panic qilmasligi kerak.</p> },
            { q: "Send va Sync nima?", a: <p>Send — qiymatni boshqa oqimga berish mumkin, Sync — unga havolani oqimlar birga ishlatishi mumkin. Kompilyator buni o'zi aniqlaydi. Masalan, Rc Send emas, Arc esa ichidagi qiymat mos bo'lsa Send.</p> },
            { q: "Jamoa Go servisini Rust'ga o'tkazmoqchi. Nima deysiz?", a: <p>Avval o'lchov so'rayman: vaqt qayerga ketyapti? Baza kutilayotgan bo'lsa, til yordam bermaydi. GC yoki xotira isbotlangan muammo bo'lsa va sozlash yetmasa, bitta servisdan boshlayman. O'rganish vaqti, ishga olish va yig'ish sekinligini ham hisobga olaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "let b = cart; dan keyin cart.len() yozdik (cart — Vec). Nima bo'ladi?", options: ["Ishlaydi", "Kompilyatsiya xatosi", "Ish vaqtida panic"], answer: 1, explain: "Egalik b ga ko'chdi. E0382 xatosi chiqadi." },
            { q: "let b = &cart; keyin cart.push(…), b esa boshqa ishlatilmaydi. Kompilyatsiya bo'ladimi?", options: ["Ha", "Yo'q"], answer: 0, explain: "Qarz b oxirgi marta ishlatilgan joyda tugaydi, shuning uchun push'ga xalaqit bermaydi." },
            { q: "u32 turidagi 2 dan 3 ni ayirdik, release rejimi, sozlama o'zgartirilmagan. Natija?", options: ["-1", "panic", "4294967295"], answer: 2, explain: "Release'da tekshiruv sukut bo'yicha o'chiq. checked_sub None qaytaradi." },
            { q: "Rust nimadan himoya qilmaydi?", options: ["Data race'dan", "Deadlock'dan", "Ishlatib bo'lingan xotiraga murojaatdan"], answer: 1, explain: "Ikki qulfni teskari tartibda olish Rust'da ham dasturni qotiradi." },
            { q: "Servis vaqtining 95% ini bazani kutishga sarflaydi. Rust'ga o'tish nima beradi?", options: ["Javob deyarli tezlashmaydi", "20 barobar tezlik", "Baza tezlashadi"], answer: 0, explain: "Til faqat qolgan 5% ga ta'sir qiladi. Avval so'rovlarni va indekslarni ko'ring." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Eng arzon tovarni nusxasiz toping"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="rust" title="cheapest.rs" highlight={[7, 8]} code={`struct Product {
    name: String,
    price: u64,
    stock: u32,
}

fn cheapest(products: &[Product]) -> Option<&Product> {
    products.iter().filter(|p| p.stock > 0).min_by_key(|p| p.price)
}

fn main() {
    let products = vec![
        Product { name: "Klaviatura".into(), price: 350_000, stock: 3 },
        Product { name: "Sichqoncha".into(), price: 120_000, stock: 0 },
        Product { name: "Quloqchin".into(), price: 280_000, stock: 5 },
    ];
    match cheapest(&products) {
        Some(p) => println!("{}: {}", p.name, p.price),
        None => println!("omborda hech narsa yo'q"),
    }
    println!("{}", cheapest(&[]).is_none());
    println!("ro'yxat joyida: {}", products.len());
}`} output={`Quloqchin: 280000
true
ro'yxat joyida: 3`} />
              <p>
                Funksiya ro'yxatni qarzga oladi va uning ichidagi elementga havola qaytaradi, hech narsa nusxalanmaydi. Havola ro'yxatdan uzoq yashay olmasligini kompilyator o'zi
                kuzatadi, bu <strong>lifetime</strong> deyiladi.
              </p>
            </>
          }
        >
          <p>
            <code>cheapest</code> funksiyasini yozing: omborda bor mahsulotlardan eng arzonini qaytarsin. <code>clone()</code> ishlatmang, chaqirilgandan keyin ro'yxat ishlashda davom
            etsin. Bo'sh ro'yxatda dastur yiqilmasin.
          </p>
        </Exercise>
        <Exercise
          title="2. To'lanmagan buyurtmani jo'natib bo'lmasin"
          level="murakkab"
          solution={
            <>
              <CodeBlock lang="rust" title="order.rs" highlight={[4, 14, 19]} code={`struct New;
struct Paid { receipt: String }

struct Order<S> {
    id: u32,
    state: S,
}

impl Order<New> {
    fn new(id: u32) -> Self {
        Order { id, state: New }
    }
    // self — eski buyurtma shu yerda tugaydi
    fn pay(self, receipt: &str) -> Order<Paid> {
        Order { id: self.id, state: Paid { receipt: receipt.into() } }
    }
}

impl Order<Paid> {
    fn send(&self) {
        println!("#{} jo'natildi, chek {}", self.id, self.state.receipt);
    }
}

fn main() {
    let order = Order::new(7).pay("A-17");
    order.send();
    // Order::new(8).send(); // kompilyatsiya bo'lmaydi
}`} output={`#7 jo'natildi, chek A-17`} />
              <p>
                Izohdagi qatorni ochsangiz: <code>no method named `send` found for struct `Order{"<New>"}`</code>. Noto'g'ri holatni <strong>yozib ham bo'lmaydi</strong>, buning uchun
                test kerak emas. Bu usul <strong>typestate</strong> deyiladi. Holat bazadan o'qilsa, u ish vaqtida ma'lum bo'ladi, unda oddiy <code>enum</code> qulayroq.
              </p>
            </>
          }
        >
          <p>
            Buyurtma avval to'lanadi, keyin jo'natiladi. Shunday turlar tuzingki, yangi buyurtmada <code>send()</code> metodi umuman bo'lmasin va to'langandan keyin eski
            o'zgaruvchini ishlatib bo'lmasin.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Har qiymatning bitta egasi bor, egasi ketsa xotira bo'shaydi: GC kerak emas.",
            "Bir vaqtda yo ko'p o'quvchi, yo bitta yozuvchi. Data race shu sababli kompilyatsiya bo'lmaydi.",
            "Option, Result va match unutilgan holatlarni ish vaqtidan kompilyatsiyaga ko'chiradi.",
            "Oddiy API'da Go'ga nisbatan tezlik farqi kichik, yutuq xotira va barqaror kechikishda.",
            "Narxi: uzoq o'rganish, sekin yig'ish, qimmatroq o'zgartirish.",
            "Kompilyator hammasini tutmaydi: release'da son aylanishi, async ichida bloklash, deadlock.",
            "Avval o'lchang, keyin faqat kerakli servisni Rust'ga ko'chiring.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-18">1.18 Elixir</Link>.</p>
      </Section>
    </>
  );
}
