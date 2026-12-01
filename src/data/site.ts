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

/** Hal yang terlihat dari feed Instagram Marquis. */
export const spaces = [
  {
    title: 'View kolam & kota',
    desc: 'Duduk di lantai dua, menghadap kolam renang dan langit Sumber.',
    img: '/ig/view-kolam.webp',
  },
  {
    title: 'VIP Room',
    desc: 'Ruang privat untuk kumpul keluarga, teman, atau rekan kerja.',
    img: '/ig/vip-room.webp',
  },
  {
    title: 'Romantic Dinner',
    desc: 'Paket makan malam berdua dengan meja yang ditata khusus.',
    img: '/ig/romantic-dinner.webp',
  },
  {
    title: 'Booth hijau yang cozy',
    desc: 'Jendela melengkung, mural gunung, dan sofa hijau zamrud.',
    img: '/ig/booth-hijau.webp',
  },
]

export const igPosts = [
  { img: '/ig/kolam-renang.webp', alt: 'Kolam renang dilihat dari Marquis' },
  { img: '/ig/mont-blanc.webp', alt: 'Try our Mont Blanc' },
  { img: '/ig/private-space.webp', alt: 'Meja panjang untuk acara privat' },
  { img: '/ig/tiramisu.webp', alt: 'Tiramisu disiram saus' },
  { img: '/ig/nusantara.webp', alt: 'Menu Nusantara Marquis' },
  { img: '/ig/signature-drinks.webp', alt: 'Marquis signature drinks' },
  { img: '/ig/interior-mural.webp', alt: 'Interior dengan mural gunung' },
  { img: '/ig/pov-steak.webp', alt: 'Grilled chicken steak' },
  { img: '/ig/rooftop.webp', alt: 'Area duduk semi-outdoor' },
  { img: '/ig/best-seller.webp', alt: 'Best seller menu' },
]
