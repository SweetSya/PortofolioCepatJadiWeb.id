# 04 — Skema Data & Arsitektur Template

## 1. Struktur Direktori (`dealer-suzuki/`)
```text
dealer-suzuki/
├── DESIGN.md                        # Menyusul setelah referensi visual dari user
├── knowledges/                      # Dokumentasi bisnis, harga, route & skema
├── public/
│   └── images/
│       ├── logo-suzuki.svg          # Logo resmi Suzuki
│       ├── hero-suzuki.jpg          # Hero visual utama
│       ├── suzuki-interior.jpg      # Detail kabin / dashboard
│       └── models/                  # Foto tiap kategori/model Suzuki
├── src/
│   ├── assets/styles/
│   │   ├── tokens.css
│   │   └── main.css
│   ├── config/
│   │   └── site.config.js           # Konfigurasi identitas Suzuki Ketapang
│   ├── composables/
│   │   ├── useCreditSimulator.js
│   │   └── useModal.js
│   ├── data/
│   │   ├── models.js                # 10 model Suzuki + varian + harga OTR
│   │   ├── promos.js                # Promo kredit DP ringan, niaga, trade-in
│   │   ├── ownership.js             # 4 pilar purna jual Suzuki 3S & SHVS
│   │   └── news.js                  # Artikel panduan & berita Suzuki Ketapang
│   ├── utils/
│   │   ├── format.js                # formatRupiah, formatDateIndo
│   │   └── whatsapp.js              # Builder deep-link WhatsApp
│   ├── layouts/DefaultLayout.vue
│   ├── components/
│   │   ├── common/PageHero.vue
│   │   ├── content/ConsultantCard.vue
│   │   ├── forms/{CreditSimulator,CreditSimulationModal,TestDriveForm}.vue
│   │   ├── layout/{AppNavbar,AppFooter,FloatingWhatsApp}.vue
│   │   └── vehicle/VehicleCard.vue
│   ├── router/index.js
│   └── views/                       # 14 halaman Vue
└── package.json
```

## 2. Konfigurasi Dealer (`src/config/site.config.js`)
```js
export const siteConfig = {
  brandName: 'Suzuki Ketapang',
  dealerName: 'Dealer Resmi Mobil Suzuki Ketapang',
  region: 'Ketapang & Kayong Utara, Kalimantan Barat',
  consultant: {
    name: 'Suzuki Sales Consultant',
    role: 'Authorized Sales Executive — Suzuki Ketapang',
    phoneDisplay: '0812 5600 8899',
    whatsappNumber: '6281256008899',
    email: 'sales@suzukiketapang.id',
  },
  showroom: {
    name: 'Dealer Resmi Suzuki Ketapang',
    address: 'Jl. Jend. A. Yani, Kel. Kantor, Kec. Delta Pawan, Kab. Ketapang, Kalimantan Barat 78821',
    operationalHours: 'Senin – Sabtu: 08.00 – 17.00 WIB | Minggu: 09.00 – 15.00 WIB',
  },
  serviceAreas: [
    'Delta Pawan (Kota Ketapang)',
    'Benua Kayong',
    'Kendawangan',
    'Sandai',
    'Nanga Tayap',
    'Kayong Utara (Sukadana)',
  ],
  creditDefaults: {
    dpOptions: [15, 20, 25, 30, 40, 50],
    tenorOptions: [12, 24, 36, 48, 60],
  },
}
```

## 3. Skema Objek Model (`src/data/models.js`)
Setiap item dari **10 model Suzuki** menyimpan data lengkap untuk kartu katalog, halaman detail, pemilih warna, dan tabel pricelist:

```js
{
  id: 'suzuki-xl7-hybrid',
  slug: 'suzuki-xl7-hybrid',
  name: 'Suzuki New XL7 Hybrid',
  category: 'SUV & Hybrid',          // 'SUV & Hybrid' | 'MPV & City Car' | 'Commercial' | 'Electric'
  powertrain: 'Smart Hybrid (SHVS)', // 'Smart Hybrid (SHVS)' | 'Petrol' | 'Electric (BEV)' | '4x4 Petrol'
  otrPriceStart: 288000000,          // Referensi OTR Kalimantan (suzukipusatkaltimtara.com)
  variantCount: 10,
  stockStatus: 'Ready Stock',
  nikYear: '2026',
  featured: true,
  tagline: '...',
  description: '...',
  image: '/images/models/suzuki-xl7.jpg',
  gallery: ['/images/models/suzuki-xl7.jpg', '/images/suzuki-interior.jpg'],
  specsQuick: {
    displacement: '1,462 cc',
    power: '104.7 ps',
    fuel: 'Hybrid',
    transmission: '5MT / 4AT',
  },
  variants: [                        // Ditampilkan di PricelistView & ModelDetailView
    { name: 'XL7 Zeta MT', transmission: 'MT', priceOtr: 288000000 },
    { name: 'XL7 Zeta AT', transmission: 'AT', priceOtr: 299000000 },
    { name: 'XL7 Beta Hybrid MT', transmission: 'MT', priceOtr: 316000000 },
    { name: 'XL7 Beta Hybrid AT', transmission: 'AT', priceOtr: 327000000 },
    { name: 'XL7 Alpha Hybrid AT', transmission: 'AT', priceOtr: 342000000 },
    { name: 'XL7 Alpha Hybrid AT Two-Tone', transmission: 'AT', priceOtr: 344000000 },
  ],
  highlights: [/* 4 metrik utama */],
  colors: [/* swatch nama, hex, filter */],
  features: { exterior: [], interior: [], performance: [], safety: [] },
  specifications: [/* accordion grup spesifikasi */],
}
```

## 4. Ringkasan 10 Model yang Disiapkan di `src/data/models.js`
1. `suzuki-xl7-hybrid` — Mulai **Rp 288.000.000** (SUV & Hybrid · 10 Tipe)
2. `suzuki-fronx` — Mulai **Rp 283.000.000** (SUV & Hybrid · 7 Tipe)
3. `suzuki-all-new-ertiga` — Mulai **Rp 283.000.000** (MPV & City Car · 2+ Tipe Hybrid)
4. `suzuki-new-carry` — Mulai **Rp 203.000.000** (Commercial · 4 Tipe Pick-Up)
5. `suzuki-s-presso` — Mulai **Rp 194.000.000** (MPV & City Car · 2 Tipe)
6. `suzuki-apv` — Mulai **Rp 187.600.000** (Commercial · 5 Tipe Blind Van & Arena)
7. `suzuki-grand-vitara` — Mulai **Rp 443.000.000** (SUV & Hybrid · 2 Tipe GLX)
8. `suzuki-jimny-3-doors` — Mulai **Rp 517.000.000** (SUV & Hybrid / 4x4 · 4 Tipe)
9. `suzuki-jimny-5-doors` — Mulai **Rp 546.000.000** (SUV & Hybrid / 4x4 · 5 Tipe)
10. `suzuki-e-vitara` — Mulai **Rp 772.000.000** (Electric / BEV · 1 Tipe)
