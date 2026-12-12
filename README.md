# Aladin Tour — Multi-page Website

## Struktur
- `index.html` — Beranda
- `tentang.html` — Tentang Kami
- `layanan.html` — Layanan
- `insight.html` — Insight & data pemasaran
- `kontak.html` — Formulir kontak
- `css/style.css` — Desain responsif
- `js/main.js` — Interaksi website

## Menjalankan di VS Code
1. Ekstrak folder ZIP.
2. Buka folder `aladin-tour-website` di Visual Studio Code.
3. Buka `index.html` dengan ekstensi Live Server, atau klik dua kali untuk membuka di browser.

## Sebelum dipublikasikan
- Periksa kembali semua data pada halaman Insight dengan infografis sumber.
- Tambahkan nomor WhatsApp resmi pada `js/main.js` (cari `https://wa.me/?text=` dan ganti menjadi `https://wa.me/62XXXXXXXXXX?text=`).
- Tambahkan email dan akun media sosial resmi pada halaman Kontak.
- Ganti angka/teks placeholder jika ada informasi perusahaan yang lebih baru.

## Upload ke repository GitHub
Salin isi folder ini ke folder repository `aladin-tour`, lalu jalankan:
```bash
git add .
git commit -m "Upgrade Aladin Tour website"
git push
```
Pastikan `index.html` tetap berada di root repository untuk GitHub Pages.
