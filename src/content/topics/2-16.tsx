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
import { Vm } from "@/components/viz/2-16-vm";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.16",
  summary: "Yozgan matningiz protsessor buyrug'iga qanday aylanadi: leksema, daraxt, bytecode, mashina kodi. Uch yo'lning farqi, o'lchovlari va o'zimiz yozgan kichik formula tili.",
  level: "o'rta",
  minutes: 55,
  prerequisites: ["2-14"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Protsessor Go'ni ham, Python'ni ham tushunmaydi. U faqat o'z buyruqlarini biladi: "ikki sonni ko'paytir", "natijani shu joyga yoz". Demak har qanday kod qachondir va kimdir
          tomonidan shu buyruqlarga aylantirilishi kerak. Tillar orasidagi ko'p farq bitta savoldan chiqadi: <strong>qachon va kim</strong>?
        </p>
        <p>Buni bilmasangiz, quyidagilar jumboq bo'lib qoladi:</p>
        <ul>
          <li>Dastur noutbukda ishlaydi, serverda <code>exec format error</code> beradi.</li>
          <li>Fayl joyida turibdi, konteyner esa <code>no such file or directory</code> deydi.</li>
          <li>Python'da imlo xatosi servis ishga tushgandan ikki soat keyin chiqadi, Go'da esa yig'ishda.</li>
          <li>Bitta noto'g'ri turdagi qiymat keldi va Node'dagi hisob qayta ishga tushirilguncha sekin bo'lib qoldi.</li>
        </ul>
        <p>Darsda shularning hammasini ko'ramiz va o'zimiz ham kichik til yozamiz: admin kiritadigan yetkazish narxi formulasi.</p>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: chet tilidagi retsept">
        <Callout type="analogy">
          <p>Oshxonaga yapon tilidagi retsept keldi, oshpaz yaponcha bilmaydi. Uch yo'l bor:</p>
          <ul>
            <li><strong>Oldindan tarjima.</strong> Tarjimon butun retseptni o'zbekchaga o'girib beradi. Bir kun kutasiz, keyin oshpaz tez ishlaydi. Retsept o'zgarsa, yana tarjima kerak.</li>
            <li><strong>Yonida turgan tarjimon.</strong> Har qatorni o'qib, og'zaki aytib turadi. Darrov boshlaysiz, lekin yuzinchi osh ham birinchisidek sekin: har safar qayta tarjima.</li>
            <li><strong>Aqlli tarjimon.</strong> Og'zaki boshlaydi, ko'p takrorlangan joyni esa daftarga yozib beradi. "Guruch doim 1 kg" deb qisqartirib ham qo'yadi. Bir kuni 2 kg kelsa, o'sha sahifani yirtib, qaytadan boshlaydi.</li>
          </ul>
          <p>
            Birinchisi — <strong>kompilyatsiya</strong> (AOT, ahead of time), ikkinchisi — <strong>interpretatsiya</strong>, uchinchisi — <strong>JIT</strong> (just in time). Yirtilgan
            sahifa — deoptimizatsiya.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Boshlanishi hammada bir xil</h3>
        <ol>
          <li><strong>Leksemalar.</strong> Matn bo'laklarga ajraladi: <code>25000</code>, <code>+</code>, <code>km</code>, <code>*</code>, <code>3000</code>.</li>
          <li><strong>Daraxt</strong> (AST, abstract syntax tree). Bo'laklardan tuzilma chiqadi: avval ko'paytirish, keyin qo'shish. Qavslar shu yerda yo'qoladi, ularning ma'nosi daraxt shakliga o'tadi. Sintaksis xatosi ham shu yerda topiladi.</li>
          <li><strong>Tekshiruv.</strong> Bunday nom bormi, turlar mosmi? Go va Java ko'p narsani shu yerda ushlaydi, Python deyarli hech narsani.</li>
          <li><strong>Pastroq til.</strong> Daraxt oddiy buyruqlar ro'yxatiga yoyiladi. Shu yerdan yo'llar ajraladi.</li>
        </ol>
        <h3>2. Uch yo'l</h3>
        <ul>
          <li><strong>AOT kompilyatsiya.</strong> Ro'yxat protsessor buyruqlariga aylantirilib, faylga yoziladi. Serverga faqat shu fayl boradi. C, Go, Rust.</li>
          <li>
            <strong>Interpretatsiya.</strong> Ro'yxat (<strong>bytecode</strong>) mashina kodiga aylanmaydi. Uni maxsus dastur, <strong>virtual mashina</strong>, birma-bir o'qib bajaradi. Python.
          </li>
          <li><strong>JIT.</strong> Interpretatsiyadan boshlanadi, tez-tez ishlaydigan funksiyalar dastur ishlab turganda mashina kodiga yig'iladi. Java, C#, JavaScript.</li>
        </ul>
        <p>
          Yana bir so'z: <strong>transpilyatsiya</strong> — bir tildagi matndan boshqa tildagi matn yasash. TypeScript'dan JavaScript chiqishi shunday.
        </p>
        <h3>3. "Interpretatsiya qilinadigan til" degani noaniq</h3>
        <p>
          Bu tilning emas, uni bajaradigan <strong>dasturning</strong> xossasi. Python'ni odatdagi CPython interpretatsiya qiladi, PyPy esa JIT ishlatadi. Java odatda JIT bilan ishlaydi,
          lekin undan <Link href="/learn/1-10">oldindan yig'ilgan fayl</Link> ham olsa bo'ladi. CPython ham avval kompilyatsiya qiladi: <code>__pycache__</code> dagi{" "}
          <code>.pyc</code> fayllar — tayyor bytecode.
        </p>
        <h3>4. Optimizator nima qiladi?</h3>
        <ul>
          <li><strong>Constant folding:</strong> <code>24 * 60 * 60</code> o'rniga darrov <code>86400</code> yoziladi.</li>
          <li><strong>Inlining:</strong> kichik funksiya chaqirilmaydi, tanasi chaqirgan joyga qo'yiladi (<Link href="/learn/2-1">2.1</Link>). Shundan keyin boshqa qisqartirishlar ham ochiladi.</li>
          <li><strong>Keraksiz kodni o'chirish:</strong> natijasi ishlatilmagan hisob yo'q qilinadi.</li>
        </ul>
        <p>
          Go'da <code>delivery(8)</code> deb yozsak, tayyor faylda na chaqiruv, na ko'paytirish qoladi. Bitta buyruq bor: <code>MOVL $0xbf68, AX</code>, ya'ni 49 000. Kompilyator javobni o'zi
          hisoblab qo'ygan.
        </p>
      </Section>

      <Section id="vizual" title="Matndan natijagacha">
        <p>
          Formulani va masofani tanlang, keyin qadamlab bosing. Daraxtdagi yongan tugun bilan bytecode'dagi yongan qatorga qarang: ular bir narsa. Bytecode — daraxtning "avval chap, keyin
          o'ng, oxirida o'zi" tartibida yozilgan ko'rinishi.
        </p>
        <Vm />
        <p>Endi kattaroq rasm: yo'llar qayerda ajraladi va JIT qayerda ulanadi.</p>
        <FlowDiagram
          title="Uch yo'l, bitta boshlanish"
          height={300}
          interval={2600}
          nodes={[
            { id: "s", label: "Manba", icon: "📝", x: 12, y: 24 },
            { id: "a", label: "Daraxt", icon: "🌳", x: 48, y: 24 },
            { id: "b", label: "Bytecode", icon: "📜", x: 86, y: 24 },
            { id: "m", label: "Mashina kodi", icon: "⚙️", x: 48, y: 80 },
            { id: "v", label: "VM", icon: "🔁", x: 86, y: 80 },
          ]}
          steps={[
            { from: "s", to: "a", label: "tahlil", note: "Leksemalar, keyin daraxt. Sintaksis xatosi shu yerda chiqadi. Bu qism hamma tilda bor." },
            { from: "a", to: "m", label: "AOT", note: "Go, Rust, C: daraxt oraliq shakllar orqali mashina kodiga o'tadi. Sizning noutbukingizda yoki CI'da, serverda emas." },
            { from: "a", to: "b", label: "yig'ish", note: "Python, Java, JavaScript: ixcham buyruqlar ro'yxati. Protsessor turiga bog'liq emas." },
            { from: "b", to: "v", label: "bajarish", note: "Virtual mashina buyruqni o'qiydi, turini aniqlaydi, bajaradi, keyingisiga o'tadi." },
            { from: "v", to: "m", label: "JIT", note: "Qaynoq funksiya topildi. Endi kompilyator kuzatilgan turlarga moslab mashina kodi yozadi." },
            { from: "m", to: "v", label: "deopt", kind: "error", note: "Taxmin buzildi, masalan son o'rniga matn keldi. Tayyor kod tashlanadi va bajarish VM'ga qaytadi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bitta funksiya, to'rt xil natija</h3>
        <p>
          Bitta formula: <code>25000 + km * 3000</code>. Har tilda uni nimaga aylantirishini ko'rsatadigan vosita bor (chiqishlar qisqartirilgan):
        </p>
        <CodeTabs
          tabs={[
            { label: "Python", content: <CodeBlock lang="python" title="delivery.py" highlight={[6]} code={`import dis

def delivery(km):
    return 25_000 + km * 3_000

for i in dis.get_instructions(delivery):
    print(i.opname, i.argrepr)`} output={`RESUME
LOAD_CONST 25000
LOAD_FAST_BORROW km
LOAD_CONST 3000
BINARY_OP *
BINARY_OP +
RETURN_VALUE`} /> },
            { label: "Java", content: <CodeBlock lang="text" title="javac Delivery.java && javap -c Delivery" code={`static int delivery(int);
   0: sipush        25000
   3: iload_0
   4: sipush        3000
   7: imul
   8: iadd
   9: ireturn`} /> },
            { label: "Node", content: <CodeBlock lang="text" title="node --print-bytecode --print-bytecode-filter=delivery delivery.js" code={`LdaSmi.Wide [25000]
Star0
Ldar a0
MulSmi.Wide [3000], [1]
Add r0, [0]
Return`} /> },
            { label: "Go", content: <CodeBlock lang="text" title="go build -gcflags=-l && go tool objdump -s main.delivery app" code={`IMULQ $0xbb8, AX, AX     // 3000 ga ko'paytir
ADDQ  $0x61a8, AX        // 25000 qo'sh
RET`} /> },
          ]}
        />
        <p>
          Python va Java deyarli bir xil: stekka qo'y, stekka qo'y, ko'paytir, qo'sh. Muhim farq bitta so'zda. Java <code>imul</code> deydi, "i" — int: tur oldindan ma'lum. Python{" "}
          <code>BINARY_OP *</code> deydi va <code>km</code> son, matn yoki ro'yxat ekanini <strong>har safar</strong> aniqlaydi. Go'da esa savolning o'zi qolmagan: ikki buyruq.
        </p>

        <h3>2. O'z tilimiz: matndan natijagacha</h3>
        <p>
          Marketing yetkazish narxini tez-tez o'zgartiradi: "5 km gacha 25 000, keyin har km 3 000 so'm". Har safar deploy qilmaslik uchun formulani matn sifatida saqlaymiz. Uni bajarish uchun
          kichik til kerak:
        </p>
        <CodeTabs
          tabs={[
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[12, 14, 17, 22]} code={`package main

import (
	"fmt"
	"strings"

	"shop/formula"
)

func main() {
	src := "25000 + max(km - 5, 0) * 3000"
	fmt.Println(strings.Join(formula.Tokens(src), " | "))

	tree, _ := formula.Parse(src, "km")
	fmt.Println("daraxt:", tree.Eval(8))

	prog, _ := formula.Compile(src, "km")
	fmt.Print(prog)
	fmt.Println("VM:", prog.Run(8))

	for _, bad := range []string{"25000 + kn * 3000", "km / 0", "(km + 1", "km km"} {
		_, err := formula.Compile(bad, "km")
		fmt.Printf("%-18s %v\\n", bad, err)
	}
}`} output={`25000 | + | max | ( | km | - | 5 | , | 0 | ) | * | 3000
daraxt: 34000
 0 PUSH 25000
 1 LOAD 0
 2 PUSH 5
 3 SUB
 4 PUSH 0
 5 MAX
 6 PUSH 3000
 7 MUL
 8 ADD
VM: 34000
25000 + kn * 3000  kutilmagan "kn" (ruxsat: km)
km / 0             faqat noldan farqli songa bo'lish mumkin
(km + 1            ")" kerak edi, "" keldi
km km              ortiqcha "km"`} /> },
            { label: "parse.go", content: <CodeBlock lang="go" title="formula/parse.go" highlight={[26, 51, 63, 76, 130]} code={`// Package formula — tarif formulalari uchun kichik til: + - * / min max.
package formula

import (
	"fmt"
	"slices"
	"strconv"
	"strings"
)

// Node — daraxt tuguni: son, o'zgaruvchi yoki ikki tomonli amal.
type Node struct {
	Op   string // "num", "var", "+", "-", "*", "/", "min", "max"
	Val  int64  // son yoki o'zgaruvchi raqami
	L, R *Node
}

var prec = map[string]int{"+": 1, "-": 1, "*": 2, "/": 2}

type parser struct {
	toks, vars []string
	err        error
}

// Tokens matnni bo'laklarga ajratadi: "km*3000" -> km, *, 3000.
func Tokens(src string) []string {
	kind := func(c rune) int {
		switch {
		case c >= '0' && c <= '9':
			return 1
		case c >= 'a' && c <= 'z':
			return 2
		}
		return 0
	}
	var toks []string
	last := 0
	for _, c := range src {
		k := kind(c)
		if k != 0 && k == last {
			toks[len(toks)-1] += string(c)
		} else if c != ' ' {
			toks = append(toks, string(c))
		}
		last = k
	}
	return toks
}

// Parse matndan daraxt yasaydi. Faqat vars dagi nomlarga ruxsat bor.
func Parse(src string, vars ...string) (*Node, error) {
	if len(src) > 200 {
		return nil, fmt.Errorf("formula juda uzun: %d belgi", len(src))
	}
	p := &parser{toks: Tokens(src), vars: vars}
	n := p.expr(0)
	if t := p.peek(); t != "" {
		p.fail("ortiqcha %q", t)
	}
	return n, p.err
}

func (p *parser) expr(least int) *Node {
	left := p.atom()
	for prec[p.peek()] > least {
		op := p.next()
		right := p.expr(prec[op])
		if op == "/" && (right.Op != "num" || right.Val == 0) {
			p.fail("faqat noldan farqli songa bo'lish mumkin")
		}
		left = &Node{Op: op, L: left, R: right}
	}
	return left
}

func (p *parser) atom() *Node {
	t := p.next()
	if t == "(" {
		n := p.expr(0)
		p.want(")")
		return n
	}
	if t == "min" || t == "max" {
		p.want("(")
		l := p.expr(0)
		p.want(",")
		r := p.expr(0)
		p.want(")")
		return &Node{Op: t, L: l, R: r}
	}
	if i := slices.Index(p.vars, t); i >= 0 {
		return &Node{Op: "var", Val: int64(i)}
	}
	v, err := strconv.ParseInt(t, 10, 64)
	if err != nil {
		p.fail("kutilmagan %q (ruxsat: %s)", t, strings.Join(p.vars, ", "))
	}
	return &Node{Op: "num", Val: v}
}

func (p *parser) peek() string {
	if len(p.toks) == 0 {
		return ""
	}
	return p.toks[0]
}

func (p *parser) next() string {
	t := p.peek()
	if t != "" {
		p.toks = p.toks[1:]
	}
	return t
}

func (p *parser) want(t string) {
	if got := p.next(); got != t {
		p.fail("%q kerak edi, %q keldi", t, got)
	}
}

// fail faqat birinchi xatoni saqlaydi: keyingilari shuning oqibati.
func (p *parser) fail(format string, args ...any) {
	if p.err == nil {
		p.err = fmt.Errorf(format, args...)
	}
}

// Eval daraxtni yurib hisoblaydi: eng sodda interpretator.
func (n *Node) Eval(vars ...int64) int64 {
	switch n.Op {
	case "num":
		return n.Val
	case "var":
		return vars[n.Val]
	}
	l, r := n.L.Eval(vars...), n.R.Eval(vars...)
	switch n.Op {
	case "+":
		return l + r
	case "-":
		return l - r
	case "*":
		return l * r
	case "/":
		return l / r
	case "min":
		return min(l, r)
	default:
		return max(l, r)
	}
}`} /> },
            { label: "vm.go", content: <CodeBlock lang="go" title="formula/vm.go" highlight={[27, 45, 54]} code={`package formula

import (
	"fmt"
	"strings"
)

type Op byte

const (
	Push Op = iota // sonni stekka qo'y
	Load           // o'zgaruvchini stekka qo'y
	Add
	Sub
	Mul
	Div
	Min
	Max
)

type Instr struct {
	Op  Op
	Arg int64
}

// Program — tayyor bytecode. O'zgarmaydi, goroutine'lar bo'lishib ishlatadi.
type Program struct {
	code  []Instr
	nvars int
}

var opcode = map[string]Op{"num": Push, "var": Load, "+": Add, "-": Sub, "*": Mul, "/": Div, "min": Min, "max": Max}

func Compile(src string, vars ...string) (*Program, error) {
	n, err := Parse(src, vars...)
	if err != nil {
		return nil, err
	}
	p := &Program{nvars: len(vars)}
	p.emit(n)
	return p, nil
}

// emit: avval chap tomon, keyin o'ng tomon, oxirida amalning o'zi.
func (p *Program) emit(n *Node) {
	if n.L != nil {
		p.emit(n.L)
		p.emit(n.R)
	}
	p.code = append(p.code, Instr{opcode[n.Op], n.Val})
}

// Run — virtual mashina: buyruqni o'qi, bajar, keyingisiga o't.
func (p *Program) Run(vars ...int64) int64 {
	if len(vars) != p.nvars {
		panic(fmt.Sprintf("formula: %d ta qiymat kerak, %d ta berildi", p.nvars, len(vars)))
	}
	var buf [16]int64
	st := buf[:0]
	for _, in := range p.code {
		switch in.Op {
		case Push:
			st = append(st, in.Arg)
			continue
		case Load:
			st = append(st, vars[in.Arg])
			continue
		}
		l, r := st[len(st)-2], st[len(st)-1]
		st = st[:len(st)-1]
		top := &st[len(st)-1]
		switch in.Op {
		case Add:
			*top = l + r
		case Sub:
			*top = l - r
		case Mul:
			*top = l * r
		case Div:
			*top = l / r
		case Min:
			*top = min(l, r)
		case Max:
			*top = max(l, r)
		}
	}
	return st[0]
}

func (p *Program) String() string {
	names := [...]string{"PUSH", "LOAD", "ADD", "SUB", "MUL", "DIV", "MIN", "MAX"}
	var b strings.Builder
	for i, in := range p.code {
		if in.Op <= Load {
			fmt.Fprintf(&b, "%2d %s %d\\n", i, names[in.Op], in.Arg)
		} else {
			fmt.Fprintf(&b, "%2d %s\\n", i, names[in.Op])
		}
	}
	return b.String()
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="formula/formula_test.go" highlight={[10, 21]} code={`package formula

import (
	"math/rand/v2"
	"strconv"
	"testing"
)

// Uch usul bir xil javob berishi shart: tasodifiy formulalarda solishtiramiz.
func TestSameAnswer(t *testing.T) {
	for range 2000 {
		src := random(3)
		n, err := Parse(src, "km")
		if err != nil {
			t.Fatal(src, err)
		}
		p, _ := Compile(src, "km")
		f := n.Func()
		for _, km := range []int64{0, 3, 8, 500} {
			want := n.Eval(km)
			if p.Run(km) != want || f([]int64{km}) != want {
				t.Fatalf("%s, km=%d: %d %d %d", src, km, want, p.Run(km), f([]int64{km}))
			}
		}
	}
}

func random(depth int) string {
	if depth == 0 {
		return []string{"km", strconv.Itoa(rand.IntN(5000))}[rand.IntN(2)]
	}
	l, r := random(depth-1), random(depth-1)
	switch op := []string{"+", "-", "*", "/", "min", "max"}[rand.IntN(6)]; op {
	case "min", "max":
		return op + "(" + l + ", " + r + ")"
	case "/":
		return "(" + l + ") / " + strconv.Itoa(1+rand.IntN(100))
	default:
		return "(" + l + ") " + op + " (" + r + ")"
	}
}`} /> },
          ]}
        />
        <p>Uch joyga e'tibor bering:</p>
        <ul>
          <li>
            <strong>Amallar tartibi</strong> <code>expr</code> ichidagi bitta shartda: keyingi amal kuchliroq bo'lsa, u o'ng tomonga oladi. <code>*</code> ning kuchi 2, <code>+</code> niki 1.
          </li>
          <li>
            <strong>Xatolar yig'ish paytida.</strong> <code>kn</code> degan o'zgaruvchi yo'qligi birinchi buyurtmada emas, admin "Saqlash"ni bosganda ma'lum bo'ladi.
          </li>
          <li>
            <strong>Xavfli narsa tilda yo'q.</strong> Sikl, fayl, tarmoq yozib bo'lmaydi. Bo'luvchi faqat noldan farqli son. Shuning uchun <code>Run</code> xato qaytarmaydi: xato bo'ladigan joy qolmagan.
          </li>
        </ul>

        <h3>3. Real loyiha: servis ishlab turganda almashadigan tarif</h3>
        <CodeTabs
          tabs={[
            { label: "tariff.go", content: <CodeBlock lang="go" title="tariff/tariff.go" highlight={[14, 17, 27, 36, 40]} code={`// Package tariff — servis ishlab turganda almashadigan yetkazish formulasi.
package tariff

import (
	"fmt"
	"sync/atomic"

	"shop/formula"
)

const maxPrice = 5_000_000 // so'm

// Chegaradagi buyurtmalar: yangi formula avval shularda sinaladi.
var samples = [][2]int64{{0, 0}, {5, 1}, {50, 10}, {500, 10}}

type Tariff struct {
	prog atomic.Pointer[formula.Program]
}

func New(src string) (*Tariff, error) {
	t := &Tariff{}
	return t, t.Set(src)
}

// Set formulani yig'adi va sinaydi. Xato bo'lsa, eskisi ishlayveradi.
func (t *Tariff) Set(src string) error {
	p, err := formula.Compile(src, "km", "kg")
	if err != nil {
		return err
	}
	for _, s := range samples {
		if v := p.Run(s[0], s[1]); v < 0 || v > maxPrice {
			return fmt.Errorf("%d km, %d kg uchun narx %d so'm chiqdi", s[0], s[1], v)
		}
	}
	t.prog.Store(p)
	return nil
}

func (t *Tariff) Price(km, kg int64) int64 { return t.prog.Load().Run(km, kg) }`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="tariff/tariff_test.go" highlight={[15, 31]} code={`package tariff

import (
	"sync"
	"testing"
)

const courier = "25000 + max(km - 5, 0) * 3000"

func TestBadFormulaKeepsOld(t *testing.T) {
	tr, err := New(courier)
	if err != nil {
		t.Fatal(err)
	}
	for _, bad := range []string{"", "25000 +", "narx * 2", "km - 100", "km * 999999"} {
		if tr.Set(bad) == nil {
			t.Errorf("%q qabul qilindi", bad)
		}
	}
	if got := tr.Price(8, 1); got != 34000 {
		t.Errorf("narx %d", got)
	}
}

func TestSwapWhileServing(t *testing.T) {
	tr, _ := New(courier)
	var wg sync.WaitGroup
	for range 8 {
		wg.Go(func() {
			for range 10_000 {
				if p := tr.Price(8, 1); p != 34000 && p != 17000 {
					t.Errorf("aralash natija: %d", p)
				}
			}
		})
	}
	for range 100 {
		tr.Set("15000 + kg * 2000")
		tr.Set(courier)
	}
	wg.Wait()
}`} output={`--- PASS: TestBadFormulaKeepsOld
--- PASS: TestSwapWhileServing`} /> },
            { label: "main.go", content: <CodeBlock lang="go" title="main.go" highlight={[16, 25, 30]} code={`package main

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"strconv"

	"shop/tariff"
)

func main() {
	t, err := tariff.New("25000 + max(km - 5, 0) * 3000") // real hayotda bazadan
	if err != nil {
		log.Fatal(err) // noto'g'ri formula bilan start qilmaymiz
	}
	http.HandleFunc("GET /delivery", func(w http.ResponseWriter, r *http.Request) {
		km, err1 := strconv.ParseInt(r.FormValue("km"), 10, 64)
		kg, err2 := strconv.ParseInt(r.FormValue("kg"), 10, 64)
		if err1 != nil || err2 != nil || km < 0 || km > 500 || kg < 0 || kg > 10 {
			http.Error(w, "km 0-500, kg 0-10 bo'lsin", http.StatusBadRequest)
			return
		}
		fmt.Fprintln(w, t.Price(km, kg))
	})
	http.HandleFunc("PUT /admin/tariff", func(w http.ResponseWriter, r *http.Request) {
		src, _ := io.ReadAll(io.LimitReader(r.Body, 1000))
		if err := t.Set(string(src)); err != nil {
			http.Error(w, err.Error(), http.StatusUnprocessableEntity)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	})
	log.Fatal(http.ListenAndServe("localhost:9090", nil))
}`} /> },
          ]}
        />
        <CodeBlock lang="text" title="curl (admin yo'lida autentifikatsiya qisqalik uchun yozilmagan)" code={`GET /delivery?km=8&kg=2                      200  34000
PUT /admin/tariff  25000 + mx(km - 5, 0)     422  kutilmagan "mx" (ruxsat: km, kg)
PUT /admin/tariff  km * 3000 - 25000         422  0 km, 0 kg uchun narx -25000 so'm chiqdi
PUT /admin/tariff  15000 + kg * 2000         204
GET /delivery?km=8&kg=2                      200  19000`} />
        <p>
          Formula <strong>bir marta</strong> yig'iladi va minglab marta bajariladi. Uchinchi qatordagi formula sintaksis bo'yicha to'g'ri edi, uni namuna buyurtmalar ushladi. Yangi{" "}
          <code>Program</code> tayyor bo'lgach, ko'rsatkich bir amalda almashadi: ishlab turgan so'rovlar yo eskisini, yo yangisini ko'radi, aralashini emas.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Bitta kod, V8 ning to'rt bosqichi</h3>
        <p>
          V8 (Node va Chrome dvigateli) funksiyani to'rt bosqichda tezlashtiradi: Ignition — interpretator, qolgan uchtasi — borgan sari sekinroq yig'ib, tezroq kod beradigan kompilyatorlar. Yuqori
          bosqichlarni o'chirib, bir xil siklni o'lchadik:
        </p>
        <BarChart
          title="Bitta delivery(km) chaqiruvi"
          source="O'z o'lchovimiz: Node 24.14 (V8 13.6), 10 mln takror, 3 marta medianasi, i5-12400. Bosqichlar --no-turbofan, --no-maglev, --no-sparkplug bayroqlari bilan o'chirildi."
          unit="ns"
          data={[
            { label: "Ignition (interpretator)", value: 50.3 },
            { label: "+ Sparkplug", value: 30.1 },
            { label: "+ Maglev", value: 7.1 },
            { label: "+ TurboFan (sukut)", value: 0.82 },
          ]}
        />
        <p>
          Interpretatordan oxirgi bosqichgacha <strong>60 barobar</strong>. Nega darrov oxirgisidan boshlamaydi? Yig'ishning o'zi vaqt oladi va qaysi turlar kelishini avval ko'rish kerak. Ko'p
          funksiya esa umri davomida bir necha marta chaqiriladi, xolos.
        </p>
        <h3>2. O'sha sikl boshqa tillarda</h3>
        <Compare
          head={["", "Optimizatsiyasiz", "Odatdagi", "Nima o'chirildi"]}
          rows={[
            ["C (gcc)", "2,05 ns", "0,41 ns", "-O0, keyin -O2"],
            ["Go 1.26", "2,76 ns", "0,66 ns", "-gcflags='-N -l'"],
            ["Java 17", "110 ns", "0,70 ns", "-Xint: faqat interpretator"],
            ["Node 24", "50 ns", "0,82 ns", "--jitless"],
            ["Python 3.14", "—", "64 ns", "JIT sukut bo'yicha o'chiq"],
          ]}
        />
        <p>
          Qizigan Java va Node hisob-kitobda Go'ga yaqin. Python 3.14 da ham tajribaviy JIT bor (<code>PYTHON_JIT=1</code>), lekin shu misolda u <strong>sekinroq</strong> chiqdi: 72 ns. "JIT bor" degani
          "tez" degani emas, o'lchash kerak.
        </p>
        <h3>3. Bizning formula</h3>
        <BarChart
          title="25000 + max(km - 5, 0) * 3000 ni bir marta hisoblash"
          source="O'z o'lchovimiz: Go 1.26, go test -bench, 5 marta medianasi, i5-12400."
          unit="ns"
          data={[
            { label: "Go funksiyasi", value: 0.87 },
            { label: "Closure (3-mashq)", value: 9.7 },
            { label: "Daraxt", value: 17.1 },
            { label: "Bytecode VM", value: 18.6 },
          ]}
        />
        <p>
          Kutilmagan natija: bytecode daraxtdan <strong>tez emas</strong>. Bytecode'ning o'zi sehrli emas, qisqa formulada ikkalasi ham bir xil ish qiladi: buyruq turini aniqlab, bajaradi. Uning
          foydasi boshqa joyda: faylga yozib qo'yish, buyruqlarni sanab to'xtatish va JIT'ga berish oson.
        </p>
        <p>
          Haqiqiy farq esa grafikka sig'madi. Formulani <strong>har safar matndan</strong> yig'ib hisoblasak, 2 200 ns: tayyorini bajarishdan 120 barobar qimmat.
        </p>
        <h3>4. Ishga tushish narxi</h3>
        <Compare
          head={["\"salom\" chiqaruvchi dastur", "Boshidan oxirigacha"]}
          rows={[
            ["C", "0,3 ms"],
            ["Go", "0,7 ms"],
            ["Python 3.14", "9,5 ms"],
            ["Node 24", "16,6 ms"],
            ["Java 17", "21,3 ms"],
          ]}
        />
        <p>
          21 martadan medianasi. Oddiy dasturda farq sezilmaydi. Framework qo'shilganda esa sekundlarga chiqadi: <Link href="/learn/1-10">Spring Boot 0,93 s</Link>,{" "}
          <Link href="/learn/1-16">Rails 1,1 s</Link>.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: formula har safar qayta o'qildi (namunaviy)">
          <p>
            Do'kon tarif formulalarini bazaga ko'chirdi. Savat sahifasi 50 ta mahsulot uchun 40 ta yetkazish variantini hisoblaydi: bitta so'rovda <strong>2 000 ta</strong> formula. Kod sodda edi: matnni
            ol, yig', hisobla.
          </p>
          <p>
            Test'da bitta mahsulot bilan sezilmadi. Production'da har so'rov faqat formulalarga <strong>4,4 ms</strong> protsessor vaqti sarfladi. Soniyasiga 500 so'rovda bu ikki yadrodan ko'p.
          </p>
          <ul>
            <li><strong>Topish:</strong> protsessor profilida eng tepada biznes kodi emas, <code>formula.Parse</code> va xotira ajratish turdi.</li>
            <li><strong>Yechim:</strong> formula o'zgarganda bir marta yig'iladi, xotirada tayyor <code>Program</code> turadi. 2 000 ta hisob 0,04 ms.</li>
            <li><strong>Qo'shimcha foyda:</strong> xato formula endi mijozga emas, adminga ko'rinadi.</li>
          </ul>
        </Callout>
        <p>"Bir marta yig', ko'p bajar" qoidasi backend'da hamma joyda uchraydi:</p>
        <UseCases
          items={[
            { icon: "🔎", title: "Regular expression", body: "Naqsh ham kichik dastur. Go'da regexp.MustCompile paket darajasida, handler ichida emas (2.17)." },
            { icon: "📄", title: "HTML shablon", body: "Kichik buyurtma sahifasi: har safar o'qib yig'ish 44 µs, tayyorini to'ldirish 7 µs." },
            { icon: "🗄️", title: "SQL so'rov", body: "Baza ham matnni tahlil qiladi va reja tuzadi. Prepared statement tahlilni takrorlamaydi." },
            { icon: "🧮", title: "Biznes qoidalar", body: "Chegirma, tarif, ruxsatlar. O'zingiznikini yozishdan oldin CEL kabi tayyor tillarga qarang, u Kubernetes'da ham ishlatiladi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: taxminlar ustiga qurilgan tezlik">
        <Callout type="senior" title="Bitta matn butun siklni sekinlatdi">
          <p>
            TurboFan "<code>km</code> doim son" deb kuzatadi va shunga moslab kod yozadi. Taxmin buzilsa, kod tashlanadi. Keyin qayta yig'iladi, lekin endi <strong>ehtiyotkorroq</strong>:
          </p>
        </Callout>
        <CodeBlock lang="js" title="deopt.mjs" highlight={[3, 15]} code={`function total(orders) {
  let sum = 0;
  for (const o of orders) sum += 25000 + o.km * 3000;
  return sum;
}
function time(label, orders) {
  const t = performance.now();
  for (let i = 0; i < 10_000; i++) total(orders);
  console.log(label, ((performance.now() - t) / 10).toFixed(1), "ns");
}
const good = Array.from({ length: 1000 }, (_, i) => ({ km: i % 16 }));

time("qizish:", good);
time("hamma km son:", good);
total([{ km: "8" }]); // bitta buyurtmada km matn bo'lib keldi
time("shundan keyin:", good);
time("yana:", good);`} />
        <CodeBlock lang="text" title="node deopt.mjs (3 marta, farqi 0,4 ns gacha)" code={`qizish: 1.4 ns
hamma km son: 1.0 ns
shundan keyin: 3.6 ns
yana: 3.4 ns`} />
        <p>
          Bitta buyurtma o'tib ketdi, tezlik esa jarayon qayta ishga tushguncha qaytmadi. <code>Number(o.km)</code> deb yozsak, 1,7 ns da qoldi. Lekin to'g'ri yechim boshqa: matn bu yergacha{" "}
          <strong>yetib kelmasligi</strong> kerak, uni <Link href="/learn/2-11">chegarada sxema</Link> ushlaydi. Nisbatni ham unutmang: gap 2,5 nanosekund haqida. U faqat millionlab takrorli hisobda
          muhim, oddiy handler'da emas.
        </p>
        <Callout type="senior" title="Interpretator ham moslashadi">
          <p>
            Python 3.11 dan beri kod qizigach, umumiy buyruqlar o'rniga maxsuslari qo'yiladi. Funksiyani 1000 marta chaqirib, bytecode'ga yana qaraymiz:
          </p>
        </Callout>
        <CodeBlock lang="python" title="spec.py" highlight={[8]} code={`import dis

def delivery(km):
    return 25_000 + km * 3_000

for km in range(1000):
    delivery(km)
for i in dis.get_instructions(delivery, adaptive=True):
    print(i.opname, i.argrepr)`} output={`RESUME_CHECK
LOAD_CONST_MORTAL 25000
LOAD_FAST_BORROW km
LOAD_CONST_MORTAL 3000
BINARY_OP_MULTIPLY_INT *
BINARY_OP_ADD_INT +
RETURN_VALUE`} />
        <p>
          <code>BINARY_OP</code> o'rnida <code>BINARY_OP_MULTIPLY_INT</code>. Mashina kodi yo'q, lekin "bu nima turi?" degan savol qisqardi. Shu sabab til versiyasini yangilash ba'zan kodga
          tegmasdan tezlik beradi.
        </p>
        <Callout type="senior" title="AOT ham profildan o'rganadi: PGO">
          <p>
            Go kompilyatori dastur qanday ishlatilishini ko'rmaydi. Unga aytish mumkin: production'dan protsessor profilini oling, <code>default.pgo</code> nomi bilan <code>main</code> paketi yoniga
            qo'ying va yig'ing. Interface orqali chaqiruvli siklda bu <strong>1,17 ns dan 0,84 ns</strong> ga tushirdi. Kompilyator sababini ham yozdi:
          </p>
          <p>
            <code>PGO devirtualizing interface call m.Price to (*Courier).Price</code>
          </p>
          <p>Ya'ni "bu yerda deyarli doim Courier keladi, avval shuni tekshiraman". JIT'ning fikri, faqat oldindan.</p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Uch yo'lni solishtiramiz">
        <Compare
          head={["", "AOT", "Interpretator", "JIT"]}
          rows={[
            ["Start", "Eng tez", "Tez", "Sekinroq, keyin qiziydi"],
            ["Hisob tezligi", "Yuqori, birinchi chaqiruvdan", "Past", "Yuqori, qizigandan keyin"],
            ["Xotira", "Kam", "O'rtacha", "Ko'p: profil, kompilyator, ikki xil kod"],
            ["Boshqa protsessor", "Har biriga alohida fayl", "O'sha kod ishlaydi", "O'sha kod ishlaydi"],
            ["Serverda nima kerak", "Faqat fayl", "Til muhiti", "Til muhiti"],
            ["Ishlab turganda yangi kod", "Qiyin", "Oson", "Oson"],
            ["Misol", "C, Go, Rust, Native AOT", "CPython", "JVM, .NET, V8, PyPy, YJIT"],
          ]}
        />
        <p>
          Amaliy xulosa: qisqa yashaydigan jarayonga (CLI, serverless) AOT qulay. Uzoq ishlaydigan servisda JIT tenglashadi, lekin deploy'dan keyingi birinchi daqiqalarni hisobga oling. Vaqtning ko'pi
          bazani kutishga ketsa, uchalasi ham deyarli bir xil: <Link href="/learn/1-19">1.19-darsda</Link> Go, Node va Python farqi 20 ms ichida 0,5 ms edi.
        </p>
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: tayyor tilning butun kuchi"
          goodLabel="Yaxshi: faqat ruxsat berilgan amallar"
          bad={<CodeBlock lang="python" code={`
            # formula bazadan, uni admin kiritadi
            price = eval(row.formula)

            # formula shunday bo'lsa-chi?
            # __import__('os').popen('...').read()
          `} />}
          good={<CodeBlock lang="go" code={`
            // km, kg, + - * / min max. Boshqa
            // hech narsa yozib bo'lmaydi
            p, err := formula.Compile(src, "km", "kg")
            if err != nil {
              return err
            }
          `} />}
        />
        <p>
          <code>eval</code> matnni <strong>dasturning huquqi bilan</strong> bajaradi: fayllar, muhit o'zgaruvchilari, baza paroli. Admin hisobi o'g'irlansa, server ham ketadi.
        </p>
        <DoDont
          badLabel="Yomon: har so'rovda 44 µs, 254 ajratish"
          goodLabel="Yaxshi: startda bir marta, keyin 7 µs"
          bad={<CodeBlock lang="go" code={`
            func show(w http.ResponseWriter, r *http.Request) {
              t, _ := template.ParseFiles("order.html")
              t.Execute(w, order)
            }
          `} />}
          good={<CodeBlock lang="go" code={`
            var page = template.Must(
              template.ParseFiles("order.html"))

            func show(w http.ResponseWriter, r *http.Request) {
              page.Execute(w, order)
            }
          `} />}
        />
        <p>Ikkinchi foyda: buzuq shablon servisni startda to'xtatadi, mijozning so'rovida emas.</p>
        <ul>
          <li>Kompilyatsiya qilinadigan tilda ko'p bosqichli Dockerfile yozing: yig'ish bir image'da, oxirgisiga faqat tayyor fayl.</li>
          <li>Image qaysi protsessor uchun ekanini aniq ayting: <code>docker buildx build --platform linux/amd64</code>.</li>
          <li>Interpretatsiya qilinadigan tilda CI'ga linter va tur tekshiruvini qo'shing: yig'ish bosqichi ushlaydigan xatolarni endi ular ushlaydi.</li>
          <li>JIT'li servisga deploy'dan keyin yukni asta bering.</li>
          <li>Oldin o'lchang, keyin kompilyator uchun yozing. O'qiladigan kodni optimizator o'zi ham yaxshi tushunadi.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="warning" title={"\"no such file or directory\", fayl esa joyida"}>
          <p>
            Go servisi noutbukda yig'ildi va Alpine image'ga solindi. <code>ls</code> faylni ko'rsatadi, ishga tushirsa <code>exec /x/app-cgo: no such file or directory</code>. Yo'q narsa — sizning fayl
            emas, unga kerakli <strong>dinamik yuklovchi</strong>: <code>/lib64/ld-linux-x86-64.so.2</code>. Fayl glibc bilan bog'langan, Alpine'da esa musl. <strong>Yechim:</strong>{" "}
            <code>CGO_ENABLED=0</code> bilan yig'ing yoki yig'ish va ishlatish image'lari bir xil asosda bo'lsin. Tekshirish: <code>file app</code>, "statically linked" yozuvini qidiring.
          </p>
        </Callout>
        <Callout type="warning" title="exec format error">
          <p>
            ARM protsessorli Mac'da yig'ilgan fayl yoki image x86 serverga keldi. Mashina kodi boshqa protsessorga mos emas. <strong>Yechim:</strong> Go'da{" "}
            <code>GOOS=linux GOARCH=amd64 go build</code>, bu kichik dasturda bir soniyaga ham bormaydi. Python yoki Node kodingizda bu muammo yo'q, lekin ularning C'da yozilgan paketlarida bor.
          </p>
        </Callout>
        <Callout type="danger" title="Kompilyator o'lchovni o'chirib yubordi">
          <p>Natija ishlatilmasa, hisob ham kerak emas. Bu benchmark hech narsani o'lchamayapti:</p>
        </Callout>
        <CodeBlock lang="go" title="price_test.go" highlight={[8, 15]} code={`package dead

import "testing"

func price(km int64) int64 { return 25000 + max(km-5, 0)*3000 }

func BenchmarkOld(b *testing.B) {
	for range b.N {
		price(8)
	}
}

func BenchmarkLoop(b *testing.B) {
	km := int64(8)
	for b.Loop() {
		price(km)
	}
}`} />
        <CodeBlock lang="text" title="go test -bench ." code={`BenchmarkOld-12      0.1469 ns/op
BenchmarkLoop-12     0.5067 ns/op`} />
        <p>
          0,15 ns — bo'sh siklning narxi. Bir taktdan ham kam chiqqan natijaga ishonmang. Go'da <code>b.Loop()</code> (1.24 dan) natijani "tirik" ushlaydi. JIT'li tillarda yana bir shart bor: avval qizdiring,
          keyin o'lchang.
        </p>
        <Callout type="warning" title="Interpretator sekin, demak servis ham sekin">
          <p>
            64 ns va 0,66 ns orasida 100 barobar farq bor, lekin so'rov 20 ms bazani kutsa, uni hech kim sezmaydi. <strong>Yechim:</strong> avval profil. Hisob og'ir bo'lsa, o'sha joyni tayyor kutubxonaga
            bering (NumPy ichida C), butun servisni qayta yozmang.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Kompilyator va interpretator farqi nima?", a: <p>Kompilyator dasturni boshqa shaklga o'giradi: mashina kodi yoki bytecode. Interpretator uni o'girmasdan bajaradi. Amalda ular birga ishlaydi: CPython avval bytecode'ga yig'adi, keyin uni interpretatsiya qiladi. Shuning uchun bu tilning emas, uning amalga oshirilishining xossasi.</p> },
            { q: "JIT qanday qilib AOT'dan tezroq bo'lishi mumkin?", a: <p>U dastur ishlayotganda haqiqiy turlarni, qaysi shart ko'p bajarilishini va qaysi klasslar yuklanganini ko'radi. Shu taxminlarga moslab yozadi va buzilsa, orqaga qaytadi. AOT hamma holatga yaroqli kod yozishi kerak. PGO bu farqni qisman yopadi. Narxi: qizish vaqti, xotira va notekis tezlik.</p> },
            { q: "Deoptimizatsiya nima?", a: <p>JIT kodining taxmini buzilganda bajarish interpretatorga qaytishi. Masalan, doim son kelgan joyga matn keldi. Natija to'g'ri bo'ladi, lekin funksiya qayta yig'iladi va endi umumiyroq, sekinroq kod chiqishi mumkin. Oldini olish: kiruvchi ma'lumotni chegarada bitta turga keltirish.</p> },
            { q: "Go faylini scratch image'ga solsa ishlaydi, Python kodini esa yo'q. Nega?", a: <p>Go fayli ichida mashina kodi ham, runtime ham (GC, scheduler) bor, statik bog'lansa tashqi kutubxona kerak emas. Python fayli — matn: uni bajaradigan interpretator va standart kutubxona yonida bo'lishi shart.</p> },
            { q: "AST nima va dasturchi u bilan qayerda uchrashadi?", a: <p>Kodning daraxt ko'rinishi: amallar tartibi va ichma-ichlik aniq, probel va qavslar yo'q. Linter, formatter, refactoring vositalari, TypeScript kompilyatori va ORM'larning so'rov quruvchilari shu daraxt bilan ishlaydi. Kodni regex bilan o'zgartirishdan ishonchliroq.</p> },
            { q: "Foydalanuvchi kiritgan formulani qanday bajarasiz?", a: <p>eval ishlatmayman. Kichik til: ruxsat etilgan amallar va o'zgaruvchilar ro'yxati, sikl va tashqi chaqiruvlarsiz, uzunligi cheklangan. Saqlashda yig'ib, namuna qiymatlarda sinayman, ishlashda tayyorini bajaraman. Talab kattalashsa, CEL kabi sinalgan tilni olaman.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Python faylining 1-qatorida print(\"salom\"), 6-qatorida qavs yopilmagan. Nima chiqadi?", options: ["salom, keyin SyntaxError", "Faqat SyntaxError", "Hech narsa"], answer: 1, explain: "Fayl avval to'liq tahlil qilinib, bytecode'ga yig'iladi. Xato shu bosqichda chiqadi, birinchi qator ham bajarilmaydi. Noto'g'ri nom esa (NameError) faqat o'sha qatorga yetganda bilinadi." },
            { q: "Bytecode nima?", options: ["Protsessor buyruqlari", "Virtual mashina uchun ixcham buyruqlar", "Siqilgan manba matni"], answer: 1, explain: "Uni protsessor bevosita bajara olmaydi, lekin u istalgan protsessordagi VM'da ishlaydi." },
            { q: "Deploy'dan keyingi birinchi daqiqada Java servisi sekin, keyin tezlashdi. Asosiy sabab?", options: ["Baza keshi", "Kod hali interpretatorda, JIT yig'ib ulgurmagan", "GC boshlang'ich sozlanishi"], answer: 1, explain: "Baza keshi ham ta'sir qilishi mumkin, lekin har deploy'da takrorlansa, birinchi gumon — qizish." },
            { q: "GOARCH=arm64 bilan yig'ilgan faylni x86 serverda ishga tushirdik. Nima bo'ladi?", options: ["Sekinroq ishlaydi", "exec format error", "JIT moslab oladi"], answer: 1, explain: "Mashina kodi boshqa protsessor uchun. AOT faylida moslab oladigan qism yo'q." },
            { q: "Benchmark 0,15 ns ko'rsatdi. Eng ehtimolli izoh?", options: ["Funksiya juda tez", "Kompilyator ishlatilmagan hisobni o'chirgan", "Protsessor juda yangi"], answer: 1, explain: "Bu bir taktdan ham kam. Natijani ishlating yoki b.Loop() yozing." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Kompilyator nimani hisoblab qo'ydi?"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="python" title="folding.py" highlight={[4, 7]} code={`import dis

def ttl():
    return 24 * 60 * 60

def day(hours):
    return hours * 60 * 60

for f in ttl, day:
    steps = [f"{i.opname} {i.argrepr or i.argval or ''}".strip() for i in dis.get_instructions(f)]
    print(f.__name__, steps[1:])`} output={`ttl ['LOAD_CONST 86400', 'RETURN_VALUE']
day ['LOAD_FAST_BORROW hours', 'LOAD_SMALL_INT 60', 'BINARY_OP *', 'LOAD_SMALL_INT 60', 'BINARY_OP *', 'RETURN_VALUE']`} />
              <p>
                <code>ttl</code> da faqat tayyor 86400 qoldi, demak <code>24 * 60 * 60</code> deb yozish bepul va o'qishga qulay. <code>day</code> da esa ikkita ko'paytirish turibdi. Ifoda{" "}
                <code>(hours * 60) * 60</code> deb o'qiladi va <code>hours</code> son bo'lishi shart emas: matn ham, o'z <code>*</code> amali bor obyekt ham kelishi mumkin. Kompilyator tartibni
                o'zgartirishga haqli emas.
              </p>
              <p>
                Go'da <code>h int64</code> ekani ma'lum, shuning uchun bitta buyruq chiqadi: <code>IMULQ $0xe10, AX, AX</code>, ya'ni 3600. Statik tur faqat xato ushlamaydi, optimizatorga ham yordam beradi.
              </p>
            </>
          }
        >
          <p>
            Ikki Python funksiyasi: biri <code>24 * 60 * 60</code>, ikkinchisi <code>hours * 60 * 60</code> qaytaradi. Avval taxmin qiling: har birining bytecode'ida nechta ko'paytirish bor? Keyin{" "}
            <code>dis</code> bilan tekshiring va farqni tushuntiring. Go bu yerda nima qiladi?
          </p>
        </Exercise>
        <Exercise
          title="2. O'z optimizatoringiz"
          level="o'rta"
          solution={
            <>
              <CodeBlock lang="go" title="formula/fold.go" highlight={[9]} code={`package formula

// Fold o'zgaruvchisi yo'q qismlarni oldindan hisoblaydi.
func (n *Node) Fold() *Node {
	if n.L == nil {
		return n
	}
	m := &Node{Op: n.Op, L: n.L.Fold(), R: n.R.Fold()}
	if m.L.Op == "num" && m.R.Op == "num" {
		return &Node{Op: "num", Val: m.Eval()}
	}
	return m
}`} />
              <CodeBlock lang="go" title="formula/fold_test.go" highlight={[19, 30]} code={`package formula

import "testing"

func size(n *Node) int {
	if n.L == nil {
		return 1
	}
	return size(n.L) + size(n.R) + 1
}

func TestFold(t *testing.T) {
	for _, tc := range []struct {
		src           string
		before, after int
	}{
		{"25000 + km * (2 * 1500)", 7, 5},
		{"max(0, 5 - 9) + 100 / 4", 9, 1},
		{"km * 60 * 60", 5, 5},
	} {
		n, err := Parse(tc.src, "km")
		if err != nil {
			t.Fatal(err)
		}
		f := n.Fold()
		if size(n) != tc.before || size(f) != tc.after {
			t.Errorf("%s: %d -> %d tugun", tc.src, size(n), size(f))
		}
		for km := range int64(20) {
			if n.Eval(km) != f.Eval(km) {
				t.Errorf("%s: km=%d da natija o'zgardi", tc.src, km)
			}
		}
	}
}`} output={`--- PASS: TestFold
--- PASS: TestSameAnswer`} />
              <p>
                Pastdan yuqoriga: avval bolalar soddalashadi, keyin ikkalasi ham son bo'lsa, tugunning o'zi songa aylanadi. Uchinchi holat o'zgarmadi, sababi 1-mashqdagidek: daraxtda{" "}
                <code>60 * 60</code> degan tugun yo'q. Test esa optimizatorning asosiy shartini tekshiradi: <strong>javob o'zgarmasin</strong>.
              </p>
            </>
          }
        >
          <p>
            <code>formula</code> paketiga <code>Fold()</code> qo'shing: o'zgaruvchi qatnashmagan qismlar oldindan hisoblansin. <code>25000 + km * (2 * 1500)</code> dagi 7 ta tugun 5 taga,{" "}
            <code>max(0, 5 - 9) + 100 / 4</code> dagi 9 tasi 1 taga tushishi kerak. <code>km * 60 * 60</code> nechta bo'ladi va nega?
          </p>
        </Exercise>
        <Exercise
          title="3. Closure'larga kompilyatsiya"
          level="qiyin"
          solution={
            <>
              <CodeBlock lang="go" title="formula/closure.go" highlight={[14, 17]} code={`package formula

// Func — tayyor funksiya: daraxt qayta ko'rilmaydi, tur bo'yicha tanlov ham yo'q.
type Func func(vars []int64) int64

func (n *Node) Func() Func {
	v := n.Val
	switch n.Op {
	case "num":
		return func([]int64) int64 { return v }
	case "var":
		return func(vars []int64) int64 { return vars[v] }
	}
	l, r := n.L.Func(), n.R.Func() // bir marta, yig'ish paytida
	switch n.Op {
	case "+":
		return func(vars []int64) int64 { return l(vars) + r(vars) }
	case "-":
		return func(vars []int64) int64 { return l(vars) - r(vars) }
	case "*":
		return func(vars []int64) int64 { return l(vars) * r(vars) }
	case "/":
		return func(vars []int64) int64 { return l(vars) / r(vars) }
	case "min":
		return func(vars []int64) int64 { return min(l(vars), r(vars)) }
	default:
		return func(vars []int64) int64 { return max(l(vars), r(vars)) }
	}
}`} />
              <p>
                <code>switch</code> endi har hisobda emas, <strong>yig'ishda bir marta</strong> ishlaydi. Natija — bir-birini chaqiradigan tayyor funksiyalar. 17–19 ns o'rniga <strong>9,7 ns</strong>, mashina
                kodi yozmasdan. Regex, shablon va so'rov dvigatellari yozilganda bu usul ko'p uchraydi.
              </p>
              <p>
                Narxi ham bor: natijani faylga yozib yoki ekranga chiqarib bo'lmaydi, buyruqlarni sanab to'xtatish ham qiyin. Tarif uchun 9 nanosekund farqning ahamiyati yo'q, shuning uchun loyihada{" "}
                <code>Program</code> qoldi: uni jurnalga chiqarish mumkin.
              </p>
            </>
          }
        >
          <p>
            Daraxt ham, VM ham har hisobda "bu qaysi amal?" deb so'raydi. Bu savolni bir marta berib, tayyor Go funksiyasini qaytaradigan <code>Func()</code> yozing. Uchala usul bir xil javob berishini
            tasodifiy formulalarda tekshiring va tezligini o'lchang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Hamma til bir xil boshlaydi: leksemalar, daraxt, tekshiruv. Farq keyin: qachon va kim mashina kodiga o'giradi.",
            "AOT: tez start, faqat fayl kerak, lekin har protsessorga alohida yig'iladi.",
            "Interpretator: darrov ishlaydi va hamma joyda bir xil, hisob-kitobda sekin.",
            "JIT: qaynoq kodni taxminlar bilan tezlashtiradi. Taxmin buzilsa, orqaga qaytadi.",
            "Bir marta yig', ko'p bajar: regex, shablon, formula, SQL.",
            "Foydalanuvchi matnini eval qilmang, kichik va cheklangan til bering.",
            "0,15 ns chiqargan benchmark'ga ishonmang: kompilyator ishni o'chirib tashlagan.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-17">2.17 Regular expressions</Link>.</p>
      </Section>
    </>
  );
}
