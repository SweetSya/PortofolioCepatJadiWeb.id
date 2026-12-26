# 04. Arsitektur Template Vue 3 & Skema Data — BYD Arista

Dokumen ini mendefinisikan struktur direktori proyek dan skema data berbasis konfigurasi untuk mendukung **multi-wilayah harga OTR** dan **multi-cabang dealer** khas BYD Arista.

---

## 1. Struktur Folder Proyek

```text
dealer-byd/
├── DESIGN.md                       # Sistem desain visual (Obsidian Volt Precision)
├── knowledges/                     # Dokumentasi perencanaan & arsitektur (folder ini)
├── public/
│   └── images/
│       ├── logo-byd-arista.png     # Logo brand (atau SVG resmi)
│       ├── hero-byd.jpg            # Hero utama dark cinematic EV
│       ├── models/                 # Foto lini model BYD (sealion-7, seal, atto-3, dolphin, m6, atto-1, titan-7-dm, m6-dm)
│       └── facilities/             # Foto fasilitas 3S (service, lounge, charger, showroom)
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── tokens.css          # CSS Custom Properties sesuai DESIGN.md
│   │       └── main.css            # Base styles, scrollbar dark, custom select, pill buttons
│   ├── config/
│   │   └── site.config.js          # Identitas BYD Arista, kontak, sosmed, wilayah OTR, suku bunga kredit
│   ├── data/
│   │   ├── models.js               # 8 lini model BYD (harga dasar + selisih OTR wilayah, tipe, warna, spek, fitur)
│   │   ├── dealers.js              # Daftar jaringan cabang BYD Arista se-Indonesia
│   │   ├── promos.js               # Promo bulan ini & Hot Deals
│   │   └── facilities.js           # 5 fasilitas dealer (01–05 untuk NumberedFacilityRows)
│   ├── composables/
│   │   ├── useLocationOtr.js       # State global kota OTR terpilih + helper kalkulasi harga OTR per kota
│   │   ├── useCreditCalculator.js  # Logika simulasi cicilan real-time
│   │   └── useModal.js             # State global modal/drawer + body overflow-y scroll lock
│   ├── utils/
│   │   ├── format.js               # Formatter Rupiah & tanggal Indonesia
│   │   └── whatsapp.js             # Generator link & pesan WhatsApp terstruktur
│   ├── layouts/
│   │   └── DefaultLayout.vue
│   ├── components/
│   │   ├── layout/                 # AppNavbar, AppFooter, FloatingWhatsApp
│   │   ├── common/                 # PageHero, DotCategoryTabs, OtrLocationSelect
│   │   ├── home/                   # HeroFeaturedCards, NumberedFacilityRows
│   │   ├── vehicle/                # VehicleCard, ColorPicker, SpecAccordion
│   │   ├── dealer/                 # DealerCard
│   │   └── forms/                  # TestDriveForm, CreditCalculator, CreditCalculatorModal, ConsultationForm
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ProductView.vue
│   │   ├── ProductDetailView.vue
│   │   ├── PromoView.vue
│   │   ├── PromoDetailView.vue
│   │   ├── DealersView.vue
│   │   ├── TestDriveView.vue
│   │   ├── KonsultasiView.vue
│   │   ├── BookingServiceView.vue
│   │   ├── CreditCalculatorView.vue
│   │   ├── AboutView.vue
│   │   ├── SearchView.vue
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

### 2.1. `site.config.js` (Wilayah OTR & Konfigurasi Dealer)
```js
export const siteConfig = {
  brandName: 'BYD Arista',
  dealerName: 'BYD Arista — Dealer Resmi Kendaraan Listrik BYD Indonesia',
  contact: {
    phoneDisplay: '0811 9622 966',
    whatsappNumber: '628119622966',
    email: 'info@byd-arista.co.id',
    servicePortalUrl: 'https://siap.arista-group.co.id',
  },
  otrLocations: [
    { id: 'jakarta', label: 'Jakarta & Sekitarnya', priceOffset: 0 },
    { id: 'bekasi', label: 'Bekasi & Depok', priceOffset: 2000000 },
    { id: 'bandung', label: 'Bandung (Jawa Barat)', priceOffset: 4000000 },
    { id: 'surabaya', label: 'Surabaya (Jawa Timur)', priceOffset: 6000000 },
    { id: 'medan', label: 'Medan (Sumatera Utara)', priceOffset: 10000000 },
    { id: 'batam', label: 'Batam (Kepulauan Riau)', priceOffset: 8000000 },
    { id: 'banjarmasin', label: 'Banjarmasin (Kalimantan Selatan)', priceOffset: 12000000 },
    { id: 'bengkulu', label: 'Bengkulu', priceOffset: 11000000 },
  ],
  creditDefaults: {
    dpOptions: [15, 20, 25, 30, 40, 50],
    tenorOptions: [12, 24, 36, 48, 60],
    interestRatesByTenor: { 12: 3.5, 24: 4.0, 36: 4.5, 48: 5.0, 60: 5.5 },
  },
}
```

### 2.2. `models.js` (8 Lini Produk BYD Arista)
```js
{
  id: 'byd-sealion-7',
  slug: 'byd-sealion-7',
  name: 'BYD Sealion 7',
  bodyType: 'SUV',        // 'SUV' | 'Sedan' | 'MPV' | 'Hatchback'
  powertrain: 'BEV',      // 'BEV' | 'DM-i Hybrid'
  basePriceJakarta: 629000000,
  featured: true,
  tagline: 'Reinventing The Senses With A New Level Of Aspiration',
  description: '...',
  image: '/images/models/sealion-7.jpg',
  gallery: ['/images/models/sealion-7.jpg', '...'],
  highlights: [
    { label: 'Jarak Tempuh (NEDC)', value: '567 km' },
    { label: 'Baterai Blade', value: '82.56 kWh' },
    { label: 'Tenaga Maksimum', value: '390 kW' },
    { label: '0–100 km/h', value: '4.5 detik' },
  ],
  variants: [
    { id: 'premium', name: 'Premium', priceJakarta: 629000000, summary: 'RWD, 567 km range, 15.6" rotating screen' },
    { id: 'performance', name: 'Performance AWD', priceJakarta: 719000000, summary: 'AWD Dual Motor, 0-100 km/h 4.5s' },
  ],
  colors: [
    { name: 'Atlantis Grey', hex: '#4B5563', filter: 'none' },
    { name: 'Cosmos Black', hex: '#111317', filter: 'brightness(0.76)' },
    { name: 'Aurora White', hex: '#ECEFF3', filter: 'brightness(1.12)' },
    { name: 'Shark Grey', hex: '#7B8794', filter: 'saturate(0.6) brightness(1.04)' },
  ],
  features: {
    safety: ['BYD Blade Battery', '9 Airbags', 'DiPilot ADAS', '360° HD Camera'],
    other: ['15.6" Electric Rotating Touchscreen', 'Dynaudio 12 Speakers', 'Panoramic Glass Roof', 'V2L 3.3 kW'],
  },
  specifications: [
    {
      group: 'Baterai & Pengisian',
      items: [
        { label: 'Tipe Baterai', value: 'BYD Blade Battery (LFP)' },
        { label: 'Kapasitas', value: '82.56 kWh' },
        { label: 'DC Fast Charging', value: 'Hingga 150 kW (30–80% ±24 menit)' },
      ],
    },
  ],
}
```

### 2.3. `dealers.js` (Multi-Cabang BYD Arista)
```js
{
  id: 'arista-jakarta-samanhudi',
  name: 'BYD Arista Samanhudi (Jakarta Pusat)',
  region: 'Jabodetabek',
  city: 'Jakarta',
  services: ['3S', 'Fast Charging', 'Test Drive'],
  address: 'Jl. Samanhudi No. 45, Pasar Baru, Sawah Besar, Jakarta Pusat',
  phone: '021-3855-888',
  whatsapp: '628119622966',
  hours: 'Senin – Sabtu: 08.30 – 17.00 | Minggu: 09.00 – 15.00',
  mapsUrl: 'https://maps.google.com/?q=BYD+Arista+Samanhudi',
}
```

---

## 3. Roadmap Implementasi

1. **Fase 1 — Foundation**: Inisialisasi Vite + Vue 3 + Vue Router + Tailwind CSS v4 + `tokens.css` (tema *Obsidian Volt Precision* matte non-glassy).
2. **Fase 2 — Data & Visual Assets**: Generate aset fotografi gelap-sinematik BYD (Hero, model BYD Sealion 7, Seal, Atto 3, Dolphin, M6, Atto 1, TiTAN 7 DM, dan fasilitas 3S) + isi dataset lengkap.
3. **Fase 3 — Layout & Global UX**: `AppNavbar` (TopBar saat `scrollY === 0`, full-width Product Mega-Menu desktop, staggered menu button, scroll lock), `AppFooter` (+ Giant Wordmark `BYD ARISTA`), `FloatingWhatsApp`.
4. **Fase 4 — Core Pages**: `HomeView` (4 pola CARVIX), `ProductView` (OTR lokasi + tab bertitik), `ProductDetailView` (Color Picker, Tipe, Tab Fitur, Spesifikasi).
5. **Fase 5 — Dealer Network & Conversion**: `DealersView`, `PromoView`, `PromoDetailView`, `TestDriveView`, `KonsultasiView`, `BookingServiceView`, `CreditCalculatorView` + Modal, `AboutView`, `SearchView`, `NotFoundView`.
6. **Fase 6 — Verifikasi & Visual Audit**: Build produksi, audit kontras tema gelap, cek responsivitas desktop/mobile, dan pastikan nol efek glassy berlebih.
