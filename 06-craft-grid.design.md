# Craft Grid

Spesifikasi satu referensi visual untuk fauziadisaputra.my.id · Bahasa UI Inggris

## 01. Arah visual

Poster putih dengan huruf hitam uppercase dan satu bidang mosaik raster besar. Perhatian bergerak dari headline sangat besar ke warna tegas dan detail sel.

Acuan visual tunggal: [Craft, engineered. by wild](https://craft.wild.as/). Dokumentasi visual: [arsip referensi](https://webarchive.online/site/craft-wild-as).

Gunakan referensi untuk penyusunan warna, tipografi, layout, bentuk panel, arah media, dan ritme halaman. Semua copy utama, proyek, bukti kerja, riwayat, dan kontak berasal dari portofolio Fauzi. Angka dimensi dan HEX adalah spesifikasi yang diusulkan untuk implementasi portofolio. Buat aset, wordmark, dan ilustrasi dari identitas serta materi Fauzi.

### Keputusan visual yang mengikat

- Hero mempunyai dua tingkat. Tingkat atas adalah masthead putih dengan headline dua baris maksimal 8–11 karakter per baris secara visual. Kolom kecil kanan memuat identitas dan link penting.
- Bidang mosaik mengikuti di bawah masthead, flush ke tepi viewport atau container utama. Beri tinggi 44–60vh desktop, dengan sel 10–14 px dan garis putus halus. Gunakan kombinasi kuning #F4C521, merah #DC5029, cobalt #3151CC, dan gelap #161C35 pada gambar saja.
- Komposisi mosaik orisinal menggunakan pola jejak perangkat atau alur data. Buat bentuk diagonal atau melengkung dengan negative space putih agar gambar tetap terbaca saat diam.
- Selected work lanjut sebagai daftar editorial hitam-putih berbaris, dengan thumbnail besar. Bagian tentang Fauzi menggunakan tipografi sans yang lebar serta sedikit divider.
- Pada 360 px, pisahkan info yang menyempit menjadi baris setelah heading. Mosaik tetap lebar dengan tinggi 210–270 px. Thumbnail muncul pada dokumen biasa tanpa gesture.

### Cara menilai sebelum menambah detail

Hero harus terbaca sebagai teks hitam raksasa pada putih di atas bidang raster penuh warna. Jangan gunakan potret avatar atau tema gelap JLD.

Struktur dokumen mencakup kategori token, tipografi, komponen, dan spacing dari [contoh Context DESIGN.md Generator](https://www.context.dev/free-tools/design-md-generator). Bagian 08–09 mengambil prioritas di atas layout komponen generik jika tampilan perlu penyesuaian khusus.

## 02. Warna, peran semantik, dan kontras

| CSS token | Nilai | Penggunaan |
|---|---|---|
| `--color-bg` | `#FAFAF9` | Latar halaman dan bagian panjang |
| `--color-surface` | `#FFFFFF` | Permukaan panel dan kartu |
| `--color-surface-raised` | `#EFEFEA` | Inset interaktif dan ruang yang membutuhkan kedalaman |
| `--color-text` | `#101010` | Isi utama, heading, dan label tombol sekunder |
| `--color-text-muted` | `#444442` | Caption, deskripsi pendek, tanggal dan stack |
| `--color-border` | `#73736C` | Pemisah, pinggiran elemen statis dan garis dekoratif |
| `--color-accent` | `#233CC3` | CTA utama, link teks dan penanda aktif |
| `--color-on-accent` | `#FFFFFF` | Label yang berada di atas isian accent |
| `--color-focus` | `#1634C3` | Outline fokus pada latar halaman atau panel |
| `--color-accent-hover` | `#1F35AB` | Isi CTA utama saat hover |
| `--color-accent-pressed` | `#162478` | Isi CTA utama saat ditekan |
| `--color-selected` | `#E6EAFD` | Latar state terpilih atau hover halus |
| `--color-error` | `#A32A24` | Pesan error nyata atau tautan yang gagal |
| `--color-success` | `#305F43` | Umpan balik sukses nyata seperti salin email bila fitur ada |
| `--color-media` | `#F8F8F5` | Bidang di belakang gambar, perangkat, dan preview |
| `--color-control-outline` | `var(--color-border)` | Batas kontrol yang bergantung pada garis untuk terlihat. |

Gunakan satu warna aksi primer per kelompok. Untuk link di dalam paragraf, gunakan underline dengan offset 3 px. Warna error dan success harus disertai pesan teks dan hanya tampil saat ada peristiwa nyata. Pasangan yang sudah dihitung di bawah berlaku pada warna solid. Uji ulang jika menggunakan opacity, media, atau warna latar lain.

| Pasangan | Hasil | Target |
|---|---:|---:|
| Teks utama / background | 18.22:1 | 4.5:1 |
| Teks sekunder / surface | 9.76:1 | 4.5:1 |
| Teks sekunder / raised | 8.46:1 | 4.5:1 |
| Teks terpilih / selected | 15.90:1 | 4.5:1 |
| Accent sebagai link / background | 8.02:1 | 4.5:1 |
| Label / CTA utama | 8.38:1 | 4.5:1 |
| Label / CTA hover | 9.74:1 | 4.5:1 |
| Label / CTA pressed | 13.48:1 | 4.5:1 |
| Focus / background | 8.69:1 | 3:1 |
| Focus / surface | 9.08:1 | 3:1 |
| Focus / raised | 7.87:1 | 3:1 |
| Border kontrol / raised | 4.14:1 | 3:1 |

## 03. Tipografi

| Token kelas | Font | 360 / 768 / 1024 / 1440 px | Bobot | Line-height | Tracking |
|---|---|---|---|---|---|
| Display / hero | Inter | 44 / 68 / 90 / 116 px | 550 | 0.97 | -0.035em |
| Page title | Inter | 36 / 48 / 56 / 72 px | 550 | 1.02 | -0.025em |
| Section title | Inter | 30 / 36 / 42 / 48 px | 550 | 1.08 | -0.02em |
| Project title | Inter | 24 / 28 / 32 / 36 px | 550 | 1.12 | -0.015em |
| Small heading | Inter | 18 / 18 / 20 / 20 px | 650 | 1.28 | -0.01em |
| Intro | Inter | 18 / 19 / 20 / 21 px | 400 | 1.48 | 0 |
| Body | Inter | 16 / 17 / 17 / 18 px | 400 | 1.6 | 0 |
| Body small | Inter | 14 / 14 / 15 / 15 px | 400 | 1.55 | 0 |
| Nav / button | Inter | 14 / 15 / 15 / 15 px | 650 | 1.3 | 0 |
| Label / caption | IBM Plex Mono | 12 / 13 / 13 / 13 px | 500 | 1.45 | 0.015em |
| Technical data | IBM Plex Mono | 13 / 13 / 14 / 14 px | 400 | 1.55 | 0 |

Font display memakai fallback system-ui. Body memakai system-ui. Mono memakai ui-monospace. Jika font tidak memiliki bobot yang diminta, ambil bobot terdekat dari font yang dimuat. Pertahankan ukuran berbasis rem dan hormati ukuran font pengguna. Body studi kasus dibatasi 68ch. Intro dibatasi 52ch kecuali konsep menetapkan nilai lebih sempit. Gunakan `text-wrap: balance` untuk judul pendek jika dukungan browser memadai dan `overflow-wrap: anywhere` untuk string teknis panjang.

## 04. Layout, spacing, radius, dan elevation

| Layout | 320–599 px | 600–767 px | 768–1023 px | 1024–1279 px | ≥1280 px |
|---|---:|---:|---:|---:|---:|
| Kolom dasar | 4 | 6 | 8 | 12 | 12 |
| Padding luar | 16 px | 24 px | 32 px | 40 px | 48 px |
| Gap antarkolom | 16 px | 16 px | 20 px | 24 px | 24 px |
| Jarak section | 56 px | 64 px | 72 px | 88 px | 96 px |
| Padding panel | 16 px | 20 px | 24 px | 24 px | 32 px |
| Tinggi minimum header | 56 px | 64 px | 64 px | 72 px | 72 px |

Max-width isi 1320 px, di luar padding viewport. Pakai `minmax(0, 1fr)` pada track. Ukuran di tabel mengacu pada lebar viewport. Perubahan dari layout satu kolom ke komposisi khas terjadi pada 768 px. Pada rentang tablet, terapkan proporsi kolom yang setara atau ikuti ketentuan khusus konsep di bagian 08.

| Token | Nilai | Pemakaian |
|---|---|---|
| space-1, 2, 3 | 4 / 8 / 12 px | Indikator, icon gap, caption |
| space-4, 5, 6 | 16 / 20 / 24 px | Padding kecil, susunan copy, kelompok media |
| space-8, 10, 12 | 32 / 40 / 48 px | Jarak hero, panel, dan detail |
| space-14, 16, 20, 24 | 56 / 64 / 80 / 96 px | Pemisah section dan ruang halaman |
| radius-flat / control / panel / media | 0 / 0 / 0 / 0 px | Sudut garis, tombol, panel, dan media |
| stroke / focus-ring | 1 / 2 px | Border terlihat dan outline fokus |
| elevation-0 | none | Default panel dan kartu |
| elevation-1 | 0 8px 24px #14292914 | Menu overlay bila menumpuk di atas konten |
| layering | header 10, overlay lokal 20, skip link 30 | Simpan fokus dan navigasi di atas bidang visual |

Gunakan focus ring dengan offset 3 px. Outline fokus gelap di atas permukaan terang, dengan offset 3 px. Header boleh menggunakan posisi sticky apabila fokus, target anchor, dan kontrol mobile tetap terlihat. Tetapkan `scroll-margin-block-start: calc(var(--header-height) + 16px)` pada target anchor ketika header sticky aktif.

## 05. CSS dasar untuk diadopsi

Nilai di bawah dapat ditempel sebagai fondasi styling. Gunakan tabel ukuran dan rules konsep untuk variasi komponen. Nama token bisa dipetakan ke konvensi repo.

```css
:root {
  color-scheme: light;
  --color-bg: #FAFAF9;
  --color-surface: #FFFFFF;
  --color-surface-raised: #EFEFEA;
  --color-text: #101010;
  --color-text-muted: #444442;
  --color-border: #73736C;
  --color-accent: #233CC3;
  --color-on-accent: #FFFFFF;
  --color-focus: #1634C3;
  --color-accent-hover: #1F35AB;
  --color-accent-pressed: #162478;
  --color-selected: #E6EAFD;
  --color-error: #A32A24;
  --color-success: #305F43;
  --color-media: #F8F8F5;
  --color-control-outline: var(--color-border);
  --font-display: "Inter", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --display-size: 2.75rem;
  --display-line: 0.97;
  --display-weight: 550;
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
  --radius-control: 0px;
  --radius-panel: 0px;
  --radius-media: 0px;
  --line: 1px;
  --focus-ring: 2px;
  --min-target: 2.75rem;
  --time-fast: 120ms;
  --time-base: 160ms;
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
    --display-size: 4.25rem;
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
    --display-size: 5.625rem;
  }
}

@media (min-width: 80em) {
  :root {
    --gutter: 3rem;
    --section-space: 6rem;
    --panel-pad: 2rem;
    --display-size: 7.25rem;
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

## 08. Komposisi halaman

| Area | Spesifikasi |
|---|---|
| Header | Masthead uppercase hitam, blok identitas dan CTA kecil di kanan. |
| Hero | Mosaik full-bleed dekat masthead. Dominan sel berwarna dengan ruang negatif putih. |
| Selected work dan katalog | Proyek: editorial row putih, thumbnail lebar, pemisah hairline dan deskripsi pendek. |
| Mobile dan tablet | Pada 360 px, pisahkan info yang menyempit menjadi baris setelah heading. Mosaik tetap lebar dengan tinggi 210–270 px. Thumbnail muncul pada dokumen biasa tanpa gesture. |
| CTA | Work dan View résumé sesudah intro. Gunakan label tindakan yang sama di header jika tujuannya sama. |
| Media | Komposisi mosaik orisinal menggunakan pola jejak perangkat atau alur data. Buat bentuk diagonal atau melengkung dengan negative space putih agar gambar tetap terbaca saat diam. |
| Résumé | Gunakan tipe isi dan warna konsep. Mulai profil singkat, pengalaman, pendidikan, skill, lalu kontak/CV. Timeline mengikuti data aktual. |
| Contact | Tiga tindakan publik yang diverifikasi. Sertakan garis pemisah yang mengikuti karakter layout. |

### Copy hero yang siap dipakai

- H1 usulan: “FLUTTER. / MOBILE APPS.”.
- Identitas atau deskripsi pendukung: “Fauzi Adi Saputra”.
- Aturan hirarki: Headline hitam besar pada strip putih, identitas jelas di dekat CTA.
- Intro usulan bila tidak mengulang headline: “I build Flutter apps that work with APIs, on-device models, and location data.”
- Aksi: “Explore work” ke selected work. “View résumé” ke `/resume`. Baris berikutnya dapat menampilkan “Bogor, West Java” bila belum tercantum pada profil.

### Bukti di area kerja

1. LiteNet mengisi entri visual utama. Pilih media yang menunjukkan satu alur pengelolaan kuota atau perangkat.
2. DermaScan memperlihatkan proses dari input contoh ke hasil pemrosesan pada perangkat. Gunakan visual demo berlabel dan dokumentasi teknis yang ada.
3. Sunify menampilkan peta vendor, data cuaca, atau estimasi dari aplikasi. Pilih satu yang mendukung judul dan peran Fauzi.
4. Tampilkan data dan media tiap proyek menggunakan grid ini. Susun URL dan urutan fokus yang sesuai dengan susunan baca.

## 09. Perilaku visual — Mosaic brush

Aksi opsional “Change pattern” mengganti dua pola orisinal yang sudah dirender. Pada pointer, brush lokal bisa memperlihatkan sel sekitar jika prototipe ringan. Pada keyboard dan touch pakai tombol. Hentikan efek dekoratif saat reduced motion. Mosaik statis menjadi fallback.

| State | Implementasi |
|---|---|
| Awal | Identitas, CTA, dan tautan proyek dirender bersama halaman. Media boleh memakai poster terukur. |
| Fokus | Outline 2 px dan offset 3 px. Focus pada tombol atau link yang dapat ditindaklanjuti. |
| Sengaja diaktifkan | Gunakan interaksi di atas. Fokus tidak berpindah kecuali pengguna mengikuti link. |
| Reduced motion | Tampilkan keadaan akhir pada frame yang sama. Teks, CTA, dan navigasi tetap dapat dipakai. |
| Media belum ada | Pertahankan rasio dan pesan proyek. Gunakan aset milik Fauzi yang relevan atau panel teks ringkas. |

### Penerimaan visual

Hero harus terbaca sebagai teks hitam raksasa pada putih di atas bidang raster penuh warna. Jangan gunakan potret avatar atau tema gelap JLD. Bandingkan render pada 1440, 768, dan 360 px dengan komposisi yang ditetapkan pada bagian 01 dan 08.

## 10. Halaman dan struktur konten

### Inventaris konten dari portofolio aktif

Halaman [Home](https://fauziadisaputra.my.id/), [Projects](https://fauziadisaputra.my.id/project), dan [Résumé](https://fauziadisaputra.my.id/resume) ditinjau langsung pada 7 Desember 2026. Gunakan situs dan data repo sebagai sumber isi saat implementasi. Judul marketing dan copy pendek di spesifikasi visual merupakan usulan editorial.

| Sumber | Konten yang ditampilkan | Penempatan |
|---|---|---|
| Home | Fauzi Adi Saputra. “Certified Mobile Apps Developer” dan “Flutter Enthusiast” tampil pada profil saat ini. Bogor, West Java. | Nama dan fokus Flutter pada hero. Bila menyebut sertifikasi di area lain, cek istilah dan detail di CV. |
| Home | Fokus aplikasi mobile Flutter, API integration, Firebase, geolocation, OpenStreetMap, TFLite, MVVM dan Clean Architecture. | Satu kalimat biografi dan bukti teknis yang terkait pada studi kasus. Pindahkan daftar skill lengkap ke résumé atau bagian skill. |
| Home | Curriculum Vitae dan ikon kanal publik. | Pasang CV dan tautan kontak dari tujuan yang sudah ada. Verifikasi href di repo sebelum mengganti ikon menjadi label. |
| Projects | LiteNet, DermaScan, Lumbung Data, EmployMe, Sunify, One Home Farm, Harvest, SimPet. | Gunakan LiteNet, DermaScan, dan Sunify sebagai pilihan editorial homepage. Semua entri tetap muncul di katalog. |
| Résumé | IPB University — Software Engineering Technology, 2022–2026. | Pendidikan dengan periode dan nama program dari halaman résumé. |
| Résumé | PT Telkom Satelit Indonesia — Mobile Developer Internship, Jul–Dec 2025. | Pengalaman. |
| Résumé | PT Kita Bantu Indonesia — Mobile Developer Internship, Feb–Jun 2025. | Pengalaman. |
| Résumé | Hugo Studio — Mobile Developer Internship, Feb–May 2025. | Pengalaman. |
| Résumé | Elite Home Creations — Web Developer Internship, Jul–Sep 2024. | Pengalaman. |
| Résumé | PT Moku Ferment House — Web Developer Internship, Mar–Jun 2024. | Pengalaman. |

### Copy dasar katalog lengkap

| Proyek | Deskripsi ringkas berdasarkan situs |
|---|---|
| LiteNet | “Manage satellite internet quota, devices, and transactions from a Flutter app.” |
| DermaScan | “Explore an on-device image classification workflow built with Flutter and TFLite.” |
| Lumbung Data | “Submit village administrative letters digitally and follow their status.” |
| EmployMe | “Browse job listings and sign in through a Flutter job portal.” |
| Sunify | “Explore local solar options using weather, maps, and cost estimates.” |
| One Home Farm | “Access gardening tools, learning materials, and community features in an Android app.” |
| Harvest | “Explore fruits and vegetables through interactive 3D and augmented reality.” |
| SimPet | “Explore livestock planning and resource estimates in an Android app.” |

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
| DermaScan | “A Flutter app with an on-device image classification workflow.” | Pipeline dan contoh layar hasil menggunakan data sintetis berlabel | Alur input, inferensi TFLite, dan penyajian hasil. Semua angka akurasi perlu sumber |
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
