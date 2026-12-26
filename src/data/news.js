export const newsArticles = [
  {
    id: 'news-1',
    slug: 'temukan-dealer-jaecoo-surabaya-harga-dan-test-drive',
    title: 'Temukan Dealer JAECOO di Surabaya: Daftar Harga OTR & Jadwal Test Drive',
    category: 'Info Dealer',
    publishedAt: '2026-10-12',
    readTime: '4 menit baca',
    coverImage: '/images/showroom-jaecoo.jpg',
    excerpt:
      'Mencari dealer resmi JAECOO di Surabaya bukan sekadar menemukan alamat showroom. Simak panduan lengkap lini unit, fasilitas 3S, dan cara menjadwalkan test drive di Jawa Timur.',
    content: [
      'Memilih kendaraan SUV modern menuntut pengalaman langsung di balik kemudi serta kepastian layanan purna jual jangka panjang. Dealer Resmi JAECOO Surabaya hadir di kawasan strategis Gubeng untuk melayani konsumen Surabaya, Sidoarjo, Gresik, hingga seluruh wilayah Jawa Timur.',
      'Seluruh lini unggulan tersedia untuk dilihat dan diuji coba, mulai dari compact electric SUV JAECOO J5 EV (Comfort & Premium), SUV Super Hybrid J7 SHS dan J7 AWD, hingga flagship mewah J8 ARDIS dan J8 SHS ARDIS.',
      'Pengunjung dapat memesan jadwal Showroom Test Drive maupun Home Test Drive melalui formulir online di situs ini. Tim Sales Executive kami juga menyediakan simulasi kredit transparan dan layanan tukar tambah kendaraan lama Anda.',
    ],
  },
  {
    id: 'news-2',
    slug: 'mengenal-teknologi-super-hybrid-system-shs-jaecoo',
    title: 'Mengenal Teknologi Super Hybrid System (SHS) pada JAECOO J7 & J8',
    category: 'Teknologi',
    publishedAt: '2026-09-28',
    readTime: '5 menit baca',
    coverImage: '/images/models/j7-shs.jpg',
    excerpt:
      'Bagaimana sistem SHS menggabungkan kesenyapan kendaraan listrik murni dengan daya jelajah jarak jauh lebih dari 1.200 km tanpa kecemasan pengisian daya?',
    content: [
      'Super Hybrid System (SHS) merupakan inovasi powertrain pintar dari JAECOO yang memadukan mesin bensin dedicated hybrid berefisiensi termal tinggi dengan motor listrik bertorsi instan dan baterai berkapasitas besar.',
      'Untuk mobilitas harian di dalam kota Surabaya, pengemudi dapat mengandalkan mode Pure EV yang senyap dan bebas emisi. Ketika melakukan perjalanan luar kota ke Malang, Banyuwangi, atau Bali, sistem secara otomatis mengoptimalkan kerja mesin dan motor listrik secara mulus.',
      'Selain efisiensi konsumsi energi, J7 SHS dan J8 SHS juga dilengkapi fitur Vehicle-to-Load (V2L) yang memungkinkan kendaraan menyuplai listrik hingga 3,3 kW untuk perlengkapan berkemah maupun kebutuhan darurat.',
    ],
  },
  {
    id: 'news-3',
    slug: 'jaecoo-j5-ev-surabaya-sidoarjo-pilihan-suv-listrik-keluarga',
    title: 'JAECOO J5 EV Hadir di Surabaya & Sidoarjo: SUV Listrik Jarak Tempuh 501 Km',
    category: 'Produk',
    publishedAt: '2026-09-10',
    readTime: '3 menit baca',
    coverImage: '/images/models/j5-ev.jpg',
    excerpt:
      'Dibanderol mulai Rp 262,5 juta OTR Jawa Timur, JAECOO J5 Comfort dan Premium menawarkan ruang kabin lega, desain timeless, dan biaya operasional super hemat.',
    content: [
      'Permintaan kendaraan listrik murni di wilayah Jawa Timur terus bertumbuh seiring meluasnya jaringan SPKLU. Menjawab kebutuhan tersebut, JAECOO menghadirkan J5 EV dalam dua varian utama: J5 Comfort (470 km) dan J5 Premium (501 km).',
      'Keduanya mengusung motor listrik bertenaga 155 kW yang responsif, lantai kabin rata yang lega untuk lima penumpang, serta dukungan pengisian cepat DC dari 30% ke 80% dalam waktu kurang dari setengah jam.',
      'Tertarik menghitung cicilan bulanan J5 EV atau mencoba langsung akselerasinya? Gunakan fitur Kalkulator Cicilan atau booking Test Drive langsung melalui halaman ini.',
    ],
  },
]

export function getNewsBySlug(slug) {
  return newsArticles.find((a) => a.slug === slug)
}
