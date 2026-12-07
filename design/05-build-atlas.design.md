# Build Atlas

Versi 2 · Spesifikasi desain untuk fauziadisaputra.my.id · Bahasa UI Inggris

## 01. Arah visual

Atlas sistem aplikasi mobile Fauzi. Satu peta menunjukkan tiga kondisi yang memengaruhi cara aplikasi dibangun. Setiap simpul membuka bukti engineering yang bisa diikuti ke studi kasus.

- Gunakan tiga simpul dengan makna nyata: connectivity, on-device ML, location. Satu simpul aktif memakai lingkaran solid dan teks tebal.
- Peta berupa bidang garis hijau dengan kontrol HTML di atasnya. Gunakan aksen merah seperti tinta indeks.
- Letakkan filter visual, informasi proyek, dan link detail dalam satu hubungan yang mudah dilacak.

Urutan prioritas visual adalah identitas dan peran → tautan proyek → bukti proyek → detail pengalaman → kontak. Identitas dan navigasi harus lolos peninjauan dalam browser pada lebar 360 dan 1440 px.

### Asal arah desain

Build Atlas adalah konsep orisinal. Tiga tema diambil dari pekerjaan Fauzi pada LiteNet, DermaScan, dan Sunify. Gunakan bahasa visual atlas untuk menghubungkan tema secara konseptual dan mengarahkan pengunjung ke bukti proyek.

Struktur spesifikasi ini mengambil acuan dari kategori palet, tipografi, spacing, radius, dan komponen pada [contoh Context DESIGN.md Generator](https://www.context.dev/free-tools/design-md-generator). Nilai di dokumen ini ditetapkan untuk desain portofolio Fauzi.

## 02. Warna, peran semantik, dan kontras

| CSS token | Nilai | Penggunaan |
|---|---|---|
| `--color-bg` | `#F3F0E5` | Latar halaman dan bagian panjang |
| `--color-surface` | `#FFFCF2` | Permukaan panel dan kartu |
| `--color-surface-raised` | `#E6E2D3` | Inset interaktif dan ruang yang membutuhkan kedalaman |
| `--color-text` | `#142929` | Isi utama, heading, dan label tombol sekunder |
| `--color-text-muted` | `#49615D` | Caption, deskripsi pendek, tanggal dan stack |
| `--color-border` | `#718982` | Pemisah, pinggiran elemen statis dan garis dekoratif |
| `--color-accent` | `#9E2A24` | CTA utama, link teks dan penanda aktif |
| `--color-on-accent` | `#FFFCF2` | Label yang berada di atas isian accent |
| `--color-focus` | `#9E2A24` | Outline fokus pada latar halaman atau panel |
| `--color-accent-hover` | `#84211D` | Isi CTA utama saat hover |
| `--color-accent-pressed` | `#701A17` | Isi CTA utama saat ditekan |
| `--color-selected` | `#EEDDD4` | Latar state terpilih atau hover halus |
| `--color-error` | `#8F2822` | Pesan error nyata atau tautan yang gagal |
| `--color-success` | `#2E624C` | Umpan balik sukses nyata seperti salin email bila fitur ada |
| `--color-media` | `#ECE8D8` | Bidang di belakang gambar, perangkat, dan preview |
| `--color-control-outline` | `var(--color-accent)` | Batas kontrol yang bergantung pada garis untuk terlihat. |

Gunakan satu warna aksi primer per kelompok. Untuk link di dalam paragraf, gunakan underline dengan offset 3 px. Warna error dan success harus disertai pesan teks dan hanya tampil saat ada peristiwa nyata. Pasangan yang sudah dihitung di bawah berlaku pada warna solid. Uji ulang jika menggunakan opacity, media, atau warna latar lain.

| Pasangan | Hasil | Target |
|---|---:|---:|
| Teks utama / background | 13.35:1 | 4.5:1 |
| Teks sekunder / surface | 6.49:1 | 4.5:1 |
| Teks sekunder / raised | 5.14:1 | 4.5:1 |
| Teks terpilih / selected | 11.55:1 | 4.5:1 |
| Accent sebagai link / background | 6.55:1 | 4.5:1 |
| Label / CTA utama | 7.28:1 | 4.5:1 |
| Label / CTA hover | 9.23:1 | 4.5:1 |
| Label / CTA pressed | 11.06:1 | 4.5:1 |
| Focus / background | 6.55:1 | 3:1 |
| Focus / surface | 7.28:1 | 3:1 |
| Focus / raised | 5.76:1 | 3:1 |
| Border kontrol / raised | 5.76:1 | 3:1 |

## 03. Tipografi

| Token kelas | Font | 360 / 768 / 1024 / 1440 px | Bobot | Line-height | Tracking |
|---|---|---|---|---|---|
| Display / hero | Bricolage Grotesque | 44 / 60 / 80 / 96 px | 720 | 0.98 | -0.035em |
| Page title | Bricolage Grotesque | 36 / 48 / 56 / 72 px | 720 | 1.02 | -0.025em |
| Section title | Bricolage Grotesque | 30 / 36 / 42 / 48 px | 720 | 1.08 | -0.02em |
| Project title | Bricolage Grotesque | 24 / 28 / 32 / 36 px | 720 | 1.12 | -0.015em |
| Small heading | DM Sans | 18 / 18 / 20 / 20 px | 650 | 1.28 | -0.01em |
| Intro | DM Sans | 18 / 19 / 20 / 21 px | 400 | 1.48 | 0 |
| Body | DM Sans | 16 / 17 / 17 / 18 px | 400 | 1.6 | 0 |
| Body small | DM Sans | 14 / 14 / 15 / 15 px | 400 | 1.55 | 0 |
| Nav / button | DM Sans | 14 / 15 / 15 / 15 px | 650 | 1.3 | 0 |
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

Max-width isi 1280 px, di luar padding viewport. Pakai `minmax(0, 1fr)` pada track. Ukuran di tabel mengacu pada lebar viewport. Perubahan dari layout satu kolom ke komposisi khas terjadi pada 900 px. Pada rentang tablet, terapkan proporsi kolom yang setara atau ikuti ketentuan khusus konsep di bagian 08.

| Token | Nilai | Pemakaian |
|---|---|---|
| space-1, 2, 3 | 4 / 8 / 12 px | Indikator, icon gap, caption |
| space-4, 5, 6 | 16 / 20 / 24 px | Padding kecil, susunan copy, kelompok media |
| space-8, 10, 12 | 32 / 40 / 48 px | Jarak hero, panel, dan detail |
| space-14, 16, 20, 24 | 56 / 64 / 80 / 96 px | Pemisah section dan ruang halaman |
| radius-flat / control / panel / media | 0 / 2 / 3 / 6 px | Sudut garis, tombol, panel, dan media |
| stroke / focus-ring | 1 / 2 px | Border terlihat dan outline fokus |
| elevation-0 | none | Default panel dan kartu |
| elevation-1 | 0 8px 24px #14292914 | Menu overlay bila menumpuk di atas konten |
| layering | header 10, overlay lokal 20, skip link 30 | Simpan fokus dan navigasi di atas bidang visual |

Gunakan focus ring dengan offset 3 px. Outline fokus tinta pada panel terang. Pertahankan permukaan kertas yang rata. Header boleh menggunakan posisi sticky apabila fokus, target anchor, dan kontrol mobile tetap terlihat. Tetapkan `scroll-margin-block-start: calc(var(--header-height) + 16px)` pada target anchor ketika header sticky aktif.

## 05. CSS dasar untuk diadopsi

Nilai di bawah dapat ditempel sebagai fondasi styling. Gunakan tabel ukuran dan rules konsep untuk variasi komponen. Nama token bisa dipetakan ke konvensi repo.

```css
:root {
  color-scheme: light;
  --color-bg: #F3F0E5;
  --color-surface: #FFFCF2;
  --color-surface-raised: #E6E2D3;
  --color-text: #142929;
  --color-text-muted: #49615D;
  --color-border: #718982;
  --color-accent: #9E2A24;
  --color-on-accent: #FFFCF2;
  --color-focus: #9E2A24;
  --color-accent-hover: #84211D;
  --color-accent-pressed: #701A17;
  --color-selected: #EEDDD4;
  --color-error: #8F2822;
  --color-success: #2E624C;
  --color-media: #ECE8D8;
  --color-control-outline: var(--color-accent);
  --font-display: "Bricolage Grotesque", system-ui, sans-serif;
  --font-body: "DM Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --display-size: 2.75rem;
  --display-line: 0.98;
  --display-weight: 720;
  --body-size: 1rem;
  --content-width: 80rem;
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
  --radius-panel: 3px;
  --radius-media: 6px;
  --line: 1px;
  --focus-ring: 2px;
  --min-target: 2.75rem;
  --time-fast: 120ms;
  --time-base: 180ms;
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
    --display-size: 3.75rem;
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
    --display-size: 5rem;
  }
}

@media (min-width: 80em) {
  :root {
    --gutter: 3rem;
    --section-space: 6rem;
    --panel-pad: 2rem;
    --display-size: 6rem;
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

## 08. Komposisi dan aset khusus Build Atlas

| Area | Spesifikasi |
|---|---|
| Hero | Hero diawali blok identitas dengan H1 “Mobile apps in the real world.” maksimum 16ch, intro, dan dua CTA. Di bawahnya peta 7 kolom dan lembar inspeksi 5 kolom. Gap 24 px. Peta rasio 7:5, lembar inspeksi tinggi otomatis dan dimensi minimum mengikuti ukuran media. Pertemukan batas atas kedua panel. |
| Selected work | Selected work muncul sesudah peta sebagai tiga baris dengan media 5 kolom dan narasi 7 kolom. Tulis keputusan teknis satu kalimat di tiap baris agar pengunjung yang melewati peta menemukan bukti yang sama. Beri pemisah penuh dan caption pendek hanya bila diperlukan. |
| Mobile dan tablet | Di bawah 900 px map dan lembar inspeksi jatuh ke satu kolom. Pada 600–899 px peta boleh tampil 7:4 bila label tidak bertabrakan. Di bawah 600 px gunakan daftar radio vertikal penuh di atas lembar detail, tanpa kanvas dekoratif di belakangnya. Urutan identitas dan CTA tetap di atas komponen. |
| Detail dan résumé | Studi kasus memakai blok “Context / My role / Technical decision / What shipped”, lalu tautan ke proyek berikut atau kembali ke daftar. Katalog terdiri dari indeks tiga tema dan seluruh proyek. Résumé mengikuti dokumen dengan kontak dan CV di atas pengalaman. |
| Arahan media | Medan atlas adalah ilustrasi topologi, dengan garis 1 px #43716B yang diturunkan opacity sekitar 25% pada bidang peta. Tambahkan tiga rute visual berbobot serupa. Gunakan gambar proyek 4:3 pada lembar inspeksi dan simpan crop layar tanpa data sensitif. Titik pada atlas mewakili tema dan tidak mengacu ke lokasi pribadi. |

Urutan kelompok aksi di hero: CTA utama ke selected work, lalu CTA sekunder ke résumé. Jarak antaraksi 8–12 px. Pada lebar yang sempit, biarkan tombol berpindah baris tanpa memotong label. Tautan ke proyek tidak menunggu pengguna mengaktifkan media.

## 09. Interaksi khas — AtlasProjectSelector

| State | Perubahan visual dan aksesibilitas | Pemicu |
|---|---|---|
| Connectivity | LiteNet. Lembar berisi ringkasan kuota dan satu tangkapan layar yang relevan, tautan studi kasus LiteNet. | Default bernilai connectivity. |
| On-device ML | DermaScan. Lembar berisi ringkasan tentang pemrosesan gambar dan media demo berlabel. Gunakan input sintetis atau ilustrasi bila perlu. | Pilih lewat klik, tap, atau panah pada grup radio. |
| Location | Sunify. Lembar berisi ringkasan data lokasi/cuaca dan gambar layar peta. Link menuju detail yang sama dengan katalog. | Pilihan ketiga dari grup radio. |
| Fallback statis | Tampilkan tiga ringkasan dan tautan yang dapat ditelusuri, tanpa state yang kosong. | Sebelum komponen interaktif siap atau ketika JS gagal. |
| Reduced motion | State berubah langsung. Marker, judul, gambar, dan tujuan link diperbarui bersamaan. | Mengikuti preferensi sistem. |

Gunakan fieldset dengan legend “Explore by engineering challenge” dan tiga radio native bernama sama. Map desktop memakai grid 12×8. Posisikan pusat marker Connectivity di kolom 3 baris 3, On-device ML di 8/2, Location di 6/6. Rentangkan label 44 px penuh atau lebih. DOM tetap berurutan sesuai grup dan lembar ringkasan muncul sesudah fieldset. Saat enhanced, satu panel aktif saja dengan judul sinkron. Gunakan opacity 180 ms pada media, serta ringkasan teks yang sudah berubah pada frame pertama. Opsional live region sopan mengumumkan nama proyek saja bila pengujian screen reader menunjukkan kebutuhan.

**Penerimaan tersendiri.** Klik tiga simpul dan cek isi, caption, CTA, serta rute berubah serentak. Gunakan Tab, panah, dan Shift+Tab mengikuti perilaku radio native. Uji di 599, 600, 899, 900 px serta di 360 px. Di setiap lebar, tiga studi kasus bisa ditemukan dari Selected work dan link yang aktif punya tujuan valid.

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
