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
import { TwoServers } from "@/components/viz/1-6-two-servers";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "1.6",
  summary: "Server so'rovlar orasida biror narsani eslab qolsa — stateful, qolmasa — stateless. Holat qayerda turishi server sonini ko'paytirish va yangilashni hal qiladi.",
  level: "boshlang'ich",
  minutes: 30,
  prerequisites: ["1-3", "1-4"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'kon o'sdi, bitta server yetmay qoldi. <Link href="/learn/1-3">1.3-darsda</Link> aytganimizdek, ikkinchi nusxasini
          qo'shdik. Ertasiga shikoyatlar: <strong>"Savatim goh to'la, goh bo'sh"</strong>. Kod o'zgarmagan, test o'tgan.
        </p>
        <p>
          Sabab: savat server xotirasida turgan edi. Endi xotira ikkita. Bu dars bitta savol haqida: <strong>server so'rovlar orasida
          nimani eslab qoladi va u qayerda turishi kerak?</strong>
        </p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: ikki poliklinika">
        <Callout type="analogy">
          <p>
            Birinchi poliklinikada shifokor kasalingiz tarixini <strong>yodida</strong> saqlaydi. U ta'tilga chiqsa, boshqa shifokorga
            hammasini boshidan aytasiz.
          </p>
          <p>
            Ikkinchisida tarix <strong>umumiy kartotekada</strong>. Istalgan shifokor kartani ochib, davom ettiradi. Shifokor qo'shish
            ham, almashtirish ham oson.
          </p>
          <p>
            Shifokor — server, uning yodi — xotira, kartoteka — baza yoki Redis. Yana bir usul: kartani bemorning o'ziga muhrlab berish.
            Bu — imzolangan token.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Holat (state) nima?</h3>
        <p>
          <strong>Holat</strong> — oldingi so'rovlardan qolgan va keyingi javobga ta'sir qiladigan ma'lumot: savat, login sessiyasi, urinishlar
          soni.
        </p>
        <ul>
          <li><strong>Stateful</strong> servis uni o'zida saqlaydi. Keyingi so'rov aynan shu nusxaga kelishi kerak.</li>
          <li><strong>Stateless</strong> servis saqlamaydi. Kerakli narsa so'rovning o'zida keladi yoki umumiy joydan olinadi. Istalgan nusxa javob bera oladi.</li>
        </ul>
        <Callout type="info" title='Stateless — "holat yo&apos;q" degani emas'>
          <p>Savat hech qayerga yo'qolmaydi, u faqat ko'chadi: server xotirasidan baza, Redis yoki client tomonga. Tizimda holat doim bor, savol — uni kim ushlab turishi.</p>
        </Callout>
        <h3>2. Tekshirish usuli</h3>
        <p>
          O'zingizga savol bering: <strong>"shu nusxani hozir o'chirib, o'rniga yangisini qo'ysam, foydalanuvchi sezadimi?"</strong>{" "}
          Sezsa, ichida holat bor.
        </p>
        <h3>3. Holat yashirinadigan joylar</h3>
        <Compare
          head={["Joy", "Ikkinchi nusxada nima buziladi", "Yechim"]}
          rows={[
            ["Global map yoki o'zgaruvchi", "Savat, sessiya bo'linib ketadi", "Redis yoki baza"],
            ["Yuklangan fayl lokal diskda", "Rasm faqat bitta serverda ochiladi", "Object storage (S3 kabi)"],
            ["Urinishlar hisoblagichi", "Limit amalda ikki barobar bo'ladi", "Umumiy hisoblagich"],
            ["Ichki taymer (har tunda hisobot)", "Hisobot ikki marta yuboriladi", "Bitta bajaruvchi yoki umumiy qulf"],
            ["Ochiq WebSocket", "Xabar boshqa nusxadagi odamga yetmaydi", "Nusxalar orasida pub/sub"],
          ]}
        />
        <p>
          Lokal <strong>kesh</strong> esa ko'pincha joiz: yo'qolsa, qayta olinadi, faqat sekinroq bo'ladi. Qoida:{" "}
          <strong>yo'qolsa bo'ladigan narsa xotirada turishi mumkin</strong>.
        </p>
      </Section>

      <Section id="vizual" title="Sinab ko'ring">
        <TwoServers />
        <p>Uchala rejimda bir xil ish qiling: uch marta qo'shing, ikki marta oching, keyin A ni yangilang va yana oching.</p>
        <FlowDiagram
          title="Stateless serverlar: istalgan nusxa javob beradi"
          height={300}
          interval={2500}
          nodes={[
            { id: "c", label: "Xaridor", icon: "📱", x: 10, y: 50 },
            { id: "lb", label: "Load balancer", icon: "🔀", x: 36, y: 50 },
            { id: "a", label: "A server", icon: "⚙️", x: 64, y: 20 },
            { id: "b", label: "B server", icon: "⚙️", x: 64, y: 80 },
            { id: "r", label: "Redis", icon: "⚡", x: 90, y: 50 },
          ]}
          steps={[
            { from: "c", to: "lb", label: "+ kb-1", note: "So'rov cookie bilan keladi: sid = shu xaridorning sessiya raqami." },
            { from: "lb", to: "a", label: "+ kb-1", note: "Load balancer — so'rovlarni nusxalarga tarqatuvchi. Bu safar A." },
            { from: "a", to: "r", label: "HINCRBY", note: "A savatni o'zida saqlamaydi, Redis'ga yozadi." },
            { from: "c", to: "lb", label: "savat?", note: "Keyingi so'rov, o'sha cookie." },
            { from: "lb", to: "b", label: "savat?", note: "Endi B ga tushdi. B bu xaridorni birinchi marta ko'ryapti." },
            { from: "b", to: "r", label: "HGETALL", note: "Muammo emas: sid bo'yicha savatni Redis'dan oladi." },
            { from: "b", to: "lb", label: "kb-1: 1", note: "Xaridor qaysi server javob berganini bilmaydi va bilishi ham shart emas." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Muammoni yasaymiz</h3>
        <p>Savat xotirada. Bitta nusxada bu kod benuqson ishlaydi, <code>mutex</code> ham joyida.</p>
        <CodeTabs
          tabs={[
            { label: "Savat serveri", content: <CodeBlock title="memory/main.go" highlight={[14, 34]} code={`package main

import (
    "crypto/rand"
    "fmt"
    "log"
    "net/http"
    "os"
    "sync"
)

var (
    mu    sync.Mutex
    carts = map[string]map[string]int{} // sessiya -> mahsulot -> soni
)

// session cookie'dagi raqamni oladi, bo'lmasa yangisini beradi.
func session(w http.ResponseWriter, r *http.Request) string {
    if c, err := r.Cookie("sid"); err == nil {
        return c.Value
    }
    sid := rand.Text()
    http.SetCookie(w, &http.Cookie{Name: "sid", Value: sid, Path: "/", HttpOnly: true, SameSite: http.SameSiteLaxMode})
    return sid
}

func add(w http.ResponseWriter, r *http.Request) {
    sid := session(w, r)
    mu.Lock()
    defer mu.Unlock()
    if carts[sid] == nil {
        carts[sid] = map[string]int{}
    }
    carts[sid][r.PathValue("id")]++
    fmt.Fprintln(w, os.Getenv("NAME"), carts[sid])
}

func show(w http.ResponseWriter, r *http.Request) {
    sid := session(w, r)
    mu.Lock()
    defer mu.Unlock()
    fmt.Fprintln(w, os.Getenv("NAME"), carts[sid])
}

func main() {
    http.HandleFunc("POST /cart/{id}", add)
    http.HandleFunc("GET /cart", show)
    log.Fatal(http.ListenAndServe(os.Getenv("ADDR"), nil))
}`} /> },
            { label: "Balancer", content: <CodeBlock title="lb/main.go" highlight={[21]} code={`package main

import (
    "log"
    "net/http"
    "net/http/httputil"
    "net/url"
    "sync/atomic"
)

func main() {
    a, _ := url.Parse("http://localhost:18081")
    b, _ := url.Parse("http://localhost:18082")
    servers := []*httputil.ReverseProxy{
        httputil.NewSingleHostReverseProxy(a),
        httputil.NewSingleHostReverseProxy(b),
    }

    var n atomic.Uint64
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        i := (n.Add(1) - 1) % uint64(len(servers)) // navbat bilan: A, B, A, B…
        servers[i].ServeHTTP(w, r)
    })
    log.Fatal(http.ListenAndServe(":18080", nil))
}`} /> },
          ]}
        />
        <p>Ikki nusxa (A va B) va oldiga balancer qo'yamiz. Cookie saqlanadi, ya'ni bu bitta xaridor:</p>
        <CodeBlock
          lang="bash"
          title="ikki nusxa, savat xotirada"
          code={`
            curl -b jar -c jar -X POST localhost:18080/cart/kb-1
            curl -b jar -c jar -X POST localhost:18080/cart/ms-1
            curl -b jar -c jar localhost:18080/cart
            curl -b jar -c jar localhost:18080/cart
          `}
          output={`A map[kb-1:1]
B map[ms-1:1]
A map[kb-1:1]
B map[ms-1:1]`}
        />
        <p>Klaviatura A da, sichqoncha B da. Hech qanday xato yo'q, log toza, savat esa noto'g'ri.</p>

        <h3>2. Holatni tashqariga chiqaramiz</h3>
        <p><strong>Redis</strong> — ma'lumotni xotirada saqlaydigan, tarmoq orqali ishlatiladigan tez ombor. Global <code>carts</code> va <code>mutex</code> yo'qoldi:</p>
        <CodeBlock title="shared/main.go" highlight={[29, 30]} code={`package main

import (
    "crypto/rand"
    "fmt"
    "log"
    "net/http"
    "os"
    "time"

    "github.com/redis/go-redis/v9"
)

var rdb = redis.NewClient(&redis.Options{Addr: os.Getenv("REDIS_ADDR")})

func session(w http.ResponseWriter, r *http.Request) string {
    if c, err := r.Cookie("sid"); err == nil {
        return c.Value
    }
    sid := rand.Text()
    http.SetCookie(w, &http.Cookie{Name: "sid", Value: sid, Path: "/", HttpOnly: true, SameSite: http.SameSiteLaxMode})
    return sid
}

func add(w http.ResponseWriter, r *http.Request) {
    key := "cart:" + session(w, r)

    pipe := rdb.TxPipeline()
    pipe.HIncrBy(r.Context(), key, r.PathValue("id"), 1) // qo'shishni Redis'ning o'zi bajaradi
    pipe.Expire(r.Context(), key, 7*24*time.Hour)        // tashlab ketilgan savat o'chadi
    if _, err := pipe.Exec(r.Context()); err != nil {
        log.Println("redis:", err)
        http.Error(w, "savat vaqtincha ishlamayapti", http.StatusServiceUnavailable)
        return
    }
    write(w, r, key)
}

func show(w http.ResponseWriter, r *http.Request) {
    write(w, r, "cart:"+session(w, r))
}

func write(w http.ResponseWriter, r *http.Request, key string) {
    cart, err := rdb.HGetAll(r.Context(), key).Result()
    if err != nil {
        log.Println("redis:", err)
        http.Error(w, "savat vaqtincha ishlamayapti", http.StatusServiceUnavailable)
        return
    }
    fmt.Fprintln(w, os.Getenv("NAME"), cart)
}

func main() {
    http.HandleFunc("POST /cart/{id}", add)
    http.HandleFunc("GET /cart", show)
    log.Fatal(http.ListenAndServe(os.Getenv("ADDR"), nil))
}`} />
        <CodeBlock
          lang="bash"
          title="o'sha to'rt so'rov"
          code={`
            # POST kb-1, POST ms-1, GET, GET
            # keyin A ni o'chirib yoqdik va yana ikki marta GET
          `}
          output={`A map[kb-1:1]
B map[kb-1:1 ms-1:1]
A map[kb-1:1 ms-1:1]
B map[kb-1:1 ms-1:1]
--- A qayta ishga tushdi
A map[kb-1:1 ms-1:1]
B map[kb-1:1 ms-1:1]`}
        />
        <p>
          Bepul emas: Redis'ni o'chirsak, ikkala server ham <code>503</code> qaytardi. Nosozlik nuqtasi yo'qolmadi, bitta joyga
          yig'ildi. O'sha joyni alohida himoyalash (nusxa, zaxira) endi asosiy ish.
        </p>

        <h3>3. Holatni clientga berish: imzolangan token</h3>
        <p>Login uchun umumiy ombor ham shart emas. Server "bu u42" deb yozib, <strong>imzolab</strong> beradi, client har so'rovda qaytaradi:</p>
        <CodeBlock title="token/main.go" highlight={[29, 30]} code={`package main

import (
    "crypto/hmac"
    "crypto/sha256"
    "encoding/base64"
    "errors"
    "fmt"
    "strconv"
    "strings"
    "time"
)

var key = []byte("faqat-misol-uchun") // real loyihada: tasodifiy, 32+ bayt, sozlamadan

func sign(payload string) string {
    m := hmac.New(sha256.New, key)
    m.Write([]byte(payload))
    return base64.RawURLEncoding.EncodeToString(m.Sum(nil))
}

func newToken(user string, until time.Time) string {
    p := user + "." + strconv.FormatInt(until.Unix(), 10)
    return p + "." + sign(p)
}

// check bazaga ham, xotiraga ham qaramaydi: token o'zi yetarli.
func check(token string, now time.Time) (string, error) {
    i := strings.LastIndex(token, ".")
    if i < 0 || !hmac.Equal([]byte(token[i+1:]), []byte(sign(token[:i]))) {
        return "", errors.New("imzo noto'g'ri")
    }
    user, exp, _ := strings.Cut(token[:i], ".")
    sec, err := strconv.ParseInt(exp, 10, 64)
    if err != nil || now.Unix() >= sec {
        return "", errors.New("muddati tugagan")
    }
    return user, nil
}

func main() {
    now := time.Now()
    t := newToken("u42", now.Add(15*time.Minute))
    fmt.Println(check(t, now))
    fmt.Println(check(strings.Replace(t, "u42", "u1", 1), now)) // boshqa odam bo'lib ko'ramiz
    fmt.Println(check(t, now.Add(time.Hour)))
}`} output={`u42 <nil>
 imzo noto'g'ri
 muddati tugagan`} />
        <p>
          Kaliti bor istalgan nusxa tokenni tekshira oladi. Mashhur <strong>JWT</strong> ham shu g'oyaga quriladi. Real loyihada tayyor
          kutubxona ishlating, bu kod faqat g'oyani ko'rsatadi.
        </p>
        <Callout type="warning" title="Imzo — shifr emas">
          <p>Token ichini client o'qiy oladi, faqat o'zgartira olmaydi. Maxfiy narsa yozmang. Ikkinchi narxi: berilgan tokenni muddatidan oldin bekor qilish qiyin, shuning uchun muddat qisqa qilinadi.</p>
        </Callout>
      </Section>

      <Section id="sticky" title="Oraliq yechim: sticky session">
        <p>
          Kodga tegmay, balancer'ga "bu xaridorni doim A ga yubor" desa ham bo'ladi. Bu — <strong>sticky session</strong>. Tez yordam
          beradi, lekin nusxa o'chsa yoki yangilansa, undagi savatlar baribir yo'qoladi.
        </p>
        <p>
          Yana bir tuzog'i: server tanlash oddiy <code>hash(sid) % N</code> bo'lsa, bitta server qo'shilishi bilan sessiyalarning ko'pi
          boshqa serverga ko'chadi:
        </p>
        <LineChart
          title="Bitta server qo'shilganda boshqa serverga ko'chgan sessiyalar"
          source="O'z hisobimiz: Go dasturi, 100 000 ta sessiya raqami, 64 bitli hash. Rendezvous — har server uchun ball hisoblab, eng kattasini tanlash usuli."
          unit="%"
          xLabel="Qo'shishdan oldingi serverlar soni"
          x={[2, 3, 4, 6, 9]}
          series={[
            { name: "hash % N", values: [66.7, 75.2, 80, 85.5, 89.9] },
            { name: "Rendezvous hashing", values: [33.6, 25.2, 20, 14.3, 10] },
          ]}
        />
        <p>Yaxshi hash usuli ko'chishni kamaytiradi, lekin nolga tushirmaydi. Holat tashqarida bo'lsa, bu savolning o'zi yo'qoladi.</p>
      </Section>

      <Section id="taqqoslash" title="Holatni qayerda saqlash kerak?">
        <Compare
          head={["Joy", "Afzalligi", "Narxi", "Mos joyi"]}
          rows={[
            ["Server xotirasi", "Eng tez, sodda", "Restart'da yo'qoladi, nusxalarda bo'linadi", "Kesh, hisoblash paytidagi vaqtinchalik ma'lumot"],
            ["Redis", "Tez, hamma nusxaga umumiy", "Yana bir tizim, sozlanishiga qarab ma'lumot yo'qolishi mumkin", "Sessiya, savat, hisoblagich"],
            ["Asosiy baza", "Ishonchli, tranzaksiya bor", "Sekinroq, bazaga yuk", "Buyurtma, to'lov, foydalanuvchi"],
            ["Client (token, cookie)", "Serverda joy kerak emas", "Hajmi cheklangan, bekor qilish qiyin", "Kimligi, til va mavzu sozlamasi"],
          ]}
        />
        <p>
          Bizning kompyuterda lokal Redis so'rovi 23 mikrosoniya oldi (mediana), xotiradagi map esa 0,016 mikrosoniya. Farq
          ming barobardan ko'p, lekin 20 ms lik so'rov ichida sezilmaydi. Haqiqiy tarmoqda Redis'gacha yo'l ham qo'shiladi.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: aksiya kuni (namunaviy)">
          <p>
            Aksiya boshlanishidan oldin nusxalar soni 3 dan 10 ga avtomatik oshadi, tunda yana 3 ga tushadi. Kunduzi bir necha marta
            yangi versiya chiqariladi: nusxalar birma-bir almashadi.
          </p>
          <p>
            Sessiya xotirada bo'lsa, har almashishda bir qism xaridor tizimdan chiqib ketadi, tunda esa 7 ta server savatlari bilan
            o'chadi. Sessiya Redis'da bo'lgani uchun hech kim sezmaydi.
          </p>
          <p>
            <strong>Qolgan ish:</strong> o'chayotgan server boshlagan so'rovini tugatib ketsin (<strong>graceful shutdown</strong>).
            Go'da buni <code>http.Server.Shutdown</code> qiladi: yangi ulanish olmaydi, boshlanganlarini kutadi.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "☸️", title: "Kubernetes", body: "Stateless servis uchun Deployment: nusxalar bir xil. Baza kabi stateful tizim uchun StatefulSet: har nusxaning doimiy nomi va diski bor." },
            { icon: "λ", title: "Serverless funksiya", body: "Nusxalar o'zi paydo bo'lib, o'zi yo'qoladi. Xotirada qolgan narsaga ishonib bo'lmaydi." },
            { icon: "🎮", title: "Onlayn o'yin", body: "O'yin holati sekundiga ko'p marta o'zgaradi, shuning uchun ataylab bitta server xotirasida yuritiladi." },
            { icon: "🗄️", title: "PostgreSQL", body: "Tabiatan stateful: vazifasi holat saqlash. Shu sabab uni ko'paytirish backend nusxasini qo'shishdan ancha qiyin." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: umumiy holat — umumiy poyga">
        <Callout type="senior">
          <p>
            Xotirada <code>mutex</code> bor edi. Holat Redis'ga chiqqach, u yordam bermaydi: ikki nusxa bir vaqtda o'qib, oshirib, qaytarib
            yozsa, bittasining ishi yo'qoladi. 100 ta parallel qo'shishni sinadik:
          </p>
          <ul>
            <li><code>GET</code>, keyin <code>SET</code>: beshta urinishda natija 12, 2, 2, 2, 2;</li>
            <li><code>INCR</code>: har safar 100.</li>
          </ul>
          <p>
            Shuning uchun kodda <code>HINCRBY</code> ishlatdik: o'qish va oshirish Redis ichida <strong>bitta bo'linmas amal</strong>{" "}
            bo'lib bajariladi.
          </p>
          <p>
            Yana bir trade-off: stateless har doim "to'g'ri" emas. Holat juda tez o'zgarsa yoki katta bo'lsa, uni har so'rovda tarmoqdan
            tashish qimmat. Shunda ma'lumot yoniga hisobni olib boriladi, evaziga nosozlikdan tiklash murakkablashadi.
          </p>
        </Callout>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: o'qish, oshirish, yozish"
          goodLabel="Yaxshi: atomik amal"
          bad={<CodeBlock code={`
            n, _ := rdb.Get(ctx, key).Int()
            // shu orada boshqa nusxa ham o'qidi
            rdb.Set(ctx, key, n+1, 0)
          `} />}
          good={<CodeBlock code={`
            n, err := rdb.Incr(ctx, key).Result()
          `} />}
        />
        <DoDont
          badLabel="Yomon: fayl shu serverda qoladi"
          goodLabel="Yaxshi: umumiy ombor"
          bad={<CodeBlock code={`
            os.WriteFile(
                "uploads/"+id, data, 0o644)
          `} />}
          good={<CodeBlock code={`
            // storage — S3 kabi ombor uchun
            // o'zimiz yozgan interface
            err := storage.Put(ctx, id, data)
          `} />}
        />
        <ul>
          <li>Boshidanoq kamida ikki nusxa bilan sinang: yashirin holat darrov chiqadi.</li>
          <li>Sessiya va savatga muddat (TTL) qo'ying, aks holda ombor to'lib boradi.</li>
          <li>Yo'qolsa bo'lmaydigan narsa (buyurtma, to'lov) — asosiy bazada, faqat Redis'da emas.</li>
          <li>Real saytda sessiya cookie'siga <code>Secure</code> ham qo'shing: u faqat HTTPS orqali yuborilsin.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title="Menda ishlayapti">
          <p>Dasturchida bitta nusxa, production'da uchta. Shuning uchun xato faqat o'sha yerda va "ba'zan" chiqadi. "Goh ishlaydi, goh yo'q" deyilsa, avval yashirin holatni qidiring.</p>
        </Callout>
        <Callout type="warning" title="Har nusxada ishga tushadigan taymer">
          <p>Kod ichidagi "har kuni soat 9 da xat yubor" uchta nusxada uchta xat yuboradi. Ishni alohida bitta bajaruvchiga bering yoki umumiy qulf oling.</p>
        </Callout>
        <Callout type="danger" title="Token muddatsiz">
          <p>O'g'irlangan muddatsiz tokenni to'xtatishning oddiy yo'li yo'q: kalitni almashtirsangiz, hamma tizimdan chiqib ketadi. Muddatni qisqa qiling va bekor qilish yo'lini oldindan o'ylang.</p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Stateless va stateful servis farqi nima?", a: <p>Stateless servis so'rovlar orasida o'zida holat saqlamaydi, shuning uchun istalgan nusxa istalgan so'rovga javob beradi. Stateful servis saqlaydi va so'rov kerakli nusxaga yetib borishi lozim. Stateless tizimda ham holat bor, faqat u baza, Redis yoki clientda turadi.</p> },
            { q: "HTTP stateless protokol, lekin login qanday ishlaydi?", a: <p>Har so'rov o'zi bilan dalil olib keladi: cookie'dagi sessiya raqami yoki token. Sessiyada server raqam bo'yicha umumiy ombordan ma'lumot oladi, tokenda imzoni tekshiradi.</p> },
            { q: "Sessiya va token: qaysi birini tanlaysiz?", a: <p>Darrov bekor qilish muhim bo'lsa — sessiya: ombordan o'chirsam yetarli. Ko'p servis mustaqil tekshirishi kerak bo'lsa — qisqa muddatli token. Ko'pincha aralash: qisqa access token va bekor qilsa bo'ladigan refresh token.</p> },
            { q: "Sticky session nimasi bilan yomon?", a: <p>Yuk teng taqsimlanmaydi, nusxa o'chsa, holat yo'qoladi, kamaytirish va yangilash qiyinlashadi. Vaqtinchalik chora yoki lokal kesh samarasini oshirish uchun yaraydi, to'g'rilik unga tayanmasligi kerak.</p> },
            { q: "Servisni stateless qildingiz. Endi qayerda tiqilib qolishi mumkin?", a: <p>Umumiy omborda: baza yoki Redis. Backend nusxasini ko'paytirish u yerga yukni oshiradi. Ulanishlar soni, kesh va omborning o'z nusxalari haqida o'ylash kerak bo'ladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Qaysi servis stateless?", options: ["Savatni global map'da saqlaydi", "Rasmni lokal diskka yozadi", "Har so'rovda savatni Redis'dan oladi", "Urinishlarni o'z xotirasida sanaydi"], answer: 2, explain: "Holat bor, lekin servisning o'zida emas. Nusxani almashtirsa, hech narsa yo'qolmaydi." },
            { q: "Limit: minutiga 5 ta login urinishi, hisoblagich xotirada. 4 ta nusxa, so'rovlar teng tarqaladi. Amaldagi limit?", options: ["5", "Taxminan 20", "1", "Cheksiz"], answer: 1, explain: "Har nusxa alohida 5 tagacha sanaydi: 4 × 5. Hisoblagich umumiy bo'lishi kerak." },
            { q: "Lokal keshni xotirada saqlash nega ko'pincha joiz?", options: ["Kesh holat emas", "Yo'qolsa, qayta olsa bo'ladi", "Kesh hech qachon eskirmaydi"], answer: 1, explain: "Asl nusxa boshqa joyda. Lekin nusxalar orasida qisqa vaqt turlicha qiymat ko'rinishi mumkin, buni hisobga oling." },
            { q: "Ikki nusxa bir vaqtda GET, keyin SET bilan hisoblagichni oshirdi. Nima bo'lishi mumkin?", options: ["Ikkalasi ham saqlanadi", "Bittasi yo'qoladi", "Redis xato qaytaradi"], answer: 1, explain: "Ikkalasi bir xil eski qiymatni o'qiydi va bir xil yangi qiymatni yozadi. INCR buni oldini oladi." },
            { q: "Imzolangan token ichiga nimani yozmaslik kerak?", options: ["Foydalanuvchi ID'si", "Tugash muddati", "Parol yoki maxfiy ma'lumot"], answer: 2, explain: "Imzo o'zgartirishdan himoya qiladi, o'qishdan emas." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Yashirin holatni toping"
          level="boshlang'ich"
          solution={
            <ol>
              <li><strong>Holat.</strong> SMS kodi A da, tekshirish B ga tushsa, "kod noto'g'ri" chiqadi. Qisqa muddat bilan Redis'ga.</li>
              <li><strong>Joiz.</strong> Bu kesh: yo'qolsa, qayta olinadi. Nusxalarda kurs bir necha daqiqa farq qilishi mumkin; to'lovda bu muhim bo'lsa, kursni buyurtmaga yozib qo'ying.</li>
              <li><strong>Holat.</strong> Fayl yaratgan nusxadan boshqasi uni topolmaydi. Umumiy omborga.</li>
              <li><strong>Holat emas.</strong> Sozlama hamma nusxada bir xil va ish paytida o'zgarmaydi.</li>
            </ol>
          }
        >
          <p>Servis uch nusxada ishlaydi. Qaysi biri muammo va qanday tuzatasiz?</p>
          <ol>
            <li>SMS tasdiqlash kodi global map'da.</li>
            <li>Valyuta kursi xotirada 5 daqiqa keshlanadi.</li>
            <li>Tayyor PDF hisobot <code>/tmp</code> ga yoziladi, keyingi so'rovda yuklab olinadi.</li>
            <li>Muhit o'zgaruvchisidan o'qilgan baza manzili.</li>
          </ol>
        </Exercise>
        <Exercise
          title="2. O'zingiz takrorlang"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="bash" title="ishga tushirish" code={`
                docker run --rm -d --name dars-redis -p 127.0.0.1:16379:6379 redis:7-alpine

                NAME=A ADDR=:18081 REDIS_ADDR=localhost:16379 go run ./shared &
                NAME=B ADDR=:18082 REDIS_ADDR=localhost:16379 go run ./shared &
                go run ./lb &

                # tugagach
                docker stop dars-redis
              `} />
              <p>Redis to'xtasa, 503 olasiz. Savat bo'limi ishlamasa ham, mahsulot sahifasi ochilishi kerak: xatoni butun sahifaga tarqatmang.</p>
            </>
          }
        >
          <p>Xotirali variantni ikki nusxada ishga tushirib, savat bo'linishini ko'ring. Keyin Redis variantiga o'ting. Oxirida Redis'ni to'xtating: xaridor nimani ko'rishi kerak?</p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Stateful servis so'rovlar orasida holatni o'zida saqlaydi, stateless — yo'q.",
            "Stateless tizimda ham holat bor: u baza, Redis yoki clientga ko'chgan.",
            "Sinov: nusxani almashtirsangiz, foydalanuvchi sezmasligi kerak.",
            "Yo'qolsa bo'ladigan narsa (kesh) xotirada, qolgani umumiy omborda.",
            "Sticky session vaqtinchalik yordam, yechim emas.",
            "Umumiy holatni atomik amallar bilan o'zgartiring: lokal mutex nusxalar orasida ishlamaydi.",
            "Nusxani ko'paytirish osonlashdi, endi e'tibor umumiy omborda.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/1-7">1.7 Sinxron va asinxron ishlov berish</Link>.</p>
      </Section>
    </>
  );
}
