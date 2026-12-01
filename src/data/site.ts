/** Info Marquis Coffee & Eatery (dari buku menu & Instagram resmi). */

export const site = {
  name: 'Marquis',
  full: 'Marquis Coffee & Eatery',
  whatsapp: '6287792993058',
  phone: '0877-9299-3058',
  instagram: 'marquiscoffeeeatery',
  address: 'Jl. Dewi Sartika No. 8 (Lantai 2)',
  area: 'Tukmudal, Sumber, Kab. Cirebon',
  mapsQuery: 'Marquis Coffee & Eatery, Jl. Dewi Sartika No. 8, Tukmudal, Sumber, Cirebon',
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`
export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
export const igLink = `https://instagram.com/${site.instagram}`

/** Jam buka. day: 0 = Minggu ... 6 = Sabtu. */
export const hours = [
  { label: 'Senin – Jumat', days: [1, 2, 3, 4, 5], open: 10, close: 22 },
  { label: 'Sabtu – Minggu', days: [6, 0], open: 8, close: 22 },
]

/** Status buka berdasarkan waktu Cirebon (WIB), bukan zona waktu pengunjung. */
export function openStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const h = Number(get('hour')) % 24 + Number(get('minute')) / 60
  const today = hours.find((x) => x.days.includes(day))!
  const isOpen = h >= today.open && h < today.close
  const tomorrow = hours.find((x) => x.days.includes((day + 1) % 7))!
  const pad = (n: number) => `${String(n).padStart(2, '0')}.00`
  return {
    day,
    rowIndex: hours.indexOf(today),
    isOpen,
    text: isOpen
      ? `Buka sekarang · tutup ${pad(today.close)}`
      : h < today.open
        ? `Tutup · buka ${pad(today.open)} hari ini`
        : `Tutup · buka besok ${pad(tomorrow.open)}`,
  }
}

export const mission = {
  id: 'Marquis adalah wadah bagi semua orang untuk datang, berkumpul, bersosialisasi, merayakan hari spesial sembari menikmati makanan & minuman yang disediakan.',
  en: 'A place for everyone to come, gather, socialize, and celebrate special days.',
}

export const quotes = [
  { text: 'Life is like a cup of coffee. It’s all about how you enjoy it.' },
  { text: 'A recipe has no soul. You, as the chef, must bring soul to the recipe.', by: 'Thomas Keller' },
]

export const rules = [
  { title: 'Tanpa makanan dari luar', desc: 'Mohon tidak membawa makanan dan minuman dari luar.' },
  { title: 'Tanpa hewan peliharaan', desc: 'Demi kenyamanan semua tamu, hewan peliharaan belum bisa ikut masuk.' },
  { title: 'Saling menghargai', desc: 'Marquis milik bersama. Jaga kenyamanan sesama pengunjung.' },
]

/**
 * Galeri suasana. Untuk mengganti foto: taruh file baru di /public/gallery/
 * (disarankan JPG/WebP, sisi panjang ±1600 px) lalu ubah `src` di sini.
 * `size`: 'big' = 2x2, 'tall' = 1x2, 'wide' = 2x1, kosong = 1x1.
 * Sementara masih memakai potongan post Instagram (resolusi rendah).
 */
export type GalleryItem = { src: string; label: string; size?: 'big' | 'tall' | 'wide' }

export const gallery: GalleryItem[] = [
  { src: '/ig/view-kolam.webp', label: 'View kolam & kota', size: 'big' },
  { src: '/ig/booth-hijau.webp', label: 'Booth hijau', size: 'tall' },
  { src: '/ig/signature-drinks.webp', label: 'Signature drinks' },
  { src: '/ig/mont-blanc.webp', label: 'Mont Blanc' },
  { src: '/ig/interior-mural.webp', label: 'Mural gunung', size: 'wide' },
  { src: '/ig/private-space.webp', label: 'Meja panjang', size: 'tall' },
  { src: '/ig/kolam-renang.webp', label: 'Kolam renang' },
  { src: '/ig/rooftop.webp', label: 'Area semi-outdoor', size: 'wide' },
  { src: '/ig/tiramisu.webp', label: 'Classic tiramisu' },
]

/** Layanan (terlihat dari Instagram & buku menu). `wa` = pesan pembuka WhatsApp. */
export const services = [
  {
    title: 'VIP Room',
    desc: 'Ruang privat untuk keluarga, teman, atau rekan kerja.',
    img: '/ig/vip-room.webp',
    wa: 'Halo Marquis, saya mau tanya soal VIP Room.',
  },
  {
    title: 'Romantic Dinner',
    desc: 'Makan malam berdua dengan meja yang ditata khusus.',
    img: '/ig/romantic-dinner.webp',
    wa: 'Halo Marquis, saya mau tanya paket Romantic Dinner.',
  },
  {
    title: 'Tiramisu Whole',
    desc: 'Tiramisu utuh 14 & 18 cm untuk perayaan atau hantaran.',
    img: '/food/tiramisu-whole.webp',
    cutout: true,
    wa: 'Halo Marquis, saya mau pesan Tiramisu Whole.',
  },
]
