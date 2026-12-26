# 04. Arsitektur Template Vue 3 & Skema Data Konfigurasi

Karena proyek ini dirancang sebagai **Frontend Template Showroom** yang dapat digunakan ulang untuk merek/dealer lain (dengan **JAECOO** sebagai implementasi utama saat ini), pemisahan antara **UI/Logic** dan **Data/Brand Config** menjadi prinsip utama.

---

## 1. Rekomendasi Struktur Folder Proyek Vue 3

```text
showrooms/
├── knowledges/                     # Dokumentasi perencanaan & arsitektur (folder ini)
├── public/
│   ├── brochures/                  # File PDF brosur model (opsional)
│   └── images/                     # Aset gambar brand, model, galeri, promo, berita
├── src/
│   ├── assets/
│   │   └── styles/
│   │       ├── tokens.css          # CSS Variables (warna, font, radius) per brand
│   │       └── main.css            # Base styles & utility classes
│   ├── config/
│   │   └── site.config.js          # Identitas brand, kontak, sosmed, feature flags, SEO default
│   ├── data/
│   │   ├── models.js               # Data unit kendaraan, varian, warna, spesifikasi, fitur
│   │   ├── promos.js               # Data promo aktif & syarat ketentuan
│   │   ├── gallery.js              # Data foto galeri & kategori
│   │   ├── testimonials.js         # Data testimoni & foto serah terima
│   │   ├── news.js                 # Data artikel Newsroom
│   │   ├── facilities.js           # Data fasilitas showroom
│   │   └── dealers.js              # Data lokasi dealer utama & cabang (multi-branch ready)
│   ├── composables/
│   │   ├── useCreditCalculator.js  # Reactive state & perhitungan simulasi cicilan
│   │   ├── useModal.js             # Kontrol modal global (Kalkulator, Lightbox, Search)
│   │   └── useSeo.js               # Update title & meta description per route
│   ├── utils/
│   │   ├── format.js               # Formatter Rupiah, tanggal Indonesia, angka
│   │   └── whatsapp.js             # Generator link & template pesan WhatsApp
│   ├── layouts/
│   │   └── DefaultLayout.vue
│   ├── components/
│   │   ├── layout/                 # TopBar, AppNavbar, AppFooter, FloatingActions
│   │   ├── common/                 # PageHero, AppBreadcrumb, SectionHeader, BaseButton
│   │   ├── home/                   # HeroBanner, QuickActionBar, WhyUsSection, DealerLocationSection
│   │   ├── vehicle/                # VehicleCard, ColorPicker, VariantSelector, SpecAccordion, FeatureTabs
│   │   ├── forms/                  # TestDriveForm, CreditCalculator, ContactForm
│   │   └── content/                # PromoCard, NewsCard, GalleryGrid, LightboxModal, TestimonialSlider
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── ProfileView.vue
│   │   ├── ModelsView.vue
│   │   ├── ModelDetailView.vue
│   │   ├── PromoView.vue
│   │   ├── PromoDetailView.vue
│   │   ├── TestDriveView.vue
│   │   ├── CreditCalculatorView.vue
│   │   ├── GalleryView.vue
│   │   ├── NewsroomView.vue
│   │   ├── NewsDetailView.vue
│   │   ├── ContactView.vue
│   │   ├── DealersView.vue         # Optional multi-branch
│   │   └── NotFoundView.vue
│   ├── router/
│   │   └── index.js                # Konfigurasi Vue Router + route guards & scrollBehavior
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 2. Skema Data Utama (Template-Ready)

### 2.1. `site.config.js` (Konfigurasi Brand & Fitur)
```js
export const siteConfig = {
  brandName: 'JAECOO',
  dealerName: 'Dealer Resmi JAECOO Surabaya Jawa Timur',
  tagline: 'From Classic, Beyond Classic — SUV Modern & Elegan',
  region: 'Surabaya & Jawa Timur',
  contact: {
    phoneDisplay: '0813 5945 5511',
    whatsappNumber: '6281359455511',
    email: 'info@jaecoosurabaya.example.com',
    address: 'Jl. Sulawesi No. 33–37, Gubeng, Surabaya, Jawa Timur 60281',
    operationalHours: 'Senin – Sabtu: 08.30 – 17.00 | Minggu: 09.00 – 15.00',
    mapsEmbedUrl: '...',
    mapsDirectUrl: '...',
  },
  socials: {
    instagram: 'https://instagram.com/...',
    tiktok: 'https://tiktok.com/...',
    youtube: 'https://youtube.com/...',
  },
  features: {
    enableCreditCalculator: true,
    enablePromoPage: true,
    enableMultiBranch: false, // true untuk mode jaringan dealer seperti BYD Arista
    enableBookingService: false,
  },
  creditDefaults: {
    dpOptions: [15, 20, 25, 30, 40, 50],
    tenorOptions: [12, 24, 36, 48, 60],
    interestRatesByTenor: { 12: 3.5, 24: 4.0, 36: 4.5, 48: 5.0, 60: 5.5 },
  },
}
```

### 2.2. `models.js` (Skema Data Unit Kendaraan)
```js
{
  id: 'j8-shs-ardis',
  slug: 'jaecoo-j8-shs-ardis',
  name: 'JAECOO J8 SHS ARDIS',
  shortName: 'J8 SHS ARDIS (AWD)',
  category: 'SHS Hybrid', // 'BEV' | 'SHS Hybrid' | 'ICE'
  drivetrain: 'AWD',
  startingPrice: 853500000,
  otrRegion: 'OTR Surabaya / Jawa Timur',
  tagline: 'Flagship Super Hybrid SUV dengan Kemampuan Segala Medan',
  description: '...',
  heroImage: '/images/models/j8-shs-hero.jpg',
  thumbnail: '/images/models/j8-shs-thumb.jpg',
  brochureUrl: '/brochures/Brosur-J8-SHS-ARDIS.pdf',
  highlights: [
    { label: 'Max Power', value: '385 hp' },
    { label: 'Torque', value: '650 N.m' },
    { label: 'Wheelbase', value: '2,820 mm' },
    { label: 'Wading Depth', value: '600 mm' },
  ],
  variants: [
    { id: 'j8-shs-ardis', name: 'J8 SHS ARDIS (AWD)', price: 853500000, summary: 'Super Hybrid System + ARDIS AWD' },
    { id: 'j8-ardis', name: 'J8 ARDIS (AWD)', price: 710400000, summary: '2.0T Turbo + ARDIS AWD' },
  ],
  colors: [
    { name: 'Carbon Crystal Black', hex: '#141619', image: '/images/models/j8-black.jpg' },
    { name: 'Khaki White', hex: '#ECECE8', image: '/images/models/j8-white.jpg' },
    { name: 'Olive Grey', hex: '#5C645E', image: '/images/models/j8-olive.jpg' },
  ],
  features: {
    exterior: ['...'],
    interior: ['...'],
    technology: ['...'],
    safety: ['...'],
  },
  specifications: [
    {
      group: 'Performa & Mesin',
      items: [
        { label: 'Tenaga Maksimum', value: '385 hp' },
        { label: 'Torsi Maksimum', value: '650 N.m' },
      ],
    },
  ],
}
```

### 2.3. Entitas Data Lainnya (Ringkas)
- **`promos.js`**: `{ id, slug, title, badge, validUntil, bannerImage, summary, description, terms: [], applicableModels: [] }`
- **`gallery.js`**: `{ id, title, category: 'unit' | 'interior' | 'delivery' | 'showroom', image, caption, modelSlug? }`
- **`testimonials.js`**: `{ id, customerName, city, modelPurchased, quote, photo, date }`
- **`news.js`**: `{ id, slug, title, category, publishedAt, readTime, coverImage, excerpt, contentBlocks: [] }`
- **`dealers.js`**: `{ id, name, city, address, phone, whatsapp, hours, mapsUrl, facilities: [] }`

---

## 3. Rencana Tahapan Implementasi (Roadmap Singkat)

1. **Fase 1 — Project Setup & Foundation**: Inisialisasi Vite + Vue 3 + Vue Router, setup Design Tokens (`tokens.css`), `site.config.js`, layout utama (`TopBar`, `AppNavbar`, `AppFooter`, `FloatingActions`).
2. **Fase 2 — Data Seed JAECOO**: Mengisi seluruh dataset awal (J8 SHS ARDIS, J8 ARDIS, J7 SHS, J7 AWD, J5 Premium, J5 Comfort, promo, galeri, testimoni, newsroom).
3. **Fase 3 — Halaman Utama & Katalog**: Implementasi `HomeView`, `ModelsView`, `ModelDetailView` (lengkap dengan Color Picker, Varian, Tab Fitur, Spesifikasi).
4. **Fase 4 — Konversi & Utilitas**: Implementasi `TestDriveView` + `TestDriveForm`, `CreditCalculatorView` + Modal, integrasi WhatsApp builder.
5. **Fase 5 — Konten & Informasi**: Implementasi `ProfileView`, `PromoView`, `PromoDetailView`, `GalleryView` (+ Lightbox), `NewsroomView`, `NewsDetailView`, `ContactView`, dan `NotFoundView`.
6. **Fase 6 — Polish & Verifikasi**: Uji responsivitas (mobile/tablet/desktop), transisi halaman, validasi form, build produksi, dan dokumentasi cara re-branding template.
