# 04. Arsitektur Template Vue 3 & Skema Data — BMW Jakarta

Dokumen ini merancang struktur proyek Vue 3 + Vue Router dan skema data berbasis konfigurasi untuk **BMW Jakarta**.

---

## 1. Struktur Folder Proyek Rencana

```text
dealer-bmw/
├── DESIGN.md                       # (Menyusul setelah referensi desain dari user diterima)
├── knowledges/                     # Dokumentasi perencanaan & arsitektur (folder ini)
├── public/
│   ├── images/                     # Logo BMW, hero, foto lini model (i, X, Sedan, M), showroom
│   └── videos/                     # (Opsional) Video hero jika diperlukan
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── tokens.css          # CSS Custom Properties sesuai DESIGN.md
│   │       └── main.css            # Base styles, scrollbar, custom select, buttons, utilities
│   ├── config/
│   │   └── site.config.js          # Identitas BMW Jakarta, Business Consultant, kontak, kredit default
│   ├── data/
│   │   ├── models.js               # Lini model BMW (Series, X, i, M) + harga OTR Jakarta + warna + spek
│   │   ├── promos.js               # Promo aktif, diskon NIK, program bunga & Wallbox BMW i
│   │   ├── ownership.js            # 4 program kepemilikan BMW (Service Inclusive, Warranty, Tire, Roadside)
│   │   ├── news.js                 # Artikel & berita BMW Indonesia
│   │   └── showrooms.js            # Lokasi showroom utama BMW Jakarta
│   ├── composables/
│   │   ├── useCreditSimulator.js   # State & kalkulasi simulasi kredit BMW
│   │   └── useModal.js             # State global modal/drawer + body overflow-y scroll lock
│   ├── utils/
│   │   ├── format.js               # Formatter Rupiah & tanggal Indonesia
│   │   └── whatsapp.js             # Generator deep-link & pesan WhatsApp Business Consultant
│   ├── layouts/
│   │   └── DefaultLayout.vue
│   ├── components/
│   │   ├── layout/                 # AppNavbar, AppFooter, FloatingWhatsApp
│   │   ├── common/                 # PageHero, CategoryTabs
│   │   ├── vehicle/                # VehicleCard, PricelistTable, ColorPicker, SpecAccordion
│   │   ├── forms/                  # TestDriveForm, CreditSimulator, CreditSimulationModal, ContactForm
│   │   └── content/                # ConsultantCard, OwnershipList, PromoCard, NewsCard
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ModelsView.vue
│   │   ├── ModelDetailView.vue
│   │   ├── PricelistView.vue
│   │   ├── PromoView.vue
│   │   ├── PromoDetailView.vue
│   │   ├── TestDriveView.vue
│   │   ├── CreditSimulationView.vue
│   │   ├── AfterSalesView.vue
│   │   ├── NewsView.vue
│   │   ├── NewsDetailView.vue
│   │   ├── AboutView.vue
│   │   ├── ContactView.vue
│   │   └── NotFoundView.vue
│   ├── router/
│   │   └── index.js
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 2. Skema Data Utama

### 2.1. `site.config.js`
```js
export const siteConfig = {
  brandName: 'BMW Jakarta',
  dealerName: 'Dealer Resmi BMW Jakarta',
  tagline: 'Sheer Driving Pleasure — Official Sales & Consultation Jakarta',
  consultant: {
    name: 'BMW Business Consultant',
    role: 'Authorized Sales Representative — BMW Jakarta',
    phoneDisplay: '0812 8000 8899',
    whatsappNumber: '6281280008899',
    email: 'sales@bmwjakarta.co.id',
  },
  showroom: {
    name: 'BMW Jakarta Flagship Showroom',
    address: 'Jl. Jend. Sudirman / Kebayoran Baru, Jakarta Selatan, DKI Jakarta',
    operationalHours: 'Senin – Sabtu: 08.30 – 17.30 WIB | Minggu: 09.00 – 16.00 WIB',
    mapsUrl: '...',
    mapsEmbedUrl: '...',
  },
  creditDefaults: {
    dpOptions: [20, 25, 30, 40, 50],
    tenorOptions: [12, 24, 36, 48, 60],
    interestRatesByTenor: { 12: 3.25, 24: 3.75, 36: 4.25, 48: 4.75, 60: 5.25 },
  },
}
```

### 2.2. `models.js` (Skema Model BMW)
```js
{
  id: 'bmw-320i-m-sport',
  slug: 'bmw-320i-m-sport',
  name: 'BMW 320i M Sport',
  family: 'Sedan & Coupé',   // 'BMW i' | 'BMW X' | 'Sedan & Coupé' | 'BMW M'
  series: '3 Series',
  powertrain: 'Petrol',      // 'Electric (BEV)' | 'Petrol' | 'Mild-Hybrid' | 'M Performance'
  otrPriceJakarta: 1210000000,
  stockStatus: 'Ready Stock', // 'Ready Stock' | 'Indent / Order'
  nikYear: '2026',
  featured: true,
  tagline: 'Ikon Sports Sedan dengan Keseimbangan Dinamika & Kenyamanan Harian.',
  description: '...',
  image: '/images/models/bmw-320i.jpg',
  gallery: ['/images/models/bmw-320i.jpg', '...'],
  highlights: [
    { label: 'Tenaga Maksimum', value: '184 hp' },
    { label: 'Torsi Maksimum', value: '300 N.m' },
    { label: '0–100 km/h', value: '7.4 detik' },
    { label: 'Transmisi', value: '8-Speed Steptronic' },
  ],
  colors: [
    { name: 'Mineral White Metallic', hex: '#EEF0F2', filter: 'none' },
    { name: 'Black Sapphire Metallic', hex: '#14171C', filter: 'brightness(0.75)' },
    { name: 'Skyscraper Grey', hex: '#7C838B', filter: 'saturate(0.6)' },
    { name: 'Portimao Blue Metallic', hex: '#1D4E89', filter: 'hue-rotate(10deg)' },
  ],
  features: {
    exterior: ['M Aerodynamics Package', 'Adaptive LED Headlights', 'Velg 18" M Light Alloy'],
    interior: ['BMW Curved Display (12.3" + 14.9")', 'BMW Operating System 8.5', 'Sport Seats Sensatec'],
    performance: ['2.0L BMW TwinPower Turbo', '8-Speed Steptronic Sport', 'Variable Sport Steering'],
    safety: ['Driving Assistant', 'Parking Assistant + Reversing Assistant', '6 Airbags'],
  },
  specifications: [
    {
      group: 'Mesin & Performa',
      items: [
        { label: 'Mesin', value: '1,998 cc 4-Silinder BMW TwinPower Turbo' },
        { label: 'Tenaga / Torsi', value: '184 hp / 300 N.m' },
        { label: 'Akselerasi 0–100 km/h', value: '7.4 detik' },
      ],
    },
  ],
}
```

---

## 3. Roadmap Implementasi

1. **Fase 0 — Menunggu Referensi Visual**: Menerima contoh referensi desain dari user dan menyusun `DESIGN.md` (palet warna, tipografi, layout, komponen, dan Do's/Don'ts).
2. **Fase 1 — Project Setup & Tokens**: Inisialisasi Vite + Vue 3 + Vue Router + Tailwind CSS v4 + `tokens.css` sesuai `DESIGN.md`.
3. **Fase 2 — Data Seed & Aset Visual BMW**: Mengisi dataset lengkap 4 keluarga BMW (`BMW i`, `BMW X`, `Sedan & Coupé`, `BMW M`), pricelist OTR Jakarta, promo, program kepemilikan, dan artikel berita + generate aset visual.
4. **Fase 3 — Layout & Core Views**: Implementasi `AppNavbar` (TopBar `scrollY === 0`, full-width `Models` mega-menu non-card `border-b`, staggered menu button, scroll lock), `HomeView`, `ModelsView`, `ModelDetailView`, dan `PricelistView`.
5. **Fase 4 — Conversion & Content Views**: Implementasi `PromoView`, `PromoDetailView`, `TestDriveView` (Showroom & Home/Office), `CreditSimulationView` + Modal, `AfterSalesView`, `NewsView`, `NewsDetailView`, `AboutView`, `ContactView`, dan `NotFoundView`.
6. **Fase 5 — Polish & Verifikasi**: Review responsivitas, build produksi, dan penyesuaian akhir.
