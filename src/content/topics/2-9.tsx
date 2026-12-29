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
import { Zoom } from "@/components/viz/2-9-zoom";
import type { TopicMeta } from "../types";

export const meta: TopicMeta = {
  id: "2.9",
  summary: "Abstraksiya: keraksiz tafsilotni olib tashlab, to'g'ri darajada gapirish. Chuqur va sayoz modul, bitta funksiyada bitta daraja, noto'g'ri abstraksiyaning narxi va yashirilgan xarajatlar.",
  level: "o'rta",
  minutes: 45,
  prerequisites: ["2-6", "2-8"],
};

export default function Lesson() {
  return (
    <>
      <Section id="nima-uchun" title="Nima uchun kerak?">
        <p>
          Do'konda mahsulot rasmini saqlash kerak. "Faylga yozib qo'ysam bo'ldi-da" degan ish aslida shunday: nomni tekshir, limitni kuzat, chala fayl ko'rinmasin, disk to'lsa tozala, huquqni
          to'g'ri qo'y. Rasm esa to'rt joyda yuklanadi: admin, import, mobil ilova, hamkor API'si. Hammasida shu olti qadamni eslab yurasizmi?
        </p>
        <p>
          <strong>Abstraksiya</strong> bu olti qadamni bitta gapga aylantiradi: <code>store.Put(nom, rasm)</code>. Chaqiruvchi <strong>nima</strong> kerakligini aytadi va qolganini
          unutadi. Insonning boshiga bir vaqtda ko'p narsa sig'maydi, abstraksiya shuning uchun kerak.
        </p>
        <Callout type="info">
          <p>
            <Link href="/learn/2-6">Inkapsulyatsiya</Link> "ichiga tegma" deydi, abstraksiya esa <strong>"ichini bilishing shart emas"</strong> deydi. Birinchisi himoya, ikkinchisi
            soddalashtirish.
          </p>
        </Callout>
      </Section>

      <Section id="oxshatish" title="Hayotiy o'xshatish: metro xaritasi">
        <Callout type="analogy">
          <p>
            Metro xaritasida tunnel burilishlari, chuqurlik va masofalar yo'q. Faqat bekatlar, chiziqlar va o'tish joylari. U haqiqatga nisbatan "noto'g'ri", lekin yo'lovchi uchun{" "}
            <strong>aynan kerakli narsani</strong> ko'rsatadi. Tunnel ta'mirlovchisiga esa boshqa xarita kerak.
          </p>
          <p>
            Xarita — <strong>abstraksiya</strong>, yo'lovchi — <strong>chaqiruvchi</strong>. Yaxshi xarita ko'p narsani tushirib qoldiradi, lekin muhimini yo'q: yopiq bekatni ko'rsatmagan
            xarita sizni adashtiradi. Kodda ham abstraksiyaning sifati <strong>nimani tushirib qoldirganida</strong>.
          </p>
        </Callout>
      </Section>

      <Section id="nazariya" title="Qanday ishlaydi?">
        <h3>1. Daraja — so'zlar to'plami</h3>
        <p>
          Har darajaning o'z tili bor. Handler darajasida: "so'rov, status, javob". Saqlash darajasida: "rasm, nom, limit". Disk darajasida: "fayl, huquq, bayt". Bitta funksiyada shu so'zlar
          aralashsa, o'quvchi har qatorda <strong>qavatdan qavatga sakraydi</strong>.
        </p>
        <h3>2. Chuqur va sayoz modul</h3>
        <p>
          Modulning <strong>narxi</strong> — uni ishlatish uchun bilish kerak bo'lgan narsa. <strong>Foydasi</strong> — ichida yashirilgan ish. John Ousterhout buni "chuqur modul" deb ataydi:
          eshigi tor, ichi katta.
        </p>
        <Compare
          head={["", "Chuqur", "Sayoz"]}
          rows={[
            ["Misol", "store.Put(nom, rasm)", "fileHelper.openFile(yo'l, bayroq, huquq)"],
            ["Bilish kerak", "Ikki parametr, uch xato", "os.OpenFile bilan bir xil narsa"],
            ["Yashiradi", "Olti qadam va ularning tartibi", "Hech narsa"],
            ["Natija", "Chaqiruvchi kodi qisqaradi", "Yana bitta fayl ochish kerak"],
          ]}
        />
        <h3>3. Abstraksiya qayerdan chiqadi?</h3>
        <p>
          Oldindan o'ylab topilmaydi, <strong>topiladi</strong>. Kod bir marta yoziladi, ikkinchi marta o'xshashi chiqadi, uchinchisida nima umumiy va nima farqli ekani ko'rinadi. Shuning uchun
          "uch marta qoidasi" bor: uchinchi takrorda ajrating.
        </p>
        <h3>4. O'xshash kod — bir xil fikr emas</h3>
        <p>
          Ikki parcha bugun bir xil ko'rinishi mumkin, lekin <strong>har xil sababga ko'ra</strong> o'zgaradi: SMS matni marketing xohishi bilan, buxgalter fayli qonun bilan. Ularni birlashtirish
          takrorni emas, mustaqillikni yo'qotadi.
        </p>
      </Section>

      <Section id="vizual" title="Bir ish, besh daraja">
        <p>
          Rasm saqlashni yuqoridan pastga ochib chiqing. Eng pastki qavat — dastur ishlayotganda yozib olingan haqiqiy tizim chaqiruvlari. Keyin talabni o'zgartirib, qaysi qavatlar{" "}
          <strong>tegilmay</strong> qolishiga qarang:
        </p>
        <Zoom />
        <FlowDiagram
          title="Xato ham har qavatda o'z tiliga o'giriladi"
          height={300}
          interval={2500}
          nodes={[
            { id: "c", label: "Mijoz", icon: "📱", x: 12, y: 24 },
            { id: "h", label: "Handler", icon: "🌐", x: 48, y: 24 },
            { id: "i", label: "images", icon: "🖼️", x: 86, y: 24 },
            { id: "d", label: "Disk", icon: "💽", x: 86, y: 80 },
          ]}
          steps={[
            { from: "c", to: "h", label: "GET rasm", note: "Mijoz HTTP tilida so'raydi." },
            { from: "h", to: "i", label: "Get(nom)", note: "Handler rasm tilida so'raydi, yo'l va papkani bilmaydi." },
            { from: "i", to: "d", label: "open()", note: "Modul fayl tilida so'raydi." },
            { from: "d", to: "i", label: "ENOENT", note: "Disk: bunday fayl yo'q. Bu so'z yuqoriga shu holicha chiqmasin." },
            { from: "i", to: "h", label: "ErrNotFound", note: "Modul: rasm topilmadi. S3 bo'lsa ham xuddi shu xato qaytardi." },
            { from: "h", to: "c", label: "404", note: "Handler: 404. Har qavat faqat qo'shnisining tilini biladi." },
          ]}
        />
      </Section>

      <Section id="kod" title="Kod misollari">
        <h3>1. Bitta funksiyada bitta daraja</h3>
        <CodeTabs
          tabs={[
            { label: "Aralash", content: <CodeBlock lang="go" title="main.go" highlight={[14, 18, 23, 24, 28]} code={`package main

import (
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
)

func upload(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if strings.ContainsAny(id, "/.") { // xavfsizlik
		http.Error(w, "id noto'g'ri", http.StatusBadRequest)
		return
	}
	b, err := io.ReadAll(io.LimitReader(r.Body, 11)) // baytlar
	if err != nil || len(b) > 10 {
		http.Error(w, "rasm juda katta", http.StatusRequestEntityTooLarge)
		return
	}
	path := os.TempDir() + "/lsn-" + id + ".jpg"         // papka tuzilishi
	if err := os.WriteFile(path, b, 0o644); err != nil { // fayl huquqlari
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusCreated) // HTTP
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("PUT /products/{id}/image", upload)
	for _, body := range []string{"rasm", "o'n bir belgidan ko'p"} {
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, httptest.NewRequest("PUT", "/products/kb-1/image", strings.NewReader(body)))
		fmt.Println(w.Code, strings.TrimSpace(w.Body.String()))
	}
	os.Remove(os.TempDir() + "/lsn-kb-1.jpg")
}`} output={`201 
413 rasm juda katta`} /> },
            { label: "Bir daraja", content: <CodeBlock lang="go" title="main.go" highlight={[15, 22, 26, 28]} code={`package main

import (
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"strings"

	"shop/images"
)

type imageStore interface {
	Put(name string, r io.Reader) error
}

// upload faqat HTTP tilida gapiradi: kirish, natija, status.
func upload(store imageStore) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		err := store.Put(r.PathValue("id")+".jpg", r.Body)
		switch {
		case err == nil:
			w.WriteHeader(http.StatusCreated)
		case errors.Is(err, images.ErrName):
			http.Error(w, err.Error(), http.StatusBadRequest)
		case errors.Is(err, images.ErrTooBig):
			http.Error(w, err.Error(), http.StatusRequestEntityTooLarge)
		default:
			log.Print(err) // ichki tafsilot mijozga chiqmaydi
			http.Error(w, "keyinroq urinib ko'ring", http.StatusInternalServerError)
		}
	}
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("PUT /products/{id}/image", upload(images.NewMemory(10)))
	for _, c := range [][2]string{{"kb-1", "rasm"}, {"kb-1", "o'n bir belgidan ko'p"}, {"KB_1", "rasm"}} {
		w := httptest.NewRecorder()
		mux.ServeHTTP(w, httptest.NewRequest("PUT", "/products/"+c[0]+"/image", strings.NewReader(c[1])))
		fmt.Println(w.Code, strings.TrimSpace(w.Body.String()))
	}
}`} output={`201 
413 rasm juda katta
400 rasm nomi noto'g'ri`} /> },
          ]}
        />
        <p>
          Ikkalasi ham ishlaydi. Lekin birinchisida handler papka, huquq va limit haqida biladi, ikkinchi yuklash joyi bularning hammasini <strong>qayta yozadi</strong>. Ikkinchisida har qator
          HTTP haqida: nima keldi, qaysi status ketadi.
        </p>

        <h3>2. Chuqur modul</h3>
        <CodeTabs
          tabs={[
            { label: "images.go", content: <CodeBlock lang="go" title="images/images.go" highlight={[20, 32, 36, 51, 54, 64]} code={`// Package images mahsulot rasmlarini saqlaydi.
package images

import (
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"regexp"
)

var (
	ErrName     = errors.New("rasm nomi noto'g'ri")
	ErrTooBig   = errors.New("rasm juda katta")
	ErrNotFound = errors.New("rasm topilmadi")
)

var validName = regexp.MustCompile(\`^[a-z0-9-]{1,64}\\.(jpg|png|webp)$\`)

// Disk rasmlarni bitta papkada saqlaydi.
type Disk struct {
	dir string
	max int64
}

func NewDisk(dir string, max int64) *Disk { return &Disk{dir, max} }

// Put rasmni to'liq saqlaydi yoki umuman saqlamaydi: o'qiyotganlar
// yarim yozilgan faylni hech qachon ko'rmaydi.
func (d *Disk) Put(name string, r io.Reader) error {
	if !validName.MatchString(name) { // "../../etc/passwd" ham shu yerda to'xtaydi
		return ErrName
	}
	tmp, err := os.CreateTemp(d.dir, ".tmp-*")
	if err != nil {
		return fmt.Errorf("rasm %s: %w", name, err)
	}
	defer os.Remove(tmp.Name()) // muvaffaqiyatda fayl allaqachon ko'chgan
	defer tmp.Close()

	n, err := io.Copy(tmp, io.LimitReader(r, d.max+1))
	if err != nil {
		return fmt.Errorf("rasm %s: %w", name, err)
	}
	if n > d.max {
		return ErrTooBig
	}
	// Chmod: CreateTemp faylni 0600 bilan yaratadi, uni Nginx o'qiy olmasdi
	if err := errors.Join(tmp.Chmod(0o644), tmp.Sync(), tmp.Close()); err != nil {
		return fmt.Errorf("rasm %s: %w", name, err)
	}
	return os.Rename(tmp.Name(), filepath.Join(d.dir, name))
}

// Get rasmni ochadi. Yo'q bo'lsa — ErrNotFound.
func (d *Disk) Get(name string) (io.ReadCloser, error) {
	if !validName.MatchString(name) {
		return nil, ErrName
	}
	f, err := os.Open(filepath.Join(d.dir, name))
	if errors.Is(err, fs.ErrNotExist) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, fmt.Errorf("rasm %s: %w", name, err)
	}
	return f, nil
}`} /> },
            { label: "Test", content: <CodeBlock lang="go" title="images/images_test.go" highlight={[20, 36, 43]} code={`package images_test

import (
	"errors"
	"io"
	"os"
	"strings"
	"testing"

	"shop/images"
)

type store interface {
	Put(name string, r io.Reader) error
	Get(name string) (io.ReadCloser, error)
}

func TestStores(t *testing.T) {
	dir := t.TempDir()
	for name, s := range map[string]store{"disk": images.NewDisk(dir, 10), "memory": images.NewMemory(10)} {
		t.Run(name, func(t *testing.T) {
			want := func(got, want error) {
				t.Helper()
				if !errors.Is(got, want) {
					t.Fatalf("keldi %v, kutilgan %v", got, want)
				}
			}
			want(s.Put("kb-1.jpg", strings.NewReader("eski")), nil)
			want(s.Put("../kb-1.jpg", strings.NewReader("x")), images.ErrName)
			want(s.Put("kb-1.jpg", strings.NewReader("11 ta belgi")), images.ErrTooBig)

			f, err := s.Get("kb-1.jpg")
			want(err, nil)
			defer f.Close()
			if b, _ := io.ReadAll(f); string(b) != "eski" {
				t.Fatalf("rad etilgan fayl eskisini buzdi: %q", b)
			}
			_, err = s.Get("yoq.jpg")
			want(err, images.ErrNotFound)
		})
	}
	if left, _ := os.ReadDir(dir); len(left) != 1 {
		t.Fatalf("vaqtinchalik fayl qolib ketdi: %v", left)
	}
	if info, err := os.Stat(dir + "/kb-1.jpg"); err != nil || info.Mode().Perm() != 0o644 {
		t.Fatalf("huquq noto'g'ri: %v %v", info, err)
	}
}`} output={`--- PASS: TestStores
    --- PASS: TestStores/disk
    --- PASS: TestStores/memory`} /> },
            { label: "memory.go", content: <CodeBlock lang="go" title="images/memory.go" highlight={[10, 18]} code={`package images

import (
	"bytes"
	"io"
	"sync"
)

// Memory — testlar uchun: fayl tizimi yo'q, qoidalar o'sha.
type Memory struct {
	max   int64
	mu    sync.Mutex
	files map[string][]byte
}

func NewMemory(max int64) *Memory { return &Memory{max: max, files: map[string][]byte{}} }

func (m *Memory) Put(name string, r io.Reader) error {
	if !validName.MatchString(name) {
		return ErrName
	}
	b, err := io.ReadAll(io.LimitReader(r, m.max+1))
	if err != nil {
		return err
	}
	if int64(len(b)) > m.max {
		return ErrTooBig
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	m.files[name] = b
	return nil
}

func (m *Memory) Get(name string) (io.ReadCloser, error) {
	if !validName.MatchString(name) {
		return nil, ErrName
	}
	m.mu.Lock()
	defer m.mu.Unlock()
	b, ok := m.files[name]
	if !ok {
		return nil, ErrNotFound
	}
	return io.NopCloser(bytes.NewReader(b)), nil
}`} /> },
            { label: "Python", content: <CodeBlock lang="python" title="images.py" highlight={[14, 20, 25, 27]} code={`import os
import re
import tempfile
from pathlib import Path

VALID = re.compile(r"[a-z0-9-]{1,64}\\.(jpg|png|webp)")


class Disk:
    def __init__(self, folder: Path, limit: int) -> None:
        self._folder = folder
        self._limit = limit

    def put(self, name: str, data: bytes) -> None:
        """Rasmni to'liq saqlaydi yoki umuman saqlamaydi."""
        if not VALID.fullmatch(name):
            raise ValueError("rasm nomi noto'g'ri")
        if len(data) > self._limit:
            raise ValueError("rasm juda katta")
        fd, tmp = tempfile.mkstemp(dir=self._folder, prefix=".tmp-")
        try:
            with os.fdopen(fd, "wb") as f:
                f.write(data)
                f.flush()
                os.fchmod(f.fileno(), 0o644)
                os.fsync(f.fileno())
            os.replace(tmp, self._folder / name)
        except BaseException:
            os.unlink(tmp)
            raise


with tempfile.TemporaryDirectory() as folder:
    disk = Disk(Path(folder), limit=10)
    disk.put("kb-1.jpg", b"rasm")
    for name, data in [("../kb-1.jpg", b"x"), ("kb-1.jpg", b"x" * 11)]:
        try:
            disk.put(name, data)
        except ValueError as e:
            print(e)
    print(os.listdir(folder), Path(folder, "kb-1.jpg").read_bytes())`} output={`rasm nomi noto'g'ri
rasm juda katta
['kb-1.jpg'] b'rasm'`} /> },
          ]}
        />
        <p>
          Eng muhim qator — <code>Put</code> ustidagi izoh: <strong>"to'liq saqlaydi yoki umuman saqlamaydi"</strong>. Bu va'da. Uni bajarish uchun fayl avval boshqa nom bilan yoziladi, keyin
          bir zumda ko'chiriladi. Chaqiruvchi bu hiylani bilmaydi, undan foydalanadi.
        </p>
        <p>
          Interface'da nima <strong>yo'qligiga</strong> ham qarang: <code>Rename</code>, <code>Chmod</code>, papka. Bulardan biri kirib qolsa edi, S3 variantini yozib bo'lmasdi, chunki u yerda
          huquq ham, ko'chirish ham boshqacha.
        </p>

        <h3>3. Noto'g'ri abstraksiya</h3>
        <p>
          Buyurtma uch joyda matnga aylanadi: SMS, ombor varag'i, buxgalter fayli. Uchalasi "o'xshash" edi, shuning uchun bitta funksiyaga yig'ildi va har yangi talabda bittadan bayroq
          qo'shildi:
        </p>
        <CodeTabs
          tabs={[
            { label: "Bitta funksiya, 4 bayroq", content: <CodeBlock lang="ts" title="format.ts" highlight={[5, 8, 13, 21]} code={`type Item = { name: string; price: number; count: number };
type Order = { id: number; items: Item[] };

// Uch joyda ishlatiladi: xaridorga SMS, omborga varaq, buxgalterga CSV
function formatOrder(o: Order, opt: { short?: boolean; prices?: boolean; csv?: boolean; header?: boolean }): string {
  const sep = opt.csv ? ";" : " ";
  let out = "";
  if (opt.header && !opt.short) out += opt.csv ? "nom;soni;narx\\n" : \`Buyurtma #\${o.id}\\n\`;
  if (opt.short) {
    const sum = o.items.reduce((s, i) => s + i.price * i.count, 0);
    return \`#\${o.id}: \${o.items.length} tur\` + (opt.prices ? \`, \${sum} so'm\` : "");
  }
  for (const i of o.items) out += [i.name, i.count, ...(opt.prices ? [i.price] : [])].join(sep) + "\\n";
  return out.trimEnd();
}

const order: Order = {
  id: 7,
  items: [{ name: "Klaviatura", price: 350_000, count: 1 }, { name: "Gilamcha", price: 60_000, count: 2 }],
};
console.log(formatOrder(order, { csv: true, header: true })); // kim shuni so'ragan edi?`} output={`nom;soni;narx
Klaviatura;1
Gilamcha;2`} /> },
            { label: "Uch funksiya", content: <CodeBlock lang="ts" title="format.ts" highlight={[4, 6, 8, 11]} code={`type Item = { name: string; price: number; count: number };
type Order = { id: number; items: Item[] };

const total = (o: Order) => o.items.reduce((s, i) => s + i.price * i.count, 0);

const smsText = (o: Order) => \`#\${o.id}: \${o.items.length} tur, \${total(o)} so'm\`;

const pickList = (o: Order) =>
  [\`Buyurtma #\${o.id}\`, ...o.items.map((i) => \`\${i.name} \${i.count}\`)].join("\\n");

const accountingCsv = (o: Order) =>
  ["nom;soni;narx", ...o.items.map((i) => \`\${i.name};\${i.count};\${i.price}\`)].join("\\n");

const order: Order = {
  id: 7,
  items: [{ name: "Klaviatura", price: 350_000, count: 1 }, { name: "Gilamcha", price: 60_000, count: 2 }],
};
for (const f of [smsText, pickList, accountingCsv]) console.log(f(order) + "\\n");`} output={`#7: 2 tur, 470000 so'm

Buyurtma #7
Klaviatura 1
Gilamcha 2

nom;soni;narx
Klaviatura;1;350000
Gilamcha;2;60000`} /> },
          ]}
        />
        <p>
          Birinchi natijaga qarang: sarlavhada <strong>"narx" bor, qatorlarda yo'q</strong>. Bu birikmani hech kim o'ylamagan. To'rtta bayroq — 16 ta birikma, ishlatiladigani uchta. Ikkinchi
          variantda takror ko'proq, lekin har funksiya bitta odam uchun va faqat uning talabi bilan o'zgaradi. Haqiqiy umumiy narsa bitta ekan: <code>total</code>.
        </p>
      </Section>

      <Section id="raqamlar" title="Raqamlarda">
        <h3>1. Yashirilgan ishning foydasi</h3>
        <p>
          1 MB lik rasm 200 marta qayta yozildi, shu payt boshqa goroutine uni to'xtovsiz o'qidi. Uch marta takrorladik:
        </p>
        <Compare
          head={["Yozish usuli", "Chala yoki bo'sh o'qilgan"]}
          rows={[
            ["os.WriteFile", "99,9% (masalan 8 249 tadan 8 246 tasi)"],
            ["Disk.Put", "0"],
          ]}
        />
        <p>
          Bu ataylab og'ir sharoit: yozish bir soniya ham to'xtamaydi. Oddiy saytda bunday to'qnashuv kam bo'ladi, shuning uchun ham uni topish qiyin: "ba'zan rasm yarim ochiladi".
        </p>
        <h3>2. Yashirilgan ishning narxi</h3>
        <BarChart
          title="100 KB rasmni saqlash"
          source="O'z o'lchovimiz: Go 1.26, ext4, NVMe SSD, 200 marta yozish medianasi, 3 takrorning o'rtasi."
          unit="ms"
          data={[
            { label: "os.WriteFile", value: 0.1 },
            { label: "Put, Sync'siz", value: 0.1 },
            { label: "Put", value: 1.23 },
          ]}
        />
        <Compare
          head={["Hajm", "os.WriteFile", "Put, Sync'siz", "Put"]}
          rows={[
            ["10 KB", "0,04 ms", "0,02 ms", "1,03 ms"],
            ["1 MB", "0,86 ms", "0,79 ms", "2,23 ms"],
          ]}
        />
        <p>
          Vaqtinchalik fayl va ko'chirish deyarli tekin. Qimmat narsa — <code>Sync</code>: "diskka yetib borguncha kut". Rasm uchun 1 ms arzimaydi. Lekin kimdir shu modul bilan sekundiga
          minglab kichik yozuv saqlamoqchi bo'lsa, abstraksiya unga <strong>narxini aytishi</strong> kerak. Tafsilotni yashirsa bo'ladi, xarajatni yo'q.
        </p>
      </Section>

      <Section id="real-loyiha" title="Real loyihada qanday ishlaydi?">
        <Callout type="production" title="Senariy: hamma narsani qiladigan eksport (namunaviy)">
          <p>
            Uchta hisobot o'xshash edi, ular bitta <code>exportOrders(options)</code> ga birlashtirildi. Ikki yilda unda 9 ta bayroq paydo bo'ldi: nazariy 512 birikma, ishlatiladigani 11 ta.
            Admin uchun sana formati o'zgardi va buxgalteriyaning CSV'si buzildi. Tuzatish esa ombor varag'ini buzdi.
          </p>
          <p>
            <strong>Yechim teskari yo'nalishda bo'ldi:</strong> funksiya har chaqiruvchiga ko'chirib qo'yildi, har nusxadan unga kerak bo'lmagan tarmoqlar o'chirildi. Kod avval ko'paydi,
            keyin kamaydi. Shundan keyingina haqiqiy umumiy qism ko'rindi: CSV'da vergul va qo'shtirnoqni to'g'ri yozish. O'sha alohida kichik funksiya bo'ldi.
          </p>
          <p>
            Sandi Metz buni bir jumlada aytgan: <strong>takror noto'g'ri abstraksiyadan ancha arzon</strong>.
          </p>
        </Callout>
        <UseCases
          items={[
            { icon: "🗄️", title: "Repozitoriy", body: "orders.Find(id): SQL, ulanishlar va o'qish ichkarida." },
            { icon: "💳", title: "Tashqi API mijozi", body: "payments.Charge(…): imzo, qayta urinish va xato kodlari ichkarida." },
            { icon: "🐧", title: "Fayl tizimi", body: "open, read, write: ortida disk, tarmoq papkasi yoki hatto process ma'lumoti." },
            { icon: "🚢", title: "Platforma", body: "Dasturchi \"3 nusxa\" deydi, serverlarni platforma tanlaydi." },
          ]}
        />
      </Section>

      <Section id="ichki" title="Senior nigohi: nimani yashirib bo'lmaydi">
        <Callout type="senior" title="0600: shu darsda chiqqan xato">
          <p>
            <code>Put</code> ning birinchi nusxasida <code>Chmod</code> yo'q edi. Testlar yashil, rasm saqlanadi. <code>strace</code> ochilganda <code>0600</code> ko'rindi:{" "}
            <code>os.CreateTemp</code> faylni faqat egasiga ochadi. Nginx boshqa foydalanuvchi nomidan ishlasa, hamma rasm 403 bo'lardi. Ikki xulosa: pastki qavatning{" "}
            <strong>sukutdagi qarorlarini</strong> bilish kerak, tuzatish esa bitta qator bo'ldi, chunki qadamlar bir joyda edi.
          </p>
        </Callout>
        <Callout type="senior" title="Tarmoqni oddiy funksiyaga o'xshatmang">
          <p>
            <code>store.Exists(nom)</code> xotiradagi tekshiruvga o'xshaydi. Diskda mikrosekund, S3'da esa har safar tarmoq so'rovi. Kimdir uni 1 000 ta mahsulot siklida chaqiradi va sahifa
            soniyalab ochiladi. Shuning uchun uzoqqa boradigan metod <code>ctx</code> olsin, xato qaytarsin va to'plam bilan ishlaydigan varianti bo'lsin.
          </p>
        </Callout>
        <Callout type="senior" title="Tranzaksiya qavatdan sizadi">
          <p>
            <code>orders.Save()</code> va <code>stock.Reserve()</code> alohida chiroyli. Lekin ikkalasi <strong>birga</strong> bajarilishi yoki birga bekor bo'lishi kerak bo'lsa, ikkita mustaqil
            repozitoriy yetmaydi. Bu ehtiyojni yashirmang, ochiq so'z bilan bering: <code>store.PlaceOrder(…)</code> yoki <code>InTx(func…)</code>.
          </p>
        </Callout>
        <Callout type="senior" title="To'liq ishonchlilik uchun yana bir qadam">
          <p>
            <code>Rename</code> dan keyin elektr o'chsa, papkadagi yozuvning o'zi diskka yetmagan bo'lishi mumkin. Buning uchun <strong>papkani ham</strong> <code>Sync</code> qilish kerak.
            Rasm uchun buni qilmadik: yo'qolsa, qayta yuklanadi. Pul haqidagi ma'lumot bo'lsa, fayl emas, baza ishlating.
          </p>
        </Callout>
      </Section>

      <Section id="taqqoslash" title="Ajratish kerakmi?">
        <Compare
          head={["Vaziyat", "Qaror"]}
          rows={[
            ["Bir xil kod uchinchi marta va bir xil sabab bilan o'zgaradi", "Ajrating"],
            ["O'xshash, lekin har birining o'z egasi va talabi bor", "Takror qolsin"],
            ["Bitta joyda, lekin tafsiloti ko'p va xavfli (fayl, kripto, pul)", "Ajrating, takror shart emas"],
            ["Ajratilgan funksiyaga yangi bayroq so'rayapti", "To'xtang, balki bu boshqa funksiyadir"],
            ["Kutubxona ustiga uning o'zidek o'ram", "Kerak emas"],
            ["Tashqi xizmat, almashishi yoki testda soxtasi kerak", "Tor interface bilan ajrating"],
          ]}
        />
        <h3>To'rt tushunchani adashtirmang</h3>
        <Compare
          head={["Tushuncha", "Savoli", "Rasm misolida"]}
          rows={[
            ["Abstraksiya", "Nimani bilish shart emas?", "Put(nom, rasm)"],
            [<Link key="e" href="/learn/2-6">Inkapsulyatsiya</Link>, "Nimaga tegib bo'lmaydi?", "dir va max yopiq"],
            [<Link key="p" href="/learn/2-8">Polimorfizm</Link>, "Kim bajarishi farq qiladimi?", "Disk yoki Memory"],
            [<Link key="d" href="/learn/2-5">Deklarativ</Link>, "Qadamlarni kim tanlaydi?", "Bu yerda emas: qadamlarni o'zimiz yozdik"],
          ]}
        />
      </Section>

      <Section id="best-practices" title="Best practices">
        <DoDont
          badLabel="Yomon: nomi hech narsa demaydi"
          goodLabel="Yaxshi: nomi va'da beradi"
          bad={<CodeBlock lang="go" code={`
            type FileManager struct{}

            func (FileManager) Process(
                path string, data []byte,
                flag int, perm os.FileMode,
            ) error
          `} />}
          good={<CodeBlock lang="go" code={`
            // Put rasmni to'liq saqlaydi
            // yoki umuman saqlamaydi.
            func (d *Disk) Put(
                name string, r io.Reader,
            ) error
          `} />}
        />
        <DoDont
          badLabel="Yomon: tartibni chaqiruvchi eslaydi"
          goodLabel="Yaxshi: tartib ichkarida"
          bad={<CodeBlock lang="ts" code={`
            store.checkName(name);
            const tmp = store.openTemp();
            store.write(tmp, photo);
            store.commit(tmp, name);
            // commit esdan chiqsa-chi?
          `} />}
          good={<CodeBlock lang="ts" code={`
            await store.put(name, photo);
          `} />}
        />
        <ul>
          <li>Avval chaqiruvchi kodini yozing: "qanday ishlatgim keladi?". Ichi keyin.</li>
          <li>Izohga va'da va narxni yozing: atomikmi, tarmoqqa boradimi, parallel chaqirsa bo'ladimi.</li>
          <li>Eng ko'p uchraydigan holat bir qator bo'lsin, kam uchraydigani imkonli bo'lsin.</li>
          <li>Boolean parametr ikkitadan oshsa, funksiyani bo'lib ko'ring.</li>
          <li>Noto'g'ri abstraksiyani ushlab turmang: ichini chaqiruvchilarga qaytaring va qaytadan boshlang.</li>
        </ul>
      </Section>

      <Section id="xatolar" title="Keng tarqalgan xatolar">
        <Callout type="danger" title="Pastki qavat xatosi yuqoriga chiqib ketdi">
          <p>
            Handler <code>fs.ErrNotExist</code> ni tekshirib, 404 qaytarardi. Ombor almashtirildi, handler'ga hech kim tegmadi:
          </p>
        </Callout>
        <CodeBlock lang="go" title="main.go" highlight={[14, 21, 31]} code={`package main

import (
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"

	"shop/images"
)

// raw — Get'siz variant: disk xatosi tashqariga o'zicha chiqadi.
func raw(name string) (io.ReadCloser, error) { return os.Open("/tmp/" + name) }

// status disk haqida biladi, garchi bilmasligi kerak edi.
func status(err error) int {
	switch {
	case err == nil:
		return 200
	case errors.Is(err, fs.ErrNotExist):
		return 404
	}
	return 500
}

func main() {
	_, err := raw("yoq.jpg")
	fmt.Println("disk:  ", status(err), err)

	_, err = images.NewMemory(10).Get("yoq.jpg") // ombor almashdi
	fmt.Println("yangi: ", status(err), err)
}`} output={`disk:   404 open /tmp/yoq.jpg: no such file or directory
yangi:  500 rasm topilmadi`} />
        <p>
          Yo'q rasm endi 500 beradi va navbatchini uyg'otadi. Xatolar ham API'ning bir qismi: modul o'z xatosini (<code>images.ErrNotFound</code>) qaytarsin, chaqiruvchi faqat shunga tayansin.
          Birinchi qatorda serverdagi yo'l ham ko'rinib qoldi, u mijozga chiqmasligi kerak.
        </p>
        <Callout type="warning" title="Sayoz o'ramlar qatori">
          <p>
            <code>Controller → Service → Manager → Repository</code>, har biri keyingisini shunchaki chaqiradi. Yangi maydon uchun to'rtta fayl o'zgaradi, hech qaysi qavat esa biror narsani
            soddalashtirmaydi. <strong>Yechim:</strong> har qavatdan "sen nimani yashirasan?" deb so'rang. Javob yo'q bo'lsa, olib tashlang.
          </p>
        </Callout>
        <Callout type="warning" title="Kelajak uchun abstraksiya">
          <p>
            "Ertaga MongoDB'ga o'tsak-chi?" deb hamma so'rovlar umumiy tilga o'giriladi. O'tish bo'lmaydi, PostgreSQL imkoniyatlari esa yo'qoladi. <strong>Yechim:</strong> bugungi ehtiyojga
            yozing, faqat o'zgartirish oson bo'lsin.
          </p>
        </Callout>
        <Callout type="warning" title="Hammasini yashirish">
          <p>
            Modul xatoni yutib, <code>false</code> qaytaradi: "murakkablashtirmaylik". Disk to'lganmi, nom noto'g'rimi, bilib bo'lmaydi. <strong>Yechim:</strong> chaqiruvchi{" "}
            <em>boshqacha harakat qiladigan</em> har bir holatni ko'rsating, qolganini bitta umumiy xatoga yig'ing.
          </p>
        </Callout>
      </Section>

      <Section id="intervyu" title="Intervyu savollari">
        <Interview
          items={[
            { q: "Abstraksiya va inkapsulyatsiya farqi?", a: <p>Abstraksiya chaqiruvchi uchun soddaroq tushuncha beradi: qaysi tafsilot muhim emasligini tanlaydi. Inkapsulyatsiya holatni tashqi o'zgarishdan himoya qiladi. Masalan, Put(nom, rasm) — abstraksiya, papka maydonining yopiqligi — inkapsulyatsiya.</p> },
            { q: "Yaxshi abstraksiyani qanday bilasiz?", a: <p>Interface'i kichik, ichida ish ko'p. Uni ishlatish uchun ichini o'qish shart emas, va'dasi izohda aniq. Amalga oshirish almashsa, chaqiruvchilar o'zgarmaydi. Nomini bir jumlada, "va"siz tushuntira olaman.</p> },
            { q: "DRY'ni qachon buzasiz?", a: <p>Kod o'xshash, lekin har xil sabab bilan o'zgarsa. Unda birlashtirish bayroqlarga olib keladi va bir jamoaning o'zgarishi boshqasini buzadi. DRY kod qatorlari haqida emas, bilim haqida: bitta qoida bitta joyda bo'lsin.</p> },
            { q: "Bayroqlari ko'payib ketgan funksiya bilan nima qilasiz?", a: <p>Avval chaqiruvchilarni va haqiqatda ishlatiladigan birikmalarni sanayman. Funksiyani har chaqiruvchiga ko'chirib, keraksiz tarmoqlarni o'chiraman, testlar bilan. Keyin haqiqiy umumiy qism qolgan bo'lsa, uni kichik funksiyaga ajrataman.</p> },
            { q: "Repozitoriy SQL'ni yashiradi. Nimani yashira olmaydi?", a: <p>Narxni va tranzaksiya chegarasini. Sikldagi Find N+1 ga olib keladi, ikki repozitoriydagi saqlash esa atomik emas. Shuning uchun to'plam metodlari va tranzaksiyani boshqarishning ochiq usuli bo'lishi kerak.</p> },
            { q: "Faylni atomik almashtirish qanday qilinadi?", a: <p>O'sha papkada vaqtinchalik faylga yozaman, sync qilaman, keyin rename bilan asl nomga ko'chiraman. O'quvchi yo eskisini, yo yangisini ko'radi. Vaqtinchalik fayl boshqa diskda bo'lsa, rename ishlamaydi. Elektr o'chishidan to'liq himoya uchun papkani ham sync qilish kerak.</p> },
          ]}
        />
      </Section>

      <Section id="test" title="O'zingizni tekshiring">
        <Quiz
          questions={[
            { q: "Qaysi interface S3 variantini yozishga xalaqit beradi?", options: ["Put(name, r) error", "OpenFile(path, flags, perm) (*os.File, error)", "Get(name) (io.ReadCloser, error)"], answer: 1, explain: "Unda disk tafsilotlari bor: yo'l, bayroq, huquq va *os.File. S3'da bularning birortasi yo'q." },
            { q: "Ikki hisobot kodi 90% o'xshash. Birini marketing, ikkinchisini qonun o'zgartiradi. Nima qilasiz?", options: ["Bitta funksiya, bayroq bilan", "Ikkita alohida funksiya", "Umumiy ota klass"], answer: 1, explain: "O'zgarish sabablari har xil. Haqiqiy umumiy kichik qism bo'lsa, faqat o'shani ajrating." },
            { q: "5 ta boolean parametr. Nazariy nechta birikma?", options: ["5", "10", "32"], answer: 2, explain: "2⁵ = 32. Odatda ulardan bir nechtasi ishlatiladi, qolganini hech kim sinamagan." },
            { q: "Put 1,2 ms, WriteFile 0,1 ms. Farqning asosiy sababi?", options: ["Interface chaqiruvi", "Sync: ma'lumot diskka yetishini kutish", "Vaqtinchalik fayl yaratish"], answer: 1, explain: "Sync'siz variant WriteFile bilan teng chiqdi. Qo'shimcha funksiya chaqiruvlari sezilmaydi." },
            { q: "Modul \"fayl yo'q\" holatini qanday qaytargani yaxshi?", options: ["os'dan kelgan xatoni o'zicha", "O'zining ErrNotFound xatosi bilan", "nil va bo'sh rasm"], answer: 1, explain: "Shunda ombor almashsa ham, chaqiruvchining tekshiruvi ishlayveradi." },
          ]}
        />
      </Section>

      <Section id="mashq" title="Amaliy mashq">
        <Exercise
          title="1. Kunni yopish"
          level="boshlang'ich"
          solution={
            <>
              <CodeBlock lang="ts" title="day.ts" highlight={[11, 18, 20, 26]} code={`type Order = { id: number; status: "paid" | "cancelled"; total: number; city: string };

const orders: Order[] = [
  { id: 7, status: "paid", total: 420_000, city: "Toshkent" },
  { id: 8, status: "cancelled", total: 60_000, city: "Toshkent" },
  { id: 9, status: "paid", total: 120_000, city: "Samarqand" },
  { id: 10, status: "paid", total: 280_000, city: "Toshkent" },
];

// Yuqori daraja: kun qanday yopiladi. Buni menejer ham o'qiy oladi.
function closeDay(all: Order[]): string {
  const paid = paidOnly(all);
  const cities = revenueByCity(paid);
  return report(paid.length, cities);
}

// Pastki daraja: har biri bitta savolga javob beradi.
const paidOnly = (all: Order[]) => all.filter((o) => o.status === "paid");

function revenueByCity(paid: Order[]): Map<string, number> {
  const sums = new Map<string, number>();
  for (const o of paid) sums.set(o.city, (sums.get(o.city) ?? 0) + o.total);
  return sums;
}

function report(count: number, cities: Map<string, number>): string {
  const rows = [...cities].sort((a, b) => b[1] - a[1]).map(([city, sum]) => \`\${city}: \${sum}\`);
  return [\`To'langan: \${count}\`, ...rows].join("\\n");
}

console.log(closeDay(orders));`} output={`To'langan: 3
Toshkent: 700000
Samarqand: 120000`} />
              <p>
                <code>closeDay</code> ni o'qish uchun <code>Map</code> yoki saralash haqida bilish shart emas. Sinovi: funksiya ichidagi qadamlarni ovoz chiqarib o'qing. "To'langanlarni ol,
                shaharlar bo'yicha hisobla, hisobot yoz". Bir xil darajadagi uchta gap chiqdimi, demak to'g'ri bo'lingan.
              </p>
            </>
          }
        >
          <p>
            Buyurtmalar ro'yxatidan kunlik hisobot chiqaring: to'langanlar soni va shaharlar bo'yicha tushum, kattasidan boshlab. Avval hammasini bitta funksiyada yozing, keyin shunday bo'lingki,
            asosiy funksiya faqat uch qadamdan iborat bo'lsin va unda sikl qolmasin.
          </p>
        </Exercise>
        <Exercise
          title="2. Chuqur modul: cache"
          level="qiyin"
          solution={
            <>
              <CodeTabs
                tabs={[
                  { label: "cache.go", content: <CodeBlock lang="go" title="cache/cache.go" highlight={[10, 28, 33, 40, 45, 48]} code={`// Package cache qiymatlarni xotirada vaqtincha saqlaydi.
package cache

import (
	"sync"
	"time"
)

type entry[V any] struct {
	ready   chan struct{} // yopilsa, qiymat tayyor
	value   V
	err     error
	expires time.Time
}

type Cache[V any] struct {
	ttl  time.Duration
	mu   sync.Mutex
	data map[string]*entry[V]
}

func New[V any](ttl time.Duration) *Cache[V] {
	return &Cache[V]{ttl: ttl, data: map[string]*entry[V]{}}
}

// Get qiymatni qaytaradi, kerak bo'lsa load bilan yuklaydi. Bir vaqtda
// so'raganlar bitta load'ni kutadi. Xato saqlanmaydi.
func (c *Cache[V]) Get(key string, load func() (V, error)) (V, error) {
	c.mu.Lock()
	e, ok := c.data[key]
	if ok && (e.expires.IsZero() || time.Now().Before(e.expires)) {
		c.mu.Unlock()
		<-e.ready
		return e.value, e.err
	}
	e = &entry[V]{ready: make(chan struct{})}
	c.data[key] = e
	c.mu.Unlock()

	e.value, e.err = load() // qulfsiz: boshqa kalitlar kutmaydi

	c.mu.Lock()
	e.expires = time.Now().Add(c.ttl)
	if e.err != nil {
		delete(c.data, key)
	}
	c.mu.Unlock()
	close(e.ready)
	return e.value, e.err
}`} /> },
                  { label: "Test", content: <CodeBlock lang="go" title="cache/cache_test.go" highlight={[15, 25, 33, 45]} code={`package cache_test

import (
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"testing/synctest"
	"time"

	"shop/cache"
)

func TestOneLoadForManyCallers(t *testing.T) {
	synctest.Test(t, func(t *testing.T) { // soat soxta: test bir zumda tugaydi
		c := cache.New[int](time.Minute)
		var loads atomic.Int32
		load := func() (int, error) {
			loads.Add(1)
			time.Sleep(50 * time.Millisecond) // "baza"
			return 350_000, nil
		}

		var wg sync.WaitGroup
		for range 100 {
			wg.Go(func() {
				if v, err := c.Get("kb-1", load); v != 350_000 || err != nil {
					t.Errorf("keldi: %d %v", v, err)
				}
			})
		}
		wg.Wait()
		if n := loads.Load(); n != 1 {
			t.Fatalf("100 so'rovga %d marta yuklandi", n)
		}

		time.Sleep(2 * time.Minute) // muddat o'tdi
		c.Get("kb-1", load)
		if n := loads.Load(); n != 2 {
			t.Fatalf("muddatdan keyin: %d", n)
		}
	})
}

func TestErrorIsNotCached(t *testing.T) {
	c := cache.New[int](time.Minute)
	c.Get("k", func() (int, error) { return 0, errors.New("baza o'chiq") })
	v, err := c.Get("k", func() (int, error) { return 5, nil })
	if v != 5 || err != nil {
		t.Fatalf("xato saqlanib qolgan: %d %v", v, err)
	}
}`} output={`--- PASS: TestOneLoadForManyCallers
--- PASS: TestErrorIsNotCached`} /> },
                ]}
              />
              <p>
                Tashqarida bitta metod, ichkarida qulf, muddat, kutish va xato siyosati. Chaqiruvchi 100 ta parallel so'rov bazaga bitta bo'lib borishini bilmaydi ham. Chegaralari ham bor:{" "}
                <code>load</code> ichida panic bo'lsa, kutayotganlar osilib qoladi va eski kalitlar o'chirilmaydi. Real loyihada <code>golang.org/x/sync/singleflight</code> dan boshlang.
              </p>
            </>
          }
        >
          <p>
            Bitta metodli cache yozing: <code>Get(key, load)</code>. Qiymat bo'lsa, darhol qaytarsin, bo'lmasa <code>load</code> bilan yuklasin va belgilangan muddat saqlasin. Bir kalitni 100 ta
            goroutine birdan so'rasa, <code>load</code> <strong>bir marta</strong> ishlasin. Xato saqlanmasin. Hammasini <code>-race</code> bilan sinang.
          </p>
        </Exercise>
      </Section>

      <Section id="xulosa" title="Xulosa">
        <KeyPoints
          items={[
            "Abstraksiya — nimani bilish shart emasligini tanlash.",
            "Chuqur modul: eshigi tor, ichida ko'p ish va aniq va'da.",
            "Bitta funksiya bitta daraja tilida gapirsin.",
            "O'xshash kod bir xil fikr emas: o'zgarish sababiga qarang.",
            "Bayroq qo'shishdan oldin funksiyani bo'lishni o'ylang.",
            "Tafsilotni yashiring, narx va xatolarni yashirmang.",
            "Pastki qavat xatosini o'z tilingizga o'giring.",
          ]}
        />
        <p>Keyingi dars: <Link href="/learn/2-10">2.10 Kompozitsiya va meros orasida tanlash</Link>.</p>
      </Section>
    </>
  );
}
