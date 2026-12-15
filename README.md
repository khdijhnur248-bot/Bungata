# Bungata — Bunga Kita

> **Galeri Botani Digital Sulawesi Selatan**
> Sebuah katalog digital interaktif yang merayakan kekayaan bunga dan tanaman khas Kota Makassar dan Sulawesi Selatan, Indonesia.

![Bungata](assets/img/favicon.svg)

Bungata (Bunga Kita) bukanlah toko bunga, e-commerce, atau blog biasa. Ia adalah **galeri botani digital modern** yang memadukan fotografi/ilustrasi botani dengan ornamen batik pesisir Indonesia — hangat, berwarna, artistik, dan khas Sulawesi Selatan.

---

## ✨ Fitur Utama

- **12 spesies bunga** dengan ilustrasi SVG asli bergaya *coloring-page line art* (teratai, melati, kembang sepatu, anggrek bulan, kamboja, bugenvil, mawar, bunga matahari, kenanga, rosella, bunga telang, kecombrang).
- **Galeri interaktif** dengan filter kategori (Endemik, Hiasan, Tradisional, Liar, Beraroma) dan pencarian real-time berdasarkan nama lokal/ilmiah/famili.
- **Halaman detail bunga** dalam modal yang menampilkan taksonomi, habitat, signifikansi budaya, dan penggunaan tradisional.
- **Estetika Batik Pesisir** — palet warna cerah (pink, oranye, kuning, lavender, biru langit, hijau, turquoise) dengan latar ivory/cream.
- **Ornamen botani dekoratif** — SVG tangan menghiasi hero, footer, dan kartu budaya.
- **Sepenuhnya responsif** — bekerja sempurna dari 320px (ponsel) hingga 1600px (desktop).
- **Tanpa dependensi eksternal** — tidak ada CDN, tidak ada framework. Hanya HTML, CSS, dan JavaScript murni.
- **Aksesibilitas** — dukungan `prefers-reduced-motion`, navigasi keyboard (ESC untuk menutup modal), dan label ARIA.

---

## 🗂️ Struktur Proyek

```
bungata/
├── index.html                  # Halaman utama (markup + SVG dekoratif)
├── README.md                   # Dokumen ini
├── LICENSE                     Lisensi MIT
├── .gitignore                  # File yang diabaikan git
└── assets/
    ├── css/
    │   └── styles.css          # Semua gaya + design tokens
    ├── js/
    │   ├── svg.js              # Pustaka ilustrasi SVG bunga (BungataSVG)
    │   ├── data.js             # Dataset 12 bunga (BungataData)
    │   └── main.js             # Logika interaksi (filter, search, modal, hero)
    └── img/
        └── favicon.svg         # Favicon bunga berwarna
```

---

## 🚀 Cara Menjalankan

Bungata adalah situs statis — **tidak perlu server, build, atau instalasi apa pun**.

### Opsi 1: Buka langsung di browser
1. Ekstrak berkas ZIP ke folder mana pun.
2. Klik ganda `index.html`.
3. Situs akan terbuka di browser default Anda.

### Opsi 2: Jalankan dengan server lokal (opsional, untuk pengembangan)
Disarankan agar URL menggunakan `http://` (bukan `file://`) agar semua fitur bekerja optimal.

**Python 3:**
```bash
cd bungata
python3 -m http.server 8000
# Buka http://localhost:8000
```

**Node.js (http-server):**
```bash
cd bungata
npx http-server -p 8000
# Buka http://localhost:8000
```

**VS Code Live Server:** klik kanan `index.html` → "Open with Live Server".

---

## 🎨 Palet Warna (Coastal Batik)

| Peran | Warna | Hex |
|---|---|---|
| Primer | Rose Pink | `#E63E7A` |
| Primer | Bright Orange | `#F2731C` |
| Primer | Sunshine Yellow | `#F7C325` |
| Sekunder | Lavender | `#B8A4D9` |
| Sekunder | Sky Blue | `#7FB5DB` |
| Sekunder | Dark Green | `#1F5132` |
| Sekunder | Young Leaf Green | `#9CCB6E` |
| Sekunder | Turquoise | `#3FB6A8` |
| Aksen | Navy Blue | `#1B2A4E` |
| Latar | Warm Ivory | `#FBF6EC` |
| Latar | Soft Cream | `#F6EDD8` |
| Latar | Off-white | `#FFFCF4` |

---

## 🌸 Daftar Bunga (12 spesies)

| Nama Lokal | Nama Ilmiah | Famili |
|---|---|---|
| Teratai Sulsel | *Nelumbo nucifera* | Nelumbonaceae |
| Melati | *Jasminum sambac* | Oleaceae |
| Kembang Sepatu | *Hibiscus rosa-sinensis* | Malvaceae |
| Anggrek Bulan | *Phalaenopsis amabilis* | Orchidaceae |
| Kamboja | *Plumeria alba* | Apocynaceae |
| Bugenvil | *Bougainvillea spectabilis* | Nyctaginaceae |
| Mawar | *Rosa hybrida* | Rosaceae |
| Bunga Matahari | *Helianthus annuus* | Asteraceae |
| Kenanga | *Cananga odorata* | Annonaceae |
| Rosella | *Hibiscus sabdariffa* | Malvaceae |
| Bunga Telang | *Clitoria ternatea* | Fabaceae |
| Kecombrang | *Etlingera elatior* | Zingiberaceae |

---

## 🧭 Bagian Halaman

1. **Beranda (Hero)** — judul, statistik, kartu bunga berotasi otomatis tiap 4,5 detik.
2. **Tentang** — filosofi Bungata + 4 pilar (Visual First, Akar Budaya, Edukatif, Interaktif).
3. **Galeri** — grid 12 bunga dengan filter & pencarian.
4. **Bunga Unggulan** — sorotan Teratai Sulsel.
5. **Budaya** — 4 kartu signifikansi budaya (Ritual, Batik Pesisir, Obat Tradisional, Estetika).
6. **Edukasi** — daftar pembelajaran + peta penyebaran Sulawesi Selatan.
7. **Kutipan** — banner filosofis.
8. **Footer** — navigasi, kontak, media sosial.

---

## 🛠️ Teknologi

- **HTML5** semantik
- **CSS3** murni (custom properties, grid, flexbox, clamp, media queries)
- **JavaScript (Vanilla ES5/ES6)** — tanpa library/framework
- **SVG** inline untuk semua ilustrasi bunga dan ornamen
- Tidak ada build step, tidak ada `node_modules`, tidak ada dependensi

---

## 📦 Mengunggah ke GitHub

1. Buat repository baru di GitHub (mis. `bungata`).
2. Ekstrak ZIP ini ke komputer Anda.
3. Di dalam folder `bungata/`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Bungata — Galeri Botani Digital Sulsel"
   git branch -M main
   git remote add origin https://github.com/USERNAME/bungata.git
   git push -u origin main
   ```

Untuk hosting gratis, aktifkan **GitHub Pages** di repo Anda:
**Settings → Pages → Source: main branch → / (root)** → situs akan tersedia di `https://USERNAME.github.io/bungata/`.

---

## 🌐 Browser yang Didukung

Chrome / Edge / Firefox / Safari (versi modern, 2 tahun terakhir). Mendukung `aspect-ratio`, `backdrop-filter`, CSS custom properties, dan `IntersectionObserver`.

---

## 📝 Lisensi

MIT License — bebas digunakan, dimodifikasi, dan didistribusikan. Lihat [LICENSE](LICENSE).

Ilustrasi bunga dan ornamen batik adalah **karya orisinal** yang terinspirasi (bukan meniru) tradisi batik pesisir Pekalongan, Cirebon, dan Lasem. Nama botani mengikuti taksonomi standar.

---

## 💐 Filosofi

> *"Setiap bunga adalah doa yang mekar — sebuah surat kecil dari tanah Sulawesi kepada langit."*

— **Bungata, Bunga Kita** · Dibuat dengan cinta untuk Sulawesi Selatan.
