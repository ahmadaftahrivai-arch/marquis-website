import type { Tx } from '@/lib/i18n'

/**
 * Menu lengkap Marquis Coffee & Eatery, disalin dari buku menu PDF.
 * Harga dalam ribuan rupiah (38 = Rp38.000), sudah termasuk pajak.
 * `code` = nomor pesanan di menu; `iced` / `hot` = kode untuk versi dingin / panas.
 */

export type Variant = { code: string; label: Tx; price: number }

export type Item = {
  code?: string
  name: string
  price: number
  desc?: string
  img?: string
  /** Rekomendasi chef (ikon topi chef di buku menu) */
  chef?: boolean
  /** Bisa pedas / tidak pedas (ikon cabai): tulis di catatan pesanan */
  spicy?: boolean
  iced?: string
  hot?: string
  note?: string
  variants?: Variant[]
}

export type Group = { title?: string; note?: string; items: Item[] }

export type Category = {
  id: string
  label: Tx
  blurb: string
  cover: string
  groups: Group[]
}

const img = (slug: string) => `/food/${slug}.webp`

export const categories: Category[] = [
  {
    id: 'kopi',
    label: { id: 'Kopi', en: 'Coffee' },
    blurb: 'Dari espresso sampai signature racikan barista Marquis.',
    cover: img('mont-blanc'),
    groups: [
      {
        title: 'Americano Series',
        items: [
          { name: 'Espresso', price: 21, hot: '071' },
          { name: 'Espresso On The Rock', price: 21, iced: '072' },
          { name: 'Americano', price: 23, iced: '017', hot: '018' },
          { name: 'Romano', price: 28, iced: '056' },
          { name: 'Mont Blanc', price: 35, iced: '058', img: img('mont-blanc') },
          { name: 'Vietnam Drip', price: 25, iced: '069', hot: '068', img: img('vietnam-drip') },
          { name: 'V60 Manual Brew', price: 28, iced: '027', hot: '028' },
          { name: 'Extra Espresso', price: 9 },
        ],
      },
      {
        title: 'Latte Series',
        items: [
          { name: 'Café Latte', price: 28, iced: '019', hot: '020' },
          { name: 'Café Aren Latte', price: 28, iced: '023', hot: '025' },
          { name: 'Cappuccino', price: 28, iced: '021', hot: '022', img: img('cappuccino') },
          { name: 'Caramel Machiato', price: 32, iced: '033' },
          { name: 'Salted Caramel Latte', price: 32, iced: '035' },
          { name: 'Vanilla Latte', price: 32, iced: '061' },
          { name: 'Tiramisu Latte', price: 32, iced: '053' },
          { name: 'Moccacino', price: 32, iced: '036', hot: '039' },
        ],
      },
      {
        title: 'Signature',
        items: [
          { name: 'Dirty Latte', price: 28, iced: '037' },
          { name: 'Hanami Aerocano', price: 28, iced: '026' },
          { name: 'Hanami Berrycano', price: 28, iced: '038' },
          { name: 'Marquis Cham', price: 32, iced: '050' },
          { name: 'Pink Summer', price: 32, iced: '055', note: 'Non coffee' },
        ],
      },
    ],
  },
  {
    id: 'non-kopi',
    label: { id: 'Non-Kopi & Teh', en: 'Non-Coffee & Tea' },
    blurb: 'Matcha, ube, cokelat, cheese cloud, dan teh segar.',
    cover: img('ube-matcha-latte'),
    groups: [
      {
        title: 'Milk Based',
        items: [
          { name: 'Matcha Latte', price: 28, iced: '009', hot: '010' },
          { name: 'How Ji Cha', price: 28, iced: '015', hot: '016' },
          { name: 'Royal Chocolate', price: 28, iced: '011', hot: '012' },
          { name: 'Milo Milkshake', price: 20, iced: '029', hot: '030' },
          { name: 'Mao Choco Ice', price: 28, iced: '032' },
          { name: 'Ube Latte', price: 28, iced: '067', hot: '066' },
          { name: 'Ube Matcha Latte', price: 35, iced: '057', img: img('ube-matcha-latte') },
          { name: 'Tiramisu Matcha', price: 35, iced: '052' },
        ],
      },
      {
        title: 'Cloud Series',
        items: [
          { name: 'Ube Cheese Cloud', price: 35, iced: '060' },
          { name: 'Choco Cheese Cloud', price: 35, iced: '063' },
          { name: 'Matcha Cheese Cloud', price: 35, iced: '062' },
        ],
      },
      {
        title: 'Flavour Tea',
        items: [
          { name: 'Lemon Tea', price: 23, iced: '005', hot: '006', img: img('lemon-tea') },
          { name: 'Lychee Tea', price: 23, iced: '007' },
          { name: 'Peach Tea', price: 23, iced: '008' },
          { name: 'Butterfly Pea Tea', price: 25, iced: '059', img: img('butterfly-pea-tea') },
          { name: 'Thai Milk Tea', price: 25, iced: '070', img: img('thai-milk-tea') },
          { name: 'Peppermint Tea', price: 25, iced: '065' },
          { name: 'Teh Manis', price: 12, iced: '001', hot: '002' },
          { name: 'Teh Tawar', price: 10, iced: '003', hot: '004' },
          { name: 'Air Mineral', price: 10, iced: '031' },
        ],
      },
    ],
  },
  {
    id: 'camilan',
    label: { id: 'Camilan', en: 'Snacks' },
    blurb: 'Teman ngobrol: gurih, renyah, dan enak dibagi.',
    cover: img('mix-platter'),
    groups: [
      {
        items: [
          { code: '327', name: 'Spicy Tofu', price: 25, img: img('spicy-tofu'), desc: 'Tahu crispy dengan siraman cabai pedas gurih.' },
          { code: '329', name: 'Veggie Spring Roll', price: 25, desc: 'Lumpia isi sayuran segar, nikmat dengan cocolan saus.' },
          { code: '303', name: 'Pempek Crispy', price: 27, img: img('pempek-crispy'), desc: 'Adonan ikan yang digoreng renyah dengan cuko Palembang.' },
          { code: '325', name: 'Garlic Bread', price: 20, img: img('garlic-bread'), desc: 'Roti panggang asin gurih khas Italia.' },
          { code: '326', name: 'Chez Chicken', price: 35, img: img('chez-chicken'), desc: 'Ayam krispi dengan topping keju mozzarella lumer.' },
          { code: '309', name: 'Mix Platter', price: 38, img: img('mix-platter'), desc: 'Chicken nugget, sosis, dan french fries untuk saling berbagi.' },
          { code: '301', name: 'Risol Mayonaise', price: 18, img: img('risol-mayonaise'), desc: 'Sosis, mayo, dan potongan telur dibalut kulit risol yang lembut.' },
          { code: '333', name: 'Cordon Bleu Bites', price: 30, img: img('cordon-bleu-bites'), desc: 'Olahan ayam ala Marquis dengan smoked beef dan keju meleleh di dalamnya.' },
          { code: '305', name: 'French Fries', price: 25 },
          { code: '306', name: 'Nugget Platter + Fries', price: 28 },
          { code: '307', name: 'Sausage Platter + Fries', price: 28 },
          { code: '308', name: 'Omelette Platter + Fries', price: 28 },
        ],
      },
      {
        title: 'Kids Meal',
        items: [
          { code: '335', name: 'Kids Meal Cordon Bleu', price: 32, img: img('kids-meal-cordon-bleu'), desc: 'Nasi dengan chicken cordon bleu dan butter corn.' },
          { code: '336', name: 'Kids Meal ala Pacific', price: 28, img: img('kids-meal-pacific'), desc: 'Nasi putih dengan sosis sapi, scrambled egg, dan butter corn.' },
        ],
      },
    ],
  },
  {
    id: 'manis',
    label: { id: 'Manis', en: 'Sweets' },
    blurb: 'Sweet corners: dari pisang bakar sampai tiramisu bertanda M.',
    cover: img('classic-tiramisu'),
    groups: [
      {
        items: [
          { code: '602', name: 'Classic Tiramisu', price: 38, img: img('classic-tiramisu'), desc: 'Satu slice tiramisu lembut dengan taburan kakao berbentuk huruf M.' },
          { code: '332', name: 'Ice Cream Toast', price: 25, img: img('ice-cream-toast'), desc: 'Roti bakar bertemu creamy ice cream, berpadu saus karamel.' },
          { code: '331', name: 'Banana Sundae', price: 25, img: img('banana-sundae'), desc: 'Perpaduan pisang dan ice cream vanila bertabur cokelat meriah.' },
          { code: '316', name: 'Pisang Goreng', price: 18, img: img('pisang-goreng') },
          {
            name: 'Roti Bakar',
            price: 20,
            img: img('roti-bakar'),
            variants: [
              { code: '311', label: { id: 'Cokelat', en: 'Chocolate' }, price: 20 },
              { code: '312', label: { id: 'Keju Susu', en: 'Cheese & Milk' }, price: 20 },
              { code: '315', label: { id: 'Cokelat Keju', en: 'Chocolate Cheese' }, price: 22 },
            ],
          },
          {
            name: 'Pisang Bakar',
            price: 20,
            img: img('pisang-bakar'),
            variants: [
              { code: '318', label: { id: 'Cokelat', en: 'Chocolate' }, price: 20 },
              { code: '319', label: { id: 'Keju', en: 'Cheese' }, price: 20 },
              { code: '320', label: { id: 'Cokelat Keju', en: 'Chocolate Cheese' }, price: 23 },
            ],
          },
          {
            name: 'Pisang Gulung',
            price: 22,
            img: img('pisang-gulung'),
            variants: [
              { code: '321', label: { id: 'Cokelat', en: 'Chocolate' }, price: 22 },
              { code: '322', label: { id: 'Keju', en: 'Cheese' }, price: 22 },
              { code: '323', label: { id: 'Cokelat Keju', en: 'Chocolate Cheese' }, price: 25 },
            ],
          },
        ],
      },
      {
        title: 'Tiramisu Whole',
        note: 'Cocok untuk hantaran & perayaan',
        items: [
          { code: '603', name: 'Tiramisu Whole M', price: 125, img: img('tiramisu-whole'), desc: 'Kotak persegi ukuran 14 cm.' },
          { code: '605', name: 'Tiramisu Whole L', price: 225, desc: 'Kotak persegi ukuran 18 cm.' },
        ],
      },
    ],
  },
  {
    id: 'nusantara',
    label: { id: 'Nusantara', en: 'Indonesian' },
    blurb: 'Rempah, kuah, dan bakaran khas berbagai daerah di Indonesia.',
    cover: img('iga-sapi-bakar'),
    groups: [
      {
        items: [
          { code: '233', name: 'Iga Sapi Bakar', price: 75, img: img('iga-sapi-bakar'), chef: true, desc: 'Iga sapi dibakar dengan saus kecap, disajikan dengan kuah kaldu sapi yang segar.' },
          { code: '234', name: 'Marquis Soto Betawi', price: 60, img: img('marquis-soto-betawi'), chef: true, desc: 'Soto khas Jakarta dengan daging sapi pilihan dan kuah santan yang gurih.' },
          { code: '215', name: 'Tongseng Kambing', price: 65, img: img('tongseng-ayam'), chef: true, spicy: true, desc: 'Daging kambing kuah rempah dengan kol, tomat, dan daun bawang.' },
          { code: '216', name: 'Nasgor Kambing', price: 55, img: img('nasgor-kambing'), chef: true, spicy: true, desc: 'Nasi goreng kaya rempah dengan daging kambing beraroma harum.' },
          { code: '211', name: 'Mie Tek Tek', price: 38, img: img('mie-tek-tek'), chef: true, spicy: true, desc: 'Mie goreng khas Jawa dengan bakso sapi, sosis, telur, dan sayuran.' },
          { code: '232', name: 'Sop Iga Sapi', price: 75, img: img('sop-iga-sapi'), desc: 'Iga sapi pilihan dengan kentang, wortel, dan tomat.' },
          { code: '235', name: 'Soto Mie ala Marquis', price: 50, img: img('soto-mie-ala-marquis'), desc: 'Soto khas Bogor: kuah kaldu sapi, daging sapi, risol, mie, emping, tomat.' },
          { code: '222', name: 'Lamb Stir Fry', price: 65, img: img('lamb-stir-fry'), spicy: true, desc: 'Daging kambing oseng manis pedas khas Marquis. Must try!' },
          { code: '207', name: 'Tongseng Ayam', price: 45, img: img('tongseng-ayam'), spicy: true, desc: 'Daging ayam kuah bumbu rempah khas Jawa Tengah. Gurih dan nikmat.' },
          { code: '212', name: 'Nasi Gila Gokil', price: 38, img: img('nasi-gila-gokil'), spicy: true, desc: 'Nasi manis pedas gurih dengan bakso, sosis, telur, sayuran, dan emping.' },
          { code: '221', name: 'Mie Godog Pacific', price: 38, img: img('mie-godog-pacific'), spicy: true, desc: 'Mie kuah khas Jawa dengan bakso sapi, sosis, telur, dan sayuran.' },
          { code: '203', name: 'Oriental Fried Rice', price: 38, img: img('oriental-fried-rice'), spicy: true, desc: 'Nasi goreng bumbu oriental dengan ayam karaage, sayur, telur, dan emping.' },
          { code: '225', name: 'Nasi Uduk Taichan', price: 38, img: img('nasi-uduk-taichan'), desc: 'Nasi uduk dengan sate taichan, telur barendo crispy, dan sambal bawang.' },
          { code: '226', name: 'Sate Taichan', price: 28, img: img('sate-taichan'), desc: 'Sate ayam bakar gurih dengan potongan jeruk dan sambal bawang.' },
          { code: '201', name: 'Egg Fried Rice', price: 30, img: img('egg-fried-rice'), spicy: true, desc: 'Nasi goreng kampung telur orak-arik dengan telur barendo dan emping.' },
          { code: '228', name: 'Crunchy Skin', price: 22, img: img('crunchy-skin'), desc: 'Kulit ayam goreng crispy dengan sambal bawang.' },
        ],
      },
    ],
  },
  {
    id: 'asian',
    label: { id: 'Asian Fusion', en: 'Asian Fusion' },
    blurb: 'Katsu, teriyaki, kway teow, dan sambal matah dalam satu meja.',
    cover: img('curry-chicken-katsu'),
    groups: [
      {
        items: [
          { code: '223', name: 'Nasi Aromacik', price: 38, img: img('nasi-aromacik'), chef: true, spicy: true, desc: 'Nasi wangi daun jeruk dengan ayam kriuk sambal bawang.' },
          { code: '210', name: 'Chicken Salted Egg', price: 38, img: img('chicken-salted-egg'), chef: true, spicy: true, desc: 'Ayam krispi berlapis saus kuning telur asin. Pedas lebih enak.' },
          { code: '217', name: 'Curry Chicken Katsu', price: 38, img: img('curry-chicken-katsu'), desc: 'Renyah di luar, juicy di dalam, dengan saus kari spesial Marquis.' },
          { code: '205', name: 'Chicken Teriyaki', price: 38, img: img('chicken-teriyaki'), desc: 'Ayam karaage dengan saus teriyaki manis asin.' },
          { code: '202', name: 'Butter Rice Crispy Matah', price: 35, img: img('butter-rice-crispy-matah'), desc: 'Nasi mentega gurih dengan kulit ayam crunchy dan sambal matah.' },
          { code: '238', name: 'Beef Kway Teow', price: 45, img: img('beef-kway-teow'), desc: 'Kway teow dengan telur, daging sapi, sayuran, dan kuah gurih.' },
          { code: '250', name: 'Fried Kway Teow', price: 40, img: img('fried-kway-teow'), desc: 'Kway teow goreng dengan telur, bakso sapi, dan bakso ikan.' },
          { code: '209', name: 'Dory Matah', price: 45, img: img('dory-matah'), desc: 'Dori fillet renyah dengan sambal matah khas Bali.' },
        ],
      },
    ],
  },
  {
    id: 'western',
    label: { id: 'Western', en: 'Western' },
    blurb: 'Pasta, steak, burger, dan salad Mediterania.',
    cover: img('grilled-chicken-steak'),
    groups: [
      {
        items: [
          { code: '227', name: 'Grilled Dory Pasta', price: 45, img: img('grilled-dory-pasta'), chef: true, desc: 'Pasta saus lemon garlic butter dengan grilled dory yang bikin ketagihan.' },
          { code: '206', name: 'Spaghetti Carbonara', price: 40, img: img('spaghetti-carbonara'), chef: true, desc: 'Saus keju creamy dengan topping garlic bread.' },
          { code: '220', name: 'Grilled Chicken Steak', price: 48, img: img('grilled-chicken-steak'), chef: true, desc: 'Ayam smoky tinggi protein dengan pilihan saus black pepper atau mushroom.' },
          { code: '230', name: 'Mediterranean Chicken Salad', price: 38, img: img('mediterranean-chicken-salad'), chef: true, desc: 'Sayuran segar dan dada ayam panggang dengan saus salad Mediterania.' },
          { code: '218', name: 'Spaghetti Aglio Olio', price: 42, img: img('spaghetti-aglio-olio'), spicy: true, desc: 'Garlic dan olive oil dengan ayam grilled dan garlic bread.' },
          { code: '208', name: 'Fish & Fries', price: 52, img: img('fish-and-fries'), desc: 'Dori fillet renyah dengan kentang goreng dan salad.' },
          { code: '239', name: 'Marquis Chicken Burger', price: 33, img: img('marquis-chicken-burger'), desc: 'Burger ayam dengan saus ala Marquis, sayuran, dan keju.', note: 'Tambah telur +7K · double cheese +5K · french fries +20K' },
          { code: '219', name: 'Chez Sausage Hotdog', price: 28, img: img('chez-sausage-hotdog'), desc: 'Sosis dan keju dipanggang dalam roti bun dengan saus mayo.' },
          { code: '231', name: 'Mediterranean Egg Salad', price: 30, img: img('mediterranean-egg-salad'), desc: 'Sayuran segar dan telur rebus dengan saus salad Mediterania.' },
        ],
      },
    ],
  },
  {
    id: 'tambahan',
    label: { id: 'Tambahan', en: 'Extras' },
    blurb: 'Nasi, sambal, dan pelengkap.',
    cover: img('beans'),
    groups: [
      {
        items: [
          { code: '501', name: 'Nasi Putih', price: 8 },
          { code: '503', name: 'Nasi Uduk', price: 12 },
          { code: '505', name: 'Nasi Jeruk', price: 12 },
          { code: '509', name: 'Butter Rice', price: 12 },
          { code: '506', name: 'Sambal Matah', price: 7 },
          { code: '507', name: 'Sambal Bawang', price: 7 },
          { code: '508', name: 'Emping 1 porsi', price: 7 },
          { code: '510', name: 'Steak Sauce', price: 7 },
          { code: '511', name: 'Cuko Pempek', price: 7 },
          { code: '512', name: 'Risol extra 1 pc', price: 7 },
          { code: '502', name: 'Telor Ayam', price: 7, note: 'Ceplok matang / ½ matang · rebus matang / ½ matang · dadar barendo' },
        ],
      },
    ],
  },
]

export const allItems = categories.flatMap((c) =>
  c.groups.flatMap((g) => g.items.map((item) => ({ ...item, category: c.id, group: g.title }))),
)

export const chefPicks = allItems.filter((i) => i.chef && i.img)

export const formatK = (n: number) => `${n}K`
export const formatRp = (n: number) => `Rp${new Intl.NumberFormat('id-ID').format(n * 1000)}`
