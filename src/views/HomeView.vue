<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import {
  Search,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Tag,
  MessageSquare,
  MapPin,
  Clock,
  Star,
  Globe,
  Phone,
} from 'lucide-vue-next'
import { models } from '@/data/models'
import { newsArticles } from '@/data/news'
import { siteConfig } from '@/config/site.config'
import { formatDateIndo } from '@/utils/format'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
import { useModal } from '@/composables/useModal'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const router = useRouter()
const { openCreditModal } = useModal()

// --- 1. Hero Quick-Finder Bar (REVEX media0) ---
const stockFilter = ref('Ready Stock')
const intentMode = ref('credit')
const finderFamily = ref('')
const finderModel = ref('')
const finderPowertrain = ref('')
const finderPrice = ref('')

const familyOptions = ['BMW i', 'BMW X', 'Sedan & Coupé', 'BMW M']
const powertrainOptions = ['Electric (BEV)', 'Mild-Hybrid', 'Petrol', 'M Performance']
const priceRanges = [
  { label: 'Di bawah Rp 1,5 Miliar', value: 'under-1500' },
  { label: 'Rp 1,5 Miliar – Rp 2,5 Miliar', value: '1500-2500' },
  { label: 'Di atas Rp 2,5 Miliar', value: 'over-2500' },
]

const filteredFinderModels = computed(() => {
  if (!finderFamily.value) return models
  return models.filter((m) => m.family === finderFamily.value)
})

function handleFinderSubmit() {
  if (intentMode.value === 'test-drive') {
    router.push({
      path: '/test-drive',
      query: finderModel.value ? { model: finderModel.value } : {},
    })
    return
  }

  if (finderModel.value) {
    router.push(`/models/${finderModel.value}`)
    return
  }

  const query = {}
  if (stockFilter.value === 'Ready Stock') query.stock = 'ready'
  if (finderFamily.value) query.family = finderFamily.value
  if (finderPowertrain.value) query.powertrain = finderPowertrain.value
  if (finderPrice.value) query.price = finderPrice.value

  router.push({ path: '/models', query })
}

function resetFinder() {
  stockFilter.value = 'Ready Stock'
  intentMode.value = 'credit'
  finderFamily.value = ''
  finderModel.value = ''
  finderPowertrain.value = ''
  finderPrice.value = ''
}

// --- 3. Browse by Category — 4 Vertical Portrait Cards (REVEX media2) ---
const categoryCards = computed(() => [
  {
    family: 'BMW i',
    title: 'BMW i',
    subtitle: 'Full-Electric Luxury',
    count: models.filter((m) => m.family === 'BMW i').length,
    image: '/images/models/bmw-ev-i.jpg',
  },
  {
    family: 'BMW X',
    title: 'BMW X',
    subtitle: 'Sports Activity Vehicle',
    count: models.filter((m) => m.family === 'BMW X').length,
    image: '/images/models/bmw-suv-x.jpg',
  },
  {
    family: 'Sedan & Coupé',
    title: 'SEDAN',
    subtitle: 'Executive & Sports Sedan',
    count: models.filter((m) => m.family === 'Sedan & Coupé').length,
    image: '/images/models/bmw-sedan.jpg',
  },
  {
    family: 'BMW M',
    title: 'BMW M',
    subtitle: 'High Performance M',
    count: models.filter((m) => m.family === 'BMW M').length,
    image: '/images/models/bmw-m-coupe.jpg',
  },
])

// --- 5. Latest Collection Grid (REVEX media4) ---
const activeCollectionTab = ref('Semua')
const collectionTabs = ['Semua', 'BMW i', 'BMW X', 'Sedan & Coupé', 'BMW M']

const collectionModels = computed(() => {
  if (activeCollectionTab.value === 'Semua') {
    return models.filter((m) => m.featured).slice(0, 6)
  }
  return models.filter((m) => m.family === activeCollectionTab.value).slice(0, 6)
})

// --- 6. Dark Architectural Showcase + Overlapping White Performance Card (REVEX media5 & media6) ---
const showcaseSlides = [
  {
    slug: 'bmw-m4-competition-lci',
    name: 'BMW M4 Competition M xDrive',
    tagline: 'Performa sirkuit presisi tinggi dengan mesin 6-silinder S58 M TwinPower Turbo dan traksi cerdas M xDrive.',
    metrics: [
      { value: '530 HP', label: 'Tenaga Maksimum', progress: 92 },
      { value: '3.5s', label: 'Akselerasi 0–100 km/h', progress: 88 },
      { value: 'M xDrive', label: 'Penggerak 4WD / 2WD', progress: 95 },
    ],
    photos: ['/images/models/bmw-m-coupe.jpg', '/images/bmw-interior.jpg'],
  },
  {
    slug: 'bmw-i5-edrive40-m-sport',
    name: 'BMW i5 eDrive40 M Sport',
    tagline: 'Sedan bisnis 100% listrik dengan jarak tempuh hingga 582 km (WLTP), pengisian DC 205 kW, dan bebas ganjil-genap.',
    metrics: [
      { value: '340 HP', label: 'Tenaga Motor eDrive', progress: 80 },
      { value: '6.0s', label: 'Akselerasi 0–100 km/h', progress: 76 },
      { value: '582 km', label: 'Jarak Tempuh WLTP', progress: 94 },
    ],
    photos: ['/images/models/bmw-ev-i.jpg', '/images/hero-bmw.jpg'],
  },
  {
    slug: 'bmw-x5-xdrive40i-m-sport-pro',
    name: 'BMW X5 xDrive40i M Sport Pro',
    tagline: 'SAV eksekutif flagship dengan mesin 6-silinder 381 hp, 2-Axle Air Suspension, dan detail kristal CraftedClarity.',
    metrics: [
      { value: '381 HP', label: 'Mesin Inline-6 Turbo', progress: 84 },
      { value: '5.4s', label: 'Akselerasi 0–100 km/h', progress: 82 },
      { value: 'xDrive', label: '2-Axle Air Suspension', progress: 90 },
    ],
    photos: ['/images/models/bmw-suv-x.jpg', '/images/bmw-interior.jpg'],
  },
]

const activeShowcaseIdx = ref(0)
const currentShowcase = computed(() => showcaseSlides[activeShowcaseIdx.value])

function prevShowcase() {
  activeShowcaseIdx.value =
    (activeShowcaseIdx.value - 1 + showcaseSlides.length) % showcaseSlides.length
}

function nextShowcase() {
  activeShowcaseIdx.value = (activeShowcaseIdx.value + 1) % showcaseSlides.length
}

// --- 7. Split Showroom & Pricelist Finder (REVEX media7) ---
const selectedArea = ref(siteConfig.serviceAreas[0])

const serviceGuarantees = [
  {
    icon: ShieldCheck,
    title: 'Garansi & Servis Resmi 5 Tahun',
    desc: 'BMW Service Inclusive 5 tahun & Warranty 5 tahun Unlimited Mileage di seluruh bengkel resmi.',
  },
  {
    icon: Tag,
    title: 'Harga OTR Jakarta Transparan',
    desc: 'Daftar harga OTR lengkap dengan status Ready Stock NIK 2026 tanpa biaya tersembunyi.',
  },
  {
    icon: MessageSquare,
    title: 'Layanan Personal Business Consultant',
    desc: 'Pendampingan penuh mulai dari Home Test Drive, trade-in, hingga proses kredit cepat.',
  },
]
</script>

<template>
  <div>
    <!-- ================================================================
         1. FULL-BLEED 100VH HERO + DARK MATTE QUICK-FINDER BAR (REVEX media0)
    ================================================================= -->
    <section
      class="relative flex min-h-[700px] flex-col justify-between overflow-hidden bg-[#0E1013] lg:h-[100svh] lg:min-h-[740px]"
    >
      <!-- Full-bleed BMW Photography -->
      <img
        src="/images/hero-bmw.jpg"
        alt="BMW Jakarta Flagship"
        class="absolute inset-0 h-full w-full object-cover object-center"
      />
      <!-- Crisp dark gradient veil for clear contrast on text & bottom finder -->
      <div
        class="absolute inset-0"
        style="
          background: linear-gradient(
            90deg,
            rgba(14, 16, 19, 0.84) 0%,
            rgba(14, 16, 19, 0.45) 52%,
            rgba(14, 16, 19, 0.25) 100%
          );
        "
      />
      <div
        class="absolute inset-x-0 bottom-0 h-56"
        style="background: linear-gradient(180deg, rgba(14, 16, 19, 0) 0%, rgba(14, 16, 19, 0.88) 100%)"
      />

      <!-- Hero Display Headline -->
      <div class="container-bmw relative z-10 flex flex-1 flex-col justify-center pt-[152px] pb-8 lg:pt-[156px]">
        <div class="max-w-xl">
          <h1 class="type-display text-white">
            {{ siteConfig.heroHeadlineLine1 }}<br />
            {{ siteConfig.heroHeadlineLine2 }}<br />
            <span class="text-[#60A5FA]">{{ siteConfig.heroHeadlineLine3 }}</span>
          </h1>
          <p class="mt-4 max-w-[46ch] text-sm leading-relaxed text-white/80 sm:text-[0.95rem]">
            {{ siteConfig.heroSubtitle }}
          </p>
        </div>
      </div>

      <!-- Dark Matte Quick-Finder Bar (Minimal Glass — Crisp Solid Matte #181B20) -->
      <div class="container-bmw relative z-10 pb-6 lg:pb-8">
        <form
          class="rounded-[20px] border border-white/12 bg-[#181B20]/96 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-6"
          @submit.prevent="handleFinderSubmit"
        >
          <!-- Top Bar Row: Stock Toggle + Intent Radio -->
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="rounded-[8px] px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                :class="
                  stockFilter === 'Ready Stock'
                    ? 'bg-[#1C69D4] text-white'
                    : 'border border-white/20 bg-transparent text-white/75 hover:text-white'
                "
                @click="stockFilter = 'Ready Stock'"
              >
                Ready Stock
              </button>
              <button
                type="button"
                class="rounded-[8px] px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                :class="
                  stockFilter === 'All Models'
                    ? 'bg-[#1C69D4] text-white'
                    : 'border border-white/20 bg-transparent text-white/75 hover:text-white'
                "
                @click="stockFilter = 'All Models'"
              >
                All Models
              </button>
            </div>

            <div class="flex items-center gap-5 text-xs font-medium text-white/85">
              <label class="inline-flex cursor-pointer items-center gap-2">
                <input
                  v-model="intentMode"
                  type="radio"
                  value="credit"
                  class="h-3.5 w-3.5 accent-[#1C69D4]"
                />
                <span>Cari Unit / Kredit</span>
              </label>
              <label class="inline-flex cursor-pointer items-center gap-2">
                <input
                  v-model="intentMode"
                  type="radio"
                  value="test-drive"
                  class="h-3.5 w-3.5 accent-[#1C69D4]"
                />
                <span>Test Drive</span>
              </label>
            </div>
          </div>

          <!-- Bottom Bar Row: 4 Underlined Selects + Circular Search & Reset -->
          <div class="mt-4 grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <div class="lg:col-span-3">
              <label for="hf-family" class="block text-[11px] font-medium text-white/60">
                Seri BMW
              </label>
              <select
                id="hf-family"
                v-model="finderFamily"
                class="field-input-dark cursor-pointer"
                @change="finderModel = ''"
              >
                <option value="">Semua Seri BMW</option>
                <option v-for="fam in familyOptions" :key="fam" :value="fam">{{ fam }}</option>
              </select>
            </div>

            <div class="lg:col-span-3">
              <label for="hf-model" class="block text-[11px] font-medium text-white/60">
                Model
              </label>
              <select id="hf-model" v-model="finderModel" class="field-input-dark cursor-pointer">
                <option value="">Pilih Model BMW</option>
                <option v-for="m in filteredFinderModels" :key="m.slug" :value="m.slug">
                  {{ m.name }}
                </option>
              </select>
            </div>

            <div class="lg:col-span-2">
              <label for="hf-power" class="block text-[11px] font-medium text-white/60">
                Powertrain
              </label>
              <select
                id="hf-power"
                v-model="finderPowertrain"
                class="field-input-dark cursor-pointer"
              >
                <option value="">Semua Tipe</option>
                <option v-for="pt in powertrainOptions" :key="pt" :value="pt">{{ pt }}</option>
              </select>
            </div>

            <div class="lg:col-span-2">
              <label for="hf-price" class="block text-[11px] font-medium text-white/60">
                Kisaran OTR
              </label>
              <select id="hf-price" v-model="finderPrice" class="field-input-dark cursor-pointer">
                <option value="">Semua Harga</option>
                <option v-for="pr in priceRanges" :key="pr.value" :value="pr.value">
                  {{ pr.label }}
                </option>
              </select>
            </div>

            <div class="flex items-center justify-end gap-2.5 lg:col-span-2">
              <button
                type="submit"
                aria-label="Cari kendaraan BMW"
                class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111317] transition-transform hover:scale-105 hover:bg-[#EFF6FF] hover:text-[#1C69D4] cursor-pointer"
              >
                <Search :size="18" :stroke-width="2" />
              </button>
              <button
                type="button"
                aria-label="Reset filter"
                class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/20 cursor-pointer"
                @click="resetFinder"
              >
                <RotateCcw :size="17" :stroke-width="1.85" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>

    <!-- ================================================================
         2. TWO-TONE EDITORIAL INTRO + 3-COLUMN BRAND BENTO (REVEX media1)
    ================================================================= -->
    <section class="section-space bg-white">
      <div class="container-bmw">
        <!-- Centered Two-Tone Headline -->
        <div class="mx-auto max-w-3xl text-center">
          <h2 class="type-headline text-[#111317]">
            Lebih dari sekadar kendaraan.
            <span class="text-[#9CA3AF]"> Inilah masa depan berkendara.</span>
          </h2>
          <p class="mx-auto mt-4 max-w-[58ch] text-sm leading-relaxed text-[#4B5563] sm:text-[0.95rem]">
            Di BMW Jakarta, setiap perjalanan dirancang dengan presisi rekayasa Jerman, dukungan
            purna jual 5 tahun resmi BMW Indonesia, dan layanan konsultasi personal hingga serah
            terima di rumah Anda.
          </p>
        </div>

        <!-- 3-Column Brand Bento Grid -->
        <div class="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <!-- Column 1: Top Studio Photo + Solid BMW Blue Stat Card -->
          <div class="flex flex-col gap-5 lg:col-span-4">
            <div class="overflow-hidden rounded-[20px] bg-[#F4F6F9] aspect-[16/10] lg:aspect-[16/11]">
              <img
                src="/images/models/bmw-sedan.jpg"
                alt="BMW 320i M Sport"
                loading="lazy"
                class="h-full w-full object-cover"
              />
            </div>

            <div
              class="flex flex-1 flex-col justify-between rounded-[20px] bg-[#1C69D4] p-7 text-white"
            >
              <div>
                <p class="font-display text-4xl font-bold tracking-tight tabular-nums sm:text-[2.75rem]">
                  5 Tahun
                </p>
                <p class="mt-2 text-sm text-white/85">
                  BMW Service Inclusive &amp; Garansi Resmi Unlimited Mileage untuk seluruh unit baru.
                </p>
              </div>
              <a
                :href="`mailto:${siteConfig.consultant.email}`"
                class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
              >
                <span>{{ siteConfig.consultant.email }}</span>
                <ArrowUpRight :size="15" :stroke-width="2" />
              </a>
            </div>
          </div>

          <!-- Column 2: Dark Architectural Manifesto Card -->
          <div
            class="flex min-h-[380px] flex-col items-center justify-between rounded-[20px] bg-[#131518] p-8 text-center text-white lg:col-span-4"
          >
            <div>
              <div class="flex items-center justify-center gap-2.5">
                <img :src="siteConfig.logoUrl" alt="BMW" class="h-8 w-8 object-contain" />
                <span class="font-display text-base font-bold tracking-tight">BMW Jakarta</span>
              </div>
              <p class="mt-3 font-display text-xl font-semibold text-white/95">
                Built around the drive
              </p>
            </div>

            <div class="my-8 flex items-center justify-center gap-5">
              <span class="text-xs font-semibold tracking-widest text-white/75 uppercase">ESTD.</span>
              <div
                class="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#60A5FA]"
              >
                <Globe :size="30" :stroke-width="1.4" />
              </div>
              <span class="text-xs font-semibold tracking-widest text-white/75 tabular-nums">1916</span>
            </div>

            <p class="max-w-[30ch] text-xs leading-relaxed text-white/65">
              Dari Munich hingga Jakarta, kami menghadirkan lini BMW i, BMW X, Sedan &amp; Coupé,
              hingga BMW M dengan standar pelayanan tertinggi.
            </p>
          </div>

          <!-- Column 3: Full-Height Vertical Feature Photo -->
          <div
            class="relative min-h-[380px] overflow-hidden rounded-[20px] bg-[#111317] lg:col-span-4"
          >
            <img
              src="/images/models/bmw-m-coupe.jpg"
              alt="BMW M Performance"
              loading="lazy"
              class="h-full w-full object-cover"
            />
            <div
              class="absolute inset-0"
              style="background: linear-gradient(180deg, rgba(17, 19, 23, 0.05) 35%, rgba(17, 19, 23, 0.85) 100%)"
            />
            <div class="absolute inset-x-0 bottom-0 p-7">
              <p class="font-display text-2xl font-bold leading-snug text-white">
                Presisi desain &amp;<br />sensasi berkendara murni.
              </p>
              <RouterLink
                to="/after-sales"
                class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] hover:text-white"
              >
                <span>Lihat Program Kepemilikan</span>
                <ArrowRight :size="14" :stroke-width="2" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         3. BROWSE BY CATEGORY — 4 VERTICAL PORTRAIT CARDS (REVEX media2)
    ================================================================= -->
    <section class="section-space bg-[#F6F7F9]">
      <div class="container-bmw">
        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div class="max-w-lg">
            <h2 class="type-headline text-[#111317]">
              Dirancang untuk
              <span class="text-[#9CA3AF]"> setiap karakter Anda.</span>
            </h2>
          </div>

          <p class="max-w-[38ch] text-sm leading-relaxed text-[#4B5563]">
            Jelajahi empat lini utama BMW Indonesia—dari inovasi listrik penuh BMW i hingga
            ketangguhan SAV BMW X dan performa BMW M.
          </p>

          <div class="flex items-center gap-2">
            <RouterLink
              to="/models"
              class="inline-flex items-center gap-2 text-sm font-semibold text-[#111317] hover:text-[#1C69D4] transition-colors"
            >
              <span>Lihat Semua Lini</span>
              <ArrowRight :size="16" :stroke-width="2" />
            </RouterLink>
          </div>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <RouterLink
            v-for="cat in categoryCards"
            :key="cat.family"
            :to="{ path: '/models', query: { family: cat.family } }"
            class="group relative block aspect-[3/4] overflow-hidden rounded-[20px] bg-[#181B20]"
          >
            <img
              :src="cat.image"
              :alt="cat.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            />
            <!-- Top Scrim for Crisp White Label Readability -->
            <div
              class="absolute inset-0"
              style="
                background: linear-gradient(
                  180deg,
                  rgba(17, 19, 23, 0.72) 0%,
                  rgba(17, 19, 23, 0.14) 45%,
                  rgba(17, 19, 23, 0.55) 100%
                );
              "
            />
            <div class="absolute inset-x-0 top-0 p-6">
              <h3 class="font-display text-2xl font-bold tracking-tight text-white">
                {{ cat.title }}
              </h3>
              <p class="mt-1 text-xs font-medium text-white/80 tabular-nums">
                {{ cat.count }} Model Tersedia
              </p>
            </div>
            <div
              class="absolute inset-x-0 bottom-0 flex items-center justify-between p-6 text-xs font-semibold text-white/90"
            >
              <span>{{ cat.subtitle }}</span>
              <span
                class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors group-hover:bg-[#1C69D4]"
              >
                <ArrowRight :size="14" :stroke-width="2" />
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         4. FULL-WIDTH BMW BLUE PROMO / TEST DRIVE BANNER (REVEX media3)
    ================================================================= -->
    <section class="bg-white py-10 lg:py-14">
      <div class="container-bmw">
        <div
          class="relative overflow-hidden rounded-[24px] p-8 text-white sm:p-11 lg:p-14"
          style="background: linear-gradient(125deg, #1c69d4 0%, #0b3b82 100%)"
        >
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-6">
              <div class="inline-flex items-center gap-2 text-xs font-semibold text-white/90">
                <span class="inline-flex items-center gap-0.5 text-[#FDE047]">
                  <Star v-for="n in 5" :key="n" :size="13" fill="currentColor" :stroke-width="1.5" />
                </span>
                <span class="tabular-nums">4.9/5 Verified BMW Jakarta Owners</span>
              </div>

              <h2 class="type-headline mt-4 text-white">
                Ingin Jadwalkan Home Test Drive?
              </h2>
              <p class="mt-3 max-w-[46ch] text-sm leading-relaxed text-white/85">
                Coba langsung BMW i Electric, BMW X Series, maupun 320i M Sport di showroom atau
                langsung kami antar ke rumah dan kantor Anda di area Jakarta.
              </p>

              <div class="mt-7 flex flex-wrap items-center gap-3">
                <RouterLink to="/test-drive" class="btn-bmw-white">
                  <span>Book Test Drive</span>
                  <ArrowRight :size="15" :stroke-width="2" />
                </RouterLink>
                <button
                  type="button"
                  class="inline-flex items-center gap-2 rounded-[10px] border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                  @click="openCreditModal('')"
                >
                  <span>Hitung Cicilan</span>
                </button>
              </div>
            </div>

            <div class="lg:col-span-6">
              <div class="overflow-hidden rounded-[18px] border border-white/15 bg-black/20 aspect-[16/9]">
                <img
                  src="/images/models/bmw-ev-i.jpg"
                  alt="BMW i Home Test Drive Jakarta"
                  loading="lazy"
                  class="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         5. LATEST COLLECTION GRID WITH FAMILY FILTER (REVEX media4)
    ================================================================= -->
    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 class="type-headline text-[#111317]">
              Koleksi Unggulan
              <span class="text-[#9CA3AF]"> BMW Jakarta.</span>
            </h2>
          </div>

          <div class="flex items-center gap-2 overflow-x-auto overflow-y-hidden pb-1 no-scrollbar">
            <button
              v-for="tab in collectionTabs"
              :key="tab"
              type="button"
              class="shrink-0 rounded-[10px] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeCollectionTab === tab
                  ? 'bg-[#1C69D4] text-white'
                  : 'border border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:border-[#1C69D4]/40 hover:text-[#111317]'
              "
              @click="activeCollectionTab = tab"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <VehicleCard v-for="car in collectionModels" :key="car.slug" :model="car" />
        </div>

        <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
          <RouterLink to="/models" class="btn-bmw-dark">
            <span>Lihat Semua 12 Model BMW</span>
            <ArrowRight :size="15" :stroke-width="2" />
          </RouterLink>
          <RouterLink to="/pricelist" class="btn-bmw-outline">
            <span>Buka Daftar Harga OTR Jakarta</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================================================================
         6. DARK ARCHITECTURAL SHOWCASE + OVERLAPPING WHITE PERFORMANCE CARD
            (REVEX media5 & media6)
    ================================================================= -->
    <section class="bg-[#111317] pt-20 pb-20 text-white lg:pt-24 lg:pb-24">
      <div class="container-bmw">
        <!-- Dark Header Split -->
        <div class="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <h2 class="type-headline text-white">
              Melangkah ke
              <span class="text-white/45"> Generasi Berikutnya.</span>
            </h2>
          </div>
          <div class="lg:col-span-5 lg:text-right">
            <p class="text-sm leading-relaxed text-white/70">
              Inovasi BMW TwinPower Turbo, eDrive elektrik generasi kelima, hingga divisi performa
              tinggi BMW M dalam harmoni presisi.
            </p>
          </div>
        </div>

        <!-- Overlapping White Performance Spotlight Card -->
        <div
          class="mt-10 rounded-[24px] bg-white p-6 text-[#111317] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-9 lg:p-11"
        >
          <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <!-- Left: Title + 3 Key Metrics with BMW Blue Progress Bars -->
            <div class="lg:col-span-5">
              <h3 class="font-display text-2xl font-bold text-[#111317] sm:text-3xl">
                {{ currentShowcase.name }}
              </h3>
              <p class="mt-3 text-sm leading-relaxed text-[#4B5563]">
                {{ currentShowcase.tagline }}
              </p>

              <div class="mt-7 space-y-5">
                <div v-for="metric in currentShowcase.metrics" :key="metric.label">
                  <div class="flex items-baseline justify-between gap-4">
                    <span class="font-display text-2xl font-bold text-[#111317] tabular-nums">
                      {{ metric.value }}
                    </span>
                    <span class="text-xs font-medium text-[#6B7280]">{{ metric.label }}</span>
                  </div>
                  <div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                    <div
                      class="h-full rounded-full bg-[#1C69D4] transition-all duration-500"
                      :style="{ width: `${metric.progress}%` }"
                    />
                  </div>
                </div>
              </div>

              <!-- Slide Controls + CTA -->
              <div class="mt-8 flex flex-wrap items-center justify-between gap-4">
                <RouterLink :to="`/models/${currentShowcase.slug}`" class="btn-bmw-dark text-xs">
                  <span>Eksplorasi Model</span>
                  <ArrowRight :size="14" :stroke-width="2" />
                </RouterLink>

                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Slide sebelumnya"
                    class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] text-[#111317] transition-colors hover:border-[#1C69D4] hover:text-[#1C69D4] cursor-pointer"
                    @click="prevShowcase"
                  >
                    <ArrowLeft :size="16" :stroke-width="2" />
                  </button>
                  <button
                    type="button"
                    aria-label="Slide berikutnya"
                    class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111317] text-white transition-colors hover:bg-[#1C69D4] cursor-pointer"
                    @click="nextShowcase"
                  >
                    <ArrowRight :size="16" :stroke-width="2" />
                  </button>
                </div>
              </div>
            </div>

            <!-- Right: 2-Photo Gallery -->
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              <div class="overflow-hidden rounded-[18px] bg-[#F4F6F9] aspect-[4/3] sm:aspect-[4/5]">
                <img
                  :src="currentShowcase.photos[0]"
                  :alt="currentShowcase.name"
                  loading="lazy"
                  class="h-full w-full object-cover"
                />
              </div>
              <div class="overflow-hidden rounded-[18px] bg-[#F4F6F9] aspect-[4/3] sm:aspect-[4/5]">
                <img
                  :src="currentShowcase.photos[1]"
                  :alt="`${currentShowcase.name} detail`"
                  loading="lazy"
                  class="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         7. SPLIT SHOWROOM & PRICELIST FINDER (REVEX media7)
    ================================================================= -->
    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <!-- Left: Two-Tone Headline + CTA + 3 Service Guarantees -->
          <div class="lg:col-span-6">
            <h2 class="type-headline text-[#111317]">
              Temukan BMW Anda
              <span class="text-[#9CA3AF]"> dengan mudah di Jakarta.</span>
            </h2>
            <p class="mt-4 max-w-[50ch] text-sm leading-relaxed text-[#4B5563]">
              Kunjungi flagship showroom kami atau jadwalkan kunjungan Business Consultant ke area
              Anda di seluruh Jakarta &amp; sekitarnya.
            </p>

            <div class="mt-6 flex flex-wrap items-center gap-3">
              <RouterLink to="/pricelist" class="btn-bmw-dark">
                <span>Lihat Pricelist OTR</span>
                <ArrowRight :size="15" :stroke-width="2" />
              </RouterLink>
              <a
                :href="buildGeneralInquiryUrl(`Layanan area ${selectedArea}`)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-bmw-outline"
              >
                <Phone :size="14" :stroke-width="1.85" />
                <span>Hubungi Consultant</span>
              </a>
            </div>

            <div class="mt-9 space-y-5 border-t border-[#E5E7EB] pt-7">
              <div
                v-for="item in serviceGuarantees"
                :key="item.title"
                class="flex items-start gap-3.5"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[#1C69D4]"
                >
                  <component :is="item.icon" :size="18" :stroke-width="1.75" />
                </div>
                <div>
                  <h3 class="font-display text-sm font-bold text-[#111317]">{{ item.title }}</h3>
                  <p class="mt-0.5 text-xs leading-relaxed text-[#4B5563]">{{ item.desc }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Dark Rounded Frame Wrapping White Jakarta Area & Map Card -->
          <div class="lg:col-span-6">
            <div class="rounded-[24px] bg-[#111317] p-5 sm:p-7">
              <div class="rounded-[18px] bg-white p-5 sm:p-6">
                <div class="flex items-center justify-between gap-3">
                  <div>
                    <h3 class="font-display text-base font-bold text-[#111317]">
                      Cakupan Layanan Jakarta
                    </h3>
                    <p class="text-xs text-[#6B7280]">
                      Pilih area untuk Home Test Drive &amp; pengiriman unit
                    </p>
                  </div>
                  <img :src="siteConfig.logoUrl" alt="BMW" class="h-8 w-8 object-contain" />
                </div>

                <!-- Interactive Jakarta Area Chips -->
                <div class="mt-4 flex flex-wrap gap-2">
                  <button
                    v-for="area in siteConfig.serviceAreas"
                    :key="area"
                    type="button"
                    class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                    :class="
                      selectedArea === area
                        ? 'bg-[#1C69D4] text-white'
                        : 'bg-[#F6F7F9] text-[#4B5563] hover:bg-[#EFF6FF] hover:text-[#1C69D4]'
                    "
                    @click="selectedArea = area"
                  >
                    {{ area }}
                  </button>
                </div>

                <!-- Clean Embedded Showroom Map -->
                <div class="mt-5 overflow-hidden rounded-[14px] border border-[#E5E7EB] h-52 bg-[#F4F6F9]">
                  <iframe
                    :src="siteConfig.showroom.mapsEmbedUrl"
                    title="Lokasi Showroom BMW Jakarta"
                    class="h-full w-full border-0"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div class="mt-4 flex flex-col justify-between gap-3 border-t border-[#E5E7EB] pt-4 sm:flex-row sm:items-center">
                  <div class="space-y-1 text-xs text-[#4B5563]">
                    <p class="flex items-center gap-1.5 font-semibold text-[#111317]">
                      <MapPin :size="14" :stroke-width="1.85" class="text-[#1C69D4]" />
                      <span>{{ siteConfig.showroom.name }}</span>
                    </p>
                    <p class="flex items-center gap-1.5">
                      <Clock :size="13" :stroke-width="1.85" class="text-[#6B7280]" />
                      <span>Senin – Minggu · Ready Home Test Drive {{ selectedArea }}</span>
                    </p>
                  </div>
                  <RouterLink to="/contact" class="btn-bmw-blue shrink-0 px-4 py-2 text-xs">
                    <span>Detail Lokasi</span>
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         8. LATEST NEWSROOM PREVIEW
    ================================================================= -->
    <section class="section-space border-t border-[#E5E7EB] bg-[#F6F7F9]">
      <div class="container-bmw">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 class="type-headline text-[#111317]">
            Berita &amp; Panduan
            <span class="text-[#9CA3AF]"> BMW Jakarta.</span>
          </h2>
          <RouterLink
            to="/news"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C69D4] hover:underline"
          >
            <span>Semua Artikel</span>
            <ArrowRight :size="15" :stroke-width="2" />
          </RouterLink>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article
            v-for="post in newsArticles"
            :key="post.slug"
            class="group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white transition-all hover:border-[#1C69D4]/40 hover:shadow-[0_12px_30px_rgba(17,19,23,0.06)]"
          >
            <RouterLink :to="`/news/${post.slug}`" class="block aspect-[16/10] overflow-hidden bg-[#F4F6F9]">
              <img
                :src="post.coverImage"
                :alt="post.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </RouterLink>
            <div class="flex flex-1 flex-col justify-between p-6">
              <div>
                <div class="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                  <span class="font-semibold text-[#1C69D4]">{{ post.category }}</span>
                  <span class="tabular-nums">{{ formatDateIndo(post.publishedAt) }}</span>
                </div>
                <RouterLink :to="`/news/${post.slug}`">
                  <h3
                    class="mt-2.5 font-display text-base font-bold leading-snug text-[#111317] group-hover:text-[#1C69D4] transition-colors"
                  >
                    {{ post.title }}
                  </h3>
                </RouterLink>
                <p class="mt-2 text-xs leading-relaxed text-[#4B5563]">{{ post.excerpt }}</p>
              </div>
              <RouterLink
                :to="`/news/${post.slug}`"
                class="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#111317] group-hover:text-[#1C69D4]"
              >
                <span>Baca Selengkapnya</span>
                <ArrowRight :size="13" :stroke-width="2" />
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
