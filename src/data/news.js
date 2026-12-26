export const newsArticles = [
  {
    id: 'suzuki-news-1',
    slug: 'daftar-harga-mobil-suzuki-ketapang-2026-terlengkap',
    title: 'Update Daftar Harga Mobil Suzuki Ketapang 2026: Dari APV, New Carry hingga Fronx',
    category: 'Info Harga',
    publishedAt: '2026-11-22',
    readTime: '4 menit baca',
    coverImage: '/images/models/suzuki-fronx.jpg',
    excerpt:
      'Simak kisaran harga OTR terbaru seluruh 10 lini Suzuki di Ketapang mulai Rp 187 jutaan untuk APV, Rp 203 jutaan New Carry, hingga Rp 283 jutaan Suzuki Fronx.',
    content: [
      'Suzuki Ketapang menghadirkan 10 lini kendaraan resmi yang mencakup kebutuhan mobil keluarga 7-penumpang, SUV hybrid stylish, off-road 4x4, kendaraan listrik penuh, hingga armada niaga tangguh.',
      'Untuk segmen usaha, Suzuki APV tersedia mulai Rp 187,6 juta dan New Carry Pick-Up mulai Rp 203 juta dengan pilihan bak Flat-Deck dan Wide-Deck. Di segmen keluarga, XL7 Hybrid (mulai Rp 288 juta), All New Ertiga Hybrid (mulai Rp 283 juta), dan coupe-SUV terbaru Suzuki Fronx (mulai Rp 283 juta) menjadi unit paling diminati.',
      'Seluruh pembelian unit baru sudah dilengkapi Gratis Jasa Servis s/d 50.000 km serta Garansi Baterai Lithium-Ion SHVS 8 tahun untuk model Smart Hybrid.',
    ],
  },
  {
    id: 'suzuki-news-2',
    slug: 'keunggulan-suzuki-xl7-hybrid-dan-fronx-untuk-jalan-ketapang',
    title: 'Mengapa XL7 Hybrid & Suzuki Fronx Cocok untuk Kontur Jalan Ketapang?',
    category: 'Smart Hybrid',
    publishedAt: '2026-11-05',
    readTime: '5 menit baca',
    coverImage: '/images/models/suzuki-xl7.jpg',
    excerpt:
      'Kombinasi ground clearance 200 mm, konsumsi BBM irit teknologi SHVS, serta garansi baterai 8 tahun menjadikan lini Hybrid Suzuki pilihan cerdas di Kalbar.',
    content: [
      'Kondisi rute perjalanan antara pusat kota Delta Pawan menuju Kendawangan, Sandai, hingga Sukadana menuntut kendaraan dengan suspensi tangguh sekaligus efisien dalam konsumsi bahan bakar.',
      'Teknologi Smart Hybrid Vehicle by Suzuki (SHVS) memadukan mesin bensin 1.5L yang terbukti bandel dengan Integrated Starter Generator (ISG) dan baterai Lithium-Ion tanpa perlu repot mencari stasiun pengisian daya.',
      'Ingin merasakan langsung kenyamanan kabin dan fitur Suzuki Safety Support pada Fronx maupun XL7 Hybrid? Jadwalkan sesi Test Drive langsung bersama tim Suzuki Ketapang.',
    ],
  },
  {
    id: 'suzuki-news-3',
    slug: 'tips-memilih-new-carry-pick-up-untuk-usaha-umkm-ketapang',
    title: 'Tips Memilih Suzuki New Carry Flat-Deck vs Wide-Deck untuk Usaha di Ketapang',
    category: 'Armada Niaga',
    publishedAt: '2026-10-18',
    readTime: '3 menit baca',
    coverImage: '/images/models/suzuki-carry.jpg',
    excerpt:
      'Kenali perbedaan bak Flat-Deck dan Wide-Deck serta keuntungan memilih varian AC & Power Steering (AC-PS) untuk operasional harian dan jarak jauh.',
    content: [
      'Suzuki New Carry Pick-Up hadir dalam 4 tipe utama yang dapat disesuaikan dengan jenis barang angkutan usaha Anda.',
      'Varian Wide-Deck memungkinkan dinding bak dibuka dari 3 sisi (kiri, kanan, dan belakang) sehingga sangat praktis untuk muatan hasil perkebunan, material bangunan, maupun distribusi grosir. Sementara Flat-Deck cocok untuk angkutan ringkas perkotaan dan konversi karoseri box.',
      'Jika pengiriman sering menempuh perjalanan antarkecamatan, varian AC-PS memberikan kenyamanan ekstra bagi pengemudi sehingga produktivitas tetap terjaga.',
    ],
  },
]

export function getNewsBySlug(slug) {
  return newsArticles.find((a) => a.slug === slug)
}
