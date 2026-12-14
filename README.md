# Interactive Birthday Card 🎉

Aplikasi web kartu ucapan ulang tahun interaktif bergaya *mobile-first* yang dirancang khusus untuk dibuka lewat layar HP.

## Fitur & Alur
1. **Gift** – Kotak kado interaktif dengan animasi goyang (*tap to open*).
2. **Gift Open** – Animasi buka kado dengan efek konfeti sementara.
3. **Special Greetings** – Halaman ucapan ulang tahun lengkap dengan animasi ornamen ringan.
4. **Make a Wish & Tiup Lilin** – Animasi api lilin, hitung mundur otomatis (`3-2-1`), dan selebrasi setelah lilin padam.
5. **Photographer & Flash** – Transisi efek kilatan kamera (*flash*) otomatis.
6. **Photo Frame** – Tampilan kolase foto bergaya *photobooth*.
7. **A Little Reminder** – Amplop interaktif berisi pesan singkat.
8. **Closing & Replay** – Halaman penutup pembuat beserta tombol putar ulang.

## Teknologi yang Digunakan
* **React + Vite**
* **Framer Motion** (`framer-motion`) untuk animasi transisi dan interaksi
* **Canvas Confetti** (`canvas-confetti`) untuk efek partikel konfeti
* **CSS** untuk *layout mobile-first* dan animasi ringan

## Cara Menjalankan di Lokal
```bash
# 1. Install dependencies
npm install

# 2. Jalankan server development
npm run dev

# 3. Build untuk produksi
npm run build
