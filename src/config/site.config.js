export const siteConfig = {
  brandName: 'BYD JAKARTA',
  brandMarkLeft: 'BYD',
  brandMarkRight: 'JAKARTA',
  logoUrl: '/images/logo-byd.svg',
  heroVideoUrl: '/videos/hero-byd.mp4',
  heroPosterUrl: '/images/hero-byd.jpg',
  dealerName: 'BYD Jakarta — Dealer Resmi Kendaraan Listrik BYD',
  shortDealerName: 'BYD Jakarta',
  heroHeadlineLine1: 'Drive Electric.',
  heroHeadlineLine2: 'Build Your Dreams.',
  heroSubline: 'Dealer Resmi BYD Jakarta — Sales, Service & Spare Part untuk Jakarta dan Jabodetabek',
  contact: {
    phoneDisplay: '0800-0000-0000',
    whatsappNumber: '628000000000',
    email: 'info@byd-jakarta.co.id',
    servicePortalUrl: '/booking-servis',
    hqAddress: 'Jl. Samanhudi No. 45, Pasar Baru, Sawah Besar, Jakarta Pusat 10710',
    operationalHours: 'Senin – Sabtu: 08.30 – 17.00 WIB | Minggu: 09.00 – 15.00 WIB',
  },
  socials: [
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
    { name: 'TikTok', url: 'https://tiktok.com' },
  ],
  otrLocations: [
    { id: 'jakarta', label: 'DKI Jakarta', priceOffset: 0 },
    { id: 'tangerang', label: 'Tangerang & BSD', priceOffset: 1500000 },
    { id: 'bekasi', label: 'Bekasi', priceOffset: 2000000 },
    { id: 'depok', label: 'Depok', priceOffset: 2000000 },
    { id: 'bogor', label: 'Bogor', priceOffset: 2500000 },
    { id: 'bandung', label: 'Bandung (Jawa Barat)', priceOffset: 4000000 },
  ],
  pillars: [
    {
      id: 'network',
      icon: 'MapPin',
      title: 'Jaringan 3S Jakarta',
      description:
        '9 cabang strategis di Jakarta & Bodetabek untuk Sales, Service, Spare Part, dan pengisian daya EV.',
    },
    {
      id: 'warranty',
      icon: 'ShieldCheck',
      title: 'Blade Battery Resmi',
      description:
        'Garansi resmi baterai dan motor penggerak berstandar global BYD dengan teknisi EV tersertifikasi.',
    },
    {
      id: 'service',
      icon: 'Wrench',
      title: 'Booking Servis Praktis',
      description:
        'Penjadwalan perawatan berkala cepat dengan peralatan diagnostik modern dan suku cadang asli.',
    },
  ],
  creditDefaults: {
    dpOptions: [15, 20, 25, 30, 40, 50],
    tenorOptions: [12, 24, 36, 48, 60],
    interestRatesByTenor: {
      12: 3.5,
      24: 4.0,
      36: 4.5,
      48: 5.0,
      60: 5.5,
    },
  },
}
