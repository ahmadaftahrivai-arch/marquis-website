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
 * Semua foto interior asli dari pemilik.
 */
export type GalleryItem = { src: string; label: string; size?: 'big' | 'tall' | 'wide' }

export const gallery: GalleryItem[] = [
  { src: '/gallery/jendela-kolam.webp', label: 'Meja di jendela lengkung, menghadap kolam renang', size: 'big' },
  { src: '/gallery/bar-lorong.webp', label: 'Bar dan lorong dengan logo Marquis', size: 'tall' },
  { src: '/gallery/mural-gunung.webp', label: 'Ruang utama dengan mural gunung bercahaya', size: 'tall' },
  { src: '/gallery/rooftop-kolam.webp', label: 'Rooftop menghadap kolam renang', size: 'tall' },
  { src: '/gallery/ruang-makan.webp', label: 'Ruang makan dengan lengkung hijau dan booth', size: 'big' },
  { src: '/gallery/area-kolam.webp', label: 'Area duduk di tepi kolam', size: 'tall' },
  { src: '/gallery/deretan-jendela.webp', label: 'Deretan meja di tepi jendela lengkung', size: 'tall' },
  { src: '/gallery/pintu-lengkung.webp', label: 'Sudut dengan pintu lengkung', size: 'tall' },
  { src: '/gallery/rooftop-teras.webp', label: 'Teras rooftop dengan lampu gantung', size: 'big' },
]

/** Layanan (terlihat dari Instagram & buku menu). */
export type Service = {
  title: string
  desc: string
  img: string
  cutout?: boolean
  info?: string
  photos?: { src: string; label: string }[]
}

export const services: Service[] = [
  {
    title: 'VIP Room',
    desc: 'Ruang privat untuk keluarga, teman, atau rekan kerja.',
    img: '/vip/vip-room.webp',
    info: '10–30 pax · mulai Rp500rb / 3 jam',
    photos: [
      { src: '/vip/poster-intro.webp', label: 'VIP Room Marquis' },
      { src: '/vip/poster-vip-1.webp', label: 'VIP Room 1 · 10–12 pax · min. order Rp500rb / 3 jam' },
      { src: '/vip/poster-vip-2.webp', label: 'VIP Room 2 · 10–12 pax · min. order Rp500rb / 3 jam' },
      { src: '/vip/poster-vip-1-2.webp', label: 'VIP Room 1 & 2 digabung · 25–30 pax · min. order Rp1jt / 3 jam' },
    ],
  },
  {
    title: 'Romantic Dinner',
    desc: 'Makan malam berdua dengan meja yang ditata khusus.',
    img: '/romantic/romantic-dinner.webp',
    info: '3 paket · mulai Rp325rb / 2 orang',
    photos: [
      { src: '/romantic/poster-intro.webp', label: 'Romantic Dinner Package' },
      { src: '/romantic/poster-count.webp', label: 'Count Package · Rp325rb / 2 orang' },
      { src: '/romantic/poster-earl.webp', label: 'Earl Package · Rp325rb / 2 orang' },
      { src: '/romantic/poster-duke.webp', label: 'Duke Package · Rp350rb / 2 orang' },
    ],
  },
  {
    title: 'Tiramisu Whole',
    desc: 'Tiramisu utuh 14 & 18 cm untuk perayaan atau hantaran.',
    img: '/food/tiramisu-whole.webp',
    cutout: true,
  },
]

/**
 * Ulasan Google Maps (disalin apa adanya dari tab Ulasan, Des 2026; semua bintang 5).
 * Teks yang terpotong "Lainnya" di Google tidak ditambah.
 */
export const googleRating = 4.9

export const reviews = [
  { name: 'Dian W.', guide: true, when: '5 bulan lalu', text: 'Udah 3 kali ke sini karena nyaman dan bersih tempatnya, enak makanannya, pelayanan ramah. Cocok buat acara kumpul sama teman atau keluarga, pokoknya recomended. Ga bosen balik lagi ke sini. Sukses marquis ..' },
  { name: 'Fiko H.', guide: true, when: '4 bulan lalu', text: 'NASI AROMACIK REKOMENNNNNNN makanan enak, tempatnya juga nyaman bgt, ac nya dinginnnn penting. Ramah semuaaa. Kudu cobainnn' },
  { name: 'Edwin W.', guide: true, when: '5 bulan lalu', text: 'Tempatnya nyaman, bersih. Makanannya enak2, penyajiannya cepat, pelayanannya ramah' },
  { name: 'Shofi N.', guide: true, when: '5 bulan lalu', text: 'sukaak tempatnya nyaman, servicenya oke, makan minumnya enak2, cozyyy very recommended' },
  { name: 'Agung C. P.', guide: false, when: '5 bulan lalu', text: 'Luar biasa menu makannya enk dan gurih bgt rasanya. Layanananya ramah baik murah senyum buat staf² nya.... Pkoknya hrs datang lagi ini sama keluarga' },
  { name: 'Leni T.', guide: false, when: '5 bulan lalu', text: 'Tempat nya nyaman makanan nya enak enak. Poko nya recommended bgt buat nyantai/nongkrong sama temen' },
  { name: 'Tio A. P.', guide: false, when: '3 bulan lalu', text: 'Makanannya enak dan harganya wort it, next time kesini lg' },
]
