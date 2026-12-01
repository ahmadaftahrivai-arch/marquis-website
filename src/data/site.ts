/** Info Marquis Coffee & Eatery (dari buku menu & Instagram resmi). */
import type { Lang, Tx } from '@/lib/i18n'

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
  { label: { id: 'Senin – Jumat', en: 'Mon – Fri' } as Tx, days: [1, 2, 3, 4, 5], open: 10, close: 22 },
  { label: { id: 'Sabtu – Minggu', en: 'Sat – Sun' } as Tx, days: [6, 0], open: 8, close: 22 },
]

/** Status buka berdasarkan waktu Cirebon (WIB), bukan zona waktu pengunjung. */
export function openStatus(lang: Lang = 'id', now = new Date()) {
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
    short: lang === 'en' ? (isOpen ? 'Open now' : 'Closed now') : isOpen ? 'Buka sekarang' : 'Sedang tutup',
    text:
      lang === 'en'
        ? isOpen
          ? `Open now · closes ${pad(today.close)}`
          : h < today.open
            ? `Closed · opens ${pad(today.open)} today`
            : `Closed · opens ${pad(tomorrow.open)} tomorrow`
        : isOpen
          ? `Buka sekarang · tutup ${pad(today.close)}`
          : h < today.open
            ? `Tutup · buka ${pad(today.open)} hari ini`
            : `Tutup · buka besok ${pad(tomorrow.open)}`,
  }
}

/**
 * Galeri suasana. Untuk mengganti foto: taruh file baru di /public/gallery/
 * (disarankan JPG/WebP, sisi panjang ±1600 px) lalu ubah `src` di sini.
 * `size`: 'big' = 2x2, 'tall' = 1x2, 'wide' = 2x1, kosong = 1x1.
 * Semua foto interior asli dari pemilik.
 */
export type GalleryItem = { src: string; label: Tx; size?: 'big' | 'tall' | 'wide' }

export const gallery: GalleryItem[] = [
  { src: '/gallery/jendela-kolam.webp', label: { id: 'Meja di jendela lengkung, menghadap kolam renang', en: 'Table by an arched window overlooking the pool' }, size: 'big' },
  { src: '/gallery/bar-lorong.webp', label: { id: 'Bar dan lorong dengan logo Marquis', en: 'The bar and hallway with the Marquis sign' }, size: 'tall' },
  { src: '/gallery/mural-gunung.webp', label: { id: 'Ruang utama dengan mural gunung bercahaya', en: 'Main hall with the glowing mountain mural' }, size: 'tall' },
  { src: '/gallery/rooftop-kolam.webp', label: { id: 'Rooftop menghadap kolam renang', en: 'Rooftop overlooking the pool' }, size: 'tall' },
  { src: '/gallery/ruang-makan.webp', label: { id: 'Ruang makan dengan lengkung hijau dan booth', en: 'Dining room with green arches and booths' }, size: 'big' },
  { src: '/gallery/area-kolam.webp', label: { id: 'Area duduk di tepi kolam', en: 'Poolside seating' }, size: 'tall' },
  { src: '/gallery/deretan-jendela.webp', label: { id: 'Deretan meja di tepi jendela lengkung', en: 'Tables along the arched windows' }, size: 'tall' },
  { src: '/gallery/pintu-lengkung.webp', label: { id: 'Sudut dengan pintu lengkung', en: 'A corner with an arched door' }, size: 'tall' },
  { src: '/gallery/rooftop-teras.webp', label: { id: 'Teras rooftop dengan lampu gantung', en: 'Rooftop terrace with string lights' }, size: 'big' },
]

/** Layanan (terlihat dari Instagram & buku menu). */
export type Service = {
  title: Tx
  desc: Tx
  img: string
  cutout?: boolean
  info?: Tx
  photos?: { src: string; label: Tx }[]
}

export const services: Service[] = [
  {
    title: { id: 'VIP Room', en: 'VIP Room' },
    desc: { id: 'Ruang privat untuk keluarga, teman, atau rekan kerja.', en: 'A private room for family, friends, or colleagues.' },
    img: '/vip/vip-room.webp',
    info: { id: '10–30 pax · mulai Rp500rb / 3 jam', en: '10–30 pax · from Rp500k / 3 hours' },
    photos: [
      { src: '/vip/poster-intro.webp', label: { id: 'VIP Room Marquis', en: 'VIP Room Marquis' } },
      { src: '/vip/poster-vip-1.webp', label: { id: 'VIP Room 1 · 10–12 pax · min. order Rp500rb / 3 jam', en: 'VIP Room 1 · 10–12 pax · min. spend Rp500k / 3 hours' } },
      { src: '/vip/poster-vip-2.webp', label: { id: 'VIP Room 2 · 10–12 pax · min. order Rp500rb / 3 jam', en: 'VIP Room 2 · 10–12 pax · min. spend Rp500k / 3 hours' } },
      { src: '/vip/poster-vip-1-2.webp', label: { id: 'VIP Room 1 & 2 digabung · 25–30 pax · min. order Rp1jt / 3 jam', en: 'VIP Room 1 & 2 combined · 25–30 pax · min. spend Rp1M / 3 hours' } },
    ],
  },
  {
    title: { id: 'Romantic Dinner', en: 'Romantic Dinner' },
    desc: { id: 'Makan malam berdua dengan meja yang ditata khusus.', en: 'Dinner for two at a specially set table.' },
    img: '/romantic/romantic-dinner.webp',
    info: { id: '3 paket · mulai Rp325rb / 2 orang', en: '3 packages · from Rp325k for 2' },
    photos: [
      { src: '/romantic/poster-intro.webp', label: { id: 'Romantic Dinner Package', en: 'Romantic Dinner Package' } },
      { src: '/romantic/poster-count.webp', label: { id: 'Count Package · Rp325rb / 2 orang', en: 'Count Package · Rp325k for 2' } },
      { src: '/romantic/poster-earl.webp', label: { id: 'Earl Package · Rp325rb / 2 orang', en: 'Earl Package · Rp325k for 2' } },
      { src: '/romantic/poster-duke.webp', label: { id: 'Duke Package · Rp350rb / 2 orang', en: 'Duke Package · Rp350k for 2' } },
    ],
  },
  {
    title: { id: 'Tiramisu Whole', en: 'Whole Tiramisu' },
    desc: { id: 'Tiramisu utuh 14 & 18 cm untuk perayaan atau hantaran.', en: 'Whole 14 & 18 cm tiramisu for celebrations or gifts.' },
    img: '/food/tiramisu-whole.webp',
    cutout: true,
    info: { id: '14 cm Rp125rb · 18 cm Rp225rb', en: '14 cm Rp125k · 18 cm Rp225k' },
  },
]

/**
 * Ulasan Google Maps (disalin apa adanya dari tab Ulasan, Des 2026; semua bintang 5).
 * Teks yang terpotong "Lainnya" di Google tidak ditambah. Teks ulasan tidak diterjemahkan (kutipan asli).
 */
export const googleRating = 4.9

export const reviews = [
  { name: 'Dian W.', guide: true, when: { id: '5 bulan lalu', en: '5 months ago' }, text: 'Udah 3 kali ke sini karena nyaman dan bersih tempatnya, enak makanannya, pelayanan ramah. Cocok buat acara kumpul sama teman atau keluarga, pokoknya recomended. Ga bosen balik lagi ke sini. Sukses marquis ..' },
  { name: 'Fiko H.', guide: true, when: { id: '4 bulan lalu', en: '4 months ago' }, text: 'NASI AROMACIK REKOMENNNNNNN makanan enak, tempatnya juga nyaman bgt, ac nya dinginnnn penting. Ramah semuaaa. Kudu cobainnn' },
  { name: 'Edwin W.', guide: true, when: { id: '5 bulan lalu', en: '5 months ago' }, text: 'Tempatnya nyaman, bersih. Makanannya enak2, penyajiannya cepat, pelayanannya ramah' },
  { name: 'Shofi N.', guide: true, when: { id: '5 bulan lalu', en: '5 months ago' }, text: 'sukaak tempatnya nyaman, servicenya oke, makan minumnya enak2, cozyyy very recommended' },
  { name: 'Agung C. P.', guide: false, when: { id: '5 bulan lalu', en: '5 months ago' }, text: 'Luar biasa menu makannya enk dan gurih bgt rasanya. Layanananya ramah baik murah senyum buat staf² nya.... Pkoknya hrs datang lagi ini sama keluarga' },
  { name: 'Leni T.', guide: false, when: { id: '5 bulan lalu', en: '5 months ago' }, text: 'Tempat nya nyaman makanan nya enak enak. Poko nya recommended bgt buat nyantai/nongkrong sama temen' },
  { name: 'Tio A. P.', guide: false, when: { id: '3 bulan lalu', en: '3 months ago' }, text: 'Makanannya enak dan harganya wort it, next time kesini lg' },
]
