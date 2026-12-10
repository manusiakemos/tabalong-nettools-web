# Situs web Tabalong NetTools

Situs produk Tabalong NetTools: beranda, halaman unduhan, kebijakan privasi, dan ketentuan penggunaan. Dibangun dengan Astro sebagai situs statis tanpa kode sisi server, dan di-host di Cloudflare sebagai static assets di `https://nettools.tabalongkab.go.id`.

Aplikasinya ada di [manusiakemos/tabalong-nettools](https://github.com/manusiakemos/tabalong-nettools).

## Halaman

| Indonesia (utama) | Inggris         | Isi                                                                                                               |
| ----------------- | --------------- | ----------------------------------------------------------------------------------------------------------------- |
| `/`               | `/en/`          | Beranda: hero dengan tangkapan layar aplikasi, sembilan alat, tiga tampilan lebih dekat, privasi, pertanyaan umum |
| `/unduh/`         | `/en/download/` | Installer desktop dari GitHub Releases, status toko aplikasi, catatan pemasangan                                  |
| `/privasi/`       | `/en/privacy/`  | Kebijakan privasi                                                                                                 |
| `/ketentuan/`     | `/en/terms/`    | Ketentuan penggunaan                                                                                              |
| `404.html`        |                 | Halaman tidak ditemukan, dua bahasa                                                                               |

## Struktur

| Path                  | Isi                                                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `src/pages/`          | Satu berkas tipis per rute; semuanya hanya merender templat dengan `lang`                                                                |
| `src/templates/`      | Markup halaman: `HomePage`, `DownloadPage`, `LegalPage`, `NotFoundPage`                                                                  |
| `src/i18n/`           | `id.ts` adalah kamus sumber; `en.ts` wajib mengikuti bentuknya (tipenya `typeof id`). `index.ts` memetakan nama rute ke path tiap bahasa |
| `src/lib/releases.ts` | Membaca rilis terbaru aplikasi dari GitHub saat build (dengan unit test di `releases.test.ts`)                                           |
| `src/lib/site.ts`     | URL repositori, status toko aplikasi (`STORE_URLS`), tanggal pembaruan halaman hukum (`LEGAL_UPDATED`)                                   |
| `src/styles/`         | `global.css` dan `antigravity/tokens.css`                                                                                                |
| `src/assets/app/`     | Tangkapan layar aplikasi                                                                                                                 |
| `scripts/brand/`      | Sumber ikon dan gambar OG, serta `build.mjs` untuk membuatnya ulang                                                                      |

Desainnya mengikuti aplikasi: `antigravity/tokens.css` adalah salinan identik dari `app/src/styles/antigravity/tokens.css` di repositori aplikasi. Salin ulang berkas itu dari sana kalau token berubah.

## Menjalankan

Butuh Node 22.23.4 atau lebih baru.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # hasilnya di dist/
npm run preview    # menayangkan dist/
```

## Pemeriksaan

```sh
npm run check          # astro sync + astro check (tipe)
npm test               # unit test parser rilis (node:test)
npm run format:check   # Prettier
npm run build
```

CI (`.github/workflows/ci.yml`) menjalankan semuanya untuk setiap pull request dan setiap push ke `main`.

## Deploy

Deploy lewat GitHub Actions (`.github/workflows/deploy.yml`), berjalan saat ada push ke `main`, saat dijalankan manual, dan saat menerima event `repository_dispatch` bertipe `nettools-release`.

Penyiapan sekali:

1. Buat API token di Cloudflare dengan izin **Workers Scripts: Edit** (templat _Edit Cloudflare Workers_ sudah cukup).
2. Simpan dua secret di repositori ini:

   ```sh
   gh secret set CLOUDFLARE_API_TOKEN -R manusiakemos/tabalong-nettools-web
   gh secret set CLOUDFLARE_ACCOUNT_ID -R manusiakemos/tabalong-nettools-web
   ```

   Workflow sengaja gagal dengan pesan yang jelas kalau salah satu belum ada.

3. Jalankan deploy pertama: `gh workflow run deploy.yml -R manusiakemos/tabalong-nettools-web`. Situs langsung tersedia di alamat `workers.dev` milik Worker tersebut.
4. Pasang domain di dashboard Cloudflare: Workers & Pages, `tabalong-nettools-web`, Settings, Domains & Routes, lalu tambahkan custom domain `nettools.tabalongkab.go.id`. Zona `tabalongkab.go.id` harus berada di akun yang sama; DNS dan sertifikatnya dibuat otomatis.

Build ulang otomatis saat aplikasi merilis versi baru: job _Publish release_ di workflow rilis aplikasi mengirim `repository_dispatch` ke repositori ini. Itu memakai secret `WEB_DEPLOY_PAT` di repositori aplikasi, yaitu token fine-grained yang hanya boleh mengakses repositori ini dengan izin **Contents: Read and write**:

```sh
gh secret set WEB_DEPLOY_PAT -R manusiakemos/tabalong-nettools
```

Tanpa secret itu workflow rilis tetap jalan; hanya pemicu build ulang situsnya yang dilewati. Workflow _Deploy_ juga bisa dijalankan manual kapan saja.

## Content Security Policy

Situs mengirim CSP lewat tag `<meta>` yang dibuat Astro (`security.csp` di `astro.config.mjs`): skrip dan gaya inline diizinkan lewat hash sha256, bukan `'unsafe-inline'`, dan semua aset lain harus berasal dari situs ini. Arahan `frame-ancestors 'none'` tidak bisa lewat `<meta>`, jadi ia ada di `public/_headers` bersama `X-Frame-Options`.

Astro menghitung hash untuk skrip dan gaya yang diprosesnya. Skrip yang disematkan sebagai teks mentah harus di-hash sendiri, seperti skrip tema di `src/layouts/Base.astro`:

```astro
Astro.csp?.insertScriptHash(`sha256-${createHash('sha256').update(source).digest('base64')}`);
```

`_headers` juga mengirim `Cache-Control: ... no-transform`. Zona `tabalongkab.go.id` memakai Web Analytics dengan pemasangan otomatis, dan tanpa header ini Cloudflare menyuntikkan skrip analitik ke setiap halaman, yang bertentangan dengan kebijakan privasi dan diblokir CSP.

Kalau menambah skrip atau gaya inline, buka situs hasil build dan periksa konsol: ada pelanggaran CSP kalau muncul pesan "Refused to ...".

## Data unduhan

Saat build, `src/lib/releases.ts` memanggil `GET /repos/manusiakemos/tabalong-nettools/releases/latest` dan memilih installer dari nama berkas bundel Tauri:

| Rilis               | Nama berkas                                                                          |
| ------------------- | ------------------------------------------------------------------------------------ |
| macOS Apple silicon | `Tabalong NetTools_<versi>_aarch64.dmg`                                              |
| macOS Intel         | `Tabalong NetTools_<versi>_x64.dmg`                                                  |
| Windows             | `Tabalong NetTools_<versi>_x64-setup.exe`, `Tabalong NetTools_<versi>_x64_en-US.msi` |

Belum ada rilis (jawaban 404) bukan kegagalan: halaman unduhan menampilkan "Rilis pertama belum terbit". Kegagalan lain (misalnya batas laju API) menggagalkan build, supaya situs tidak diam-diam menampilkan status yang salah. CI dan workflow deploy meneruskan `GITHUB_TOKEN` agar tidak kena batas laju.

Tautan App Store dan Play Store dikosongkan di `STORE_URLS` (`src/lib/site.ts`) sampai aplikasinya terbit di toko. Isi keduanya, dan halaman unduhan otomatis mengganti "Segera hadir" dengan tombolnya.

## Teks halaman hukum

Kebijakan privasi dan ketentuan penggunaan ada di `src/i18n/id.ts` (`privacyPolicy` dan `terms`) dengan terjemahannya di `en.ts`. Isinya diturunkan dari PRD aplikasi, README, dan teks di dalam aplikasi; kalau perilaku aplikasi berubah, ubah teksnya sekaligus dan naikkan `LEGAL_UPDATED`.

## Aset merek

`favicon.svg` di `public/` adalah sumber ikon. Gambar OG dan PNG ikon dibuat ulang dengan:

```sh
npm run assets
```

Butuh Chrome atau Chromium (set `CHROME` kalau bukan di lokasi bawaan macOS). Tangkapan layar di `src/assets/app/` diambil dari aplikasi (`tauri dev` di macOS, jendela 1100×900 dan 390×800, layar Retina) dengan bilah judul jendela terpotong; ganti berkasnya dengan tangkapan layar baru bernama sama kalau tampilan aplikasi berubah.

## Lisensi

MIT, sama seperti aplikasinya. Hak cipta Diskominfo Kabupaten Tabalong.
