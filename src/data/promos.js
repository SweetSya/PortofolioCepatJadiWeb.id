export const promos = [
  {
    id: 'promo-bulan-ini',
    slug: 'promo-bulan-ini-byd-jakarta',
    title: 'Hot Deals Bulan Ini: DP Ringan 15% & Bunga Spesial EV',
    badge: 'Hot Deals',
    validUntil: '31 Desember 2026',
    image: '/images/hero-byd.jpg',
    summary:
      'Nikmati paket pembiayaan khusus untuk seluruh lini BYD Sealion 7, Seal, Atto 3, Dolphin, M6, hingga Atto 1 di seluruh cabang resmi BYD Jakarta & Jabodetabek.',
    description:
      'Program kepemilikan kendaraan listrik BYD Jakarta menghadirkan uang muka ringan, pilihan tenor fleksibel hingga 60 bulan, serta gratis biaya jasa perawatan berkala sesuai ketentuan pabrikan.',
    applicableModels: ['BYD Sealion 7', 'BYD Seal', 'BYD Atto 3', 'BYD Dolphin', 'BYD M6', 'BYD Atto 1'],
    terms: [
      'Berlaku untuk pemesanan melalui seluruh cabang resmi BYD Jakarta.',
      'Harga OTR menyesuaikan wilayah domisili STNK pembeli.',
      'Persetujuan pembiayaan mengikuti hasil verifikasi leasing rekanan resmi.',
    ],
  },
  {
    id: 'promo-home-charging',
    slug: 'paket-home-wall-charger-instalasi',
    title: 'Paket AC Wall Charger 7 kW + Instalasi Standar di Rumah',
    badge: 'Home Charging',
    validUntil: '31 Desember 2026',
    image: '/images/models/byd-sealion7.jpg',
    summary:
      'Kemudahan pengisian daya harian langsung dari garasi rumah Anda melalui survei dan pemasangan tersertifikasi tim BYD Jakarta.',
    description:
      'Isi ulang daya BYD Anda dengan nyaman semalaman di rumah. Dapatkan paket perangkat Home Wall Charger resmi dan bantuan koordinasi tambah daya listrik PLN.',
    applicableModels: ['BYD Sealion 7', 'BYD Seal', 'BYD Atto 3', 'BYD M6', 'BYD TiTAN 7 DM'],
    terms: [
      'Instalasi standar mencakup penarikan kabel hingga 10 meter dari panel MCB utama.',
      'Survei kelistrikan dilakukan sebelum pengiriman unit kendaraan.',
    ],
  },
  {
    id: 'promo-fleet-tradein',
    slug: 'program-trade-in-dan-corporate-fleet',
    title: 'Program Trade-In Semua Merek & Solusi Corporate Fleet EV',
    badge: 'Trade-In & Fleet',
    validUntil: '31 Desember 2026',
    image: '/images/models/byd-m6.jpg',
    summary:
      'Tukar kendaraan lama Anda dengan harga appraisal transparan atau rencanakan elektrifikasi armada perusahaan bersama BYD Jakarta.',
    description:
      'Dapatkan penawaran khusus untuk pengadaan armada perusahaan (BYD M6, Atto 3, Dolphin) serta kemudahan tukar tambah kendaraan lama langsung menjadi uang muka unit baru BYD.',
    applicableModels: ['Semua Lini Model BYD & DM-i'],
    terms: [
      'Appraisal dapat dilakukan di cabang BYD Jakarta terdekat atau kunjungan ke lokasi Anda.',
      'Tersedia skema khusus pengadaan fleet minimal 3 unit.',
    ],
  },
]

export function getPromoBySlug(slug) {
  return promos.find((p) => p.slug === slug)
}
