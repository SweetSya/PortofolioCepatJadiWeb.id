export const promos = [
  {
    id: 'promo-dp-ringan',
    slug: 'promo-dp-ringan-tenor-panjang-jatim',
    title: 'Program DP Mulai 15% & Tenor Hingga 5 Tahun',
    badge: 'Hot Deal',
    validUntil: '31 Desember 2026',
    image: '/images/hero-jaecoo.jpg',
    summary:
      'Miliki lini JAECOO J5 EV, J7 SHS, hingga J8 SHS ARDIS dengan skema uang muka ringan, bunga kompetitif, dan persetujuan kredit cepat khusus wilayah Surabaya & Jawa Timur.',
    description:
      'Nikmati kemudahan memiliki SUV modern JAECOO melalui kerja sama resmi dengan berbagai lembaga pembiayaan terkemuka. Tersedia pilihan paket DP rendah, angsuran fleksibel, serta bunga spesial untuk pembelian bulan ini.',
    applicableModels: ['J5 EV Comfort', 'J5 EV Premium', 'J7 SHS', 'J7 AWD', 'J8 ARDIS', 'J8 SHS ARDIS'],
    terms: [
      'Berlaku untuk pemesanan (SPK) melalui Dealer Resmi JAECOO Surabaya Jawa Timur.',
      'Persetujuan pembiayaan mengikuti hasil verifikasi leasing rekanan.',
      'Bonus kaca film premium dan karpet set asli JAECOO selama periode promo.',
      'Harga OTR mengikuti domisili STNK wilayah Jawa Timur.',
    ],
  },
  {
    id: 'promo-free-wall-charger',
    slug: 'gratis-home-wall-charger-ev-shs',
    title: 'Gratis AC Wall Charger 7 kW + Instalasi Standar',
    badge: 'EV & SHS',
    validUntil: '31 Desember 2026',
    image: '/images/models/j5-ev.jpg',
    summary:
      'Setiap pembelian unit JAECOO J5 EV, J7 SHS, atau J8 SHS berhak mendapatkan paket pengisian daya di rumah tanpa repot.',
    description:
      'Pengalaman berkendara listrik dan Super Hybrid dimulai dari garasi rumah Anda. Dapatkan perangkat Home Wall Charger resmi beserta survei dan instalasi kelistrikan standar oleh teknisi tersertifikasi.',
    applicableModels: ['J5 EV Comfort', 'J5 EV Premium', 'J7 SHS', 'J8 SHS ARDIS'],
    terms: [
      'Berlaku untuk pembelian tunai maupun kredit selama kuota tersedia.',
      'Instalasi mencakup kabel standar hingga 10 meter dari panel MCB utama.',
      'Garansi resmi perangkat Wall Charger mengikuti ketentuan pabrikan.',
    ],
  },
  {
    id: 'promo-trade-in',
    slug: 'program-tukar-tambah-cashback-spesial',
    title: 'Program Tukar Tambah (Trade-In) Semua Merek + Bonus Jasa Servis',
    badge: 'Trade-In',
    validUntil: '31 Desember 2026',
    image: '/images/showroom-jaecoo.jpg',
    summary:
      'Tukar kendaraan lama Anda dengan harga appraisal kompetitif, proses transparan di tempat, ditambah gratis jasa servis berkala.',
    description:
      'Tim appraisal rekanan kami siap menilai kendaraan lama Anda secara objektif—baik di showroom maupun kunjungan langsung ke rumah Anda di area Surabaya, Sidoarjo, Gresik, dan Malang.',
    applicableModels: ['Semua Lini Model JAECOO'],
    terms: [
      'Menerima semua merek mobil penumpang dengan kelengkapan dokumen BPKB & STNK.',
      'Nilai tukar tambah dapat langsung digunakan sebagai DP pembelian unit baru JAECOO.',
      'Bonus gratis jasa servis berkala hingga 4 tahun / 60.000 km.',
    ],
  },
]

export function getPromoBySlug(slug) {
  return promos.find((p) => p.slug === slug)
}
