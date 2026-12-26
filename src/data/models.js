export const models = [
  {
    id: 'byd-sealion-7',
    slug: 'byd-sealion-7',
    name: 'BYD Sealion 7',
    bodyType: 'SUV',
    powertrain: 'BEV',
    basePriceJakarta: 629000000,
    featured: true,
    tagline: 'Reinventing The Senses With A New Level Of Aspiration.',
    description:
      'SUV listrik berperforma tinggi dengan siluet coupe aerodinamis, teknologi Cell-to-Body (CTB) Blade Battery, dan akselerasi instan 0–100 km/h dalam 4,5 detik pada varian Performance.',
    image: '/images/models/byd-sealion7.jpg',
    gallery: [
      '/images/models/byd-sealion7.jpg',
      '/images/hero-byd.jpg',
      '/images/facilities/byd-service.jpg',
    ],
    highlights: [
      { label: 'Jarak Tempuh (NEDC)', value: '567 km' },
      { label: 'Blade Battery', value: '82.56 kWh' },
      { label: 'Tenaga Puncak', value: '390 kW' },
      { label: '0–100 km/h', value: '4.5 detik' },
    ],
    variants: [
      {
        id: 'sealion-7-premium',
        name: 'Premium',
        priceJakarta: 629000000,
        summary: 'RWD, Blade Battery 82.56 kWh, Jarak tempuh hingga 567 km, Dynaudio 12-Speaker',
      },
      {
        id: 'sealion-7-premium-hc',
        name: 'Premium + Home Charging',
        priceJakarta: 644000000,
        summary: 'Paket lengkap AC Wall Charger 7 kW + instalasi standar resmi BYD Jakarta',
      },
      {
        id: 'sealion-7-performance',
        name: 'Performance AWD',
        priceJakarta: 719000000,
        summary: 'Dual Motor AWD 390 kW, 0–100 km/h 4.5 detik, Velg 20 inci sport brake caliper',
      },
    ],
    colors: [
      { name: 'Atlantis Grey', hex: '#4B5868', filter: 'none' },
      { name: 'Cosmos Black', hex: '#14171C', filter: 'brightness(0.75) contrast(1.1)' },
      { name: 'Aurora White', hex: '#E8EDF2', filter: 'brightness(1.18) saturate(0.5)' },
      { name: 'Shark Grey', hex: '#7C8794', filter: 'brightness(1.06) saturate(0.7)' },
    ],
    features: {
      safety: [
        'BYD Blade Battery berstruktur Cell-to-Body (CTB) dengan ketahanan benturan tinggi',
        '9 Airbags menyeluruh termasuk far-side center airbag',
        'DiPilot Intelligent Driving Assistance (ACC, AEB, LKA, BSD, RCTA)',
        '360° HD Panoramic View Camera + Front & Rear Parking Radar',
      ],
      other: [
        'Layar sentuh elektrik berputar 15,6 inci + Head-Up Display (W-HUD)',
        'Sistem audio premium 12-speaker Dynaudio & kaca akustik ganda',
        'Panoramic glass roof dengan sunshade elektrik penuh',
        'Vehicle-to-Load (V2L) 3.3 kW & Wireless Fast Charging 50W berpendingin',
      ],
    },
    specifications: [
      {
        group: 'Baterai & Pengisian Daya',
        items: [
          { label: 'Jenis Baterai', value: 'BYD Blade Battery (LFP)' },
          { label: 'Kapasitas Baterai', value: '82.56 kWh' },
          { label: 'DC Fast Charging', value: 'Hingga 150 kW (30–80% ±24 menit)' },
          { label: 'AC Charging', value: '11 kW' },
        ],
      },
      {
        group: 'Performa & Dimensi',
        items: [
          { label: 'Panjang × Lebar × Tinggi', value: '4,830 × 1,925 × 1,620 mm' },
          { label: 'Jarak Sumbu Roda', value: '2,930 mm' },
          { label: 'Sistem Penggerak', value: 'RWD (Premium) / AWD (Performance)' },
        ],
      },
    ],
  },
  {
    id: 'byd-seal',
    slug: 'byd-seal',
    name: 'BYD Seal',
    bodyType: 'Sedan',
    powertrain: 'BEV',
    basePriceJakarta: 639000000,
    featured: true,
    tagline: 'Ocean-Inspired Electric Sports Sedan dengan Akselerasi 3,8 Detik.',
    description:
      'Sedan listrik flagship BYD dengan koefisien drag ultra-rendah 0,219 Cd, konstruksi Cell-to-Body, dan kendali presisi tinggi berkat sistem iTAC (Intelligence Torque Adaption Control).',
    image: '/images/models/byd-seal.jpg',
    gallery: [
      '/images/models/byd-seal.jpg',
      '/images/hero-byd.jpg',
      '/images/facilities/byd-service.jpg',
    ],
    highlights: [
      { label: 'Jarak Tempuh (NEDC)', value: '650 km' },
      { label: 'Blade Battery', value: '82.56 kWh' },
      { label: '0–100 km/h', value: '3.8 detik' },
      { label: 'Drag Coefficient', value: '0.219 Cd' },
    ],
    variants: [
      {
        id: 'seal-premium',
        name: 'Premium Extended Range',
        priceJakarta: 639000000,
        summary: 'RWD, Jarak tempuh terjauh hingga 650 km (NEDC), 230 kW',
      },
      {
        id: 'seal-performance',
        name: 'Performance AWD',
        priceJakarta: 735000000,
        summary: 'Dual Motor AWD 390 kW, 0–100 km/h 3.8 detik, iTAC + Frequency Selective Damping',
      },
    ],
    colors: [
      { name: 'Arctic Blue', hex: '#4E6B84', filter: 'none' },
      { name: 'Cosmos Black', hex: '#14171C', filter: 'brightness(0.74) contrast(1.1)' },
      { name: 'Aurora White', hex: '#ECEFF3', filter: 'brightness(1.18) saturate(0.45)' },
      { name: 'Atlantis Grey', hex: '#5D6670', filter: 'saturate(0.55) brightness(1.02)' },
    ],
    features: {
      safety: [
        'Struktur bodi CTB dengan kekakuan torsional 40.500 N.m/deg',
        'Intelligence Torque Adaption Control (iTAC) menjaga traksi optimal',
        '9 Airbags & paket lengkap DiPilot ADAS',
        'Electronic Child Lock & ISOFIX baris belakang',
      ],
      other: [
        'Layar 15,6 inci rotatable + panel instrumen 10,25 inci + HUD',
        'Suspensi depan Double Wishbone & belakang Multi-Link',
        'Atap kaca panoramik anti-UV berlapis silver-plated',
        'Kursi sport kulit asli berventilasi dan pemanas',
      ],
    },
    specifications: [
      {
        group: 'Performa & Baterai',
        items: [
          { label: 'Kapasitas Baterai', value: '82.56 kWh BYD Blade Battery' },
          { label: 'Jarak Tempuh', value: '650 km (Premium) / 580 km (Performance)' },
          { label: 'Tenaga Maksimum', value: '230 kW (RWD) / 390 kW (AWD)' },
        ],
      },
      {
        group: 'Dimensi',
        items: [
          { label: 'Panjang × Lebar × Tinggi', value: '4,800 × 1,875 × 1,460 mm' },
          { label: 'Wheelbase', value: '2,920 mm' },
        ],
      },
    ],
  },
  {
    id: 'byd-atto-3',
    slug: 'byd-atto-3',
    name: 'BYD Atto 3',
    bodyType: 'SUV',
    powertrain: 'BEV',
    basePriceJakarta: 470000000,
    featured: false,
    tagline: 'Compact Electric SUV Serbaguna dengan Platform e-Platform 3.0.',
    description:
      'BYD Atto 3 menawarkan keseimbangan ideal antara kenyamanan keluarga, efisiensi energi, dan kepraktisan berkendara harian di perkotaan maupun perjalanan antarkota.',
    image: '/images/models/byd-atto3.jpg',
    gallery: ['/images/models/byd-atto3.jpg', '/images/facilities/byd-service.jpg'],
    highlights: [
      { label: 'Jarak Tempuh (NEDC)', value: '480 km' },
      { label: 'Blade Battery', value: '60.48 kWh' },
      { label: 'Tenaga Maksimum', value: '150 kW' },
      { label: 'Torsi Maksimum', value: '310 N.m' },
    ],
    variants: [
      {
        id: 'atto3-advanced',
        name: 'Advanced (Standard Range)',
        priceJakarta: 470000000,
        summary: 'Baterai 49.92 kWh, Jarak tempuh 410 km, Panoramic Sunroof',
      },
      {
        id: 'atto3-superior',
        name: 'Superior (Extended Range)',
        priceJakarta: 520000000,
        summary: 'Baterai 60.48 kWh, Jarak tempuh 480 km, Layar 15.6", Power Tailgate',
      },
    ],
    colors: [
      { name: 'Boulder Grey', hex: '#7E868F', filter: 'none' },
      { name: 'Ski White', hex: '#EFF2F5', filter: 'brightness(1.14) saturate(0.5)' },
      { name: 'Surf Blue', hex: '#3E6A94', filter: 'hue-rotate(15deg) saturate(1.25)' },
    ],
    features: {
      safety: [
        'Bintang 5 Euro NCAP & ANCAP Safety Rating',
        '7 Airbags + DiPilot Adaptive Cruise Control & AEB',
        'Kamera 360° & Blind Spot Monitoring',
      ],
      other: [
        'e-Platform 3.0 dengan Heat Pump hemat energi',
        'Panoramic sunroof elektrik + ambient rhythm lighting',
        'Vehicle-to-Load (V2L) 2.2 kW untuk perangkat luar ruang',
      ],
    },
    specifications: [
      {
        group: 'Baterai & Motor',
        items: [
          { label: 'Kapasitas Baterai', value: '49.92 kWh / 60.48 kWh Blade Battery' },
          { label: 'Tenaga / Torsi', value: '150 kW / 310 N.m' },
          { label: 'Wheelbase', value: '2,720 mm' },
        ],
      },
    ],
  },
  {
    id: 'byd-m6',
    slug: 'byd-m6',
    name: 'BYD M6',
    bodyType: 'MPV',
    powertrain: 'BEV',
    basePriceJakarta: 383000000,
    featured: false,
    tagline: 'MPV Listrik Keluarga Pertama dengan Pilihan 6-Seater Captain Seat & 7-Seater.',
    description:
      'Dirancang khusus untuk kebutuhan keluarga Indonesia, BYD M6 menggabungkan kabin tiga baris yang lega dan senyap dengan biaya operasional kendaraan listrik yang sangat hemat.',
    image: '/images/models/byd-m6.jpg',
    gallery: ['/images/models/byd-m6.jpg', '/images/facilities/byd-service.jpg'],
    highlights: [
      { label: 'Jarak Tempuh (NEDC)', value: '530 km' },
      { label: 'Blade Battery', value: '71.8 kWh' },
      { label: 'Kapasitas', value: '6 / 7 Seat' },
      { label: 'Tenaga Maksimum', value: '150 kW' },
    ],
    variants: [
      {
        id: 'm6-standard',
        name: 'Standard (7-Seater)',
        priceJakarta: 383000000,
        summary: 'Baterai 55.4 kWh, Jarak tempuh 420 km, 7 Penumpang',
      },
      {
        id: 'm6-superior',
        name: 'Superior (7-Seater)',
        priceJakarta: 423000000,
        summary: 'Baterai 71.8 kWh, Jarak tempuh 530 km, Panoramic Glass Roof & ADAS',
      },
      {
        id: 'm6-superior-captain',
        name: 'Superior Captain (6-Seater)',
        priceJakarta: 433000000,
        summary: 'Baterai 71.8 kWh, 530 km, Baris kedua Captain Seat eksekutif',
      },
    ],
    colors: [
      { name: 'Cosmos Black', hex: '#14171C', filter: 'none' },
      { name: 'Crystal White', hex: '#EDF0F4', filter: 'brightness(1.22) saturate(0.5)' },
      { name: 'Harbour Grey', hex: '#6D7682', filter: 'brightness(1.1) saturate(0.75)' },
    ],
    features: {
      safety: [
        '6 Airbags + TPMS + Electronic Stability Control',
        'Paket ADAS lengkap pada varian Superior (ACC, AEB, BSD, RCTA)',
        'Kamera 360° HD untuk parkir MPV dengan mudah',
      ],
      other: [
        'Layar 12,8 inci elektrik berputar + ventilasi kursi depan',
        'Panoramic skyroof luas + AC hingga baris ketiga',
        'Power tailgate & bagasi fleksibel hingga 580 liter',
      ],
    },
    specifications: [
      {
        group: 'Baterai & Dimensi',
        items: [
          { label: 'Kapasitas Baterai', value: '55.4 kWh / 71.8 kWh Blade Battery' },
          { label: 'Panjang × Lebar × Tinggi', value: '4,710 × 1,810 × 1,690 mm' },
          { label: 'Wheelbase', value: '2,800 mm' },
        ],
      },
    ],
  },
  {
    id: 'byd-dolphin',
    slug: 'byd-dolphin',
    name: 'BYD Dolphin',
    bodyType: 'Hatchback',
    powertrain: 'BEV',
    basePriceJakarta: 369000000,
    featured: false,
    tagline: 'Hatchback Listrik Lincah dengan Kabin Luas & Jarak Tempuh 490 Km.',
    description:
      'BYD Dolphin dirancang untuk mobilitas urban yang gesit, parkir praktis, namun tetap memiliki ruang kaki baris belakang setara sedan berkat jarak sumbu roda 2.700 mm.',
    image: '/images/models/byd-atto3.jpg',
    gallery: ['/images/models/byd-atto3.jpg', '/images/facilities/byd-service.jpg'],
    highlights: [
      { label: 'Jarak Tempuh (NEDC)', value: '490 km' },
      { label: 'Blade Battery', value: '60.48 kWh' },
      { label: 'Tenaga Maksimum', value: '150 kW' },
      { label: 'Wheelbase', value: '2,700 mm' },
    ],
    variants: [
      {
        id: 'dolphin-dynamic',
        name: 'Dynamic Standard Range',
        priceJakarta: 369000000,
        summary: 'Baterai 44.9 kWh, Jarak tempuh 410 km, Ideal untuk komuter perkotaan',
      },
      {
        id: 'dolphin-premium',
        name: 'Premium Extended Range',
        priceJakarta: 429000000,
        summary: 'Baterai 60.48 kWh, 490 km, Motor 150 kW, Panoramic Glass Roof',
      },
    ],
    colors: [
      { name: 'Urban Grey', hex: '#7B848E', filter: 'none' },
      { name: 'Sand White', hex: '#ECECE6', filter: 'brightness(1.16) saturate(0.5)' },
      { name: 'Atlantis Grey / Black', hex: '#3D4854', filter: 'brightness(0.88)' },
    ],
    features: {
      safety: [
        'Bintang 5 Euro NCAP + 7 Airbags',
        'Adaptive Cruise Control, Lane Keeping Assist & AEB',
        'BYD Blade Battery teruji uji penetrasi paku',
      ],
      other: [
        'Layar sentuh berputar 12,8 inci + Apple CarPlay',
        'Suspensi belakang Multi-Link pada varian Premium',
        'Fitur V2L untuk kebutuhan daya perangkat elektronik',
      ],
    },
    specifications: [
      {
        group: 'Baterai & Dimensi',
        items: [
          { label: 'Kapasitas Baterai', value: '44.9 kWh / 60.48 kWh Blade Battery' },
          { label: 'Wheelbase', value: '2,700 mm' },
          { label: 'Pengisian Cepat DC', value: '30–80% dalam ±30 menit' },
        ],
      },
    ],
  },
  {
    id: 'byd-atto-1',
    slug: 'byd-atto-1',
    name: 'BYD Atto 1',
    bodyType: 'Hatchback',
    powertrain: 'BEV',
    basePriceJakarta: 235000000,
    featured: false,
    tagline: 'Compact City EV Paling Ringkas, Efisien, dan Modern untuk Mobilitas Harian.',
    description:
      'BYD Atto 1 menghadirkan pintu masuk kendaraan listrik murni yang lincah, hemat biaya harian, dan tetap mengusung standar keselamatan BYD Blade Battery.',
    image: '/images/models/byd-atto3.jpg',
    gallery: ['/images/models/byd-atto3.jpg', '/images/facilities/byd-service.jpg'],
    highlights: [
      { label: 'Jarak Tempuh (NEDC)', value: '380 km' },
      { label: 'Blade Battery', value: '38.88 kWh' },
      { label: 'DC Fast Charge', value: '30 mnt' },
      { label: 'Radius Putar', value: '4.95 m' },
    ],
    variants: [
      {
        id: 'atto1-dynamic',
        name: 'Dynamic',
        priceJakarta: 235000000,
        summary: 'Baterai 30.08 kWh, Jarak tempuh 300 km, Compact City EV',
      },
      {
        id: 'atto1-premium',
        name: 'Premium',
        priceJakarta: 265000000,
        summary: 'Baterai 38.88 kWh, Jarak tempuh 380 km, Wireless Charging & Full LED',
      },
    ],
    colors: [
      { name: 'Arctic Silver', hex: '#B4BDC8', filter: 'none' },
      { name: 'Polar White', hex: '#F1F4F8', filter: 'brightness(1.16) saturate(0.4)' },
      { name: 'Obsidian Black', hex: '#181C22', filter: 'brightness(0.75) contrast(1.1)' },
    ],
    features: {
      safety: [
        'BYD Blade Battery LFP dengan manajemen termal cerdas',
        '4–6 Airbags + ESC + Hill Hold Control',
        'Kamera belakang HD & sensor parkir',
      ],
      other: [
        'Layar sentuh tengah 10,1 inci rotatable + konektivitas smartphone',
        'NFC Key Card & Smart Keyless Entry',
        'Biaya operasional jauh lebih hemat dibanding city car konvensional',
      ],
    },
    specifications: [
      {
        group: 'Baterai & Penggerak',
        items: [
          { label: 'Kapasitas Baterai', value: '30.08 kWh / 38.88 kWh Blade Battery' },
          { label: 'Penggerak', value: 'FWD Electric Motor' },
          { label: 'DC Fast Charging', value: '30–80% ±30 menit' },
        ],
      },
    ],
  },
  {
    id: 'byd-titan-7-dm',
    slug: 'byd-titan-7-dm',
    name: 'BYD TiTAN 7 DM',
    bodyType: 'SUV',
    powertrain: 'DM-i Hybrid',
    basePriceJakarta: 685000000,
    featured: false,
    tagline: 'Flagship Super Hybrid SUV dengan Teknologi DM-i Jarak Tempuh >1.200 Km.',
    description:
      'BYD TiTAN 7 DM memadukan ketangguhan SUV berukuran besar dengan teknologi Dual Mode Intelligent (DM-i) untuk jelajah lintas pulau yang bertenaga dan sangat efisien.',
    image: '/images/hero-byd.jpg',
    gallery: ['/images/hero-byd.jpg', '/images/models/byd-sealion7.jpg'],
    highlights: [
      { label: 'Jarak Kombinasi', value: '1.200+ km' },
      { label: 'Powertrain', value: 'DM-i 5.0' },
      { label: 'Mode EV Murni', value: '115 km' },
      { label: 'V2L Output', value: '3.3 kW' },
    ],
    variants: [
      {
        id: 'titan-7-dm-flagship',
        name: 'DM-i Flagship',
        priceJakarta: 685000000,
        summary: 'Super Hybrid DM-i 5.0, Jarak kombinasi >1.200 km, DiPilot ADAS lengkap',
      },
    ],
    colors: [
      { name: 'Graphite Slate', hex: '#4B5563', filter: 'none' },
      { name: 'Obsidian Black', hex: '#13161B', filter: 'brightness(0.76)' },
      { name: 'Glacier White', hex: '#EAEEF3', filter: 'brightness(1.16) saturate(0.5)' },
    ],
    features: {
      safety: [
        'Blade Battery khusus hybrid berdaya tahan termal tinggi',
        'DiPilot Intelligent Driving + 8 Airbags',
        '540° Transparent Chassis Panoramic View',
      ],
      other: [
        'Transisi mulus antara mode listrik penuh (EV) dan hybrid (HEV)',
        'Kabin premium lapang dengan layar infotainment 15,6 inci',
        'Suplai listrik eksternal V2L 3.3 kW',
      ],
    },
    specifications: [
      {
        group: 'Sistem Hybrid DM-i',
        items: [
          { label: 'Powertrain', value: '1.5T Dedicated Hybrid + EHS Electric Motor' },
          { label: 'Jarak Tempuh Kombinasi', value: '>1.200 km' },
          { label: 'Pengisian Daya', value: 'AC & DC Fast Charging' },
        ],
      },
    ],
  },
  {
    id: 'byd-m6-dm',
    slug: 'byd-m6-dm',
    name: 'BYD M6 DM',
    bodyType: 'MPV',
    powertrain: 'DM-i Hybrid',
    basePriceJakarta: 448000000,
    featured: false,
    tagline: 'MPV Keluarga Super Hybrid DM-i untuk Perjalanan Jauh Tanpa Kecemasan Pengisian.',
    description:
      'Menggabungkan fleksibilitas kabin MPV 3 baris yang dicintai keluarga dengan fleksibilitas Dual Mode Hybrid—hemat di dalam kota dengan mode EV, bebas khawatir saat mudik atau wisata jarak jauh.',
    image: '/images/models/byd-m6.jpg',
    gallery: ['/images/models/byd-m6.jpg', '/images/facilities/byd-service.jpg'],
    highlights: [
      { label: 'Jarak Kombinasi', value: '1.100+ km' },
      { label: 'Powertrain', value: 'DM-i' },
      { label: 'Kapasitas', value: '7 Seat' },
      { label: 'Mode EV Murni', value: '95 km' },
    ],
    variants: [
      {
        id: 'm6-dm-superior',
        name: 'M6 DM-i Superior',
        priceJakarta: 448000000,
        summary: 'Super Hybrid DM-i, 7-Seater lega, Panoramic Roof, V2L',
      },
    ],
    colors: [
      { name: 'Cosmos Black', hex: '#14171C', filter: 'none' },
      { name: 'Harbour Grey', hex: '#6D7682', filter: 'brightness(1.12)' },
      { name: 'Crystal White', hex: '#EDF0F4', filter: 'brightness(1.2) saturate(0.5)' },
    ],
    features: {
      safety: [
        '6 Airbags + Paket ADAS aktif + Kamera 360°',
        'BYD DM-i Blade Battery dengan proteksi berlapis',
      ],
      other: [
        'Kabin 3 baris senyap dengan konfigurasi pelipatan kursi rata',
        'Layar sentuh berputar 12,8 inci + AC hingga baris ketiga',
      ],
    },
    specifications: [
      {
        group: 'Sistem Hybrid & Dimensi',
        items: [
          { label: 'Powertrain', value: 'BYD DM-i Super Hybrid' },
          { label: 'Jarak Tempuh Kombinasi', value: '>1.100 km' },
          { label: 'Kapasitas Penumpang', value: '7 Penumpang' },
        ],
      },
    ],
  },
]

export function getModelBySlug(slug) {
  return models.find((m) => m.slug === slug)
}
