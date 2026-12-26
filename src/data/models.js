export const models = [
  {
    id: 'j8-shs-ardis',
    slug: 'j8-shs-ardis',
    name: 'JAECOO J8 SHS ARDIS',
    shortName: 'J8 SHS ARDIS (AWD)',
    series: 'J8',
    category: 'SHS Hybrid',
    drivetrain: 'AWD',
    startingPrice: 853500000,
    otrRegion: 'OTR Surabaya & Jawa Timur',
    tagline: 'Flagship Super Hybrid SUV dengan sistem ARDIS AWD segala medan dan kenyamanan kabin eksekutif.',
    description:
      'JAECOO J8 SHS ARDIS memadukan arsitektur Super Hybrid System bertenaga 385 hp dengan kecerdasan penggerak empat roda ARDIS (All-Road Drive Intelligent System). Dirancang untuk menaklukkan rute perkotaan hingga medan menantang dengan senyap dan efisien.',
    image: '/images/models/j8-shs.jpg',
    gallery: [
      '/images/models/j8-shs.jpg',
      '/images/interior-jaecoo.jpg',
      '/images/showroom-jaecoo.jpg',
    ],
    brochureUrl: '/brochures/Brosur-J8-SHS-ARDIS.pdf',
    highlights: [
      { label: 'Max Power', value: '385 hp' },
      { label: 'Torque', value: '650 N.m' },
      { label: 'Wheelbase', value: '2,820 mm' },
      { label: 'Wading Depth', value: '600 mm' },
    ],
    variants: [
      {
        id: 'j8-shs-ardis-std',
        name: 'J8 SHS ARDIS (AWD)',
        price: 853500000,
        summary: 'Super Hybrid System 385 hp, ARDIS AWD, CDC Adaptive Suspension, 6-Seat Executive',
      },
      {
        id: 'j8-shs-ardis-wall',
        name: 'J8 SHS ARDIS + Home Wall Charger',
        price: 868500000,
        summary: 'Termasuk perangkat AC Wall Charger 7 kW & instalasi standar area Jawa Timur',
      },
    ],
    colors: [
      { name: 'Carbon Crystal Black', hex: '#141619', filter: 'none' },
      { name: 'Khaki White', hex: '#EDEFE9', filter: 'brightness(1.08) contrast(0.96)' },
      { name: 'Glacier Silver', hex: '#B4BEC8', filter: 'saturate(0.85) brightness(1.04)' },
      { name: 'Olive Slate', hex: '#55615B', filter: 'hue-rotate(15deg) saturate(0.95)' },
    ],
    features: {
      exterior: [
        'Waterfall Vertical Grille khas JAECOO dengan lampu utama Matrix LED',
        'Velg alloy 20 inci multi-spoke dengan ban segala musim',
        'Flush hidden door handles otomatis dengan welcome light',
        'Panoramic sunroof elektrik lebar dengan pelindung UV',
      ],
      interior: [
        'Kursi kulit Nappa dengan fungsi ventilasi, pemanas, dan pijat baris depan',
        'Dual curved panoramic display 24,6 inci beresolusi tinggi',
        'Sistem audio premium 14-speaker Sony dengan peredaman kabin akustik',
        'Ambient lighting 256 warna dan pendingin konsol tengah',
      ],
      technology: [
        'Super Hybrid System (SHS) dengan mode berkendara EV murni & hybrid pintar',
        '7 mode berkendara ARDIS: Eco, Normal, Sport, Snow, Mud, Sand, Off-road',
        '540° Transparent Chassis Panoramic Camera untuk manuver presisi',
        'Wireless fast charging 50W dengan kipas pendingin aktif',
      ],
      safety: [
        '10 Airbags menyeluruh hingga baris ketiga',
        'Paket ADAS Level 2+ (ACC, AEB, LKA, BSD, Rear Cross Traffic Alert)',
        'Struktur bodi baja berkekuatan tinggi >85% standar bintang 5',
        'Hill Descent Control & Electronic Stability Program generasi terbaru',
      ],
    },
    specifications: [
      {
        group: 'Performa & Powertrain',
        items: [
          { label: 'Sistem Penggerak', value: 'Super Hybrid System (PHEV) + ARDIS AWD' },
          { label: 'Tenaga Maksimum', value: '385 hp (Kombinasi)' },
          { label: 'Torsi Maksimum', value: '650 N.m' },
          { label: 'Transmisi', value: '3DHT Dedicated Hybrid Transmission' },
        ],
      },
      {
        group: 'Dimensi & Kapabilitas',
        items: [
          { label: 'Panjang × Lebar × Tinggi', value: '4,820 × 1,930 × 1,710 mm' },
          { label: 'Jarak Sumbu Roda (Wheelbase)', value: '2,820 mm' },
          { label: 'Wading Depth', value: '600 mm' },
          { label: 'Kapasitas Penumpang', value: '6 / 7 Penumpang' },
        ],
      },
      {
        group: 'Kaki-Kaki & Suspensi',
        items: [
          { label: 'Suspensi Depan', value: 'MacPherson Strut dengan CDC Adaptive Damper' },
          { label: 'Suspensi Belakang', value: 'Multi-link Independent dengan CDC' },
          { label: 'Sistem Rem', value: 'Ventilated Disc (Depan & Belakang)' },
        ],
      },
    ],
  },
  {
    id: 'j8-ardis',
    slug: 'j8-ardis',
    name: 'JAECOO J8 ARDIS',
    shortName: 'J8 ARDIS (AWD)',
    series: 'J8',
    category: 'AWD',
    drivetrain: 'AWD',
    startingPrice: 710400000,
    otrRegion: 'OTR Surabaya & Jawa Timur',
    tagline: 'SUV Flagship 2.0L Turbo AWD dengan karakter tangguh, kabin lega, dan pengendalian presisi.',
    description:
      'JAECOO J8 ARDIS menawarkan kombinasi tenaga mesin 2.0TGDI 248 ps dan sistem Torque Vectoring AWD yang responsif. Pilihan ideal bagi pengemudi yang menginginkan SUV flagship lapang dengan kemampuan jelajah jarak jauh tanpa kompromi.',
    image: '/images/models/j8-shs.jpg',
    gallery: [
      '/images/models/j8-shs.jpg',
      '/images/interior-jaecoo.jpg',
      '/images/showroom-jaecoo.jpg',
    ],
    brochureUrl: '/brochures/Brosur-J8-ARDIS.pdf',
    highlights: [
      { label: 'Max Power', value: '248 ps' },
      { label: 'Torque', value: '385 N.m' },
      { label: 'Wheelbase', value: '2,820 mm' },
      { label: 'Wading Depth', value: '600 mm' },
    ],
    variants: [
      {
        id: 'j8-ardis-awd',
        name: 'J8 ARDIS (AWD)',
        price: 710400000,
        summary: '2.0TGDI Turbo 248 ps, Torque Vectoring ARDIS AWD, Panoramic Sunroof',
      },
    ],
    colors: [
      { name: 'Carbon Crystal Black', hex: '#141619', filter: 'none' },
      { name: 'Arctic White', hex: '#F0F2F4', filter: 'brightness(1.08)' },
      { name: 'Titanium Grey', hex: '#777F88', filter: 'saturate(0.75) brightness(1.03)' },
    ],
    features: {
      exterior: [
        'Siluet flagship SUV proporsional dengan garis bahu tegas',
        'Lampu depan LED adaptif + DRL terintegrasi',
        'Power tailgate dengan sensor kaki (hands-free)',
      ],
      interior: [
        'Kabin mewah berbalut kulit lembut dengan pengaturan kursi elektrik',
        'Dual screen cockpit + Head-Up Display (HUD)',
        'AC otomatis 3-zona dengan filter udara PM2.5',
      ],
      technology: [
        'ARDIS Intelligent All-Wheel Drive 7 mode medan',
        'Apple CarPlay & Android Auto nirkabel',
        'Kamera 540° HD untuk visibilitas kolong & sekitar kendaraan',
      ],
      safety: [
        '19 fitur keselamatan aktif ADAS',
        '10 Airbags & ISOFIX baris kedua',
        'Tire Pressure Monitoring System (TPMS) real-time',
      ],
    },
    specifications: [
      {
        group: 'Performa & Mesin',
        items: [
          { label: 'Mesin', value: '2.0L TGDI Inline-4 Turbocharged' },
          { label: 'Tenaga Maksimum', value: '248 ps' },
          { label: 'Torsi Maksimum', value: '385 N.m' },
          { label: 'Penggerak', value: 'ARDIS Torque Vectoring AWD' },
        ],
      },
      {
        group: 'Dimensi',
        items: [
          { label: 'Wheelbase', value: '2,820 mm' },
          { label: 'Wading Depth', value: '600 mm' },
          { label: 'Ground Clearance', value: '210 mm' },
        ],
      },
    ],
  },
  {
    id: 'j7-shs',
    slug: 'j7-shs',
    name: 'JAECOO J7 SHS',
    shortName: 'J7 SHS (FWD)',
    series: 'J7',
    category: 'SHS Hybrid',
    drivetrain: 'FWD',
    startingPrice: 530400000,
    otrRegion: 'OTR Surabaya & Jawa Timur',
    tagline: 'Super Hybrid SUV paling efisien di kelasnya dengan jarak tempuh kombinasi melampaui 1.200 km.',
    description:
      'JAECOO J7 SHS (Super Hybrid System) dirancang untuk mobilitas harian bebas kecemasan jarak tempuh. Nikmati sensasi berkendara listrik yang senyap di dalam kota dan efisiensi bahan bakar luar biasa saat perjalanan antarkota.',
    image: '/images/models/j7-shs.jpg',
    gallery: [
      '/images/models/j7-shs.jpg',
      '/images/interior-jaecoo.jpg',
      '/images/showroom-jaecoo.jpg',
    ],
    brochureUrl: '/brochures/Brosur-J7-PHEV.pdf',
    highlights: [
      { label: 'Max Power', value: '145 kW' },
      { label: 'Torque', value: '290 N.m' },
      { label: 'Wheelbase', value: '2,672 mm' },
      { label: 'Max Speed', value: '180 km/h' },
    ],
    variants: [
      {
        id: 'j7-shs-fwd',
        name: 'J7 SHS (FWD)',
        price: 530400000,
        summary: 'Super Hybrid PHEV, Jarak Tempuh EV murni ±90 km, V2L Discharge 3.3 kW',
      },
      {
        id: 'j7-shs-twotone',
        name: 'J7 SHS Two-Tone Roof',
        price: 540400000,
        summary: 'Eksterior atap kontras hitam + paket karpet eksklusif JAECOO',
      },
    ],
    colors: [
      { name: 'Model Green / Black Roof', hex: '#6F7D72', filter: 'none' },
      { name: 'Moonlight Silver', hex: '#C5CCD4', filter: 'saturate(0.35) brightness(1.06)' },
      { name: 'Carbon Black', hex: '#181A1D', filter: 'brightness(0.75) contrast(1.1)' },
      { name: 'Khaki White', hex: '#EEF0EC', filter: 'saturate(0.2) brightness(1.12)' },
    ],
    features: {
      exterior: [
        'Desain boxy-modern berkarakter tegas dengan pixel LED DRL',
        'Velg aero 19 inci dengan hambatan angin rendah',
        'Port pengisian AC & DC Fast Charging + fitur V2L untuk outdoor',
      ],
      interior: [
        'Layar sentuh vertikal 14,8 inci bertenaga chip Snapdragon 8155',
        'Kursi ergonomis kulit sintetis premium + ventilasi',
        'Panoramic sunroof elektrik seluas 1,1 m²',
      ],
      technology: [
        'Super Hybrid System generasi ke-3 dengan efisiensi termal 44,5%',
        'Vehicle-to-Load (V2L) 3.3 kW untuk suplai daya perangkat listrik saat berkemah',
        'Voice command pintar & pembaruan perangkat lunak OTA',
      ],
      safety: [
        '8 Airbags termasuk knee & far-side airbag',
        'Baterai bersertifikasi IP68 tahan air & proteksi benturan berlapis',
        'Adaptive Cruise Control, Lane Departure Prevention & Blind Spot Detection',
      ],
    },
    specifications: [
      {
        group: 'Performa & Hybrid',
        items: [
          { label: 'Powertrain', value: '1.5TDGI Dedicated Hybrid + Motor Listrik' },
          { label: 'Tenaga Maksimum', value: '145 kW' },
          { label: 'Torsi Maksimum', value: '290 N.m' },
          { label: 'Kecepatan Maksimum', value: '180 km/h' },
        ],
      },
      {
        group: 'Dimensi',
        items: [
          { label: 'Panjang × Lebar × Tinggi', value: '4,500 × 1,865 × 1,680 mm' },
          { label: 'Wheelbase', value: '2,672 mm' },
          { label: 'Kapasitas Bagasi', value: '500 – 1,265 L' },
        ],
      },
    ],
  },
  {
    id: 'j7-awd',
    slug: 'j7-awd',
    name: 'JAECOO J7 AWD',
    shortName: 'J7 (AWD)',
    series: 'J7',
    category: 'AWD',
    drivetrain: 'AWD',
    startingPrice: 570400000,
    otrRegion: 'OTR Surabaya & Jawa Timur',
    tagline: 'Urban off-roader tangguh dengan 7 mode berkendara ARDIS untuk petualangan akhir pekan.',
    description:
      'JAECOO J7 AWD membawa warisan SUV petualang ke format kompak modern. Didukung sistem ARDIS All-Wheel Drive dengan respon 0,1 detik dan ground clearance 200 mm untuk melewati jalanan licin, berbatu, hingga genangan.',
    image: '/images/models/j7-shs.jpg',
    gallery: [
      '/images/models/j7-shs.jpg',
      '/images/interior-jaecoo.jpg',
      '/images/showroom-jaecoo.jpg',
    ],
    brochureUrl: '/brochures/Brosur-J7-AWD.pdf',
    highlights: [
      { label: 'Max Power', value: '136.5 kW' },
      { label: 'Torque', value: '275 N.m' },
      { label: 'Wheelbase', value: '2,672 mm' },
      { label: 'Max Speed', value: '180 km/h' },
    ],
    variants: [
      {
        id: 'j7-awd-std',
        name: 'J7 (AWD)',
        price: 570400000,
        summary: '1.6TGDI Turbo, 7DCT Wet Dual Clutch, ARDIS AWD 7 Driving Modes',
      },
    ],
    colors: [
      { name: 'Olive Grey', hex: '#6B766E', filter: 'none' },
      { name: 'Carbon Black', hex: '#141619', filter: 'brightness(0.78)' },
      { name: 'Khaki White', hex: '#ECEEE9', filter: 'saturate(0.25) brightness(1.1)' },
    ],
    features: {
      exterior: [
        'Gril vertikal kokoh & skid plate pelindung bawah',
        'Velg 19 inci dengan sudut approach 21° dan departure 29°',
        'Roof rail siap muat perlengkapan petualangan',
      ],
      interior: [
        'Layar 14,8 inci + Panel instrumen digital 10,25 inci',
        'Tuas transmisi gaya kokpit pesawat yang ergonomis',
        'Head-Up Display & ambient light kabin',
      ],
      technology: [
        '7 Mode berkendara ARDIS termasuk Sand, Mud, Snow & Off-Road',
        '540° Panoramic Camera + sensor parkir depan-belakang',
        'Wireless charging 50W & konektivitas smartphone nirkabel',
      ],
      safety: [
        'Rangka baja 80% high-strength steel',
        'Full ADAS suite dengan Automatic Emergency Braking',
        '7 Airbags & Electronic Child Lock',
      ],
    },
    specifications: [
      {
        group: 'Mesin & Penggerak',
        items: [
          { label: 'Mesin', value: '1.6L TGDI Turbocharged' },
          { label: 'Tenaga Maksimum', value: '136.5 kW' },
          { label: 'Torsi Maksimum', value: '275 N.m' },
          { label: 'Transmisi', value: '7-Speed Wet DCT + ARDIS AWD' },
        ],
      },
      {
        group: 'Dimensi',
        items: [
          { label: 'Wheelbase', value: '2,672 mm' },
          { label: 'Max Speed', value: '180 km/h' },
          { label: 'Ground Clearance', value: '200 mm' },
        ],
      },
    ],
  },
  {
    id: 'j5-premium',
    slug: 'j5-premium',
    name: 'JAECOO J5 EV Premium',
    shortName: 'J5 PREMIUM (FWD)',
    series: 'J5',
    category: 'BEV',
    drivetrain: 'FWD',
    startingPrice: 347500000,
    otrRegion: 'OTR Surabaya & Jawa Timur',
    tagline: 'Compact Electric SUV jarak tempuh hingga 501 km dengan kabin pet-friendly dan fitur lengkap.',
    description:
      'JAECOO J5 Premium menghadirkan mobilitas listrik murni 100% BEV dalam balutan desain SUV bergaya urban-outdoor. Menawarkan jarak tempuh hingga 501 km, kabin ramah keluarga & hewan peliharaan, serta pengisian daya cepat DC.',
    image: '/images/models/j5-ev.jpg',
    gallery: [
      '/images/models/j5-ev.jpg',
      '/images/interior-jaecoo.jpg',
      '/images/showroom-jaecoo.jpg',
    ],
    brochureUrl: '/brochures/Brosur-J5-BEV.pdf',
    highlights: [
      { label: 'Max Power', value: '155 kW' },
      { label: 'Torque', value: '310 N.m' },
      { label: 'Wheelbase', value: '2,620 mm' },
      { label: 'Jarak Tempuh', value: '501 km' },
    ],
    variants: [
      {
        id: 'j5-premium-fwd',
        name: 'J5 PREMIUM (FWD)',
        price: 347500000,
        summary: 'Baterai jarak jauh 501 km, Panoramic Glass Roof, Full ADAS, Power Tailgate',
      },
      {
        id: 'j5-comfort-fwd',
        name: 'J5 COMFORT (FWD)',
        price: 262500000,
        summary: 'Baterai 470 km, Motor 155 kW, Value terbaik untuk SUV listrik harian',
      },
    ],
    colors: [
      { name: 'Glacier White', hex: '#F3F5F8', filter: 'none' },
      { name: 'Misty Sky Blue', hex: '#9EB6CC', filter: 'hue-rotate(8deg) saturate(1.15)' },
      { name: 'Graphite Grey', hex: '#5D646E', filter: 'brightness(0.84) contrast(1.06)' },
      { name: 'Obsidian Black', hex: '#141619', filter: 'brightness(0.68) contrast(1.12)' },
    ],
    features: {
      exterior: [
        'Fasia depan EV aerodinamis minimalis dengan LED signature bar',
        'Velg dual-tone 18 inci hemat hambatan gulir',
        'Atap kaca panoramik penuh dengan tirai elektrik',
      ],
      interior: [
        'Material kursi antibakteri & mudah dibersihkan (Pet-Friendly Cabin)',
        'Layar sentuh tengah 13,2 inci + konektivitas pintar',
        'Ruang kaki lapang dengan lantai rata khas platform EV murni',
      ],
      technology: [
        'DC Fast Charging 30–80% hanya dalam ±28 menit',
        'Mode Camping & Vehicle-to-Load (V2L) untuk aktivitas luar ruang',
        'Smart App Remote Control (AC pre-conditioning & status baterai)',
      ],
      safety: [
        'Proteksi baterai LFP bersertifikasi keselamatan tinggi',
        '6 Airbags & paket ADAS aktif untuk berkendara dalam kota maupun tol',
        'Kamera 360° HD dengan panduan parkir dinamis',
      ],
    },
    specifications: [
      {
        group: 'Motor Listrik & Baterai',
        items: [
          { label: 'Tipe Penggerak', value: '100% Battery Electric Vehicle (FWD)' },
          { label: 'Tenaga Maksimum', value: '155 kW' },
          { label: 'Torsi Maksimum', value: '310 N.m' },
          { label: 'Jarak Tempuh', value: 'Hingga 501 km' },
        ],
      },
      {
        group: 'Dimensi',
        items: [
          { label: 'Wheelbase', value: '2,620 mm' },
          { label: 'Kapasitas Penumpang', value: '5 Penumpang' },
          { label: 'Bagasi + Frunk', value: '480 L + Front Trunk' },
        ],
      },
    ],
  },
  {
    id: 'j5-comfort',
    slug: 'j5-comfort',
    name: 'JAECOO J5 EV Comfort',
    shortName: 'J5 COMFORT (FWD)',
    series: 'J5',
    category: 'BEV',
    drivetrain: 'FWD',
    startingPrice: 262500000,
    otrRegion: 'OTR Surabaya & Jawa Timur',
    tagline: 'SUV listrik murni paling terjangkau dengan performa bertenaga 155 kW dan jarak tempuh 470 km.',
    description:
      'JAECOO J5 Comfort menjadi pintu masuk terbaik menuju kendaraan listrik murni berformat SUV. Biaya operasional super hemat, bebas ganjil-genap, dan tetap membawa ketenangan kabin serta standar keamanan JAECOO.',
    image: '/images/models/j5-ev.jpg',
    gallery: [
      '/images/models/j5-ev.jpg',
      '/images/interior-jaecoo.jpg',
      '/images/showroom-jaecoo.jpg',
    ],
    brochureUrl: '/brochures/Brosur-J5-BEV.pdf',
    highlights: [
      { label: 'Max Power', value: '155 kW' },
      { label: 'Torque', value: '288 N.m' },
      { label: 'Wheelbase', value: '2,620 mm' },
      { label: 'Jarak Tempuh', value: '470 km' },
    ],
    variants: [
      {
        id: 'j5-comfort-only',
        name: 'J5 COMFORT (FWD)',
        price: 262500000,
        summary: '100% Electric SUV, 155 kW, Jarak Tempuh 470 km, Garansi Baterai Resmi',
      },
    ],
    colors: [
      { name: 'Glacier White', hex: '#F3F5F8', filter: 'none' },
      { name: 'Silver Mist', hex: '#C6CDD6', filter: 'brightness(0.95) contrast(1.03)' },
      { name: 'Obsidian Black', hex: '#141619', filter: 'brightness(0.72) contrast(1.1)' },
    ],
    features: {
      exterior: [
        'Desain SUV modern proporsional dengan lampu full LED',
        'Velg alloy 18 inci + spion lipat elektrik',
      ],
      interior: [
        'Kabin ergonomis berlantai rata dengan kompartemen penyimpanan melimpah',
        'Head unit layar sentuh HD dengan Apple CarPlay & Android Auto',
      ],
      technology: [
        'Regenerative braking multi-level untuk efisiensi maksimal',
        'Keyless entry & push-start + electronic parking brake (Auto Hold)',
      ],
      safety: [
        'Baterai LFP tahan panas & benturan',
        'ABS, EBD, ESC, Hill Start Assist & kamera mundur HD',
      ],
    },
    specifications: [
      {
        group: 'Motor Listrik & Baterai',
        items: [
          { label: 'Tipe Penggerak', value: '100% Battery Electric Vehicle (FWD)' },
          { label: 'Tenaga Maksimum', value: '155 kW' },
          { label: 'Torsi Maksimum', value: '288 N.m' },
          { label: 'Jarak Tempuh', value: 'Hingga 470 km' },
        ],
      },
      {
        group: 'Dimensi',
        items: [
          { label: 'Wheelbase', value: '2,620 mm' },
          { label: 'Kapasitas Penumpang', value: '5 Penumpang' },
        ],
      },
    ],
  },
]

export function getModelBySlug(slug) {
  return models.find((m) => m.slug === slug)
}
