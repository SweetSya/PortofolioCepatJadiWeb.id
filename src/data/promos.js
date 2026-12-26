export const promos = [
  {
    id: 'promo-dp-ringan-xl7-fronx',
    slug: 'promo-dp-ringan-suzuki-xl7-hybrid-dan-fronx-ketapang',
    title: 'Promo DP Ringan 15% & Cashback Spesial XL7 Hybrid & Suzuki Fronx',
    badge: 'Promo Unggulan',
    validUntil: '31 Desember 2026',
    image: '/images/models/suzuki-fronx.jpg',
    summary:
      'Miliki SUV keluarga XL7 Hybrid maupun coupe-SUV terbaru Suzuki Fronx dengan skema DP ringan mulai 15%, tenor hingga 5 tahun, dan bonus kaca film + talang air.',
    description:
      'Program pembiayaan resmi Suzuki Ketapang bekerja sama dengan Suzuki Finance Indonesia (SUFI) dan rekanan leasing terkemuka. Berkas dapat kami jemput langsung ke rumah atau kantor Anda di area Ketapang & Kayong Utara.',
    applicableModels: ['Suzuki New XL7 Hybrid', 'Suzuki Fronx', 'All New Ertiga Hybrid', 'Grand Vitara'],
    terms: [
      'Berlaku untuk pembelian tunai maupun kredit melalui Dealer Resmi Suzuki Ketapang.',
      'Sudah termasuk Gratis Jasa Servis s/d 50.000 km & Garansi Baterai SHVS 8 Tahun.',
      'Besarnya cashback/diskon menyesuaikan tipe dan stok unit berjalan.',
    ],
  },
  {
    id: 'promo-niaga-new-carry',
    slug: 'paket-usaha-new-carry-pick-up-ketapang',
    title: 'Paket Usaha New Carry Pick-Up & APV: Cicilan Ringan + Gratis Kirim Unit',
    badge: 'Armada Niaga',
    validUntil: '31 Desember 2026',
    image: '/images/models/suzuki-carry.jpg',
    summary:
      'Solusi armada usaha UMKM, logistik, dan perkebunan Ketapang. Tersedia paket DP terjangkau, proses persetujuan cepat, dan potongan khusus pembelian fleet.',
    description:
      'Tingkatkan produktivitas usaha Anda bersama Suzuki New Carry Pick-Up & APV Blind Van. Tim kami membantu penuh pemberkasan perorangan maupun badan usaha (CV/PT/Koperasi) di seluruh wilayah Ketapang.',
    applicableModels: ['Suzuki New Carry Pick-Up (Flat/Wide Deck)', 'Suzuki APV Blind Van & Arena'],
    terms: [
      'Tersedia program pembelian satuan maupun corporate/fleet perkebunan.',
      'Layanan antar unit menjangkau Delta Pawan, Kendawangan, Sandai, Nanga Tayap, hingga Kayong Utara.',
    ],
  },
  {
    id: 'promo-trade-in-suzuki',
    slug: 'program-tukar-tambah-auto-value-ketapang',
    title: 'Tukar Tambah Semua Merek (Trade-In) ke Mobil Suzuki Baru',
    badge: 'Trade-In',
    validUntil: '31 Desember 2026',
    image: '/images/models/suzuki-xl7.jpg',
    summary:
      'Tukar kendaraan lama Anda semua merek dengan appraisal harga kompetitif yang dapat langsung dipakai sebagai uang muka Suzuki impian.',
    description:
      'Proses penilaian transparan tanpa repot. Sales Consultant Suzuki Ketapang siap membantu pengecekan kendaraan lama Anda sekaligus mengurus proses peralihan ke unit baru.',
    applicableModels: ['Seluruh Lini Mobil Suzuki (Passenger & Commercial)'],
    terms: [
      'Menerima tukar tambah Suzuki maupun merek lain dengan kelengkapan dokumen sah.',
      'Extra cashback trade-in berlaku untuk model Hybrid pilihan.',
    ],
  },
]

export function getPromoBySlug(slug) {
  return promos.find((p) => p.slug === slug)
}
