# Marquis Coffee & Eatery · konsep website

> **Konsep desain untuk portofolio, bukan situs resmi Marquis.** Logo, menu, foto, dan info diambil dari buku menu PDF dan Instagram publik [@marquiscoffeeeatery](https://instagram.com/marquiscoffeeeatery). Sebelum dipublikasikan dengan domain sendiri atau ditawarkan sebagai situs resmi, minta izin pemilik Marquis.

**Stack:** Vite · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Base UI) · Motion (motion.dev) · anime.js v4

![Marquis website: laptop & HP](docs/mockups/01-hero.jpg)

| | |
|---|---|
| ![Halaman di HP](docs/mockups/02-mobile-pages.jpg) | ![Menu digital](docs/mockups/03-digital-menu.jpg) |
| ![Signature & ulasan](docs/mockups/04-signature-reviews.jpg) | ![Instagram](docs/mockups/05-instagram.jpg) |

---

## Studi kasus singkat

### Masalah
- Menu Marquis berupa **PDF 20 halaman (±3 MB)**. Berat dibuka di HP, tidak bisa dicari, dan teksnya kecil.
- Info penting (jam buka, alamat lantai 2, aturan, reservasi) tersebar di Instagram dan WhatsApp.
- Daya tarik utama tempat ini (view kolam renang, VIP room, romantic dinner) hanya terlihat kalau orang menggulir feed Instagram.

### Solusi
| Kebutuhan tamu | Jawaban di website |
|---|---|
| "Ada menu apa? Harganya berapa?" | Halaman **/menu**: slider kategori layar penuh (geser, panah, atau keyboard ←/→), lalu **/menu/nusantara** dst. berisi 108 item |
| "Yang enak apa?" | **Signature**: 11 rekomendasi chef, gulir horizontal |
| "Lagi buka nggak?" | Status **Buka/Tutup real-time** berdasarkan WIB, bukan zona waktu pengunjung |
| "Mau pesan meja" | Satu tombol **Reservasi → WhatsApp** dengan pesan otomatis |
| "Ada layanan apa?" | **Layanan**: VIP Room, Romantic Dinner, Tiramisu Whole |
| "Tempatnya kayak apa?" | **Galeri suasana** bento + lightbox (klik, geser, Esc) |
| Turis / tamu asing | Tombol **ID / EN** di navbar: seluruh teks berganti bahasa, pilihan diingat di perangkat |
| "Bagus nggak?" | **Ulasan**: rating 4,9 Google Maps + 7 ulasan asli yang berjalan pelan |
| "Di mana tepatnya?" | Peta Google + tombol petunjuk arah |
| Pengunjung di HP | **Bar aksi melayang** (Menu · Reservasi) yang muncul setelah hero, menu navigasi layar penuh |

### Prinsip desain
Minim tulisan: biarkan foto makanan, warna brand, dan gerakan yang bercerita. Deskripsi menu, kode pesanan, dan aturan tetap ada di data (`src/data/`) kalau nanti dibutuhkan.

### Identitas visual
Diturunkan langsung dari buku menu: **hijau zamrud** `#0b4434`, **emas** `#d9a441`, **marmer** (tekstur asli dari PDF), bingkai garis emas ganda, pembatas ✦, serta **Playfair Display** untuk judul. Logo burung di-*trace* menjadi **SVG vektor** sehingga tajam di layar apa pun dan bisa dianimasikan.

### Detail motion
- **anime.js**: logo burung "digambar" garis demi garis lalu terisi gradasi emas dan melayang; judul hero muncul kata demi kata (`splitText`); pita feed Instagram berjalan (berhenti saat disentuh kursor).
- **Motion**: piring di hero mengikuti kursor (parallax berlapis) dan piring utama berputar pelan; section Signature menempel dan bergeser horizontal mengikuti scroll, piring ikut berputar; pil tab menu bergeser (`layoutId`); kartu muncul bergiliran.
- Semua animasi menghormati **`prefers-reduced-motion`**.

### Aksesibilitas & performa
- Lighthouse (simulasi HP): Performance 80–88, Accessibility 96–100, Best Practices 100, SEO 92.
- Gambar responsif (`srcset`, versi 160–800 px dibuat oleh `scripts/make-variants.py`), kode tiap halaman dipisah (lazy + prefetch saat idle), tanpa Base UI (tombol & panel HP ditulis ringan).
- `lang="id"`, slider bisa dipakai dengan keyboard, tombol berlabel, harga dibacakan "Rp38.000".
- Foto menu dari PDF diekstrak dengan latar transparan, dipangkas, dan dikompres ke **WebP** (rata-rata 30 KB per foto), dimuat *lazy*.

---

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil statis di dist/
```

## Struktur

```
src/data/menu.ts   ← seluruh menu (nama, kode, harga, iced/hot, chef, pedas, foto)
src/data/site.ts   ← kontak, jam buka, aturan, suasana, post Instagram
src/data/bird.ts   ← logo burung (path SVG hasil trace)
public/food/       ← foto menu (WebP transparan, dari PDF)
src/pages/         ← /menu (slider kategori), /menu/:kategori, /layanan, /galeri, /kontak
src/lib/router.tsx ← router mini (History API)
src/lib/i18n.tsx   ← dwibahasa ID/EN (teks data memakai { id, en })
public/gallery/    ← foto interior asli (atur lewat `gallery` di src/data/site.ts)
public/vip/, public/romantic/ ← foto & poster layanan
```

## Catatan untuk versi produksi
- Foto minuman hanya dipasang pada menu yang jelas cocok (Mont Blanc, Vietnam Drip, Cappuccino, Ube Matcha Latte, teh). Konfirmasi ke pemilik untuk sisanya.
- Harga mengikuti buku menu PDF; perbarui `src/data/menu.ts` kalau ada perubahan.

## Deploy
Vercel / Cloudflare Pages: import repo ini, build `npm run build`, output `dist` (terdeteksi otomatis).
