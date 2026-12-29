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
import { Resolve } from "@/components/viz/2-18-resolve";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.18",
  summary: "Paket menejeri begona kodni qanday tanlaydi, yuklaydi va tekshiradi: semver, oraliqlar, lock fayl, versiya ziddiyati, npm, pip va Go farqi, yetkazib berish zanjiri xavfsizligi.",
  level: "boshlang'ich",
  minutes: 50,
  prerequisites: ["1-14"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Hech kim JSON o'qigichni, baza drayverini va web serverni noldan yozmaydi. Tayyorini oladi. Lekin har tayyor kutubxona yana boshqalariga tayanadi. Mana shu sayt misolida: biz{" "}
          <strong>15 ta</strong> bog'liqlik yozdik, o'rnatilgani esa <strong>411 ta</strong> chiqdi. Qolgan 396 tasini hech kim qo'lda tanlamagan.
        </p>
        <p>
          <strong>Paket menejeri</strong> shu ishni qiladi: kim kimga kerakligini topadi, mos versiyalarni tanlaydi, yuklaydi va tekshiradi. U yaxshi ishlaganda bilinmaydi. Yomon ishlatilganda esa savollar
          shunaqa bo'ladi:
        </p>
        <ul>
          <li>"Kecha ishlagan edi, bugun hech kim kodga tegmadi, lekin build yiqildi."</li>
          <li>"Menda ishlaydi, serverda yo'q."</li>
          <li>"Bir xil obyekt, <code>instanceof</code> esa <code>false</code> deyapti."</li>
          <li>"Bu paketni kim qo'shgan va u nega serverimizda kod ishga tushirdi?"</li>
        </ul>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: oshxonaga masalliq">
        <Callout type="analogy">
          <p>
            Oshpaz ro'yxat yozdi: "guruch, 2025-yil hosili yoki yangirog'i; sabzi". Bu <strong>manifest</strong>: nima kerakligi va qanchalik yangi bo'lishi mumkinligi. Ta'minotchi bozordan eng yangisini olib keldi va
            daftarga aniq yozdi: "guruch, Xorazm, 14-partiya, muhr raqami 8f3a". Bu <strong>lock fayl</strong>.
          </p>
          <p>
            Ertaga osh yana xuddi o'shanday chiqishi uchun ro'yxat emas, <strong>daftar</strong> kerak. Muhr buzilgan bo'lsa, qop qabul qilinmaydi. Bu <strong>hash tekshiruvi</strong>.
          </p>
          <p>
            Endi ikki oshpaz bitta oshxonada: biriga eski, biriga yangi guruch kerak. Uch xil yechim bor: ikkalasini ham olib kelish, "kelisholmadingiz" deb to'xtash yoki "yangisi eskisiga ham to'g'ri keladi" deb bittasini
            tanlash. npm, pip va Go aynan shu uch yo'ldan birini tanlagan.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Uch narsa: manifest, registry, lock</h3>
        <ul>
          <li><strong>Manifest</strong> (<code>package.json</code>, <code>go.mod</code>, <code>pyproject.toml</code>) — sizga nima kerakligi. Uni odam yozadi.</li>
          <li><strong>Registry</strong> — paketlar ombori: qaysi versiyalar bor, arxiv qayerda, hash qanday.</li>
          <li><strong>Lock fayl</strong> (<code>package-lock.json</code>, <code>uv.lock</code>) — aynan nima o'rnatilgani, bog'liqliklarning bog'liqliklari bilan birga. Uni menejer yozadi, siz git'ga qo'shasiz.</li>
        </ul>
        <h3>2. Semver: raqamlarning ma'nosi</h3>
        <p>
          <code>1.4.2</code> uch qismdan iborat. <strong>Major</strong> (1) — eski kod buzilishi mumkin. <strong>Minor</strong> (4) — yangi imkoniyat, eskisi ishlaydi. <strong>Patch</strong> (2) — xato tuzatildi. Shunga
          tayanib, oraliq yoziladi. Omborda 1.2.0, 1.2.5, 1.4.0, 1.5.1, 2.0.0 va 2.1.0 bor bo'lsa:
        </p>
        <Compare
          head={["Yozuv", "Ma'nosi", "Tanlanadi"]}
          rows={[
            ["^1.2.0", "1.2.0 dan 2.0.0 gacha", "1.5.1"],
            ["~1.2.0", "1.2.0 dan 1.3.0 gacha", "1.2.5"],
            ["1.2.0", "Faqat shu", "1.2.0"],
            [">=1.2.0", "Yuqori chegara yo'q", "2.1.0 (buzishi mumkin)"],
            ["^0.2.3", "0.2.3 dan 0.3.0 gacha", "0.x da minor ham buzadi deb qaraladi"],
          ]}
        />
        <p>
          Semver — <strong>va'da</strong>, kafolat emas. Muallif buzuvchi o'zgarishni bilmay patch'da chiqarishi mumkin, foydalanuvchilar esa hatto xatoga ham tayanib qoladi (<Link href="/learn/2-6">Hyrum qonuni</Link>).
        </p>
        <h3>3. Olmos muammosi</h3>
        <p>
          Do'konga <code>pay</code> va <code>sms</code> kerak. Ikkalasi ham <code>money</code> ga tayanadi, lekin biriga 2-versiya, boshqasiga 1-versiya kerak. Chizsangiz, romb chiqadi. Kim yutadi?
        </p>
        <Compare
          head={["Menejer", "Qoidasi", "Narxi"]}
          rows={[
            ["npm", "Eng yangi mos versiya, kelishmasa ikki nusxa", "Hajm va \"ikki xil Money\" xatolari"],
            ["pip, uv, Bundler, Composer", "Hamma uchun bitta versiya yoki xato", "Yangilash ba'zan qulflanib qoladi"],
            ["Go", "So'ralgan minimumlarning eng kattasi (MVS)", "Tuzatishlar o'zi kelmaydi, so'rash kerak"],
            ["Cargo (Rust)", "Har major uchun bitta nusxa", "npm va pip orasida"],
          ]}
        />
      </Section>

      <Section id="vizual" title="Uch menejer, bitta ziddiyat">
        <p>
          <code>pay</code> va <code>sms</code> nima so'rashini tanlang va menejerlarni almashtirib ko'ring. Keyin "bugun 1.6.0 chiqdi" ni bosing: kimning natijasi o'zgardi?
        </p>
        <Resolve />
        <p>O'rnatish buyrug'i ichida nima bo'ladi:</p>
        <FlowDiagram
          title="npm install va npm ci"
          height={300}
          interval={2600}
          nodes={[
            { id: "m", label: "package.json", icon: "📝", x: 13, y: 24 },
            { id: "r", label: "Tanlash", icon: "🧩", x: 49, y: 24 },
            { id: "g", label: "Registry", icon: "🏬", x: 86, y: 24 },
            { id: "l", label: "Lock fayl", icon: "🔒", x: 49, y: 80 },
            { id: "n", label: "node_modules", icon: "📦", x: 86, y: 80 },
          ]}
          steps={[
            { from: "m", to: "r", label: "install", note: "npm install oraliqlarni o'qiydi: pay ^1.3.0, sms 1.0.0." },
            { from: "r", to: "g", label: "nima bor?", note: "Har paket uchun versiyalar ro'yxati so'raladi. Javob bugungi holatga bog'liq." },
            { from: "r", to: "l", label: "yozish", note: "Tanlangan aniq versiya, manzil va hash lock faylga yoziladi." },
            { from: "l", to: "g", label: "npm ci", note: "npm ci tanlamaydi: lock fayldagi aniq arxivlarni so'raydi. package.json bilan farq bo'lsa, to'xtaydi." },
            { from: "g", to: "n", label: "hash", note: "Arxiv hash'i lock fayldagisi bilan solishtiriladi, keyin ochiladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bir xil do'kon, uch ekotizim</h3>
        <CodeTabs
          tabs={[
            { label: "npm", content: <CodeBlock lang="json" title="package.json va package-lock.json (qisqartirilgan)" highlight={[3, 4, 9, 11]} code={`{
  "dependencies": {
    "pay": "^1.3.0",
    "sms": "1.0.0"
  }
}

"node_modules/pay": {
  "version": "1.3.0",
  "resolved": "http://localhost:4873/pay-1.3.0.tgz",
  "integrity": "sha512-BoRWW0Vf+KbinQfCGXV9cB4O...",
  "dependencies": { "money": "^2.0.0" }
}`} /> },
            { label: "Go", content: <CodeBlock lang="text" title="go.mod va go.sum (qisqartirilgan)" highlight={[4, 5, 9, 10, 13]} code={`module shop

require (
    shop.example/pay v1.3.0
    shop.example/sms v1.0.0
)

require (
    shop.example/money v1.2.0 // indirect
    shop.example/money/v2 v2.0.0 // indirect
)

shop.example/money v1.2.0 h1:iAIdIB95oMS+QKdvRQTwXkHXJC6EvuKkjS0sh6u2Nww=`} /> },
            { label: "Python", content: <CodeBlock lang="toml" title="pyproject.toml va uv.lock (qisqartirilgan)" highlight={[3, 7]} code={`[project]
name = "shop"
dependencies = ["pay>=1.0,<1.1", "sms>=1.0,<1.1"]

[[package]]
name = "money"
version = "1.5.1"
source = { registry = "../wheels" }`} /> },
          ]}
        />
        <p>
          <code>money</code> ni biz so'ramaganmiz, u uchala joyda ham paydo bo'ldi: <strong>tranzitiv</strong> bog'liqlik. Go'da 2-major versiya alohida yo'lga ega (<code>money/v2</code>), shuning uchun ikkalasi ziddiyatsiz
          yashaydi.
        </p>

        <h3>2. Ikki nusxa va "Noma'lum summa"</h3>
        <p>Paketlar ham, kod ham to'g'ri. Xato faqat o'rnatishda:</p>
        <CodeTabs
          tabs={[
            { label: "main.mjs", content: <CodeBlock lang="js" title="main.mjs" highlight={[4]} code={`import { price } from "pay";
import { text } from "sms";

console.log(text(price()));`} output={`Noma'lum summa`} /> },
            { label: "pay", content: <CodeBlock lang="js" title="node_modules/pay/index.js" highlight={[3]} code={`import { Money } from "money";

export const price = () => new Money(420000);`} /> },
            { label: "sms", content: <CodeBlock lang="js" title="node_modules/sms/index.js" highlight={[3]} code={`import { Money } from "money";

export const text = (m) => (m instanceof Money ? \`Jami \${m.som} so'm\` : "Noma'lum summa");`} /> },
          ]}
        />
        <CodeBlock lang="bash" title="sababini topish" code={`npm ls money`} output={`shop@
├─┬ pay@1.3.0
│ └── money@2.1.0
└─┬ sms@1.0.0
  └── money@1.5.1`} />
        <p>
          <code>pay</code> ichidagi <code>Money</code> va <code>sms</code> ichidagi <code>Money</code> — ikki xil klass, nomi bir xil, xolos. <code>npm ls</code> va <code>npm explain</code> shunday paytda birinchi buyruq. Eng to'g'ri
          yechim — <code>sms</code> ni yangi <code>money</code> bilan ishlaydigan versiyaga ko'tarish. Bunday versiya yo'q bo'lsa, vaqtincha majburlash mumkin:
        </p>
        <CodeBlock lang="json" title="package.json" highlight={[6, 7, 8]} code={`{
  "dependencies": {
    "pay": "^1.3.0",
    "sms": "1.0.0"
  },
  "overrides": {
    "money": "2.1.0"
  }
}`} output={`Jami 420000 so'm`} />
        <p>
          Ehtiyot bo'ling: siz <code>sms</code> muallifi sinamagan juftlikni tanladingiz. Bu yerda ishladi, chunki <code>Money</code> o'zgarmagan edi. <code>overrides</code> yoniga sabab va muddat yozing, test qo'shing. Kutubxona yozsangiz,
          umumiy turlarni <code>peerDependencies</code> ga qo'ying: "bittasini ilova o'zi tanlasin".
        </p>

        <h3>3. Real loyiha: lock faylni CI'da tekshirish</h3>
        <p>
          Lock fayl ming qatorli, uni pull request'da hech kim o'qimaydi. O'qiydigan dastur yozamiz. Qoidalar: paketlar faqat bizning registry'dan, hammasida hash bor, o'rnatishda skript ishlatadiganlar ro'yxatda, muhim paketlar
          bitta nusxada.
        </p>
        <CodeTabs
          tabs={[
            { label: "lockcheck.go", content: <CodeBlock lang="go" title="lockcheck/lockcheck.go" highlight={[13, 27, 42, 48, 53]} code={`// Package lockcheck — package-lock.json ni jamoa qoidalariga solishtiradi.
package lockcheck

import (
	"encoding/json"
	"fmt"
	"io"
	"maps"
	"slices"
	"strings"
)

type Policy struct {
	Registry string   \`json:"registry"\` // paketlar faqat shu yerdan
	Scripts  []string \`json:"scripts"\`  // o'rnatishda skript ishlatishi mumkin bo'lganlar
	Single   []string \`json:"single"\`   // faqat bitta nusxada bo'lishi shart
}

type lockFile struct {
	Packages map[string]struct {
		Version, Resolved, Integrity string
		HasInstallScript, Link       bool
	}
}

// Check topilgan hamma muammoni qaytaradi: birinchisida to'xtamaydi.
func Check(r io.Reader, p Policy) ([]string, error) {
	var lock lockFile
	if err := json.NewDecoder(r).Decode(&lock); err != nil {
		return nil, fmt.Errorf("lock fayl: %w", err)
	}
	var problems []string
	copies := map[string][]string{}
	for _, path := range slices.Sorted(maps.Keys(lock.Packages)) {
		pkg := lock.Packages[path]
		_, name, ok := cutLast(path, "node_modules/")
		if !ok || pkg.Link {
			continue // loyihaning o'zi yoki workspace
		}
		id := name + "@" + pkg.Version
		copies[name] = append(copies[name], pkg.Version)
		if !strings.HasPrefix(pkg.Resolved, p.Registry) {
			problems = append(problems, id+": begona manba: "+pkg.Resolved)
		}
		if !strings.HasPrefix(pkg.Integrity, "sha512-") {
			problems = append(problems, id+": sha512 hash yo'q")
		}
		if pkg.HasInstallScript && !slices.Contains(p.Scripts, name) {
			problems = append(problems, id+": o'rnatishda skript ishlatadi")
		}
	}
	for _, name := range p.Single {
		if v := copies[name]; len(v) > 1 {
			problems = append(problems, fmt.Sprintf("%s: %d nusxa: %s", name, len(v), strings.Join(v, ", ")))
		}
	}
	return problems, nil
}

func cutLast(s, sep string) (before, after string, ok bool) {
	i := strings.LastIndex(s, sep)
	if i < 0 {
		return s, "", false
	}
	return s[:i], s[i+len(sep):], true
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="lockcheck/lockcheck_test.go" highlight={[22]} code={`package lockcheck

import (
	"slices"
	"strings"
	"testing"
)

const lock = \`{"packages": {
  "": {"name": "shop"},
  "node_modules/money": {"version": "2.1.0", "resolved": "https://npm.shop.example/money-2.1.0.tgz", "integrity": "sha512-aa"},
  "node_modules/sms": {"version": "1.0.0", "resolved": "https://npm.shop.example/sms-1.0.0.tgz", "integrity": "sha512-bb", "hasInstallScript": true},
  "node_modules/sms/node_modules/money": {"version": "1.5.1", "resolved": "https://boshqa.example/money-1.5.1.tgz"},
  "node_modules/@shop/ui": {"resolved": "packages/ui", "link": true}
}}\`

func TestCheck(t *testing.T) {
	got, err := Check(strings.NewReader(lock), Policy{
		Registry: "https://npm.shop.example/",
		Single:   []string{"money", "react"},
	})
	want := []string{
		"sms@1.0.0: o'rnatishda skript ishlatadi",
		"money@1.5.1: begona manba: https://boshqa.example/money-1.5.1.tgz",
		"money@1.5.1: sha512 hash yo'q",
		"money: 2 nusxa: 2.1.0, 1.5.1",
	}
	if err != nil || !slices.Equal(got, want) {
		t.Errorf("%v\\n%s", err, strings.Join(got, "\\n"))
	}
}`} output={`--- PASS: TestCheck`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="cmd/lockcheck/main.go" highlight={[28, 36]} code={`// lockcheck <qoidalar.json> <package-lock.json>
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"os"

	"shop/lockcheck"
)

func main() {
	log.SetFlags(0)
	rules, err := os.ReadFile(os.Args[1])
	if err != nil {
		log.Fatal(err)
	}
	var policy lockcheck.Policy
	if err := json.Unmarshal(rules, &policy); err != nil {
		log.Fatal(err)
	}
	f, err := os.Open(os.Args[2])
	if err != nil {
		log.Fatal(err)
	}
	defer f.Close()
	problems, err := lockcheck.Check(f, policy)
	if err != nil {
		log.Fatal(err)
	}
	for _, p := range problems {
		fmt.Println(p)
	}
	if len(problems) > 0 {
		os.Exit(1) // CI shu yerda to'xtaydi
	}
	fmt.Println("lock fayl qoidalarga mos")
}`} /> },
            { label: "CI", content: <CodeBlock lang="yaml" title=".github/workflows/ci.yml (parcha)" code={`
              - run: go run ./cmd/lockcheck lock-policy.json package-lock.json
              - run: npm ci --ignore-scripts
              - run: npm test
            `} /> },
          ]}
        />
        <CodeBlock lang="text" title="ikki loyihada ishga tushirdik" code={`do'kon (yuqoridagi misol):  money: 2 nusxa: 2.1.0, 1.5.1       exit 1
shu sayt (485 ta yozuv):    lock fayl qoidalarga mos           exit 0`} />
        <p>
          Tekshiruv <code>npm ci</code> dan <strong>oldin</strong> turadi: shubhali paket umuman yuklanmasin. Dastur hamma muammoni bir yo'la chiqaradi, birinchisida to'xtamaydi.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Shu saytning bog'liqliklari</h3>
        <BarChart
          title="Paketlar soni"
          source="Shu loyihaning package-lock.json fayli va npm ci natijasi (Linux, npm 11.9)."
          unit="ta"
          data={[
            { label: "O'zimiz yozgan", value: 15 },
            { label: "Ish vaqtida kerak", value: 66 },
            { label: "O'rnatilgan", value: 411 },
          ]}
        />
        <p>
          Lock faylda 485 ta yozuv bor: boshqa tizimlar uchun variantlar ham yoziladi, lekin o'rnatilmaydi. <code>debug</code> paketining 4 nusxasi, <code>semver</code> ning ham 4 nusxasi topildi. Zarari yo'q, chunki ular orasida obyekt almashilmaydi.
          Keshdan <code>npm ci</code> 4,4 soniya oldi, papka 600 MB atrofida.
        </p>
        <h3>2. Lock fayl nimani saqlab qoladi?</h3>
        <p>
          <code>money 1.6.0</code> ni omborga chiqardik. <code>package.json</code> ga hech kim tegmadi:
        </p>
        <Compare
          head={["Buyruq", "sms oladigan money", "Izoh"]}
          rows={[
            ["npm ci (lock bor)", "1.5.1", "Kechagi bilan bir xil"],
            ["npm install (lock yo'q)", "1.6.0", "Bugungi eng yangisi"],
            ["npm update", "1.6.0", "Lock ataylab yangilandi"],
            ["go build", "v1.2.0", "Lock'siz ham o'zgarmadi"],
            ["go get -u ./...", "v1.6.0", "sms ning o'zi ham 1.0.0 dan 1.3.0 ga ko'tarildi"],
          ]}
        />
        <p>Oxirgi qatorga qarang: <code>go get -u</code> "bittasini yangila" emas, <strong>hammasini</strong> yangilaydi. Bittasi uchun <code>go get shop.example/money@v1.6.0</code>.</p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: hech kim tegmagan kod buzildi (namunaviy)">
          <p>
            Juma kuni matndagi bitta so'zni tuzatib, deploy qilishdi. Servis ishga tushdi, lekin cheklarda summa noto'g'ri. Jamoa oldingi commit'ga <strong>qaytdi</strong>, muammo qoldi. Kod eski, xato esa bor.
          </p>
          <p>
            Sababi Dockerfile'da: <code>RUN npm install</code>, lock fayl esa <code>.dockerignore</code> ga tushib qolgan. Har build bugungi eng yangi versiyalarni oladi. Payshanba kuni chiqqan tranzitiv paket yaxlitlash qoidasini
            o'zgartirgan. Eski commit'ni qayta yig'ish ham <strong>yangi</strong> paketni oldi.
          </p>
          <ul>
            <li><strong>Topish:</strong> ishlagan va ishlamagan image ichida <code>npm ls --all</code> natijasini solishtirish. Bitta qator farq.</li>
            <li><strong>Darhol:</strong> qayta yig'masdan, eski <strong>image</strong>'ning o'zini qaytarish.</li>
            <li><strong>Keyin:</strong> lock fayl image'ga kiradi, <code>npm install</code> o'rniga <code>npm ci</code>. Yangilanish alohida pull request bo'ladi.</li>
          </ul>
        </Callout>
        <UseCases
          items={[
            { icon: "🤖", title: "Avtomatik yangilash", body: "Dependabot yoki Renovate har yangilanishga pull request ochadi. Testlar o'tsa, odam qarab birlashtiradi." },
            { icon: "🏢", title: "Ichki registry", body: "Kompaniya proksisi: o'z paketlari va ommaviylarning nusxasi bitta manzilda. Internet uzilsa ham build ishlaydi." },
            { icon: "🗂️", title: "Monorepo", body: "npm workspaces, go.work: bir nechta paket bitta repoda, bir-birini registry'siz ko'radi." },
            { icon: "🧳", title: "Vendoring", body: "go mod vendor bog'liqliklarni repo ichiga ko'chiradi. Tarmoqsiz yig'ish va kodni ko'rib chiqish uchun." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: tanlash va ishonch">
        <Callout type="senior" title="Go nega lock faylsiz ham bir xil yig'adi?">
          <p>
            Go "eng yangisini" emas, <strong>so'ralganini</strong> oladi. Natija faqat <code>go.mod</code> fayllariga bog'liq, bugungi sanaga emas. Butun algoritm (Minimal Version Selection) shu:
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[30, 34]} code={`package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"

	"shop/semver"
)

// go mod graph chiqargan ro'yxat: kim — kimni (kamida qaysi versiyasini) so'raydi.
const graph = \`shop shop.example/pay@v1.2.0
shop shop.example/sms@v1.0.0
shop.example/pay@v1.2.0 shop.example/money@v1.4.0
shop.example/sms@v1.0.0 shop.example/money@v1.2.0\`

// build: har modul uchun so'ralgan minimumlarning eng kattasi.
func build(root string, needs map[string][]string) map[string]semver.Version {
	best := map[string]semver.Version{}
	seen := map[string]bool{}
	var walk func(node string)
	walk = func(node string) {
		if seen[node] {
			return
		}
		seen[node] = true
		if name, s, ok := strings.Cut(node, "@"); ok {
			v, _ := semver.Parse(s)
			if v.Compare(best[name]) > 0 {
				best[name] = v
			}
		}
		for _, next := range needs[node] {
			walk(next)
		}
	}
	walk(root)
	return best
}

func main() {
	needs := map[string][]string{}
	for line := range strings.Lines(graph) {
		from, to, _ := strings.Cut(strings.TrimSpace(line), " ")
		needs[from] = append(needs[from], to)
	}
	best := build("shop", needs)
	for _, name := range slices.Sorted(maps.Keys(best)) {
		fmt.Println(name, "v"+best[name].String())
	}
}`} output={`shop.example/money v1.4.0
shop.example/pay v1.2.0
shop.example/sms v1.0.0`} />
        <p>
          Biz <code>go list -m all</code> bilan 32 ta kombinatsiyada solishtirdik, natija bir xil. npm va pip'da esa oraliqlar bor, umumiy holda mos to'plamni qidirish ancha qiyin masala, shuning uchun pip ba'zan uzoq "o'ylaydi".
        </p>
        <p>
          <code>go.sum</code> ni ko'pchilik lock fayl deb o'ylaydi. U versiyani tanlamaydi, faqat <strong>hash</strong>'larni saqlaydi: tanlangan versiyaning ichi o'zgarib qolmaganini tekshirish uchun.
        </p>
        <Callout type="senior" title="Hash nimani himoya qiladi, nimani yo'q">
          <p>
            Ombordagi arxivni almashtirib, versiya raqamini o'zgarishsiz qoldirdik. Ikkala menejer ham rad etdi:
          </p>
        </Callout>
        <CodeTabs
          tabs={[
            { label: "Go", content: <CodeBlock lang="text" title="go run . (qisqartirilgan)" code={`verifying shop.example/money@v1.2.0: checksum mismatch
    downloaded: h1:Zyg6Nxdwo5FOdEOgwJ4HdBfyQDtzUOW48K/0RBj6/0c=
    go.sum:     h1:iAIdIB95oMS+QKdvRQTwXkHXJC6EvuKkjS0sh6u2Nww=

SECURITY ERROR
This download does NOT match an earlier download recorded in go.sum.`} /> },
            { label: "npm", content: <CodeBlock lang="text" title="npm ci (qisqartirilgan)" code={`npm error code EINTEGRITY
npm error sha512-HtRxhjHO... integrity checksum failed when using sha512:
wanted sha512-HtRxhjHO... but got sha512-PeeBFtyb... (278 bytes)`} /> },
          ]}
        />
        <p>
          Lekin hash faqat "<strong>o'sha</strong> fayl" deydi, "yaxshi fayl" demaydi. Zararli versiya odatdagidek chiqarilsa va siz unga yangilansangiz, hash ham mos keladi. Aytgancha, npm bunday xatoda bir necha marta qayta urinadi va
          bizda ikki daqiqadan ko'p jim turdi: CI "osilib qolgandek" ko'rinishi mumkin.
        </p>
        <Callout type="senior" title="Nomi bir xil ikki paket (dependency confusion)">
          <p>
            Kompaniyaning ichki paketi <code>shop-auth 1.4.0</code>. Begona odam ommaviy omborga xuddi shu nomda <code>99.0.0</code> chiqaradi. pip'ga ikkala manzil berilgan bo'lsa, u eng <strong>katta</strong> versiyani oladi. Ikki mahalliy ombor
            bilan sinadik, natija pastda, "Best practices"da.
          </p>
        </Callout>
        <p>
          Bular nazariya emas. 2016-yil 22-martda muallif <code>left-pad</code> degan bir necha qatorlik paketni npm'dan o'chirdi va unga tayangan minglab loyihalar, jumladan Babel, yig'ilmay qoldi; paket ikki soatcha keyin tiklandi. 2025-yil 8-sentabrda soxta xat
          orqali bitta muallifning hisobi olindi va <code>chalk</code>, <code>debug</code> kabi 18 dan ortiq paketga zararli versiya chiqarildi. Ularning umumiy yuklanishi haftasiga 2,6 milliarddan ko'p edi. Zararli versiyalar bir necha soatda o'chirildi, ya'ni
          lock fayl ishlatgan va shu kuni yangilamaganlarga tegmadi.
        </p>
      </Section>

      <Section id="taqqoslash" title="Ekotizimlar bo'yicha">
        <Compare
          head={["Til", "Manifest", "Aniq versiyalar", "CI buyrug'i"]}
          rows={[
            ["Node", "package.json", "package-lock.json", "npm ci"],
            ["Go", "go.mod", "go.mod o'zi, hash: go.sum", "go build -mod=readonly (sukut)"],
            ["Python", "pyproject.toml", "uv.lock", "uv sync --locked"],
            ["Rust", "Cargo.toml", "Cargo.lock", "cargo build --locked"],
            ["Java", "pom.xml, build.gradle", "Odatda aniq versiya yoziladi", "mvn verify"],
            ["PHP", "composer.json", "composer.lock", "composer install"],
            ["Ruby", "Gemfile", "Gemfile.lock", "bundle install (frozen)"],
          ]}
        />
        <p>
          Node'da pnpm, Yarn va Bun ham bor. Ular ham <code>package.json</code> ni o'qiydi, lekin lock fayli va papka tuzilishi boshqa. Bitta loyihada <strong>bitta</strong> menejer: ikki lock fayl bo'lsa, qaysi biri to'g'riligini hech kim bilmaydi.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: har build boshqacha va sekin"
          goodLabel="Yaxshi: takrorlanadi, qatlam keshlanadi"
          bad={<CodeBlock lang="docker" code={`
            COPY . .
            # bitta harf o'zgarsa ham
            # hammasi qayta o'rnatiladi
            RUN npm install
          `} />}
          good={<CodeBlock lang="docker" code={`
            COPY package.json package-lock.json ./
            # faqat lock o'zgarsa ishlaydi
            RUN npm ci
            COPY . .
          `} />}
        />
        <DoDont
          badLabel="Yomon: ichki nomni ommaviy ombordan ham qidiradi"
          goodLabel="Yaxshi: ichki paketning manzili aniq"
          bad={<CodeBlock lang="bash" code={`
            pip install \\
              --index-url https://ichki.example/ \\
              --extra-index-url https://ommaviy.example/ \\
              shop-auth
          `} output={`Would install shop_auth-99.0.0`} />}
          good={<CodeBlock lang="toml" code={`
            [tool.uv.sources]
            shop-auth = { index = "ichki" }

            [[tool.uv.index]]
            name = "ichki"
            url = "https://ichki.example/"
            explicit = true
          `} output={`shop-auth 1.4.0`} />}
        />
        <p>
          npm'da shu maqsadda <strong>scope</strong> ishlatiladi: <code>@shop/auth</code> va <code>.npmrc</code> da <code>@shop:registry=...</code>. Go'da nomning o'zi manzil, ichki modullar uchun <code>GOPRIVATE</code> qo'shiladi.
        </p>
        <ul>
          <li>Lock fayl git'da, CI va Docker'da faqat <code>npm ci</code>, <code>uv sync --locked</code>.</li>
          <li>Yangilash — alohida va muntazam ish. Yilda bir marta 200 ta paketni yangilash og'riqli, haftada beshtasi oson.</li>
          <li>Yangi versiyani chiqqan kuni olmang, bir necha kun kuting. Xavfsizlik tuzatishi bundan mustasno.</li>
          <li><code>npm audit</code> va <code>govulncheck</code> ni CI'ga qo'shing. Ikkinchisi zaif funksiya haqiqatan chaqirilishini ham tekshiradi.</li>
          <li>Qo'shishdan oldin so'rang: buni o'zim yigirma qatorda yozsam bo'ladimi? Kim yuritadi? Nechta paket ergashib keladi?</li>
          <li>npm paketlarini himoyalash (install skriptlari) haqida <Link href="/learn/1-14">1.14-darsda</Link>, virtual muhit haqida <Link href="/learn/1-13">1.13-darsda</Link> gapirganmiz.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Lock fayl .gitignore da">
          <p>
            "Avtomatik yaratiladi, git'ga kerak emas" degan fikr. Natijada har dasturchi va har build o'zicha versiya oladi. <strong>Yechim:</strong> ilovada lock fayl doim git'da. Kutubxonada ham qo'shsa bo'ladi, faqat bilingki, uni
            o'rnatganlar sizning lock faylingizni <strong>ishlatmaydi</strong>, faqat oraliqlaringizni ko'radi.
          </p>
        </Callout>
        <Callout type="warning" title="Lock fayldagi git ziddiyatini qo'lda tuzatish">
          <p>
            Ikki shoxda ikki paket qo'shilgan. Qatorlarni ko'zda tanlasangiz, ichida bir-biriga mos kelmaydigan aralashma qoladi. <strong>Yechim:</strong> <code>package.json</code> ni qo'lda birlashtiring, lock faylni bitta tomondan oling va{" "}
            <code>npm install</code> qiling, menejer o'zi to'ldiradi.
          </p>
        </Callout>
        <Callout type="warning" title="Kutubxonada aniq versiya">
          <p>
            Kutubxona <code>{"\"money\": \"1.2.0\""}</code> deb yozsa, uni ishlatgan har loyihada ikkinchi nusxa paydo bo'ladi yoki pip umuman o'rnatmaydi. <strong>Yechim:</strong> ilovada aniqlik lock faylda, kutubxonada esa haqiqatan sinalgan{" "}
            <strong>keng</strong> oraliq.
          </p>
        </Callout>
        <Callout type="warning" title="Versiyani matn sifatida solishtirish">
          <p>
            <code>{"\"1.10.0\" > \"1.9.0\""}</code> matnda <code>false</code>: "1" belgisi "9" dan kichik. Yangilanish tekshiruvi 1.10 chiqqanda jim qoladi. <strong>Yechim:</strong> sonlarga ajratib solishtirish yoki tayyor semver kutubxonasi (2-mashq).
          </p>
        </Callout>
        <Callout type="danger" title="Nomida bitta harf farq">
          <p>
            Hujjatdan emas, xotiradan yozilgan <code>npm install expresss</code>. Bunday nomlarni ataylab egallab turishadi (typosquatting), paket esa o'rnatish paytidayoq sizning nomingizdan buyruq bajarishi mumkin. <strong>Yechim:</strong> nomni rasmiy sahifadan
            ko'chiring, yangi bog'liqlikni pull request'da ikkinchi odam ko'rsin.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "package.json va package-lock.json farqi nima?", a: <p>Birinchisi niyat: qaysi paketlar va qanday oraliq mumkin. Ikkinchisi natija: butun daraxtning aniq versiyalari, manzili va hash'i. Lock bo'lsa, build ertaga ham bir xil chiqadi. Ikkalasi ham git'da turadi.</p> },
            { q: "npm install va npm ci farqi?", a: <p><code>install</code> oraliqlarni yechadi va lock faylni o'zgartirishi mumkin. <code>ci</code> faqat lock fayldan o'rnatadi, <code>node_modules</code> ni noldan yaratadi va ikki fayl mos kelmasa, xato bilan to'xtaydi. CI va Docker uchun <code>ci</code>.</p> },
            { q: "Diamond dependency nima? npm, pip va Go uni qanday hal qiladi?", a: <p>Ikki bog'liqlik uchinchisining turli versiyasini so'rashi. npm ikki nusxa o'rnatadi, bu ishlaydi, lekin turlar va global holat bo'linadi. pip bitta umumiy versiya qidiradi, topmasa xato beradi. Go bitta major ichida eng katta minimumni oladi, turli major'lar esa turli yo'lga ega.</p> },
            { q: "Go'da nega alohida lock fayl yo'q?", a: <p>MVS so'ralgan minimumlardan tanlaydi, registry'dagi yangi versiyalar natijaga ta'sir qilmaydi. Shuning uchun <code>go.mod</code> fayllari yetarli. <code>go.sum</code> tanlash uchun emas, yuklangan narsa o'zgarmaganini tekshirish uchun.</p> },
            { q: "Yetkazib berish zanjiri hujumidan qanday himoyalanasiz?", a: <p>Lock fayl va <code>npm ci</code>, yangi versiyani bir necha kun kutish, o'rnatish skriptlarini o'chirish, ichki paketlarga scope yoki aniq index, ichki proksi, zaiflik skaneri. Eng asosiysi — bog'liqliklarni kamaytirish va yangilarini ko'rib chiqish. CI'dagi maxfiy kalitlar ham o'rnatish bosqichida ochiq turmasin.</p> },
            { q: "^0.2.3 va ^1.2.3 bir xil ishlaydimi?", a: <p>Yo'q. <code>^</code> chapdagi birinchi noldan farqli raqamni qotiradi. <code>^1.2.3</code> 2.0.0 gacha, <code>^0.2.3</code> esa faqat 0.3.0 gacha. 0.x davrida har minor buzishi mumkin deb qaraladi.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "~1.2.0 qaysi versiyani qabul qilmaydi?", options: ["1.2.9", "1.3.0", "1.2.0"], answer: 1, explain: "~ faqat patch'ga ruxsat beradi. ^1.2.0 bo'lsa, 1.3.0 ham o'tardi." },
            { q: "Dockerfile'da npm install bor, lock fayl image'ga ko'chirilmagan. Eski commit'ni qayta yig'dik. Nima bo'ladi?", options: ["Aynan eski holat qaytadi", "Bugungi eng yangi mos versiyalar o'rnatiladi", "Xato chiqadi"], answer: 1, explain: "Oraliqlar bugungi registry bo'yicha yechiladi. Eski image'ni qaytarish ishonchliroq." },
            { q: "pay money v1.4.0 ni, sms v1.2.0 ni so'raydi, omborda 1.5.1 bor. Go nimani tanlaydi?", options: ["v1.2.0", "v1.4.0", "v1.5.1"], answer: 1, explain: "Minimumlarning eng kattasi. 1.5.1 ni hech kim so'ramagan." },
            { q: "Hash tekshiruvi nimadan himoya qilmaydi?", options: ["Yo'lda buzilgan arxivdan", "Ombordagi eski versiya almashtirilishidan", "Muallif nomidan chiqarilgan yangi zararli versiyadan"], answer: 2, explain: "Yangi versiyaning hash'i ham to'g'ri bo'ladi. Bu yerda kutish, ko'rib chiqish va skaner yordam beradi." },
            { q: "npm ls money ikki xil versiyani ko'rsatdi. Bu doim xatomi?", options: ["Ha, darrov tuzatish kerak", "Yo'q, lekin ular obyekt almashsa yoki global holati bo'lsa, xato beradi", "Yo'q, hech qachon ahamiyati yo'q"], answer: 1, explain: "debug kabi yordamchi paketda zarari yo'q. React, ORM yoki umumiy turlarda esa jiddiy xato." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. O'z loyihangizni tekshiring"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="bash" title="Node va Go" code={`npm ls --depth=0            # o'zimiz yozganlar
npm ls --all --parseable | wc -l   # jami
npm explain money           # kim olib kelgan
npm outdated                # nima eskirgan

go list -m all              # jami modullar
go mod why -m shop.example/money
go mod tidy                 # ishlatilmaganini olib tashlaydi`} />
              <CodeBlock lang="text" title="npm explain money (bizning misolda, qisqartirilgan)" code={`money@1.5.1
node_modules/sms/node_modules/money
  money@"^1.2.0" from sms@1.0.0
  node_modules/sms
    sms@"1.0.0" from the root project`} />
              <p>
                Pastdan yuqoriga o'qing: loyiha <code>sms</code> ni so'ragan, u esa <code>money ^1.2.0</code> ni. Javobi topilmagan paket bo'lsa, u ishlatilmayotgan bo'lishi mumkin: olib tashlab, testlarni ishga tushiring.
              </p>
            </>
          }
        >
          <p>
            Istalgan loyihangizni oling va javob toping: nechta bog'liqlik yozgansiz, jami nechtasi o'rnatilgan, qaysi paket ikki nusxada, siz tanimagan bitta paketni aynan kim olib kelgan?
          </p>
        </Exercise>
        <Exercise
          title="2. ^ va ~ ni o'zingiz yozing"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="semver/semver.go" highlight={[21, 37, 39]} code={`// Package semver — versiyalarni solishtirish va oraliqqa tekshirish.
package semver

import (
	"fmt"
	"slices"
	"strings"
)

type Version [3]int // major, minor, patch

func Parse(s string) (Version, error) {
	var v Version
	if _, err := fmt.Sscanf(strings.TrimPrefix(s, "v"), "%d.%d.%d", &v[0], &v[1], &v[2]); err != nil {
		return v, fmt.Errorf("semver: %q: %w", s, err)
	}
	return v, nil
}

// Compare sonlarni solishtiradi, matnlarni emas: 1.10.0 > 1.9.0.
func (v Version) Compare(w Version) int { return slices.Compare(v[:], w[:]) }

func (v Version) String() string { return fmt.Sprintf("%d.%d.%d", v[0], v[1], v[2]) }

// Match: "^1.2.0", "~1.2.0" yoki aniq "1.2.0".
func Match(rng string, v Version) (bool, error) {
	low, err := Parse(strings.TrimLeft(rng, "^~"))
	if err != nil {
		return false, err
	}
	high := low
	switch {
	case strings.HasPrefix(rng, "~"):
		high = Version{low[0], low[1] + 1, 0}
	case !strings.HasPrefix(rng, "^"):
		return v == low, nil
	case low[0] > 0:
		high = Version{low[0] + 1, 0, 0}
	case low[1] > 0: // 0.x da minor ham buzishi mumkin
		high = Version{0, low[1] + 1, 0}
	default:
		high = Version{0, 0, low[2] + 1}
	}
	return v.Compare(low) >= 0 && v.Compare(high) < 0, nil
}`} />
              <CodeBlock lang="go" title="semver/semver_test.go" highlight={[10, 17]} code={`package semver

import "testing"

func TestMatch(t *testing.T) {
	for _, tc := range []struct {
		rng, v string
		want   bool
	}{
		{"^1.2.0", "1.10.0", true},
		{"^1.2.0", "2.0.0", false},
		{"^1.2.0", "1.1.9", false},
		{"~1.2.0", "1.2.9", true},
		{"~1.2.0", "1.3.0", false},
		{"1.2.0", "1.2.1", false},
		{"^0.2.3", "0.2.9", true},
		{"^0.2.3", "0.3.0", false},
		{"^0.0.3", "0.0.4", false},
	} {
		v, err := Parse(tc.v)
		if err != nil {
			t.Fatal(err)
		}
		if got, _ := Match(tc.rng, v); got != tc.want {
			t.Errorf("%s ichida %s: %v", tc.rng, tc.v, got)
		}
	}
}`} output={`--- PASS: TestMatch`} />
              <p>
                Uchta sonni massivga joylasak, <code>slices.Compare</code> qolganini qiladi. npm'ning o'z <code>semver</code> kutubxonasi bilan 6912 juftlikda solishtirdik, farq chiqmadi. Yozilmagan qismi — <code>1.3.0-beta.1</code> kabi sinov
                versiyalari: ularning qoidasi alohida, haqiqiy loyihada tayyor kutubxona oling.
              </p>
            </>
          }
        >
          <p>
            <code>Match("^1.2.0", v)</code> yozing: <code>^</code>, <code>~</code> va aniq versiyani tushunsin. <code>1.10.0</code> ning <code>1.9.0</code> dan katta ekanini va <code>^0.2.3</code> ning alohida qoidasini unutmang.
          </p>
        </Exercise>
        <Exercise
          title="3. O'z registry'ngiz"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="js" title="registry.mjs" highlight={[12, 19, 25, 29]} code={`// Kichik npm registry: packages/<nom>/<versiya>/ papkalarini tarqatadi.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";

const root = process.argv[2] ?? "packages";
const base = "http://localhost:4873";
const files = new Map(); // yo'l -> javob

// Vaqt va egasi qotirilgan: bir xil fayllardan doim bir xil arxiv chiqadi
const PACK = \`tar -C "$0" --sort=name --mtime=@0 --owner=0 --group=0 --transform 's,^[.],package,' -c . | gzip -n\`;

for (const name of readdirSync(root)) {
  const versions = {};
  for (const v of readdirSync(\`\${root}/\${name}\`)) {
    const dir = \`\${root}/\${name}/\${v}\`;
    const tgz = execFileSync("sh", ["-c", PACK, dir]);
    const integrity = "sha512-" + createHash("sha512").update(tgz).digest("base64");
    const manifest = JSON.parse(readFileSync(\`\${dir}/package.json\`, "utf8"));
    versions[v] = { ...manifest, dist: { tarball: \`\${base}/\${name}-\${v}.tgz\`, integrity } };
    files.set(\`/\${name}-\${v}.tgz\`, tgz);
  }
  const latest = Object.keys(versions).at(-1);
  files.set(\`/\${name}\`, JSON.stringify({ name, "dist-tags": { latest }, versions }));
}

createServer((req, res) => {
  const body = files.get(req.url);
  res.writeHead(body ? 200 : 404).end(body ?? "{}");
}).listen(4873, "localhost", () => console.log(files.size, "ta fayl tayyor"));`} />
              <CodeBlock lang="bash" title="sinash" code={`node registry.mjs packages &
npm install pay@1.3.0 --registry http://localhost:4873`} />
              <p>
                Registry sehrli narsa emas: nomga JSON, manzilga arxiv. Bu darsdagi hamma npm tajribalari shu server bilan o'tkazildi. Birinchi yozganimizda xato bor edi: arxivlar faqat JSON so'ralganda tayyorlanardi, <code>npm ci</code> esa JSON'ni{" "}
                <strong>so'ramaydi</strong>, manzilni lock fayldan oladi, natijada 404. Shundan ham ko'rinadi: <code>ci</code> hech narsa tanlamaydi.
              </p>
              <p>
                Endi <code>packages/money/2.1.0/index.js</code> ga bitta harf qo'shib, serverni qayta ishga tushiring va <code>npm ci --fetch-retries=0</code> qiling. Haqiqiy ishda esa tayyorini oling: Verdaccio, Nexus, GitHub Packages.
              </p>
            </>
          }
        >
          <p>
            Papkadagi paketlarni tarqatadigan eng kichik npm registry yozing. Kerakli narsa ikkita: <code>GET /money</code> versiyalar ro'yxatini (har birida <code>dist.tarball</code> va <code>dist.integrity</code>), <code>GET /money-1.2.0.tgz</code> arxivni
            qaytarsin. Keyin arxivni "buzib", npm'ning javobini ko'ring.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Manifest — niyat, lock fayl — natija. Ikkalasi ham git'da.",
            "CI va Docker'da npm ci, uv sync --locked: tanlamaydi, takrorlaydi.",
            "^ minor'gacha, ~ patch'gacha ruxsat beradi. 0.x da ^ ham tor.",
            "Ziddiyatda npm ikki nusxa qo'yadi, pip to'xtaydi, Go eng katta minimumni oladi.",
            "Hash \"o'sha fayl\" ekanini isbotlaydi, \"yaxshi fayl\" ekanini emas.",
            "Ichki paket nomi ommaviy ombordan qidirilmasin: scope, aniq index, GOPRIVATE.",
            "Har yangi bog'liqlik — begona kod va u olib kelgan yana o'nlab paket.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-19">2.19 Serializatsiya va deserializatsiya</Link>.</p>
      </Section>
    </>
  );
}
