export const promos = [
  {
    id: 'promo-bunga-spesial-bmw',
    slug: 'program-bunga-spesial-dan-dp-ringan-bmw-jakarta',
    title: 'Program Bunga Spesial & Cicilan Fleksibel BMW Financial Services',
    badge: 'Featured Offer',
    validUntil: '31 Desember 2026',
    image: '/images/hero-bmw.jpg',
    summary:
      'Nikmati skema pembiayaan eksklusif tenor 1–5 tahun, DP fleksibel, dan proses persetujuan prioritas untuk seluruh lini BMW Ready Stock di Jakarta.',
    description:
      'Miliki kendaraan BMW impian Anda dengan kemudahan pembayaran tunai maupun kredit melalui BMW Financial Services dan rekanan bank terkemuka. Tim Business Consultant kami membantu proses pemberkasan dari awal hingga serah terima unit di rumah Anda.',
    applicableModels: ['BMW 320i M Sport', 'BMW 330i M Sport Pro', 'BMW 520i M Sport', 'BMW X1', 'BMW X3', 'BMW X5'],
    terms: [
      'Berlaku untuk pemesanan resmi melalui Dealer Resmi BMW Jakarta.',
      'Sudah termasuk BMW Service Inclusive 5 Tahun & BMW Warranty 5 Tahun.',
      'Ketersediaan warna & diskon NIK menyesuaikan stok unit berjalan.',
    ],
  },
  {
    id: 'promo-bmwi-wallbox',
    slug: 'paket-bmw-i-wallbox-plus-instalasi-jakarta',
    title: 'Bonus BMW i Wallbox + Instalasi Standar untuk Lini BMW Electric',
    badge: 'BMW i Electric',
    validUntil: '31 Desember 2026',
    image: '/images/models/bmw-ev-i.jpg',
    summary:
      'Setiap pembelian BMW iX1, i5, iX, atau i7 dilengkapi perangkat pengisian daya rumah BMW i Wallbox beserta survei dan instalasi resmi.',
    description:
      'Beralih ke kendaraan listrik mewah tanpa khawatir pengisian daya. Dapatkan paket BMW i Wallbox resmi beserta garansi baterai tegangan tinggi 8 tahun / 160.000 km dan bebas aturan ganjil-genap Jakarta.',
    applicableModels: ['BMW iX1 eDrive20', 'BMW i5 eDrive40', 'BMW iX xDrive45', 'BMW i7 xDrive60'],
    terms: [
      'Termasuk survei kelistrikan lokasi rumah/kantor wilayah DKI Jakarta & Bodetabek.',
      'Garansi baterai HV resmi BMW Indonesia 8 tahun atau 160.000 km.',
    ],
  },
  {
    id: 'promo-trade-in-bmw',
    slug: 'program-trade-in-bmw-premium-selection',
    title: 'Program Trade-In Semua Merek & Appraisal Cepat di Lokasi Anda',
    badge: 'Trade-In',
    validUntil: '31 Desember 2026',
    image: '/images/models/bmw-suv-x.jpg',
    summary:
      'Tukar tambah kendaraan lama Anda dengan harga appraisal kompetitif yang dapat langsung menjadi uang muka BMW baru.',
    description:
      'Tim appraisal kami siap berkunjung langsung ke rumah atau kantor Anda di Jakarta untuk mengevaluasi kendaraan lama secara transparan dan cepat.',
    applicableModels: ['Semua Lini Model BMW & BMW M'],
    terms: [
      'Menerima tukar tambah BMW maupun merek premium lainnya dengan dokumen lengkap.',
      'Proses serah terima dapat dijadwalkan bersamaan dengan pengiriman unit BMW baru.',
    ],
  },
]

export function getPromoBySlug(slug) {
  return promos.find((p) => p.slug === slug)
}
