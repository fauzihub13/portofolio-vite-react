# Cinematic Workbench

Versi 2 · Spesifikasi desain untuk fauziadisaputra.my.id · Bahasa UI Inggris

## 01. Arah visual

Adegan meja prototipe untuk mobile engineer. Kekuatan visual datang dari objek, material, cahaya, dan detail produk yang terbukti, dengan copy pendek dan ruang lega.

- Pakai satu sumber cahaya amber dan satu arah bayangan untuk semua media hero.
- Pertahankan teks di bidang gelap solid. Beri sorot pada objek, cukup satu titik cahaya dominan per frame.
- Pilih foto atau render 2D milik sendiri dan letakkan screenshot proyek asli di layar perangkat.

Urutan prioritas visual adalah identitas dan peran → tautan proyek → bukti proyek → detail pengalaman → kontak. Identitas dan navigasi harus lolos peninjauan dalam browser pada lebar 360 dan 1440 px.

### Asal arah desain

- its_tomo memakai garasi dan mobil sebagai bagian dari cerita tentang pembuatnya. Adaptasikan ruang fisik yang punya hubungan dengan pekerjaan Fauzi berupa meja prototipe aplikasi mobile. [its_tomo](https://its-tomo.dev/)
- United Carriers menggunakan presentasi gelap, tipografi teknis dan aset industri seperti kendaraan serta komponen kontainer. Ambil cara menyorot benda dan detail material. [United Carriers](https://unitedcarriers.com/)
- Keduanya punya fokus pada lingkungan dan benda. Bangun adegan orisinal dari ponsel, meja dan cahaya. Brand, adegan, dan aset asli referensi tetap milik pembuatnya.

Struktur spesifikasi ini mengambil acuan dari kategori palet, tipografi, spacing, radius, dan komponen pada [contoh Context DESIGN.md Generator](https://www.context.dev/free-tools/design-md-generator). Nilai di dokumen ini ditetapkan untuk desain portofolio Fauzi.

## 02. Warna, peran semantik, dan kontras

| CSS token | Nilai | Penggunaan |
|---|---|---|
| `--color-bg` | `#10100F` | Latar halaman dan bagian panjang |
| `--color-surface` | `#1C1B19` | Permukaan panel dan kartu |
| `--color-surface-raised` | `#25231F` | Inset interaktif dan ruang yang membutuhkan kedalaman |
| `--color-text` | `#F4F0E8` | Isi utama, heading, dan label tombol sekunder |
| `--color-text-muted` | `#BAB3A8` | Caption, deskripsi pendek, tanggal dan stack |
| `--color-border` | `#6E665C` | Pemisah, pinggiran elemen statis dan garis dekoratif |
| `--color-accent` | `#F3AA71` | CTA utama, link teks dan penanda aktif |
| `--color-on-accent` | `#251408` | Label yang berada di atas isian accent |
| `--color-focus` | `#FFBF8F` | Outline fokus pada latar halaman atau panel |
| `--color-accent-hover` | `#FFC190` | Isi CTA utama saat hover |
| `--color-accent-pressed` | `#E99558` | Isi CTA utama saat ditekan |
| `--color-selected` | `#3A2C22` | Latar state terpilih atau hover halus |
| `--color-error` | `#FF9A9A` | Pesan error nyata atau tautan yang gagal |
| `--color-success` | `#A9D7A4` | Umpan balik sukses nyata seperti salin email bila fitur ada |
| `--color-media` | `#131210` | Bidang di belakang gambar, perangkat, dan preview |
| `--color-control-outline` | `var(--color-accent)` | Batas kontrol yang bergantung pada garis untuk terlihat. |

Gunakan satu warna aksi primer per kelompok. Untuk link di dalam paragraf, gunakan underline dengan offset 3 px. Warna error dan success harus disertai pesan teks dan hanya tampil saat ada peristiwa nyata. Pasangan yang sudah dihitung di bawah berlaku pada warna solid. Uji ulang jika menggunakan opacity, media, atau warna latar lain.

| Pasangan | Hasil | Target |
|---|---:|---:|
| Teks utama / background | 16.75:1 | 4.5:1 |
| Teks sekunder / surface | 8.28:1 | 4.5:1 |
| Teks sekunder / raised | 7.54:1 | 4.5:1 |
| Teks terpilih / selected | 11.82:1 | 4.5:1 |
| Accent sebagai link / background | 9.79:1 | 4.5:1 |
| Label / CTA utama | 9.13:1 | 4.5:1 |
| Label / CTA hover | 11.24:1 | 4.5:1 |
| Label / CTA pressed | 7.53:1 | 4.5:1 |
| Focus / background | 11.88:1 | 3:1 |
| Focus / surface | 10.74:1 | 3:1 |
| Focus / raised | 9.79:1 | 3:1 |
| Border kontrol / raised | 8.07:1 | 3:1 |

## 03. Tipografi

| Token kelas | Font | 360 / 768 / 1024 / 1440 px | Bobot | Line-height | Tracking |
|---|---|---|---|---|---|
| Display / hero | Archivo | 44 / 58 / 76 / 100 px | 730 | 0.95 | -0.035em |
| Page title | Archivo | 36 / 48 / 56 / 72 px | 730 | 1.02 | -0.025em |
| Section title | Archivo | 30 / 36 / 42 / 48 px | 730 | 1.08 | -0.02em |
| Project title | Archivo | 24 / 28 / 32 / 36 px | 730 | 1.12 | -0.015em |
| Small heading | Instrument Sans | 18 / 18 / 20 / 20 px | 650 | 1.28 | -0.01em |
| Intro | Instrument Sans | 18 / 19 / 20 / 21 px | 400 | 1.48 | 0 |
| Body | Instrument Sans | 16 / 17 / 17 / 18 px | 400 | 1.6 | 0 |
| Body small | Instrument Sans | 14 / 14 / 15 / 15 px | 400 | 1.55 | 0 |
| Nav / button | Instrument Sans | 14 / 15 / 15 / 15 px | 650 | 1.3 | 0 |
| Label / caption | IBM Plex Mono | 12 / 13 / 13 / 13 px | 500 | 1.45 | 0.015em |
| Technical data | IBM Plex Mono | 13 / 13 / 14 / 14 px | 400 | 1.55 | 0 |

Font display memakai fallback system-ui, sans-serif. Body memakai system-ui. Mono memakai ui-monospace. Jika font tidak memiliki bobot yang diminta, ambil bobot terdekat dari font yang dimuat. Pertahankan ukuran berbasis rem dan hormati ukuran font pengguna. Body studi kasus dibatasi 68ch. Intro dibatasi 52ch kecuali konsep menetapkan nilai lebih sempit. Gunakan `text-wrap: balance` untuk judul pendek jika dukungan browser memadai dan `overflow-wrap: anywhere` untuk string teknis panjang.

## 04. Layout, spacing, radius, dan elevation

| Layout | 320–599 px | 600–767 px | 768–1023 px | 1024–1279 px | ≥1280 px |
|---|---:|---:|---:|---:|---:|
| Kolom dasar | 4 | 6 | 8 | 12 | 12 |
| Padding luar | 16 px | 24 px | 32 px | 40 px | 48 px |
| Gap antarkolom | 16 px | 16 px | 20 px | 24 px | 24 px |
| Jarak section | 56 px | 64 px | 72 px | 88 px | 96 px |
| Padding panel | 16 px | 20 px | 24 px | 24 px | 32 px |
| Tinggi minimum header | 56 px | 64 px | 64 px | 72 px | 72 px |

Max-width isi 1320 px, di luar padding viewport. Pakai `minmax(0, 1fr)` pada track. Ukuran di tabel mengacu pada lebar viewport. Perubahan dari layout satu kolom ke komposisi khas terjadi pada 900 px. Pada rentang tablet, terapkan proporsi kolom yang setara atau ikuti ketentuan khusus konsep di bagian 08.

| Token | Nilai | Pemakaian |
|---|---|---|
| space-1, 2, 3 | 4 / 8 / 12 px | Indikator, icon gap, caption |
| space-4, 5, 6 | 16 / 20 / 24 px | Padding kecil, susunan copy, kelompok media |
| space-8, 10, 12 | 32 / 40 / 48 px | Jarak hero, panel, dan detail |
| space-14, 16, 20, 24 | 56 / 64 / 80 / 96 px | Pemisah section dan ruang halaman |
| radius-flat / control / panel / media | 0 / 2 / 4 / 6 px | Sudut garis, tombol, panel, dan media |
| stroke / focus-ring | 1 / 2 px | Border terlihat dan outline fokus |
| elevation-0 | none | Default panel dan kartu |
| elevation-1 | 0 12px 32px #00000033 | Menu overlay bila menumpuk di atas konten |
| layering | header 10, overlay lokal 20, skip link 30 | Simpan fokus dan navigasi di atas bidang visual |

Gunakan focus ring dengan offset 3 px. Outline fokus terang pada panel gelap. Hindari drop shadow mengilap. Header boleh menggunakan posisi sticky apabila fokus, target anchor, dan kontrol mobile tetap terlihat. Tetapkan `scroll-margin-block-start: calc(var(--header-height) + 16px)` pada target anchor ketika header sticky aktif.

## 05. CSS dasar untuk diadopsi

Nilai di bawah dapat ditempel sebagai fondasi styling. Gunakan tabel ukuran dan rules konsep untuk variasi komponen. Nama token bisa dipetakan ke konvensi repo.

```css
:root {
  color-scheme: dark;
  --color-bg: #10100F;
  --color-surface: #1C1B19;
  --color-surface-raised: #25231F;
  --color-text: #F4F0E8;
  --color-text-muted: #BAB3A8;
  --color-border: #6E665C;
  --color-accent: #F3AA71;
  --color-on-accent: #251408;
  --color-focus: #FFBF8F;
  --color-accent-hover: #FFC190;
  --color-accent-pressed: #E99558;
  --color-selected: #3A2C22;
  --color-error: #FF9A9A;
  --color-success: #A9D7A4;
  --color-media: #131210;
  --color-control-outline: var(--color-accent);
  --font-display: "Archivo", system-ui, sans-serif;
  --font-body: "Instrument Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --display-size: 2.75rem;
  --display-line: 0.95;
  --display-weight: 730;
  --body-size: 1rem;
  --content-width: 82.5rem;
  --gutter: 1rem;
  --grid-gap: 1rem;
  --grid-cols: 4;
  --section-space: 3.5rem;
  --panel-pad: 1rem;
  --header-height: 3.5rem;
  --space-1: .25rem;
  --space-2: .5rem;
  --space-3: .75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-14: 3.5rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --radius-control: 2px;
  --radius-panel: 4px;
  --radius-media: 6px;
  --line: 1px;
  --focus-ring: 2px;
  --min-target: 2.75rem;
  --time-fast: 120ms;
  --time-base: 220ms;
  --ease-out: cubic-bezier(.2, .65, .25, 1);
}

@media (min-width: 37.5em) {
  :root {
    --gutter: 1.5rem;
    --grid-cols: 6;
    --section-space: 4rem;
    --panel-pad: 1.25rem;
    --header-height: 4rem;
  }
}

@media (min-width: 48em) {
  :root {
    --gutter: 2rem;
    --grid-gap: 1.25rem;
    --grid-cols: 8;
    --section-space: 4.5rem;
    --panel-pad: 1.5rem;
    --display-size: 3.625rem;
    --body-size: 1.0625rem;
  }
}

@media (min-width: 64em) {
  :root {
    --gutter: 2.5rem;
    --grid-gap: 1.5rem;
    --grid-cols: 12;
    --section-space: 5.5rem;
    --header-height: 4.5rem;
    --display-size: 4.75rem;
  }
}

@media (min-width: 80em) {
  :root {
    --gutter: 3rem;
    --section-space: 6rem;
    --panel-pad: 2rem;
    --display-size: 6.25rem;
    --body-size: 1.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --time-fast: 0ms;
    --time-base: 0ms;
  }
}

body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
  font: var(--body-size)/1.6 var(--font-body);
}

.portfolio-container {
  width: min(var(--content-width), calc(100% - var(--gutter) - var(--gutter)));
  margin-inline: auto;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr));
  gap: var(--grid-gap);
}

:focus-visible {
  outline: var(--focus-ring) solid var(--color-focus);
  outline-offset: 3px;
}
```

## 06. Spesifikasi komponen

| Komponen | Struktur dan ukuran | Aturan visual |
|---|---|---|
| Header | Wordmark berupa link home, nav tiga item, tinggi minimum sesuai tabel | Background solid. Border bawah 1 px. Gunakan wordmark teks dan hindari elemen yang menyerupai badge status. |
| Navigation link | Min-height 44 px, padding 10–12 px, jarak item 4–12 px | Aktif memakai underline 2 px, teks accent, dan `aria-current="page"` bila memang halaman aktif. |
| Mobile menu | Mulai di bawah 600 px bila nav tidak muat. Tombol Menu 44 px dan daftar link vertikal | Gunakan disclosure sederhana. Default link dapat diakses bila JS belum siap. Tambah pemisah atau permukaan solid sebelum isi halaman. |
| Primary action | Tinggi minimum 48 px, inline padding 16–20 px, radius control, gap ikon 8 px | Background accent, label on-accent. Umumnya satu aksi primer per kelompok. Link untuk navigasi. |
| Secondary action | Tinggi minimum 48 px, padding 16–20 px, border 1 px | Surface atau transparan di atas bg, label text, border control-outline. |
| Text link | Label pendek dengan underline offset 3 px. Target 44 px pada daftar aksi berdiri sendiri | Inline link mengikuti tinggi teks. Pakai ikon eksternal hanya jika membantu memahami aksi. |
| Project card / row | H3, media bila tersedia, ringkasan, stack, aksi. Padding sesuai panel. Gap internal 12–24 px | Gunakan satu link utama untuk judul atau aksi. Pertahankan semantik daftar dan hindari elemen interaktif bersarang. |
| Tech tag | Tinggi visual sekitar 24–28 px, padding 4×8 px, gap 6 px | Label mono 12–13 px, warna text-muted, surface-raised. Tag noninteraktif. Maksimal tiga item di kartu, sisanya di detail. |
| Media frame | Rasio sesuai konsep. Gambar dengan width/height dan border 1 px bila perlu | Gunakan contain untuk tangkapan layar penting. Crop foto sesuai focal point. Caption di bawah dengan gap 8 px. |
| Timeline row | Judul, organisasi, tanggal, ringkasan bila ada. Gap 8 px isi dan 24 px antarkejadian | Gunakan unsur visual ringan. Pada mobile tanggal berada di bawah nama jabatan. |
| Contact group | Dua sampai tiga link yang sudah terverifikasi, setiap target 44 px | Label teks “Email”, “GitHub”, “LinkedIn”. Jika hanya satu link valid, hilangkan grid dan tampilkan satu link. |
| Footer | Perataan kiri atau dua kolom bila cukup ruang, padding 24–32 px | Border-top 1 px. Tempatkan nav atau ringkasan kontak yang memang membantu berpindah halaman. |

## 07. State komponen

| Elemen | Default | Hover | Focus | Pressed / active | Data kosong atau kegagalan |
|---|---|---|---|---|---|
| Primary | Accent + on-accent | Accent-hover | Ring 2 px dan offset 3 px | Accent-pressed | Aksi dengan tujuan tidak tersedia disembunyikan. |
| Secondary | Surface + text + control-outline | Surface-raised | Ring standar | Selected + text | Tautan invalid dikeluarkan dari daftar aksi. |
| Text link | Accent dan underline | Underline lebih tebal | Ring standar | Warna accent, underline tetap | Tampilkan teks biasa jika nilai informatif tanpa tujuan. |
| Nav | Text-muted, link asli | Text dan underline tipis | Ring standar | Accent dan indikator rute | Jika menu tidak bisa diperkaya, nav tetap terlihat dan dapat dipakai. |
| Project row | H3 dan ringkasan | Judul di-underline bila link di-hover | Fokus pada link nyata | Tindakan navigasi biasa | Tangani gambar kosong dengan bidang terukur atau tata letak text-only. |
| Media | Frame dan caption | Sama kecuali ada aksi yang jelas | Ring pada kontrol media bila ada | Sesuai komponen | Jaga tinggi frame bila request gagal. Sediakan caption atau diagram pengganti. |
| Disclosure | Ringkasan terlihat | Surface-raised | Ring standar | Indikator buka, `aria-expanded` bila komponen custom | Jika isi kosong, hapus kontrol dan tampilkan ringkasan yang tersedia. |

Terapkan hover tambahan dalam `@media (hover: hover)`. Keadaan `disabled` hanya untuk tombol yang masih relevan dalam alur dan punya penjelasan yang terlihat. Kontrol yang bertumpu pada garis memakai border control-outline. Dekorasi panel tanpa aksi memakai border biasa. Hindari opacity pada seluruh komponen ketika teks perlu dibaca.

## 08. Komposisi dan aset khusus Cinematic Workbench

| Area | Spesifikasi |
|---|---|
| Hero | Desktop pakai grid 5/7 dengan jarak 40 px. Kiri maksimum 520 px. H1 “Mobile apps, built to work.” maksimal 11ch dan boleh 3 baris pada desktop. Kanan poster 4:3 dengan meja matte dan layar ponsel menghadap penonton. Letakkan kontrol inspect tepat di bawah poster dan pisahkan dari dua CTA hero. |
| Selected work | Tiga bab dengan pemisah 1 px. LiteNet memakai media 7 kolom di kiri. DermaScan membalik sisi pada desktop. Sunify memakai sisi awal yang sama dengan LiteNet. Urutan DOM tiap bab tetap judul, narasi, media, aksi; posisi via grid areas. Setiap gambar berasio 4:3; teks maksimum 42ch. |
| Mobile dan tablet | Di bawah 900 px, teks dan CTA mendahului media. Poster tetap 4:3 dengan focal point sekitar 60% horizontal; simpan perangkat dalam safe area tengah. Gambar proyek tampil setelah judul dan ringkasan. Di bawah 480 px tombol inspect lebar penuh. Pada tablet, panel inspect menggunakan tiga kolom hanya bila ruang isi ≥ 660 px. |
| Detail dan résumé | Detail proyek dibuka dengan poster lebar 16:9 bila aset cocok. Body maksimum 68ch, galeri perangkat memakai contain dengan latar matte. Résumé mengikuti timeline satu garis dengan tanggal dan organisasi yang jelas. Saat print gunakan tinta gelap dan latar putih. |
| Arahan media | Poster hero target lebar 720 dan 1440 px, format AVIF/WebP, dengan crop mobile khusus bila perlu. Cahaya amber berada di atas atau samping ponsel. Pakai komposisi fisik yang masuk akal tanpa aset 3D runtime. Bila perlu buat foto perangkat kosong, lalu kompositkan screenshot asli sejajar perspektif perangkat. |

Urutan kelompok aksi di hero: CTA utama ke selected work, lalu CTA sekunder ke résumé. Jarak antaraksi 8–12 px. Pada lebar yang sempit, biarkan tombol berpindah baris tanpa memotong label. Tautan ke proyek tidak menunggu pengguna mengaktifkan media.

## 09. Interaksi khas — BuildInspection

| State | Perubahan visual dan aksesibilitas | Pemicu |
|---|---|---|
| Poster | Foto meja dan ponsel LiteNet. Tombol “Inspect the build” berada setelah gambar dengan aria-expanded=false. | Default. |
| Inspeksi terbuka | Panel inline berisi detail kuota, status perangkat, riwayat transaksi, berdasarkan aset dan konten yang tersedia. Gunakan judul untuk tiap detail. | Aktivasi disclosure. aria-expanded=true. Fokus tetap pada tombol. |
| Media detail absen | Ubah detail terkait menjadi teks singkat. Jika poster absen, ganti area dengan screenshot asli atau ringkasan dan tautan LiteNet. | Gagal memuat atau aset tidak tersedia. |
| Reduced motion | Panel membuka langsung, fokus tetap di tombol, tanpa efek zoom. | Mengikuti preferensi sistem. |

Gunakan `details` dan `summary` sebagai baseline. Biarkan tinggi panel mengikuti isi. Bila enhancement aktif, animasikan isi panel dengan opacity 220 ms dan perpindahan maksimal 8 px. Jangan menganimasikan tinggi panel jika membuat scroll meloncat. Screenshot inspect maksimum tiga crop, masing-masing 4:3, dan beri alternatif teks sesuai detail. Tombol tetap pada posisi semula saat panel bertambah.

**Penerimaan tersendiri.** Cek poster pada 360, 768, dan 1440 px dengan perangkat tetap terlihat. Kunci dimensi gambar sebelum unduhan. Pastikan detail dapat dibuka via keyboard tanpa video atau audio. Batas terang poster tidak boleh menyentuh area headline.

## 10. Halaman dan struktur konten

### Peta rute

| Rute | Tujuan | Isi utama | Aksi berikutnya |
|---|---|---|---|
| `/` | Mengenal Fauzi dan menemukan pekerjaan relevan | Hero, interaksi khas, tiga studi kasus, profil singkat, kontak | Explore work, View résumé, Read case study |
| `/project` | Menemukan semua pekerjaan | Intro ringkas, daftar unggulan, lalu katalog lengkap dari data repo | Tautan studi kasus atau anchor entri |
| `/project/:slug` | Membaca keputusan engineering dan melihat bukti | Summary, context, role, implementation, evidence, next project | Back to work, next case study, demo/repo bila valid |
| `/resume` | Melihat pengalaman, pendidikan, dan kontak | Nama, peran, kontak, riwayat, pendidikan, skill, CV | View CV, Contact |
| `/#contact` | Memilih kanal komunikasi | Email, GitHub, LinkedIn yang dipublikasikan di situs sekarang | Jalankan tindakan standar untuk tiap tautan |
| URL tidak dikenal | Kembali ke tempat yang dapat digunakan | “Page not found” dan satu kalimat | Back to home dan Browse work |

Pertahankan tiga rute produksi `/`, `/project`, dan `/resume`. Periksa routing, konfigurasi hosting, handling refresh, serta fallback 404 sebelum menambah halaman detail. Aktifkan URL detail untuk proyek yang punya data cukup. Pakai `/project#<slug>` untuk entri dengan ringkasan. Link lama harus mengarah ke konten yang setara setelah migrasi.

### Struktur homepage

1. Header, lalu identitas dan proposisi nilai dalam HTML awal. Letakkan judul hero sebagai satu-satunya H1.
2. Aksi ke proyek dan résumé langsung setelah copy hero. Aksi utama mengarah ke `#work` atau katalog jika daftar pilihan belum tampil di homepage.
3. Selected work dengan ID `work`, H2, dan tiga entri yang ditautkan. Ringkasan bersifat editorial dan diambil dari data proyek.
4. Profil ringkas dengan konteks pekerjaan dan spesialisasi. Gunakan potret bila konteks visual mendukung. Tempatkan skill yang detail di résumé.
5. Kontak dengan ID `contact`, diikuti footer. Target external yang sama cukup muncul sekali dalam satu kelompok.

### Detail studi kasus

- H1 nama proyek, satu kalimat manfaat, media lead atau diagram yang relevan. Di bawah ringkasan, sebutkan peran, waktu, jenis proyek, dan stack bila data mendukung.
- **Context** menjelaskan siapa yang memakai aplikasi dan masalah yang dihadapi. Target 50–100 kata.
- **My role** menjelaskan bagian yang dikerjakan Fauzi. Kaitkan dengan satu tanggung jawab nyata. Target 30–70 kata bila data cukup.
- **Implementation** menampilkan keputusan yang dapat diverifikasi, alasan bila terdokumentasi, dan bukti visual. Target dua atau tiga keputusan. Pada data tipis, gunakan satu keputusan yang didukung sumber.
- **What shipped** hanya menyebut fitur atau hasil dengan bukti. Taruh media dan caption dekat klaim yang didukung. Statistik hanya tampil bila sumber, unit, dan periode jelas.
- Aksi akhir memakai label “Back to work”, “Next project” dengan nama tujuan, dan demo atau repo valid bila ada. Gunakan label proyek di samping link generik jika beberapa link berulang di viewport.
- Metadata tiap rute memakai title yang deskriptif, satu deskripsi singkat, dan preview berbasis aset yang disetujui. Pakai canonical hanya bila URL produksi sudah jelas.

### Isi awal tiga studi kasus

| Proyek | Satu kalimat untuk kartu | Bukti yang layak ditampilkan | Keputusan yang diulas |
|---|---|---|---|
| LiteNet | “A mobile app for managing satellite internet quota.” | Tampilan kuota, status perangkat, transaksi bila tersedia | State dengan Riverpod, komunikasi REST menggunakan Dio, dan cara UI menangani perubahan data bila bisa dikonfirmasi |
| DermaScan | “A Flutter prototype for on-device image classification.” | Pipeline dan contoh layar hasil menggunakan data sintetis berlabel | Alur input, inferensi TFLite, dan penyajian hasil. Semua angka akurasi perlu sumber |
| Sunify | “A mobile app for exploring solar options using location and weather data.” | Tampilan peta vendor atau estimasi dari aset asli | Penyusunan informasi lokasi, cuaca, vendor, dan estimasi sesuai fitur yang terverifikasi |

### Model data konten

```ts
type ProjectMedia = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

type PortfolioProject = {
  slug: string
  name: string
  summary: string
  stack: string[]
  evidence?: ProjectMedia[]
  role?: string
  period?: string
  context?: string
  decisions?: { title: string; body: string }[]
  outcome?: string
  links?: { demo?: string; repository?: string }
}
```

Gunakan skema ini sebagai padanan desain jika struktur repo sudah memiliki field sejenis. `slug` unik dan stabil. Tiga proyek unggulan mengacu ke data yang sama dengan katalog dan detail. Saat field opsional kosong, hilangkan label beserta ruangnya. Tampilkan ringkasan di katalog bila satu proyek belum punya detail. Aset tersimpan dengan varian ukuran yang sesuai dan dimensi diketahui. Cek tujuan link sebelum memasangnya sebagai CTA.

### Copy dan hierarki

- UI berbahasa Inggris agar sejalan dengan situs saat ini. Sebut “Fauzi Adi Saputra” dalam teks nyata dan “Bogor, West Java” bila relevan.
- H1 mengungkap fokus. Intro hero maksimal dua kalimat, sekitar 24–36 kata. Deskripsi kartu sekitar 14–26 kata dan bebas membungkus.
- Pakai “Work”, “Résumé”, “Contact”, “Explore work”, “View résumé”, “Read case study”, dan “Back to work” secara konsisten ketika aksi sama.
- Link “View CV” menggunakan dokumen publik yang sudah dipakai jika masih aktif. Media ilustrasi bukan sumber fakta tentang riwayat atau proyek.
- Sumber konten awal adalah [homepage](https://fauziadisaputra.my.id/), [proyek](https://fauziadisaputra.my.id/project), dan [résumé](https://fauziadisaputra.my.id/resume). Inventaris repo saat implementasi sebelum menyunting konten produksi.

## 11. Aksesibilitas, aset, dan performa

### Aksesibilitas

- Tetapkan landmark `header/nav/main/footer`, satu H1 per rute, skip link menuju `main`, heading sesuai hierarki, dan bahasa dokumen `en` jika copy UI menggunakan bahasa Inggris.
- Target kontras teks biasa 4.5:1 dan kontras elemen visual penting serta indikator fokus 3:1 terhadap latar. Aksen aktif punya bentuk, underline, label, atau indikator semantik selain warna.
- Focus ring 2 px dengan offset 3 px. Hover memiliki padanan fokus. Jaga fokus terlihat, bebas clipping, dan tidak tertutup header. Pada navigasi menu mobile native, fokus mengikuti urutan DOM. Jika menggunakan disclosure dengan JS, Escape menutup menu dan mengembalikan fokus ke pembuka.
- Untuk media informatif, alt menjelaskan informasi yang dibawa gambar. Media dekoratif menggunakan alt kosong atau `aria-hidden`. Caption memperjelas konteks bila memberi informasi baru.
- Pada zoom 200% dan 320 px konten pokok reflow. Pengguna bisa membuka proyek atau kontak dengan keyboard, mouse, atau perangkat sentuh.

### Gambar dan font

- Hero memakai satu media yang diprioritaskan bila berpotensi menjadi LCP. Gunakan `width` dan `height`, atau `aspect-ratio` dengan dimensi gambar. Arsipkan crop portrait, landscape, dan mobile hanya saat komposisi benar-benar membutuhkannya.
- Srcset usulan 480/768/1200/1600 px untuk foto atau screenshot lebar. Untuk media kecil yang mempertahankan pixel, pakai varian lossless sesuai spesifikasi konsep.
- Target anggaran awal hero mobile ≤ 250 KB dan media lain di bawah lipatan dimuat lazy. Hindari preload media di luar hero. Gunakan WOFF2 dengan `font-display: swap`. Muat satu font yang paling penting jika pengukuran menunjukkan manfaat. Gunakan fallback yang sesuai kategori dan hindari menaikkan jumlah request demi bobot yang jarang dipakai.
- Screenshot sensitif perlu data demo atau area yang aman sebelum publikasi. Untuk proyek yang minim media gunakan diagram orisinal yang benar secara teknis, lalu sertakan alternatif teks.
- Target evaluasi produksi setelah implementasi: LCP ≤ 2,5 detik, CLS ≤ 0,1, dan INP ≤ 200 ms jika data tersedia. Gunakan laporan lab mobile untuk mendeteksi masalah awal dan data lapangan bila sudah ada.

### Anggaran motion

| Jenis | Batas dan penerapan |
|---|---|
| Fokus | Ring tampil langsung. |
| Hover / pressed | 120 ms untuk warna, border, atau opacity. Perubahan posisi maksimal 2 px dan tidak menggeser layout. |
| Interaksi khas | Ikuti state matrix khusus konsep. Animasi selesai dalam 140–240 ms. |
| Disclosure / menu | Tampilkan isi seketika sebagai fallback. Pakai opacity singkat hanya jika posisi fokus aman. |
| Reduced motion | Token durasi menjadi 0 dan perubahan konten berlaku langsung. Proses navigasi tetap berfungsi. |

## 12. Urutan implementasi dan penerimaan

1. **Data dan navigasi** — Review repo React, inventaris rute, CV, kontak, dan sumber tiap proyek. Petakan URL publik. Tentukan tiga studi kasus dengan bukti.
2. **Fondasi** — Terapkan token, font, container, grid, header, footer, button dan link. Bangun kerangka rute dan isi statis tanpa interaksi khas.
3. **Halaman** — Bangun homepage, katalog, detail yang punya data, résumé, dan fallback 404. Cek tautan dan mobile sebelum mengunci aset dan motion.
4. **Interaksi khas** — Implementasikan sesuai state matrix. Pasang fallback dan reduced motion. Gunakan JS setempat jika HTML/CSS tidak cukup.
5. **QA** — Bandingkan dengan spesifikasi pada 320, 360, 768, 1024, dan 1440 px. Simpan bukti QA saat mengerjakan aplikasi dan prioritaskan perbaikan yang terlihat dari jalur penggunaan inti.

| Skenario uji | Hasil yang diharapkan |
|---|---|
| Homepage di 360 px | Identitas dan jalur kerja terlihat awal. CTA bisa ditekan. Tidak ada overflow halaman. |
| Desktop 1440 px | Isi mengikuti max-width. Hero, interaksi, dan selected work punya hierarki yang terbaca tanpa zoom. |
| Tablet 768 px | Breakpoint menghasilkan layout stabil. Urutan baca konsisten dengan mobile. |
| Keyboard | Skip link, nav, CTA, komponen khas dan kontak bisa dijangkau. Fokus terlihat dan kebetulan hover tidak dibutuhkan. |
| Reduced motion | Semua aksi menyelesaikan perubahan state langsung. Link dan kontrol tetap ada. |
| Gambar atau data hilang | Layout stabil. Opsi aksi yang tersedia tetap benar. Ringkasan tidak memperlihatkan label kosong. |
| URL detail atau anchor dari luar | Refresh, target anchor, back, dan visual state nav tetap berfungsi. |
| Isi panjang | Judul proyek, nama organisasi, label stack, dan tanggal membungkus tanpa terpotong. |
| Tautan kontak dan CV | Link menuju sumber nyata yang sudah diverifikasi. |
| Akses proyek tanpa interaksi khas | Tiga studi kasus mudah ditemukan dari Selected work dan katalog. |

### Instruksi langsung untuk coding agent

> Baca dokumen ini dan inventarisasi React, data proyek, media, serta routing yang sudah ada. Implementasikan konsep ini mulai dari token CSS dan komponen dasar, lalu homepage, katalog proyek, résumé, serta detail yang didukung konten. Jalankan interaksi khas setelah versi statis berfungsi. Gunakan tabel dimensi, breakpoint, state, dan kriteria QA untuk memeriksa hasil. Jika fakta proyek atau aset belum tersedia, gunakan fallback yang tercantum dan tuliskan item yang perlu dilengkapi.
