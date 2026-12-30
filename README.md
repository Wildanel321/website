# Koperasi Saafari Abadi

Website profil resmi statis untuk **Koperasi Saafari Abadi** (koperasi simpan pinjam), dibangun dengan React, Vite, React Router DOM, Framer Motion, Lucide React, dan React Helmet Async.

Situs ini tidak menggunakan backend, database, maupun server Node.js pada lingkungan produksi. Seluruh informasi disimpan pada file konfigurasi JavaScript terpusat agar mudah diperbarui.

## Fitur Utama

- Hero layar penuh dengan dukungan video latar eksternal (`autoplay`, `muted`, `loop`, `playsinline`, tombol jeda/putar, fallback poster gambar, deteksi koneksi lambat/saveData, dan dukungan `prefers-reduced-motion`).
- Navigasi lengket responsif (transparan di atas hero beranda, solid hijau zamrud saat digulir atau di halaman dalam) dengan menu mobile yang dapat ditutup dengan tombol `Escape`.
- Seluruh halaman lengkap:
  - Beranda (`/`)
  - Tentang Kami (`/tentang-kami`)
  - Layanan (`/layanan`)
  - Keanggotaan (`/keanggotaan`)
  - Pengurus & Pengawas (`/pengurus`)
  - Berita & Publikasi (`/berita` dan `/berita/:slug`)
  - Galeri & Lightbox (`/galeri`)
  - Kontak (`/kontak`)
  - Kebijakan Privasi (`/kebijakan-privasi`)
  - Halaman 404 (`*`)
- Formulir kontak dengan validasi input sisi klien yang meneruskan pesan ke WhatsApp atau aplikasi email (`mailto:`) tanpa mengklaim pesan terkirim sebelum pengguna mengirimnya di aplikasi tujuan.
- Tanpa data fiktif: angka statistik, nominal simpanan, tarif jasa, tenor, alamat, nomor kontak, nama/foto pengurus, serta jadwal operasional ditandai jelas sebagai placeholder sampai data resmi diisi.

## Struktur Direktori

```text
public/
  images/
    logo-koperasi.png       # Logo koperasi (ganti dengan vektor/PNG bersih bila tersedia)
    hero-poster.jpg         # Poster fallback hero section
    editorial-interior.jpg  # Ilustrasi interior bernuansa zamrud & batu kapur
    editorial-services.jpg  # Ilustrasi administrasi simpan pinjam
  favicon.svg
  robots.txt
  sitemap.xml
src/
  components/               # Komponen reusable (Navbar, Footer, VideoBackground, Lightbox, dll.)
  data/                     # Konfigurasi konten terpusat
    profile.js              # Identitas, logo, hero videoUrl, kontak, statistik, visi-misi
    services.js             # Simpanan pokok/wajib/sukarela, pinjaman, FAQ
    membership.js           # Syarat, manfaat, kewajiban, prosedur, dokumen
    management.js           # Susunan pengurus dan pengawas
    news.js                 # Artikel edukasi & pengumuman
    gallery.js              # Dokumentasi & kategori galeri
  hooks/                    # useScrollPosition, usePrefersReducedMotion
  pages/                    # Halaman React Router
  styles/index.css          # Design tokens, layout responsif, aksesibilitas
  utils/contact.js          # Utilitas tautan WhatsApp, mailto, dan validasi URL video
  App.jsx
  main.jsx
```

## Instalasi & Menjalankan Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Konfigurasi Konten Penting

1. **URL Video Hero (`src/data/profile.js`)**
   Isi properti `hero.videoUrl` dengan tautan langsung file `.mp4` atau `.webm` (jangan gunakan URL tontonan YouTube). Selama kosong atau gagal dimuat, gambar poster `public/images/hero-poster.jpg` tetap tampil penuh.

2. **Logo Koperasi (`public/images/logo-koperasi.png`)**
   Logo saat ini diunduh dari tautan yang diberikan pengguna. Apabila versi vektor/PNG tanpa watermark sudah tersedia, timpa file `public/images/logo-koperasi.png` atau ubah `logoUrl` di `src/data/profile.js`.

3. **Kontak, WhatsApp, Email & Google Maps (`src/data/profile.js`)**
   - `contact.whatsappNumber`: format internasional tanpa tanda `+`, contoh `"6281234567890"`.
   - `contact.email`: contoh `"info@koperasisaafariabadi.id"`.
   - `contact.address`: alamat lengkap kantor.
   - `contact.mapsEmbedUrl`: nilai `src` dari iframe sematan Google Maps.

4. **Layanan, Pengurus, Berita, dan Galeri**
   Edit langsung file pada folder `src/data/`. Pastikan nominal simpanan, tarif jasa, tenor, nama pengurus, foto resmi, dan legalitas diisi hanya dari dokumen resmi yang sudah disahkan.

## Deployment

Hasil `npm run build` berada pada folder `dist/` dan dapat diunggah ke platform static hosting seperti Vercel, Netlify, atau Cloudflare Pages.

Karena menggunakan client-side routing (`BrowserRouter`), pastikan hosting mengarahkan seluruh rute yang tidak ditemukan ke `/index.html` (SPA fallback).

### Contoh `vercel.json` (opsional)

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
