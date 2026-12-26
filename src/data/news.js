export const newsArticles = [
  {
    id: 'bmw-news-1',
    slug: 'daftar-harga-bmw-jakarta-2026-dan-unit-ready-stock',
    title: 'Panduan Daftar Harga BMW Jakarta 2026 & Rekomendasi Unit Ready Stock',
    category: 'Info Harga',
    publishedAt: '2026-11-18',
    readTime: '4 menit baca',
    coverImage: '/images/models/bmw-sedan.jpg',
    excerpt:
      'Mulai dari BMW X1 dan 320i M Sport hingga flagship listrik BMW i7—simak kisaran harga OTR Jakarta terbaru beserta paket kepemilikan 5 tahun.',
    content: [
      'Memilih kendaraan BMW di Jakarta kini semakin mudah berkat ketersediaan lini lengkap mulai dari mesin TwinPower Turbo, Mild-Hybrid 48V, hingga kendaraan listrik murni BMW i.',
      'Model terfavorit untuk mobilitas harian Jakarta antara lain BMW 320i M Sport (Rp 1,21 Miliar), BMW X1 sDrive18i xLine (Rp 1,029 Miliar), serta lini listrik bebas ganjil-genap seperti BMW iX1 dan BMW i5 eDrive40 M Sport.',
      'Setiap pembelian melalui Dealer Resmi BMW Jakarta sudah dilengkapi BMW Service Inclusive 5 tahun, BMW Warranty 5 tahun tanpa batas jarak tempuh, dan BMW Tire Coverage 2 tahun.',
    ],
  },
  {
    id: 'bmw-news-2',
    slug: 'keunggulan-bmw-i-electric-untuk-mobilitas-jakarta',
    title: 'Mengapa BMW iX1, i5 & iX Semakin Diminati Eksekutif Jakarta?',
    category: 'BMW i Electric',
    publishedAt: '2026-10-29',
    readTime: '5 menit baca',
    coverImage: '/images/models/bmw-ev-i.jpg',
    excerpt:
      'Menggabungkan kenikmatan berkendara khas BMW dengan keheningan motor listrik eDrive generasi ke-5, jarak tempuh hingga 625 km, dan bebas ganjil-genap.',
    content: [
      'BMW tidak mengorbankan karakter berkendara ketika menghadirkan jajaran kendaraan listrik BMW i. Distribusi bobot rendah berkat penempatan baterai di lantai justru membuat pengendalian iX1, i5, dan iX semakin stabil.',
      'Dengan dukungan BMW i Wallbox yang dapat dipasang di rumah atau kantor, pengisian daya harian menjadi semudah mengisi daya ponsel di malam hari.',
      'Tertarik mencoba akselerasi instan dan kesenyapan BMW i secara langsung? Jadwalkan sesi Home atau Office Test Drive bersama Business Consultant BMW Jakarta.',
    ],
  },
  {
    id: 'bmw-news-3',
    slug: 'layanan-home-test-drive-bmw-jakarta',
    title: 'Layanan Home & Office Test Drive BMW Jakarta: Coba Langsung di Lokasi Anda',
    category: 'Layanan',
    publishedAt: '2026-10-12',
    readTime: '3 menit baca',
    coverImage: '/images/hero-bmw.jpg',
    excerpt:
      'Bagi Anda yang memiliki jadwal padat di Jakarta, tim Business Consultant kami siap mengantarkan unit test car BMW langsung ke rumah atau kantor.',
    content: [
      'Kami memahami kesibukan Anda di ibu kota. Melalui layanan Home & Office Test Drive, Anda cukup memilih model BMW yang ingin dicoba dan menentukan jadwal yang nyaman.',
      'Konsultan kami akan membawa unit test car pilihan Anda sekaligus menyiapkan penawaran simulasi kredit, katalog warna, dan informasi stok NIK terbaru.',
    ],
  },
]

export function getNewsBySlug(slug) {
  return newsArticles.find((a) => a.slug === slug)
}
