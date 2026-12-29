# Backend Academy — talablar va holat

> **Session boshida:** shu faylni to'liq o'qing va 6-bo'limdagi "Keyingi mavzu"dan davom eting.
> **Session oxirida:** `npm run check` ni ishga tushiring, 7 va 8-bo'limlarni yangilang.
> Yangilanmagan bo'lsa, ish tugagan hisoblanmaydi.

## 1. Maqsad va foydalanuvchi talablari

`source/backend_full.json` dagi **798 ta mavzu** (9 qism, 34 bo'lim) bo'yicha o'zbek tilidagi o'quv sayti.

Foydalanuvchining asl shartlari:

1. `source` ichidagi JSON — backend dasturchi uchun kerakli mavzular ro'yxati.
2. **Har bir mavzu alohida sahifa.** Senior backend dasturchi sifatida to'liq tushuntiriladi: misollar,
   kod namunalari, hayotiy misollar, real loyihalarda qanday ishlashi.
3. Animatsiyalar, giflar, grafiklar bilan, mavzu to'liq yoritilsin, **oddiy tilda**.
4. Asosiy shartlar va yozish tartibi MD faylda tursin (shu fayl).
5. MD oxirida oxirgi holat bo'lsin; har session tugagach yangilansin, yangi session shu joydan
   oldingidek davom etsin.
6. O'quvchi saytga har kirganda **qolgan joyidan davom etsin**, boshidan boshlamasin.

## 2. Asosiy qoidalar

1. Sukut bo'yicha **bitta session = bitta mavzu**, lekin chuqur. Foydalanuvchi ko'proq so'rasa, ko'proq yoziladi.
   Sifat tushsa, sonni kamaytiring.
2. Tartib — JSON bo'yicha: 1.1 → 1.2 → … → 34.12. Tartib o'zgarsa, sababi jurnalga yoziladi.
3. Til — o'zbek (lotin), sodda va qisqa gaplar. Texnik atama inglizcha qoladi (load balancer, cache, index…),
   birinchi uchraganda bir jumlada izohlanadi.
4. Kod misollari: asosiy til **Go**; foydali joyda `CodeTabs` bilan TypeScript yoki Python. Baza mavzularida SQL,
   DevOps mavzularida YAML/Bash. Til mavzularida (1.9–1.18) o'sha tilning o'zi.
5. Kod **ishlaydigan** bo'lsin. Iloji borini ishga tushirib tekshiring; `output` ga faqat haqiqiy natija yoziladi.
   Tekshirilmagan narsa jurnalda aytiladi.
6. Raqam va faktlarni to'qimang. Grafikdagi `source` — majburiy: o'lchov sharoiti, manba yoki
   "tushuntirish uchun taxminiy raqamlar". Real kompaniya haqida faqat ommaga ma'lum, aniq fakt.
7. "Nima" bilan birga "nima uchun", "qachon ishlatmaslik kerak" va trade-off'lar ham aytiladi.
8. Xavfsizlik mavzulari himoya nuqtai nazaridan yoziladi.
9. Mavzu boshqasiga tayansa, `prerequisites` ga yoziladi va matnda `<Link>` beriladi. Hali o'tilmagan tushuncha
   bir jumlada izohlanadi.
10. Oldingi darslardagi misolni takrorlamang; yaqin mavzularda (masalan 15.x) misollar bir-birini davom ettirsin.

## 3. Dars tuzilishi

Shablon: `src/content/topics/_TEMPLATE.tsx`. ★ — majburiy (`npm run status` asosiylarini tekshiradi).

| # | Bo'lim | Komponent | Mazmuni |
|---|---|---|---|
| 1 ★ | Nima uchun kerak? | `Section` | Muammo: bu tushunchasiz nima qiyin bo'lardi |
| 2 ★ | Hayotiy o'xshatish | `Callout type="analogy"` | Kundalik hayotdan misol va moslik |
| 3 ★ | Qanday ishlaydi? | `Section`, `h3` | Oddiydan murakkabga, maydalab |
| 4 ★ | Animatsiya | `FlowDiagram`, `SequenceDiagram`, `StepPlayer`, `Terminal`, maxsus viz | Kamida 1 ta, yaxshisi 2 ta |
| 5 | Grafik | `LineChart`, `BarChart` | Raqam mavzuni ochib bersa |
| 6 ★ | Kod misollari | `CodeBlock`, `CodeTabs` | Oddiy → o'rta → real loyiha |
| 7 ★ | Real loyihada | `Callout type="production"`, `UseCases` | Aniq senariy: tizim, yuklama, qaror, natija |
| 8 | Ichkarida nima bo'ladi? | `Callout type="senior"` | Ichki mexanizm va trade-off'lar |
| 9 | Taqqoslash | `Compare` | Muqobillar, qachon qaysi biri |
| 10 ★ | Best practices | `DoDont` | Yomon va yaxshi yechim, sababi bilan |
| 11 ★ | Keng tarqalgan xatolar | `Callout type="warning"/"danger"` | Xato, oqibati, yechimi |
| 12 ★ | Intervyu savollari | `Interview` | 3–6 ta savol va javob |
| 13 ★ | Test | `Quiz` | 4–6 ta savol, izoh bilan |
| 14 ★ | Amaliy mashq | `Exercise` | 1–3 ta, yechimi bilan |
| 15 ★ | Xulosa | `KeyPoints` | 5–8 ta asosiy fikr |

**Sifat mezoni:** o'quvchi faqat shu darsni o'qib, mavzuni intervyuda tushuntira olsin va real loyihada to'g'ri qo'llay olsin.

**Animatsiya haqida.** GIF fayl o'rniga kod bilan chizilgan, aylanib turadigan animatsiya (`FlowDiagram`) ishlatiladi:
yengil, tiniq, to'xtatish mumkin. Animatsiya bezak emas, jarayonni ko'rsatsin. Tayyor komponent yetmasa —
`src/components/viz/<slug>-<nom>.tsx` (`"use client"`; `prefers-reduced-motion` hisobga olinsin).

## 4. Yangi dars yozish tartibi

1. 6-bo'limdan "Keyingi mavzu"ni aniqlang.
2. `cp src/content/topics/_TEMPLATE.tsx src/content/topics/<slug>.tsx` (`"1.10"` → `1-10`).
3. Darsni yozing, `meta.id` ni to'g'rilang, kod misollarini ishga tushirib tekshiring.
4. `src/content/registry.ts` ga tartib bo'yicha qator qo'shing: `"1-1": () => import("./topics/1-1"),`
5. `npm run check`, so'ng sahifani brauzerda ko'zdan kechiring.
6. 7 va 8-bo'limlarni yangilang.

## 5. Texnik ma'lumot

```bash
npm run dev        # http://localhost:3001
npm run build      # barcha sahifalar statik yig'iladi
npm run check      # typecheck + lint + status
npm run status     # darslarni tekshiradi va 6-bo'limni qayta yozadi
npm run sync       # source JSON o'zgarsa, ilovaga nusxalaydi
```

- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, `motion`, `shiki`, `lucide-react`.
  Next 16 API'lari o'zgargan: kod yozishdan oldin `node_modules/next/dist/docs/` ga qarang.
- Asos `../Golang/go-academy` dan olingan. U alohida loyiha (3000-port), unga tegmang.
- **Port doim 3001.** O'quvchi holati localStorage'da, u portga bog'liq: port o'zgarsa, progress ko'rinmaydi.
- **Sahifalar:** `/`, `/section/[id]`, `/learn/[slug]`. Yozilmagan mavzu "tayyorlanmoqda" bo'lib chiqadi.
- **Darslar** server komponent; komponentlar faqat `@/components/lesson` dan import qilinadi.
- **Davom ettirish** (`src/lib/progress.ts`, `LessonShell.tsx`, `Shell.tsx`):
  - har dars uchun `section` id + uning ichidagi ulush saqlanadi. Shuning uchun har `Section` ning `id` si
    dars ichida noyob bo'lsin va **chop etilgan darsda o'zgartirilmasin**;
  - yangi tab yoki brauzerda `/` ochilsa, qolgan darsga o'tadi; shu tab ichida bosh sahifa odatdagidek ochiladi;
  - dars tugatilgan bo'lsa, keyingi tugatilmagan tayyor dars ochiladi;
  - test javoblari ham saqlanadi. Bitta darsda ikkita `Quiz` bo'lsa, `id` bering.
- **`cacheComponents: true`:** `params` faqat `<Suspense>` ichida `await` qilinadi; server komponentda `Date.now()`
  va `Math.random()` ishlatilmaydi.
- **JSX matnida:** `{` `}` → `{"{ }"}`, `//` → `{"//"}`; ichki havola — `next/link`. `'` ni escape qilish shart emas.

---

## 6. Joriy holat

<!-- STATUS:BEGIN — `npm run status` yozadi, qo'lda tahrirlamang -->
| Ko'rsatkich | Qiymat |
|---|---|
| Tayyor mavzular | **40 / 798** |
| Oxirgi tayyor mavzu | 3.2 — Vaqt murakkabligi |
| **Keyingi mavzu** | **3.3 — Xotira murakkabligi** (`src/content/topics/3-3.tsx`) |
| Joriy qism / bo'lim | 1-qism "Fundamental bilimlar" → 3-bo'lim "Algoritmlar va ma'lumotlar tuzilmalari" → Murakkablik |

| Qism | Bo'limlar | Mavzular | Tayyor |
|---|---|---|---|
| 1. Fundamental bilimlar | 1–5 | 113 | 40 |
| 2. Tarmoq va API | 6–9 | 95 | 0 |
| 3. Ma'lumotlar bazalari | 10–14 | 119 | 0 |
| 4. Kesh, navbat va asinxronlik | 15–18 | 84 | 0 |
| 5. Xavfsizlik | 19–21 | 78 | 0 |
| 6. Arxitektura va tizim dizayni | 22–25 | 126 | 0 |
| 7. Sifat va unumdorlik | 26–28 | 72 | 0 |
| 8. DevOps va cloud | 29–31 | 76 | 0 |
| 9. Amaliy integratsiyalar va kasbiy ko'nikmalar | 32–34 | 35 | 0 |
<!-- STATUS:END -->

## 7. Keyingi session uchun eslatma

- Chala qolgan ish yo'q. Keyingisi: 3.3 Xotira murakkabligi ("Murakkablik" guruhining uchinchisi).
- Umumiy misol — internet-do'kon: 1.1 da `Shop`, `POST /orders`, "kb-1" klaviatura 350 000 so'm; 1.2 da shu mahsulot
  HTML va JSON ko'rinishida; 1.3 da ombor serveri (TCP, `:9000`) va undan so'raydigan do'kon (`GET /stock/{id}`);
  1.4 da `GET /api/products/{id}` log middleware bilan (20 ms "baza"); 1.5 da promokod (`SALE50`, −50 000 so'm);
  1.6 da savat (`POST /cart/{id}`, `GET /cart`, cookie `sid`) xotirada va Redis'da.
- Tushuntirib bo'lingan, takrorlamang: "client'ga ishonmang", backend ichidagi qatlamlar (1.1); SSR/CSR, API contract,
  BFF (1.2); client/server rollari, host/port, ulanish xatolari, timeout, P2P (1.3);
  DNS/TCP/TLS bosqichlari, RTT, TTFB, keep-alive, `curl -w`, middleware, request ID (1.4);
  yo'nalishlar, darajalar, egalik/on-call, feature o'chirgich (1.5); holat joylari, sticky session,
  imzolangan token, atomik `INCR`, graceful shutdown g'oyasi (1.6);
  202 + holat manzili, worker, backpressure, outbox, idempotent topshiriq, concurrent/parallel (1.7);
  p95/p99, SLI/SLO/SLA, xato byudjeti, RPO/RTO, yuklamani hisoblash, ADR (1.8).
- 1.9–1.18 til darslari tugadi (yonma-yon Go loyihasi bor, u yerdagi darsni takrorlamang). Hammasi bir xil rejada yozilgan: til qayerda kuchli
  va qayerda emas, o'sha tilda kichik HTTP servis (`GET /api/products/{id}`), concurrency modeli, xatolar bilan ishlash,
  ekotizim, qachon tanlash. 1.19 "Til tanlash mezonlari" ularni bitta o'lchovda solishtirsin.
  Tayanch raqamlar (1.9, Go 1.26, i5-12400): fayl 6 MB, servis xotirasi 8,6 MB, 24 ta SHA-256 ishi 1/6/12 oqimda 672/120/78 ms.
  1.10, JDK 25 + Spring Boot 4.2: jar 20 MB, xotira 205 MB, start 0,93 s (AOT cache bilan 0,40 s), o'sha SHA-256 ishi 572/96/74 ms;
  100 ms lik 10 000 ish: 200 oqimli pool 5,0 s, virtual thread 0,18 s.
  1.11, Kotlin 2.5 + Ktor 3.6 (CIO): jar 17 MB, xotira 138 MB, start 0,24 s; kutib turgan 100 000 coroutine 92 MB, 10 000 ta 100 ms lik ish 0,13 s.
  1.12, .NET 10: JIT 72 MB, port 0,12 s; Native AOT 25 MB, 0,03 s, fayl 10 MB; SHA-256 521/109/82 ms; 100 000 kutayotgan Task 28 MB.
  1.13, Python 3.14 + FastAPI: bitta worker 58 MB, port 0,67 s; SHA-256 (oqimlar) 521/109/76 ms; 5 mln qator yig'indisi: sikl 164, NumPy 9,6, Go 3,5 ms.
  1.14, Node 24 + Fastify: 90 MB, port 0,13 s; SHA-256 (worker_threads) 522/109/80 ms; 5 mln qator yig'indisi 7,3 ms; fastify bilan 48 ta paket.
  1.15, PHP 8.5 + Laravel 13: 4 ta FPM worker'li konteyner 31 MB (cgroup hisobi, RSS emas), so'rov OPcache'siz 54 ms, OPcache bilan 1,9 ms, FrankenPHP worker 0,58 ms;
  5 mln qator yig'indisi 44,8 ms, JIT bilan 9,5 ms.
  1.16, Ruby 4.0 + Rails 8.1 (Puma, 3 oqim): start 1,1 s, xotira 98 MB, yuklamadan keyin 128 MB; so'rov 0,43 ms (YJIT'siz 0,65); 5 mln qator yig'indisi 138 ms, YJIT bilan 104 ms.
  1.17, Rust 1.94 + axum: 4,3 MB (yuklamadan keyin 5,1), start ~0,01 s, fayl 2 MB; SHA-256 519/108/79 ms; 5 mln qator yig'indisi 3,3 ms; 100 000 kutayotgan vazifa 40 MB;
  yig'ish: check 0,12 s, debug 0,27/7,2 s, release 1,1/8,8 s (o'zgarishdan keyin/noldan).
  1.18, Elixir 1.20 + Phoenix (Bandit): 164 MB, start 0,6 s, so'rov 0,10 ms, release 28 MB; SHA-256 552/98/82 ms; 5 mln qator yig'indisi (ro'yxat) 22 ms; 100 000 process 267 MB.
- 1.10 da tushuntirilgan: JVM, bytecode, JIT va warm-up, heap/`MaxRAMPercentage`, GC tanlovi, AOT cache, virtual thread, DI, sealed/record,
  `==` va `equals`. 1.11 da: null-safety, suspend/continuation, structured concurrency, dispatcher va bloklash, bekor qilishni yutish, platform type.
  1.12 da: Task/await va thread pool starvation, `CancellationToken`, LINQ va deferred execution, EF Core'da `ToList()` chegarasi, `decimal`, Native AOT.
  1.13 da: GIL va free-threaded, worker process'lar, asyncio'da loop bloklanishi, type hint/mypy/Pydantic, virtual muhit, dekorator, generator.
  1.14 da: event loop tartibi, turlar o'chirilishi, `unknown`, unhandled rejection, stream/backpressure, npm xavfsizligi, worker_threads, libuv oqimlari.
  1.15 da: shared-nothing, FPM worker'lari, OPcache, worker rejimi va `static` holat, SQL injection, `==`, strict_types, holat mashinasi (enum).
  1.16 da: blok, metaprogramming, Rails kelishuvlari, ActiveRecord va N+1 (`includes`, `strict_loading`), GVL va Puma worker/oqim, YJIT, Sidekiq, ulanishlar hisobi.
  1.17 da: egalik, qarz, `Option`/`Result`/`?`, `match`, trait va `Arc<dyn>`, Tokio va bloklash, typestate, `unsafe`, son aylanishi (release), yig'ish vaqti, Go bilan tanlov.
  1.18 da: BEAM process'i, mailbox, GenServer (tor joy, timeout), supervisor strategiyalari va chegarasi, let it crash, pattern matching, preemptive rejalash, atom chegarasi, ETS.
  1.19 da: to'siq/vaznli jadval/PoC/ADR usuli, qayta ko'rish sharti, ikkinchi til narxi, strangler fig; o'lchov: 100 mahsulotli JSON 1 yadroda Go 33 094, Node 28 772, Python 3 887 so'rov/s;
  20 ms kutish bilan 20,4/20,5/20,9 ms; indeks (PostgreSQL 17, 1 mln qator) 25 → 0,08 ms. 5 mln qator yig'indisi: Java 3,6, C# 3,5 ms.
- 2-bo'lim: 2.1–2.5 paradigmalar (protsedurali, OOP, funksional, event-driven, deklarativ) **bitta masalada** — do'kon cheki: Klaviatura 350 000 × 1, Gilamcha 60 000 × 2,
  `SALE50` (summa 100 000 dan boshlab −50 000), jami 420 000. Har darsda shu chekni o'sha paradigmada qayta yozing. 2.6–2.9 (inkapsulyatsiya, meros, polimorfizm, abstraksiya) alohida darslar:
  2.2 da ularni faqat tanishtiring, chuqurlashmang.
  2.1 da tushuntirilgan: ketma-ketlik/tanlash/takrorlash, call stack va freym, erta qaytish, transaction script va qaytarish qadami, global holat (99/100 begona summa), slice aliasing,
  inlining (0,26/0,61 ns), rekursiya chegarasi, bayroq parametr, yashirin tartib.
  2.2 da: obyekt/klass/shaxs, Tell Don't Ask, `Cart` va `Order.Cancel(now)` + `Service` + `Repo`, entity va value object, anemic/rich model, receiver, `this`, Python klass maydoni, god object.
  2.3 da: sof funksiya, closure, `pipe`/`Rule`, functional core/imperative shell (`reorder.Plan`), eager/lazy (`iter.Seq`), memoize, reduce+spread O(n²) (10 000 da 12 s), shallow copy.
  2.4 da: hodisa/buyruq, generic event bus (`bus.Subscribe/Publish/Async`), xatoni yakkalash, xotiradagi navbat yo'qolishi, takror hodisa (`seen`), EventEmitter sinxronligi va listener oqishi.
  2.5 da: tavsif va dvigatel, planner va `EXPLAIN ANALYZE`, reconciliation (`Plan/Apply/Check`), drift, qoidalar jadvali va uni tekshirish, `ORDER BY`siz tartib, `NOT IN` va NULL, `date(ustun)` va indeks.
- 2.6–2.9 OOP mavzulari 2.2 dagi `Order` ni davom ettiradi (chek emas), 2.2 ni takrorlamang.
  2.6 da: invariant, uch eshik (yaratish/o'zgartirish/chiqarish), `Order.Refund/Refundable/Refunds/Each`, tashqariga chiqqan ichki slice, `Snapshot/FromSnapshot`, `json.Marshal` va yopiq maydon,
  `internal` va `exports`, `private` va `#`, `Period`, `Secret`, Hyrum qonuni, umumiy baza; o'lchov: 100 element o'zi/iterator/nusxa 40/187/419 ns.
  2.7 da: metod qidirish zanjiri, `super`/override, `Order`/`DeliveryOrder` (+25 000), Go embedding'da override yo'qligi, LSP (`GiftCardOrder.ship` → `fulfil`), `AppError` oilasi va HTTP status, mo'rt asos klass
  (`addAll`), konstruktorda override, MRO, mixin, Template Method (`Report`), shartnoma testi; o'lchov: chuqurlik tekin, `super()` zanjiri 10 qavatda Python 374 ns, Node 109 ns.
  2.8 da: `delivery.Method` (`Courier` 25 000 + 5 km dan keyin 3 000/km, `Post` 15 000 + 2 000/kg, `Pickup` 5 000, 10 kg gacha), `Cheapest`, `quotes.Provider/Func/WithTimeout/Collect`, union + `never`, expression problem,
  generic `MinBy`, overload va override, nil interface, `Fallback` kanal; o'lchov: Node'da bitta joydan 4 turgacha 1,1 ns, 5 tadan 7,4 ns (megamorphic).
  2.9 da: `images.Disk/Memory` (`Put` atomik: temp + `Chmod` + `Sync` + `Rename`), bitta funksiyada bitta daraja, chuqur/sayoz modul, bayroqlar (`formatOrder`) va takror, xato tarjimasi (`ErrNotFound`), yashirin narx
  (`Exists` siklda), `cache.Get(key, load)` (singleflight g'oyasi); o'lchov: 100 KB `WriteFile` 0,10, `Put` 1,23 ms; bir vaqtda o'qishda `WriteFile` 99,9% chala.
  2.10 da: klasslar portlashi (2ⁿ) va `Extra` ro'yxati, merosdan maydonga o'tish qadamlari (`CountingCart`), `client.Wrap/Timeout/Retry/Log` va tartib (170 ms javob / 100 ms xato), `this` o'ramni ko'rmasligi, `Flusher` yo'qolishi va
  `Unwrap`, composition root, Strategy (`Tier`); o'ram narxi 2–3 ns. OOP guruhi (2.6–2.10) tugadi.
- 2.11 da: tur o'zgaruvchiga/qiymatga tegishli, inference, gradual typing, chegara (`Parse`, `DisallowUnknownFields`, yo'q maydon → 0), sxemadan tur (`object()`, `Infer`), domen turlari (Go `OrderID`/`Som`, TS `brand`, `ID[T]`),
  `// @ts-check`, unsound TS, `noUncheckedIndexedAccess`, `any` tarqalishi, "parse, don't validate"; o'lchov: 300 fayl tsc 0,80/0,39 s, go build 0,26/0,05 s; 100 buyurtma JSON.parse 15,7, sxema bilan 55 µs;
  1 mln int: Go `[]int` 8, `[]any` 24, Python list 40 MB.
- 2.12 da: implicit/explicit konversiya, to'rt katak, "12 ta klaviatura" (`1 + "2"`), JS'ning to'rt qoidasi, `Number/parseInt/int/Atoi` farqi, `config.Load` (hamma xato birdan, `ParseDuration`), Go'da `int32()` kesilishi, C'da ishora va baytlar,
  `"false"` rostligi, YAML 1.1 (`NO`, `1.10`, `22:22`), SQLite `STRICT`, `Som.UnmarshalJSON`; o'lchov (PostgreSQL 17, 1 mln qator): `id = $1` bigint 0,011, numeric parametr bilan 61,5 ms (ustun aylantiriladi, indeks ishlamaydi).
- 2.13 da: uch xil xato (kutilgan/muhit/dasturchi), unwinding, `%w`/`errors.Is/AsType/Join`, `saved` bayrog'i (panic'da `err != nil` li `defer` ishlamasligi), `web.Wrap` + `classify` (bitta log, `Problem` kodi, recover), yutilgan xato (`catch → []`),
  keng `except`, `finally` ichidagi `return`, timeout — noma'lum holat (`pending`), `prices.Import` (hamma xato birdan), `retry.Do` + `Permanent`; o'lchov: bitta xato 1→100 qavatda Node 2,2→9,8, Python 0,2→8,1, Java 0,47→5,6, Go 0,001→0,63 µs.
- 2.14 da: freym va heap, escape analysis (`-gcflags=-m`, `make([]byte, n)` 32 baytgacha stekda), mcache/mcentral, ASan (use-after-free, leak), `appendRow`, slice o'sishi, qiymat/ko'rsatkich, kesilgan slice ushlab turishi (`bytes.Clone`; Node `slice`), kichraymaydigan map,
  `KeepAlive`, RSS va heap, OOM 137, halqali bufer, `sync.Pool` xatosi, `&o` siklda; o'lchov: 64 B heap 32, stack 2 ns; append 28 → 1 ajratish (0,87 → 0,17 ms); 1 mln struct 1,5, sochilgan ko'rsatkich 7,8 ms; goroutine stegi 2,1 KB dan.
- 2.15 da: ildizlar, uch rang, write barrier, avlodlar, assist, `mini` mark-sweep (Go), halqa va `weakref` (Python), `memory.LimitFromCgroup/WriteMetrics`, `gctrace` o'qish, `weak.Pointer` + `AddCleanup` keshi, ko'rsatkichsiz map; o'lchov: GOGC 25/100/200 → 2,16/1,35/1,25 s,
  GOMEMLIMIT 230 MB (tirik 225) da 5,36 s va p99.9 27 ms; JDK 17 eng uzun pauza Serial 133, Parallel 110, G1 17,5, ZGC 0,014 ms (lekin allocation stall 155 ms); 5 mln map GC: `*Text` 69, `Text` 10, `Flat` 0,7 ms.
- 2.16 da: leksema → AST → bytecode → mashina kodi, `formula` paketi (`Tokens/Parse/Eval`, `Compile/Run`, `Func`, `Fold`), `tariff.Tariff` (`Set` namunalarda sinaydi, `atomic.Pointer`), `dis`/`javap`/`--print-bytecode`/`objdump`, V8 bosqichlari, deopt (bitta matn `km`), Python'da moslashuvchi bytecode, PGO,
  `eval` xavfi, glibc/musl "no such file", `exec format error`, `b.Loop()`; o'lchov: V8 Ignition/Sparkplug/Maglev/TurboFan 50,3/30,1/7,1/0,82 ns; formula Go 0,87, closure 9,7, daraxt 17,1, VM 18,6, har safar yig'ish 2 200 ns; `html/template` har safar 44, bir marta 7 µs; "salom" C 0,3, Go 0,7, Python 9,5, Node 16,6, Java 21,3 ms.
- 2.17 da: alifbo jadvali, ochko'z/dangasa (`alt -> 2, 4` va `4, 2`), nomli guruh, telefon normallashtirish, Nginx log tahlili, `redact` paketi (Luhn, `slog` `ReplaceAttr`), `regexp/syntax` ustida ikki dvigatel (`backtrack`/`parallel`), ReDoS va himoya, `$` va yangi qator, `g` bayrog'i, `\p{L}`, `sms.Render`, naqsh tengligini hamma qisqa matnda isbotlash;
  o'lchov: `^(\w+\s?)*$` 28 harf + `!`: Go 0,002 ms, Node 1,4 s (sovuq 12,4), Python 13,5 s, PHP xato (backtrack limit), Ruby/Java tez (memoization, `\1` bilan Java 9,9 s); `/\s+$/` 40 000 bo'sh joyda 479 ms; Go'da log qatori regex 954, `strings` 94 ns.
- 2.18 da: manifest/registry/lock, `^`/`~`/0.x, olmos muammosi va ikki nusxa (`instanceof` false, `overrides`), `lockcheck` (CI vositasi, `Policy`), Go MVS (`build`), `go.sum` hash ekani, EINTEGRITY va checksum mismatch, dependency confusion (pip 99.0.0 ni oldi, uv `explicit` index), `semver.Match`, 50 qatorli npm registry; left-pad (2016), chalk/debug (2025);
  o'lchov: shu saytda 15 → 411 paket (lock'da 485), `npm ci` keshdan 4,4 s. Sinov paketlari `money/pay/sms` faqat scratchpad'da yasalgan.
- 2.19 da: matnli/ikkilik, sxemali va o'zini tasvirlaydigan formatlar, endianness, varint, backward/forward compatibility, borib-kelishda yo'qoladigan narsalar (JS/Python/Go), oqim bilan o'qish, `events` paketi (konvert `type`+`v`, V1/V2, golden test, `ErrUnknown`), o'z protobuf kodlovchimiz va notanish maydondan o'tadigan
  dekoder (fuzz), raqamni qayta ishlatish xavfi va `reserved`, DTO, `MaxBytesReader`, `Field[T]` (PATCH uch holati), pickle xavfi, 2^53, zonasiz sana, nil slice → null, takror kalit; o'lchov: bitta buyurtma XML 277, gob 236, JSON 195, MessagePack 139, Protobuf 76 bayt; 10 000 tasi gzip bilan JSON 164, Protobuf 125 KB;
  JSON yozish/o'qish 596/2 792 ns, jsonv2 910/1 459, Protobuf 309/644; 98 MB fayl butunlay 238 MB, oqim bilan 7–8 MB. JSON (chuqur), Protobuf va gRPC ning alohida darslari keyin keladi: u yerda sim formatini takrorlamang.
- 3.1 da: qadam sanash, ta'rif (c, n₀), darajalar jadvali (1 s da n), O/Θ/Ω, eng yaxshi/yomon holat, O(n·m), takror buyurtmani uch usulda topish, yashirin sikl (`includes`/`in`/`Contains`), ikki barobar oshirib o'lchash, `catalog.Diff` va o'sish darajasini tekshiradigan test (`exponent`, chegara 1,35), n ni cheklash,
  `gift.Pair` (yetishmayotganini qidirish), `slots.Overlap`; o'lchov: 100 000 buyurtma juftlar 1 428, tartiblash 6,6, map 2,4 ms; 64 tagacha juftlar eng tez; JS `includes` 40 000 × 40 000 da 1,7 s, Set 3,9 ms; sodda quicksort tartibli 10 000 da 49 995 000 solishtirish.
- 3.2 da: to'rt qoida (qo'shish, ko'paytirish, shart, chaqiruv), bog'liq sikllar (uchburchak, garmonik, geometrik), log qayerdan chiqadi, ikki ko'rsatkich, rekursiya daraxti, master teorema (quickselect, merge sort, Karatsuba), fib va memo, tartiblashning quyi chegarasi, `+=` narxi uch tilda, amallar narxi jadvali,
  OFFSET va kalit bo'yicha sahifalash, kategoriya daraxti (`slow`/`fast`), k ta faylni juftlab birlashtirish; o'lchov (PostgreSQL 17): 400 000 qatorni 1 000 tadan o'qish OFFSET 3 391, kalit 70 ms; 40 000 qatorli matn Go `+=` 2 117, Builder 1,3 ms, Python `self.text +=` 934 ms, oddiy o'zgaruvchida 1,2 ms.
- 3.3 Xotira murakkabligi: kirish va qo'shimcha (auxiliary) xotira farqi, joyida (in-place) ishlash, rekursiya stegi, O(n) xotira bilan vaqt yutish va teskarisi, oqim bilan ishlash, element necha bayt (ko'rsatkich, map narxi), chegarali xotira (bitset, tanlab olish, tashqi tartiblash), kesh chegarasi. 2.14 (stack/heap, append, qiymat/ko'rsatkich),
  2.15 (GC), 2.19 (98 MB fayl: 238 va 8 MB) o'lchovlari bor: `<Link>` bering, takrorlamang. 3.4 Amortizatsiyalangan tahlil (append, hash rehash, potensial usuli) o'z darsiga qolsin; Bloom filter 3.18 da.
- `npm ci` hash xatosida bir necha marta uzoq kutib qayta urinadi (2 daqiqadan ko'p): sinovda `--fetch-retries=0` bering. Uzoq buyruqlarga `timeout` va `</dev/null` qo'ying.
- Darsdagi `output` ni qo'lda yozmang: shablondagi kodni ishga tushirib, avtomatik solishtiring (2.6 da `.ts` fayl modul bo'lmagani uchun xato jim o'tgani shunday topildi).
- Muloyim to'xtashni har tilda 1,5 soniyalik so'rov va SIGTERM bilan haqiqatda sinang: Ktor'da Netty engine so'rovni uzdi, CIO yetkazdi;
  PHP-FPM'da faqat SIGQUIT + `process_control_timeout` ishladi. Kutishni `usleep` bilan taqlid qilmang: signal uni uzib, natijani buzadi.
- Yangi til vositalarini tizimga o'rnatmay, scratchpad'ga yuklab yoki rasmiy Docker image'dan (vaqtinchalik `lsn-*` konteyner) ishlatish mumkin. GitHub'dan yuklash sekin (~120 KB/s): fayl `curl -r` bilan
  bo'laklab parallel olinadi va checksum tekshiriladi (PyPI ham sekin: g'ildirakni bo'laklab olib, `uv pip install --find-links`). Darsdagi kod sinalgan fayldan ko'chirilsin.
- apt, gem va bundle ham shu tarmoqda sekin. apt: `--print-uris` ro'yxatini 16 ta parallel `curl -r` bilan olib, `/var/cache/apt/archives` ga qo'ying (apt SHA256 ni o'zi tekshiradi).
  `bundle add` osilib qolsa: gem'larni `gem install` bilan alohida olib, `bundle install --local`.
- Maxsus viz ichida `ul/li` ishlatmang: `.lesson-body ul/li` uslubi nuqta va chekinish qo'shadi. `div role="list"` yozing.
- Tarmoq kechikishini taqlid qilish (root kerak emas): `unshare -Urn`, ichida `ip link set lo up` va `tc qdisc add dev lo root netem delay 25ms`.
- `/tmp` va scratchpad — tmpfs (xotira): disk tezligi yoki `fsync` ni o'lchash uchun `/var/tmp` da vaqtinchalik papka oching va o'chiring.
- `LineChart` da sonli `x` haqiqiy masofada, matnli `x` teng oraliqda chiziladi.
- Sahifani telefon kengligida ham tekshiring (390px): yon tomonga toshish bo'lmasin.

## 8. Session jurnali

| # | Sana | Bajarilgan ish | Izoh |
|---|---|---|---|
| 1 | 2026-12-24 | Loyiha asosi: Next.js, 798 mavzu sahifasi, dars komponentlari, davom ettirish mexanizmi, `npm run status`, shu fayl | Kontent hali yo'q |
| 2 | 2026-12-24 | **1.1 Backend nima va vazifalari** — 15 bo'lim; viz: `1-1-trust-boundary` (soxta narx simulyatori), buyurtma yo'li sxemasi | Go 1.26 va Node 24 kodlari ishga tushirib tekshirildi; 20 ta parallel so'rovda oxirgi tovar bir marta sotildi. Grafik yo'q (o'lchanadigan raqam yo'q). Umumiy tuzatish: telefonda `FlowDiagram` joriy qadamga suriladi, `DoDont` toshmaydi |
| 3 | 2026-12-24 | **1.2 Frontend va backend farqi** — 15 bo'lim; viz: `1-2-who-does-it` (saralash o'yini), SSR/CSR sequence, BFF sxemasi | SSR/CSR vaqti Chrome 155 da o'lchandi (9 ta ochilish medianasi: kechikishning 1× va 3× i). Go kodlari va JS natijalari ishga tushirib tekshirildi; `app.js` o'lchovda ishlatilgan kodning o'zi. Umumiy tuzatish: `LineChart` X o'qi masshtabi, telefonda yirikroq yozuv |
| 4 | 2026-12-24 | **1.3 Client-server modeli** — 15 bo'lim; viz: `1-3-address-finder` (host/port va ulanish xatolari simulyatori), rol almashishi sxemasi | Barcha server/client kodlari va mashq yechimi ishga tushirildi (`-race` bilan 10 parallel client). Navbat/goroutine vaqti o'lchandi. Xato matnlari haqiqiy. Topilma: Node `readline` input xatosini qayta chiqaradi, `error` ni readline'da ushlash kerak. "Sekin ombor" senariysi — namunaviy, real hodisa emas |
| 5 | 2026-12-24 | **1.4 So'rov-javob sikli** — 16 bo'lim; viz: `1-4-request-timeline` (vaqt bosqichlari simulyatori), TCP/TLS sequence, server ichi sxemasi | Go kodlari, `curl -w`, qo'lda yozilgan HTTP va mashq yechimi ishga tushirildi. Yangi/tayyor ulanish vaqti netem bilan RTT 0–200 ms da o'lchandi. Topilma: Go 1.26 da body o'qilmay yopilsa, ulanish qayta ishlatilmaydi (0/20). Brauzer JS namunasi headless Chrome'da tekshirildi. To'lov senariysi namunaviy. Desktop va 390px da ko'rildi |
| 6 | 2026-12-24 | **1.5 Backend dasturchi rollari** — 16 bo'lim; viz: `1-5-role-lens` (promokodga rollar ko'zi bilan qarash), jamoa sxemasi, vazifa yo'li | Uch bosqichli promokod kodi va testlari Go 1.26 da ishga tushirildi. `CODEOWNERS` GitHub'da sinalmagan. Grafik yo'q (ishonchli raqam yo'q). Rol taqsimoti va "egasiz servis" senariysi namunaviy. Desktop va 390px da ko'rildi |
| 7 | 2026-12-24 | **1.6 Stateless va stateful servislar** — 16 bo'lim; viz: `1-6-two-servers` (xotira/sticky/Redis simulyatori), stateless so'rov yo'li sxemasi | Ikki nusxa + balancer + Redis 7 (vaqtinchalik konteyner) bilan ishga tushirildi: savat bo'linishi, restart, Redis o'chganda 503. GET+SET poygasi (100 dan 2–12) va INCR (100) o'lchandi. Hash ko'chishi 100 000 ta sid bilan hisoblandi. `storage.Put` namunasi — sxematik, ishga tushirilmagan. Aksiya senariysi namunaviy. Desktop va 390px da ko'rildi |
| 8 | 2026-12-24 | **1.7 Sinxron va asinxron ishlov berish** — 16 bo'lim; viz: `1-7-who-waits` (ketma-ket/birga/navbat simulyatori), navbat sxemasi, 202 sequence | Go va Node kodlari ishga tushirildi: 202/503, restart'da ish yo'qolishi, bekor bo'lgan context, goroutine panic'i serverni to'xtatishi, event loop bloklanishi. Navbat grafigi o'lchandi (3 marta, mediana). Outbox va backoff namunalari sxematik, ishga tushirilmagan. Buyurtma senariysi namunaviy. Desktop va 390px da ko'rildi |
| 9 | 2026-12-24 | **1.8 Funksional va nofunksional talablar** — 16 bo'lim; viz: `1-8-error-budget` (mavjudlik va byudjet kalkulyatori), talab arxitekturani o'zgartirishi sxemasi | SLO tekshiruvchi Go dasturi ikki holatda ishga tushirildi (exit 1 va 0): o'rtacha 53 ms, p99 822 ms. Yuklama grafigi — server emas, Go modeli (3 marta, mediana). Alert va YAML talab namunalari — faqat ko'rinish. Aksiya senariysi va mashq raqamlari namunaviy. Desktop va 390px da ko'rildi |
| 10 | 2026-12-24 | **1.9 Go** — 16 bo'lim; viz: `1-9-goroutines` (scheduler modeli: ish turi va yadrolar), bitta fayl yo'li sxemasi | Barcha asosiy Go kodlari, testlar (-race) va mashq yechimlari ishga tushirildi. Goroutine xotirasi va yadrolar bo'yicha tezlik o'lchandi. "Best practices" parchalari alohida ishga tushirilmagan. Bildirishnoma senariysi namunaviy. Desktop va 390px da ko'rildi |
| 11 | 2026-12-28 | **1.10 Java** — 15 bo'lim; viz: `1-10-warmup` (JIT qizishi, o'lchangan raqamlar), metod hayoti sxemasi | JDK 25.0.5 va Spring Boot 4.2.1: servis, 3 ta test, muloyim to'xtash, AOT cache, hamma alohida `.java` misol va mashqlar ishga tushirildi. Qizish: JIT bilan 3 marta, `-Xint` bilan 1 marta (faqat 5000 so'rovgacha). "Best practices" parchalari, `@Transactional`, ZGC va GraalVM haqidagi gaplar alohida sinalmagan. Deploy senariysi namunaviy. Desktop va 390px da ko'rildi |
| 12 | 2026-12-28 | **1.11 Kotlin** — 15 bo'lim; viz: `1-11-scopes` (coroutineScope/supervisorScope/GlobalScope simulyatori), to'xtab turish sequence | Kotlin 2.5.0, Ktor 3.6.3, JDK 25: servis, 5 ta test, SIGTERM sinovi, alohida misol va mashqlar ishga tushirildi; viz modeli 12 holatda haqiqiy coroutine bilan mos keldi. Loyiha Maven bilan yig'ildi, Gradle sinalmagan. "Best practices" dagi juft parchalar va Spring + Kotlin sinalmagan. Java'dan o'tish senariysi namunaviy. Desktop va 390px da ko'rildi |
| 13 | 2026-12-28 | **1.12 C#** — 15 bo'lim; viz: `1-12-linq-border` (`ToList()` joyi, SQL va o'lchangan narx), bekor qilish tokeni sxemasi | .NET 10.0.405 (Linux): servis, 3 ta test, Native AOT nusxasi, EF Core + SQLite so'rovlari, SIGTERM, client ketganda bekor qilish, starvation (3 marta, mediana), alohida misol va mashqlar ishga tushirildi. "Best practices" juft parchalari, `dotnet-counters`/`dotnet-stack` va Singleton + DbContext sinalmagan. "Tushlikdagi qotish" senariysi namunaviy. Desktop va 390px da ko'rildi |
| 14 | 2026-12-28 | **1.13 Python** — 15 bo'lim; viz: `1-13-gil` (ish turi, ishchilar va uch usul, o'lchangan), uch worker sxemasi | Python 3.14.4 (oddiy va free-threaded), FastAPI 0.169: servis, 3 ta test, mypy strict, SIGTERM, loop bloklanishi (3 marta, mediana), alohida misol va mashqlar ishga tushirildi. `uv sync` tarmoq sekinligidan oxirigacha yetmadi, paketlar `uv pip install` bilan o'rnatildi. "Best practices" juft parchalari, bir nechta worker bilan Uvicorn, Django va `create_task` yo'qolishi sinalmagan. Tavsiyalar senariysi namunaviy. Desktop va 390px da ko'rildi. Umumiy tuzatish: telefonda `BarChart` ustunlari ko'rinmas edi |
| 15 | 2026-12-28 | **1.14 JavaScript / TypeScript (Node.js)** — 15 bo'lim; viz: `1-14-event-loop` (bajarilish tartibini topish o'yini), TypeScript himoyasi chegarasi sxemasi | Node 24.14, Fastify 5.12, TypeScript 7.1: servis, 3 ta test, `tsc` strict, SIGTERM (3 marta), alohida misol va mashqlar ishga tushirildi. Tartib 100 marta bir xil chiqdi. Stream xotirasi 3 marta o'lchandi. "Best practices" juft parchalari, `npm ci --ignore-scripts`, `UV_THREADPOOL_SIZE` ta'siri va ESLint qoidasi sinalmagan. BFF senariysi namunaviy. Desktop va 390px da ko'rildi |
| 16 | 2026-12-28 | **1.15 PHP** — 15 bo'lim; viz: `1-15-clean-room` (FPM va worker rejimida `static` holat), so'rov yo'li sxemasi | PHP 8.5.14, Laravel 13.49, Nginx, FrankenPHP (rasmiy Docker image'lar, konteynerlar o'chirildi, image'lar qoldi): servis, 3 ta test, FPM pool, OPcache, Octane, signallar, `static` sizishi, alohida misol va mashqlar ishga tushirildi. "Best practices" juft parchalari, navbat (`queue:work`), PHPStan va N+1 sinalmagan. SMS senariysi namunaviy. Desktop va 390px da ko'rildi |
| 17 | 2026-12-28 | **1.16 Ruby** — 15 bo'lim; viz: `1-16-n-plus-one` (so'rovlar soni va yo'ldagi vaqt hisobi), Rails'da so'rov yo'li sxemasi | Ruby 4.0.10, Rails 8.1.4, Puma 8.2, Sidekiq 8.1, SQLite (rasmiy Docker image, konteynerlar o'chirildi, `ruby:4.0-slim` qoldi): servis, 3 ta test, so'rovlar sonini sanash, oqim/worker yuklamasi, YJIT, SIGTERM (3 marta), Sidekiq, validatsiyani aylanib o'tish, alohida misol va mashqlar ishga tushirildi. "Best practices" juft parchalari, Sidekiq'da muddatdan oshgan ishning qaytishi, PostgreSQL, Sorbet va Action Cable sinalmagan. Admin sahifa senariysi namunaviy. Desktop va 390px da ko'rildi |
| 18 | 2026-12-28 | **1.17 Rust** — 15 bo'lim; viz: `1-17-borrow` (qarz qoidalari sinovi), qiymat umri sxemasi | Rust 1.94.0 (kompyuterdagi, yangilanmadi), axum 0.8, Tokio 1.55: servis, 3 ta test, SIGTERM (3 marta, sozlamasiz 2 marta), xotira, yig'ish vaqti, hamma misol va mashqlar ishga tushirildi; kompilyator xatolari haqiqiy (qisqartirilgan). Viz hukmlari 16 holatda `rustc` bilan mos. "Best practices" juft parchalari, `spawn_blocking`, `thiserror`/`anyhow`, `cargo audit`, `overflow-checks` va haqiqiy baza sinalmagan. Tavsiya servisi senariysi namunaviy. Desktop va 390px da ko'rildi |
| 19 | 2026-12-28 | **1.18 Elixir** — 15 bo'lim; viz: `1-18-supervisor` (process yiqitish, strategiyalar, qayta ishga tushirish chegarasi), Phoenix'da xatoli so'rov sxemasi | Elixir 1.20, Phoenix, Bandit (rasmiy Docker image, konteyner o'chirildi, `elixir:1.20-alpine` qoldi): servis, 3 ta test, release, SIGTERM (3 marta), GenServer navbati, adolatli rejalash, 100 000 process, hamma misol va mashqlar ishga tushirildi. Viz strategiyalari 9 holatda va chegara 4-yiqilishda haqiqiy supervisor bilan mos. "Best practices" juft parchalari, Channels/PubSub, LiveView, ETS, klaster va atomlar to'lishi sinalmagan. Kuryer senariysi namunaviy. Desktop va 390px da ko'rildi |
| 20 | 2026-12-28 | **1.19 Til tanlash mezonlari** — 15 bo'lim; viz: `1-19-language-picker` (loyiha, jamoa va vazn bo'yicha reyting), qaror yo'li sxemasi. 1-bo'lim tugadi | Yangi o'lchovlar: JSON API Go/Node/Python (bitta yadro, 3 marta, mediana), PostgreSQL 17 da indeks (vaqtinchalik konteyner), Java va C# yig'indisi, Go starti. Qaror jadvali va qaytish hisobi Go dasturlari ishga tushirildi. Jadvaldagi qolgan raqamlar 1.9–1.18 darslardan. Viz ballari — muallif bahosi. Yetkazish senariysi, ADR va mashq raqamlari namunaviy. Desktop va 390px da ko'rildi |
| 21 | 2026-12-28 | **2.1 Protsedurali** — 15 bo'lim; viz: `2-1-call-stack` (stekni qadamma-qadam ko'rish), buyurtma protsedurasi sxemasi | Go 1.26, Node 24, Python 3.14: hamma misol, testlar (`-race`), mashqlar ishga tushirildi; global holat 3 marta (har safar 99/100), inlining benchmark'i, rekursiya chegarasi va Go'da stek to'lishi (recover ushlamadi, chegara 64 MB ga tushirilgan) sinaldi. "Best practices" juft parchalari ishga tushirilmagan. Yo'qolgan tovar senariysi namunaviy. Desktop va 390px da ko'rildi |
| 22 | 2026-12-28 | **2.2 Obyektga yo'naltirilgan (OOP)** — 15 bo'lim; viz: `2-2-objects` (uch nom, ikki obyekt), service/obyekt sxemasi | Go 1.26, Node 24, Python 3.14: savat uch tilda, `Order.Cancel` va service testlari (`-race`), tuzoqlar va mashqlar ishga tushirildi; metodlar xotirasi (Node) va chaqiruv narxi (Go) o'lchandi. `version` ustuni bilan himoya va "Best practices" juft parchalari sinalmagan. Ikki marta qaytarilgan pul senariysi namunaviy. Desktop va 390px da ko'rildi |
| 23 | 2026-12-28 | **2.3 Funksional** — 15 bo'lim; viz: `2-3-pipeline` (eager/lazy chaqiruvlar soni), sof yadro va qobiq sxemasi | Go 1.26, Node 24, Python 3.14: chek uch tilda, `reorder` testlari, lazy quvur, tuzoqlar va mashqlar ishga tushirildi; reduce+spread (5000 va 10 000 da 1 martadan) va Go quvuri o'lchandi. Vizdagi lazy sonlari Go bilan mos, eager sonlari hisoblangan. `Run` qobig'i haqiqiy baza bilan va "Best practices" juft parchalari sinalmagan. Bonus senariysi namunaviy. Desktop va 390px da ko'rildi |
| 24 | 2026-12-28 | **2.4 Hodisaga asoslangan (event-driven)** — 15 bo'lim; viz: `2-4-event-bus` (uch xil bus, SMS xatosi), kim kimni biladi sxemasi | Go 1.26, Node 24, Python 3.14: generic `bus` va `Async` (testlar `-race`), chek uch tilda, yo'qolgan hodisalar (3 marta, 81/100), Node tuzoqlari va mashqlar ishga tushirildi; Publish vaqti o'lchandi. Viz 6 holatda Go o'lchovi bilan mos. Outbox, broker, hodisalar halqasi va "Best practices" juft parchalari sinalmagan. Yo'qolgan bonus senariysi namunaviy. Desktop va 390px da ko'rildi |
| 25 | 2026-12-29 | **2.5 Deklarativ** — 15 bo'lim; viz: `2-5-planner` (hajm, indeks va status bo'yicha haqiqiy rejalar), SQL yo'li sxemasi. Paradigmalar tugadi | PostgreSQL 17.11 (vaqtinchalik konteyner, o'chirildi), Go 1.26, Node 24: chek SQL/Go/TS da, qoidalar jadvali, `Plan/Apply` (test bilan), tuzoqlar va mashqlar ishga tushirildi; 12 ta reja, `GROUP BY` va Go sikli (pgx), `date()` va oraliq o'lchandi. YAML parchasi, Terraform/Kubernetes va "Best practices" juft parchalari ishga tushirilmagan. Tundagi nosozlik senariysi namunaviy. Desktop va 390px da ko'rildi |
| 26 | 2026-12-29 | **2.6 Inkapsulyatsiya** — 15 bo'lim; viz: `2-6-leak` (ochiq maydon, ro'yxatning o'zi, nusxa), kirish/chiqish eshiklari sxemasi | Go 1.26, Node 24, Python 3.14: `Order` uch tilda, invariant testi (50 000 tasodifiy amal), snapshot, `internal`/`exports`, tuzoqlar va mashqlar ishga tushirildi, hamma `output` avtomatik solishtirildi. Viz mantig'i Go bilan 1092 ketma-ketlikda mos. Nusxa/iterator narxi o'lchandi (5 marta, mediana). Java/C# haqidagi qatorlar, `CHECK` cheklovi va "Best practices" juft parchalari sinalmagan. Kechki hisobot senariysi namunaviy. Desktop va 390px da ko'rildi |
| 27 | 2026-12-29 | **2.7 Meros** — 15 bo'lim; viz: `2-7-lookup` (metod qidirish zanjiri qadamma-qadam), xatolar oilasi sxemasi | Node 24, Java 17, Python 3.14, Go 1.26: buyurtma uch tilda, embedding, `AppError` bilan HTTP server, tuzoqlar va mashqlar ishga tushirildi, hamma `output` avtomatik solishtirildi. Viz 12 holatda haqiqiy JS klasslari bilan mos. Meros chuqurligi va `super()` narxi Python va Node'da o'lchandi (7 marta, mediana). "Best practices" juft parchalari, mypy'ning `@final` tekshiruvi, Kotlin/C#/PHP/Ruby/Rust haqidagi qatorlar sinalmagan. `BaseRepo` senariysi namunaviy. Desktop va 390px da ko'rildi |
| 28 | 2026-12-29 | **2.8 Polimorfizm** — 15 bo'lim; viz: `2-8-change` (yangi tur/amal nechta faylni o'zgartiradi), provayderlar sxemasi | Go 1.26, Node 24, Java 17, Python 3.14, tsc 5.9: yetkazish usullari uch tilda, `quotes` (`-race`), union to'liqligi, tuzoqlar va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi. Viz sonlari `tsc` bilan 45 holatda mos. Megamorphic chaqiruv o'lchandi (7 marta, mediana). mypy bilan `Protocol`, Kotlin/Rust/C# haqidagi gaplar va "Best practices" juft parchalari sinalmagan. Bepul yetkazish senariysi namunaviy. Desktop va 390px da ko'rildi |
| 29 | 2026-12-29 | **2.9 Abstraksiya** — 15 bo'lim; viz: `2-9-zoom` (besh daraja, talab o'zgarganda qaysi qavat o'zgaradi), xato tarjimasi sxemasi | Go 1.26, Node 24, Python 3.14: `images` moduli (ikki variant, `-race`), handler, `cache` (synctest, `-race`), tuzoqlar va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi. Yadro darajasi haqiqiy `strace`. Yozish vaqti va chala o'qish NVMe/ext4 da o'lchandi (3 marta). Topilma: `os.CreateTemp` 0600 beradi, `Put` ga `Chmod` qo'shildi. S3 varianti, papkani `Sync` qilish va "Best practices" juft parchalari sinalmagan. Eksport senariysi namunaviy. Desktop va 390px da ko'rildi |
| 30 | 2026-12-29 | **2.10 Kompozitsiya va meros orasida tanlash** — 15 bo'lim; viz: `2-10-layers` (o'ramlar tartibi simulyatori), so'rov yo'li sxemasi. OOP guruhi tugadi | Go 1.26, Node 24, Python 3.14: qo'shimchalar uch xil usulda, `client` o'ramlari (synctest, `-race`), `Flusher`/`Unwrap`, tuzoqlar va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi. Viz Go bilan 195 holatda (65 tartib × 3) mos. O'ram narxi o'lchandi (5 marta, mediana); 2ⁿ grafigi — hisob. Spring `@Transactional`, Kotlin `by` haqidagi gaplar va "Best practices" juft parchalari sinalmagan. Ikki marta yechilgan pul senariysi namunaviy. Desktop va 390px da ko'rildi |
| 31 | 2026-12-29 | **2.11 Statik va dinamik tiplash** — 15 bo'lim; viz: `2-11-when` (6 xato × 5 til: xato qachon ko'rinadi), chegara sxemasi | Go 1.26, Node 24, Python 3.14, mypy 2.5, tsc 5.9: hamma misol, xato xabarlari va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 30 katakda haqiqiy natija bilan mos. Tekshiruv vaqti (sun'iy 300 fayl, 5 marta), sxema narxi va xotira o'lchandi. 15% (ICSE 2017) va Mars Climate Orbiter ma'lumotlari internetdan tekshirildi. sqlc, OpenAPI, Pyre/Sorbet, linter qoidasi va "Best practices" juft parchalari sinalmagan. Bo'sh hisobot senariysi namunaviy. Desktop va 390px da ko'rildi |
| 32 | 2026-12-29 | **2.12 Kuchli va zaif tiplash** — 15 bo'lim; viz: `2-12-mix` (7 ifoda × 5 til: aylantiradimi, rad etadimi), "2" ning yo'li sxemasi | Go 1.26, Node 24, Python 3.14, PHP 8.5, gcc, PostgreSQL 17 (vaqtinchalik konteynerlar, o'chirildi), PyYAML 6: hamma misol va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 35 katakda haqiqiy natija bilan mos. Indeks va parametr turi o'lchandi (20 marta, mediana). MySQL xulqi, PHP 7 va Python 2 haqidagi gaplar hujjatlarga tayanadi, sinalmagan; `auto_explain` va "Best practices" dagi TS parchalari ham sinalmagan. Baza 100% senariysi namunaviy. Umumiy tuzatish: uzun nomli "Keyingi" tugmasi telefonda sahifani toshirardi (`learn/[slug]/page.tsx`); 31 darsning hammasi 390px da tekshirildi. Desktop va 390px da ko'rildi |
| 33 | 2026-12-29 | **2.13 Xatolarni boshqarish: exception va qiymat sifatida** — 15 bo'lim; viz: `2-13-path` (xatoning yo'li: uslub, xato turi, yutish), bitta xato va uch o'quvchi sxemasi | Go 1.26, Python 3.14, Node 24: hamma misol, testlar (`-race`, synctest) va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 12 holatda Go va Python dasturlarining haqiqiy izi bilan mos. Xato narxi Java 17, Node, Python, Go da o'lchandi (sun'iy rekursiya). Dead letter, checked exception, `errcheck`, bank bilan holatni solishtirish va "Best practices" juft parchalari sinalmagan. Bo'sh qidiruv senariysi namunaviy. Desktop va 390px da ko'rildi |
| 34 | 2026-12-29 | **2.14 Xotira boshqaruvi: stack va heap** — 15 bo'lim; viz: `2-14-escape` (stack yoki heap taxmin o'yini), kichik obyekt yo'li sxemasi | Go 1.26, Node 24, gcc + ASan: hamma misol va mashqlar ishga tushirildi, `output` lar solishtirildi; viz 8 holatda kompilyator javobi bilan mos. Ajratish, append, xotirada yurish (3 marta, mediana), goroutine stegi, RSS o'lchandi; OOM 64 MB konteynerda haqiqatan sinaldi (137, `OOMKilled`). Topilma: birinchi o'lchov `KeepAlive` siz 0 MB ko'rsatdi, darsda aytilgan. mcache/mcentral yo'li, Rust/Java/C# qatorlari, `pprof` va "Best practices" juft parchalari sinalmagan. 8 bayt/1 MB senariysi namunaviy. Desktop va 390px da ko'rildi |
| 35 | 2026-12-29 | **2.15 Garbage collection** — 15 bo'lim; viz: `2-15-mark` (belgilash va havola sanog'i, graf ustida qadamma-qadam), bitta GC sikli sequence | Go 1.26, Python 3.14, Node 24, Java 17: hamma misol, testlar va mashqlar ishga tushirildi; viz 16 holatda haqiqiy CPython (sanoq va `gc.collect`) bilan mos. GOGC/GOMEMLIMIT, JVM GC pauzalari, V8 yosh avlodi va ko'rsatkichsiz map o'lchandi (3 marta, mediana); cgroup chegarasi 512 MB konteynerda sinaldi. .NET, PHP, Ruby qatorlari, `pprof`, `--max-old-space-size` maslahati, YAML va "Best practices" juft parchalari sinalmagan. Kesh senariysi namunaviy (o'lchovi haqiqiy). Desktop va 390px da ko'rildi |
| 36 | 2026-12-29 | **2.16 Kompilyatsiya, interpretatsiya, JIT** — 15 bo'lim; viz: `2-16-vm` (formula → leksema → daraxt → bytecode → stek, qadamma-qadam), uch yo'l sxemasi | Go 1.26, Python 3.14, Node 24, Java 17, gcc: `formula` va `tariff` paketlari (`-race`, 2000 tasodifiy formula), server `curl` bilan, bytecode va mashina kodi chiqishlari, mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 9 holatda Go bilan qadamma-qadam mos. V8 bosqichlari, tillar bo'yicha sikl, start, deopt, PGO, shablon o'lchandi (3–5 marta, mediana). Alpine'da glibc fayli va arm64 fayl xatosi konteynerda haqiqatan olindi. Topilma: Go'da bytecode VM daraxtdan tez chiqmadi, darsda aytilgan. PyPy, GraalVM, CEL, `docker buildx`, ko'p bosqichli Dockerfile va "Best practices" juft parchalari sinalmagan. Savat senariysi namunaviy (o'lchovi haqiqiy). Desktop va 390px da ko'rildi |
| 37 | 2026-12-29 | **2.17 Regular expressions** — 15 bo'lim; viz: `2-17-backtrack` (orqaga qaytadigan dvigatel qadamma-qadam, tekshiruvlar soni), bitta so'rov hammani kutdirgani sequence | Go 1.26, Node 24, Python 3.14, Java 17, PHP 8.5, Ruby 4.0 (vaqtinchalik konteynerlar): hamma misol, testlar va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 4392 holatda haqiqiy `RegExp` natijasi va Go dvigatelining tekshiruvlar soni bilan mos. ReDoS vaqti, event loop bloklanishi (o'z serverimizda), qirqish naqshi, regex va oddiy funksiyalar o'lchandi (3 marta, mediana; PHP, Ruby va 28 harfli sovuq o'lchovlar 1 martadan). Stack Overflow (2016) va Cloudflare (2019) faktlari internetdan tekshirildi. Rust, .NET, Kubernetes qayta ishga tushirishi va "Best practices" dagi parol parchalari sinalmagan. Ism maydoni senariysi namunaviy (o'lchovi haqiqiy). Desktop va 390px da ko'rildi |
| 38 | 2026-12-29 | **2.18 Paket menejerlari** — 15 bo'lim; viz: `2-18-resolve` (npm, pip, Go bir ziddiyatni qanday yechadi), `npm install`/`npm ci` sxemasi | npm 11.9, Go 1.26, pip 25.1, uv 0.11, o'zimiz yozgan mahalliy npm registry, fayl Go proxy va wheel papkasi: ikki nusxa xatosi, lock'li/locksiz o'rnatish, `overrides`, buzilgan arxiv, o'rnatish skripti, dependency confusion, `lockcheck`, MVS va mashqlar ishga tushirildi, `output` lar solishtirildi; viz 96 holatda haqiqiy menejerlar bilan mos, `semver.Match` 6912 juftlikda npm kutubxonasi bilan mos. left-pad (2016) va chalk/debug (2025) internetdan tekshirildi. Cargo, Maven, Composer, Bundler, pnpm qatorlari, `npm audit`, `govulncheck`, Dockerfile, CI YAML va `GOPRIVATE` sinalmagan. Juma deploy senariysi namunaviy. Desktop va 390px da ko'rildi |
| 39 | 2026-12-29 | **2.19 Serializatsiya va deserializatsiya** — 15 bo'lim; viz: `2-19-bytes` (bitta obyekt JSON/MessagePack/Protobuf baytlarida, bo'laklar ma'nosi), eski va yangi servis sequence. 2-bo'lim tugadi | Go 1.26, Node 24, Python 3.14, protoc 3.21, protobuf-go 1.36, msgpack: hamma misol, testlar va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 42 holatda haqiqiy kutubxonalar bilan bayt-bayt mos, o'z kodlovchimiz ham kutubxona bilan bir xil. Dekoder 1,9 mln tasodifiy kirishda (fuzz) yiqilmadi. Hajm, tezlik (3 marta, mediana) va oqim xotirasi o'lchandi. Twitter `id_str` va CVE-2015-4852 internetdan tekshirildi. Avro, CBOR, Parquet, CSV/YAML qatorlari, Java/PHP deserializatsiyasi, dead letter queue, webhook imzosi sinalmagan. Bonus senariysi namunaviy. Desktop va 390px da ko'rildi |
| 40 | 2026-12-29 | **3.1 Big O** — 15 bo'lim; viz: `3-1-growth` (n va kompyuter tezligi bo'yicha 6 daraja), `3-1-duplicates` (takrorni topish: ikki usul poygasi) | Go 1.26, Node 24, Python 3.14: hamma misol, testlar va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi (3-kod misolidagi vaqtlar har safar boshqacha, u haqiqiy bitta o'lchov); viz qadamlari 33 holatda haqiqiy algoritmlar bilan mos. O'lchovlar 3–5 marta, mediana. Topilma: o'sish testi uchun 1,5 chegara band kompyuterda yolg'on signal berishi mumkin edi (kvadrat 1,49 chiqdi), 1,35 qilindi. Viz vaqtlari 1 qadam = 1 ns degan taxminga tayanadi. "n ni cheklang" parchasi (`bestBundle`) va HashDoS sinalmagan. Import senariysi namunaviy (o'lchovi haqiqiy). Desktop va 390px da ko'rildi |
| 41 | 2026-12-29 | **3.2 Vaqt murakkabligi** — 15 bo'lim; viz: `3-2-loops` (olti xil ichma-ich sikl rasmi), `3-2-recursion` (rekursiya daraxti qavatlaridagi ish, master teorema) | Go 1.26, Python 3.14, Node 24, PostgreSQL 17 (vaqtinchalik konteyner, o'chirildi): hamma misol va mashqlar ishga tushirildi, `output` lar avtomatik solishtirildi; viz 30 holatda haqiqiy dastur bilan mos. OFFSET/kalit, `+=` (uch tilda) o'lchandi (3 marta, mediana); 4 mln qatorga bashorat — hisob. Topilma: Python'da `self.text +=` kvadrat, mahalliy o'zgaruvchida chiziqli. Amallar jadvalidan `shift`, `pop(0)` tekshirildi, qolganlari hujjat va ma'lum xossalarga tayanadi. "Best practices" dagi tartiblash parchasi va `(created_at, id)` sahifalash sinalmagan. Eksport senariysi namunaviy. Desktop va 390px da ko'rildi |
