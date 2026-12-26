<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Calculator,
} from 'lucide-vue-next'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'
import { useModal } from '@/composables/useModal'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const { openCreditModal } = useModal()

// --- Section 2: Interactive Experience Highlights ---
const experienceSlides = [
  {
    thumb: '/images/suzuki-interior.jpg',
    statTitle: 'Garansi Baterai SHVS 8 Tahun',
    statSub: '100% Resmi Suzuki Indonesia',
    mainPhoto: '/images/models/suzuki-fronx.jpg',
    caption: 'Desain Presisi & Teknologi Smart Hybrid untuk Setiap Perjalanan.',
  },
  {
    thumb: '/images/models/suzuki-carry.jpg',
    statTitle: 'Daya Angkut Hingga 1 Ton',
    statSub: 'Andalan UMKM & Perkebunan Ketapang',
    mainPhoto: '/images/models/suzuki-xl7.jpg',
    caption: 'Kabin Lega 7-Penumpang dengan Ground Clearance 200 mm.',
  },
]
const expIdx = ref(0)
const currentExp = computed(() => experienceSlides[expIdx.value])
function prevExp() {
  expIdx.value = (expIdx.value - 1 + experienceSlides.length) % experienceSlides.length
}
function nextExp() {
  expIdx.value = (expIdx.value + 1) % experienceSlides.length
}

// --- Section 3: 3 Numbered Segment Cards (Reference 01, 02, 03) ---
const numberedCategories = [
  {
    num: '01',
    tag: 'SUV & HYBRID',
    title: 'XL7 Hybrid, Fronx & Grand Vitara',
    image: '/images/models/suzuki-xl7.jpg',
    to: { path: '/models', query: { category: 'SUV & Hybrid' } },
  },
  {
    num: '02',
    tag: 'NIAGA & MPV',
    title: 'New Carry Pick-Up, APV & Ertiga',
    image: '/images/models/suzuki-carry.jpg',
    to: { path: '/models', query: { category: 'Commercial' } },
  },
  {
    num: '03',
    tag: '4X4 & ELECTRIC',
    title: 'Jimny AllGrip Pro & e-Vitara EV',
    image: '/images/models/suzuki-jimny.jpg',
    to: { path: '/models', query: { category: 'Electric' } },
  },
]

// --- Filterable Vehicle Lineup ---
const lineupTabs = ['Semua', 'SUV & Hybrid', 'MPV & City Car', 'Commercial', 'Electric']
const activeTab = ref('Semua')

const visibleModels = computed(() => {
  if (activeTab.value === 'Semua') return models.filter((m) => m.featured).slice(0, 6)
  return models.filter((m) => m.category === activeTab.value)
})

// --- Section 4: 18 Vertical Pill Bar-Meter Graphic ---
const meterBars = Array.from({ length: 18 }, (_, i) => i < 15)

// --- Section 5: 50/50 Customer Stories ---
const stories = [
  {
    quoteMuted: 'Pelayanan Suzuki Ketapang sangat membantu dari konsultasi hingga serah terima.',
    quoteBold: 'Proses kredit XL7 Hybrid cepat, data dijemput, dan unit diantar tepat waktu ke rumah.',
    author: 'Bapak Hendra Saputra',
    role: 'Pemilik Suzuki XL7 Hybrid Alpha · Delta Pawan',
    thumb: '/images/suzuki-interior.jpg',
    photo: '/images/models/suzuki-xl7.jpg',
  },
  {
    quoteMuted: 'Untuk operasional distribusi toko bangunan kami di Kendawangan,',
    quoteBold: 'New Carry Wide-Deck AC-PS paling irit, kuat angkut beban, dan servisnya mudah.',
    author: 'Ibu Kartika Dewi',
    role: 'Pengusaha Niaga · Kendawangan, Ketapang',
    thumb: '/images/models/suzuki-carry.jpg',
    photo: '/images/models/suzuki-carry.jpg',
  },
]
const storyIdx = ref(0)
const currentStory = computed(() => stories[storyIdx.value])
function prevStory() {
  storyIdx.value = (storyIdx.value - 1 + stories.length) % stories.length
}
function nextStory() {
  storyIdx.value = (storyIdx.value + 1) % stories.length
}

// --- Section 6: 4-Step Geometric Circle Process ---
const purchaseSteps = [
  { label: 'KONSULTASI', tone: 'bg-[#0B56CC]' },
  { label: 'TEST DRIVE', tone: 'bg-[#E5E8EE] border border-[#D8DDE6]' },
  { label: 'SIMULASI / DP', tone: 'bg-[#1B1E23]' },
  { label: 'SERAH TERIMA', tone: 'bg-[#0B56CC]' },
]

// --- Section 7: Subscribe / Update Promo Form ---
const subInput = ref('')
const subDone = ref(false)
function handleSubscribe() {
  if (!subInput.value.trim()) return
  subDone.value = true
  subInput.value = ''
}
</script>

<template>
  <div>
    <!-- ================================================================
         1. FULL-BLEED 100VH SWISS STUDIO HERO STAGE (Edge-to-Edge Studio Car)
    ================================================================= -->
    <section
      class="relative flex min-h-[680px] flex-col justify-between overflow-hidden bg-[#D9DEE6] pt-[124px] pb-8 lg:h-[100svh] lg:min-h-[700px] lg:pt-[134px] lg:pb-10"
    >
      <!-- Full-Bleed Edge-to-Edge Suzuki Studio Hero Image -->
      <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/hero-suzuki.jpg"
          alt="Suzuki Ketapang Flagship SUV Studio"
          class="h-full w-full object-cover object-[center_72%] lg:object-[center_66%]"
        />
        <!-- Soft Upper Studio Veil for Crisp Header Contrast + Subtle Suzuki S Watermark -->
        <div
          class="absolute inset-0"
          style="
            background: linear-gradient(
              180deg,
              rgba(229, 232, 238, 0.92) 0%,
              rgba(229, 232, 238, 0.56) 24%,
              rgba(229, 232, 238, 0.08) 46%,
              rgba(229, 232, 238, 0) 68%
            );
          "
        />
        <svg
          viewBox="0 0 1440 900"
          class="absolute inset-0 h-full w-full text-[#0B56CC] opacity-[0.045]"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M170 170 L300 80 L398 145 L245 250 L385 345 L255 435 L155 370 L310 265 Z"
            fill="currentColor"
          />
          <line x1="0" y1="740" x2="1440" y2="260" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </div>

      <!-- Top Minimal Dealer Stamp & Arrow (Full Studio Car Unobstructed) -->
      <div class="container-suzuki relative z-10">
        <h1 class="sr-only">
          {{ siteConfig.brandName }} — {{ siteConfig.heroHeadlineLine1 }} {{ siteConfig.heroHeadlineLine2 }}
        </h1>
        <div class="flex items-center justify-between lg:flex-col lg:items-start lg:gap-6">
          <p class="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#4F5663]">
            Dealer Resmi<br />Suzuki Ketapang
          </p>
          <RouterLink
            to="/models"
            aria-label="Jelajahi katalog Suzuki"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C5CDD9] bg-white/85 text-[#14171C] transition-colors hover:border-[#0B56CC] hover:bg-[#0B56CC] hover:text-white"
          >
            <ArrowUpRight :size="18" :stroke-width="1.85" />
          </RouterLink>
        </div>
      </div>

      <!-- Bottom Floating Row: Cobalt Blue Action Card (Left) + Quiet OTR Stamp (Right) -->
      <div class="container-suzuki relative z-10 mt-auto pt-32 sm:pt-44 lg:pt-0">
        <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div
            class="w-full rounded-[18px] bg-[#0B56CC] p-5 text-white shadow-[0_18px_42px_rgba(11,86,204,0.3)] sm:max-w-[285px]"
          >
            <p class="font-display text-[1.08rem] font-semibold leading-snug text-white">
              Siap Temani Aktivitas &amp; Usaha Anda.
            </p>
            <p class="mt-1 text-[11px] text-white/80">
              Mulai Rp 187 Jutaan · DP Ringan 15%
            </p>
            <RouterLink to="/models" class="btn-suzuki-white-pill mt-4 w-full">
              <span>Lihat Katalog</span>
              <span
                class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B56CC] text-white"
              >
                <ArrowRight :size="14" :stroke-width="2" />
              </span>
            </RouterLink>
          </div>

          <p
            class="self-end rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#4F5663]"
          >
            (OTR KETAPANG 2026)
          </p>
        </div>
      </div>
    </section>

    <!-- ================================================================
         2. TWO-TONE EDITORIAL SPLIT + ASYMMETRIC SHOWCASE (#F2F4F7)
    ================================================================= -->
    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="tick-divider-light mb-10" aria-hidden="true" />

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <!-- Left Column: Two-Tone Headline + Compact Thumb + Controls + Stat Tile -->
          <div class="flex flex-col justify-between gap-7 lg:col-span-5">
            <div>
              <h2 class="type-headline text-[#8C93A0]">
                Lebih dari Sekadar
                <span class="text-[#14171C]"> Kendaraan Harian.</span>
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-[#4F5663]">
                Setiap unit Suzuki dirancang irit bahan bakar, tahan kondisi jalan Kalimantan, serta
                didukung suku cadang asli dan layanan 3S resmi di Ketapang.
              </p>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div class="overflow-hidden rounded-[18px] border border-[#D8DDE6] bg-white aspect-[4/3]">
                <img
                  :src="currentExp.thumb"
                  alt="Detail kualitas Suzuki"
                  loading="lazy"
                  class="h-full w-full object-cover"
                />
              </div>

              <div class="flex flex-col justify-between gap-4">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Highlight sebelumnya"
                      class="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D8DDE6] bg-white text-[#14171C] hover:border-[#0B56CC] hover:text-[#0B56CC] cursor-pointer"
                      @click="prevExp"
                    >
                      <ArrowLeft :size="14" :stroke-width="2" />
                    </button>
                    <button
                      type="button"
                      aria-label="Highlight berikutnya"
                      class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B56CC] text-white hover:bg-[#00358E] cursor-pointer"
                      @click="nextExp"
                    >
                      <ArrowRight :size="14" :stroke-width="2" />
                    </button>
                  </div>
                  <span class="text-[11px] font-semibold text-[#8C93A0] tabular-nums">
                    0{{ expIdx + 1 }}/0{{ experienceSlides.length }}
                  </span>
                </div>

                <div class="flex-1 rounded-[18px] border border-[#D8DDE6] bg-white p-4">
                  <ShieldCheck :size="18" :stroke-width="1.85" class="text-[#0B56CC]" />
                  <p class="mt-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8C93A0]">
                    {{ currentExp.statSub }}
                  </p>
                  <p class="mt-1 font-display text-sm font-bold leading-snug text-[#14171C]">
                    {{ currentExp.statTitle }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Tall Rounded Feature Photo + White Pill CTA Bar -->
          <div class="lg:col-span-7">
            <div
              class="relative h-full min-h-[360px] overflow-hidden rounded-[22px] border border-[#D8DDE6] bg-[#1B1E23]"
            >
              <img
                :src="currentExp.mainPhoto"
                alt="Suzuki Ketapang Experience"
                loading="lazy"
                class="h-full w-full object-cover"
              />
              <div
                class="absolute inset-0"
                style="background: linear-gradient(180deg, rgba(20, 23, 28, 0.08) 35%, rgba(20, 23, 28, 0.82) 100%)"
              />
              <div class="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p class="max-w-[34ch] font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {{ currentExp.caption }}
                </p>
                <div class="mt-5 flex flex-wrap items-center gap-3">
                  <RouterLink to="/test-drive" class="btn-suzuki-white-pill min-w-[230px]">
                    <span>Jadwalkan Test Drive</span>
                    <span
                      class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B56CC] text-white"
                    >
                      <ArrowRight :size="15" :stroke-width="2" />
                    </span>
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         3. NUMBERED STUDIO CARDS (01, 02, 03) + FILTERABLE 10-MODEL LINEUP
    ================================================================= -->
    <section class="section-space bg-[#E5E8EE]">
      <div class="container-suzuki">
        <div class="tick-divider-light mb-10" aria-hidden="true" />

        <div class="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <h2 class="type-headline text-[#14171C]">
              Lini Lengkap untuk
              <span class="text-[#8C93A0]"> Keluarga hingga Niaga.</span>
            </h2>
          </div>
          <div class="lg:col-span-6">
            <p class="max-w-[54ch] text-xs font-medium uppercase leading-relaxed tracking-[0.04em] text-[#4F5663] lg:ml-auto">
              Dari mobil keluarga Smart Hybrid, coupe-SUV modern, off-road 4x4 Jimny, hingga pick-up
              New Carry andalan usaha Ketapang.
            </p>
          </div>
        </div>

        <!-- 3 Numbered White Cards (Signature Reference 01, 02, 03) -->
        <div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <RouterLink
            v-for="cat in numberedCategories"
            :key="cat.num"
            :to="cat.to"
            class="group flex flex-col justify-between rounded-[22px] border border-[#D8DDE6] bg-white p-3.5 transition-all hover:border-[#0B56CC]/45 hover:shadow-[0_14px_34px_rgba(20,23,28,0.08)]"
          >
            <div class="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-[#E5E8EE]">
              <img
                :src="cat.image"
                :alt="cat.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span
                class="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#14171C] transition-colors group-hover:bg-[#0B56CC] group-hover:text-white"
              >
                <ArrowUpRight :size="15" :stroke-width="2" />
              </span>
            </div>

            <div class="flex items-end justify-between gap-3 px-1.5 pt-4 pb-1">
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0B56CC]">
                  {{ cat.tag }}
                </p>
                <h3 class="mt-1 font-display text-base font-bold text-[#14171C] group-hover:text-[#0B56CC] transition-colors">
                  {{ cat.title }}
                </h3>
              </div>
              <span class="font-display text-3xl font-semibold text-[#D0D6E0] tabular-nums">
                {{ cat.num }}
              </span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Interactive Suzuki Ketapang Vehicle Collection Grid -->
    <section class="section-space bg-white">
      <div class="container-suzuki">
        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 class="type-headline text-[#14171C]">
              Koleksi Unggulan
              <span class="text-[#8C93A0]"> Suzuki Ketapang.</span>
            </h2>
          </div>

          <div class="flex items-center gap-2 overflow-x-auto overflow-y-hidden pb-1 no-scrollbar">
            <button
              v-for="tab in lineupTabs"
              :key="tab"
              type="button"
              class="shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeTab === tab
                  ? 'bg-[#0B56CC] text-white'
                  : 'border border-[#D8DDE6] bg-[#F2F4F7] text-[#4F5663] hover:border-[#0B56CC]/40 hover:text-[#14171C]'
              "
              @click="activeTab = tab"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <VehicleCard v-for="car in visibleModels" :key="car.slug" :model="car" />
        </div>

        <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
          <RouterLink to="/models" class="btn-suzuki-dark">
            <span>Lihat Semua 10 Model Suzuki</span>
            <ArrowRight :size="15" :stroke-width="2" />
          </RouterLink>
          <RouterLink to="/pricelist" class="btn-suzuki-outline">
            <span>Buka Pricelist OTR Ketapang</span>
          </RouterLink>
          <button type="button" class="btn-suzuki-outline" @click="openCreditModal('')">
            <Calculator :size="15" :stroke-width="1.85" />
            <span>Simulasi Cicilan</span>
          </button>
        </div>
      </div>
    </section>

    <!-- ================================================================
         4. MATTE CHARCOAL ENGINEERING BAND + FLOATING WHITE BAR-METER CARD
            (Direct Swiss Studio Reference Signature)
    ================================================================= -->
    <section class="relative bg-[#1B1E23] pt-16 pb-20 text-white lg:pt-20 lg:pb-24">
      <!-- Subtle Architectural Centered Top Chamfer Notch -->
      <div
        class="pointer-events-none absolute top-0 left-1/2 hidden h-6 w-64 -translate-x-1/2 bg-white sm:block"
        style="clip-path: polygon(0 0, 100% 0, 90% 100%, 10% 100%)"
        aria-hidden="true"
      />

      <div class="container-suzuki">
        <div class="tick-divider-dark mb-10" aria-hidden="true" />

        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 class="type-headline text-white">
            Efisiensi Smart Hybrid.<br />
            <span class="text-white/45">Standar Ketangguhan Suzuki.</span>
          </h2>
          <RouterLink
            to="/after-sales"
            class="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#93C5FD] hover:text-white"
          >
            <span>Lihat Layanan 3S</span>
            <ArrowUpRight :size="14" :stroke-width="2" />
          </RouterLink>
        </div>

        <!-- Wide Pill-Rounded Showcase Photo + Overlapping White Bar-Meter Widget -->
        <div class="relative mt-10">
          <div class="relative overflow-hidden rounded-[28px] bg-[#242830] aspect-[16/8] min-h-[300px]">
            <img
              src="/images/suzuki-interior.jpg"
              alt="Suzuki Smart Hybrid SHVS & Interior"
              loading="lazy"
              class="h-full w-full object-cover"
            />
            <div
              class="absolute inset-0"
              style="background: linear-gradient(120deg, rgba(27, 30, 35, 0.25) 0%, rgba(27, 30, 35, 0.72) 100%)"
            />
            <div class="absolute right-6 top-6 text-right sm:right-9 sm:top-8">
              <p class="font-display text-2xl font-bold text-white tabular-nums sm:text-4xl">
                8 Tahun Garansi
              </p>
              <p class="mt-1 text-xs font-medium text-white/80">
                Baterai Lithium-Ion SHVS / 160.000 km
              </p>
            </div>
          </div>

          <!-- Bottom Row: Floating White Bar-Meter Card (Left) + Caption & Diagonal Arrow (Right) -->
          <div class="mt-6 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div
              class="rounded-[20px] bg-white p-5 text-[#14171C] shadow-[0_18px_42px_rgba(0,0,0,0.28)] lg:col-span-5 lg:-mt-20 lg:ml-6 lg:relative lg:z-10"
            >
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="font-display text-4xl font-bold tracking-tight text-[#14171C] tabular-nums">
                    98%
                  </p>
                  <p class="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8C93A0]">
                    Kepuasan Pelanggan Ketapang
                  </p>
                </div>
                <span class="rounded-full bg-[#ECF3FF] px-3 py-1 text-[11px] font-semibold text-[#0B56CC] tabular-nums">
                  50.000 km Free Jasa
                </span>
              </div>

              <!-- Signature 18 Vertical Cobalt Blue Pill Bars -->
              <div class="mt-5 flex items-end justify-between gap-1.5" aria-hidden="true">
                <span
                  v-for="(filled, i) in meterBars"
                  :key="i"
                  class="h-9 flex-1 rounded-full transition-colors"
                  :class="filled ? 'bg-[#0B56CC]' : 'bg-[#E5E8EE]'"
                />
              </div>

              <p class="mt-3.5 text-[11px] font-medium text-[#4F5663]">
                Gratis Jasa Servis Berkala s/d 50.000 km &amp; Suku Cadang Asli SGP.
              </p>
            </div>

            <div class="flex items-end justify-between gap-6 lg:col-span-7 lg:pl-6">
              <p class="max-w-[38ch] font-display text-lg font-medium leading-snug text-white/90 sm:text-xl">
                Dirancang irit, mudah dirawat, dan tangguh menghadapi kondisi rute Ketapang hingga
                Kayong Utara.
              </p>
              <RouterLink
                to="/after-sales"
                aria-label="Detail garansi dan servis Suzuki"
                class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#0B56CC] hover:bg-[#0B56CC] transition-colors"
              >
                <ArrowUpRight :size="18" :stroke-width="2" />
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         5. 50/50 SPLIT CUSTOMER & DELIVERY STORY (Reference Quote Band)
    ================================================================= -->
    <section class="bg-[#E5E8EE]">
      <div class="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        <!-- Left Quote Panel -->
        <div class="flex flex-col justify-between p-8 sm:p-12 lg:p-16">
          <div>
            <blockquote class="font-display text-2xl font-semibold leading-snug text-[#8C93A0] sm:text-3xl">
              “{{ currentStory.quoteMuted }}
              <span class="text-[#14171C]"> {{ currentStory.quoteBold }}</span>”
            </blockquote>
          </div>

          <div class="mt-10">
            <div class="grid grid-cols-3 gap-4 border-t border-[#D0D6E0] pt-5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4F5663]">
              <span>5-STAR SERVICE</span>
              <span>READY STOCK</span>
              <span>PROSES CEPAT</span>
            </div>

            <div class="mt-6 flex items-end justify-between gap-4">
              <div class="h-20 w-32 overflow-hidden rounded-[12px] border border-[#D8DDE6] bg-white">
                <img
                  :src="currentStory.thumb"
                  :alt="currentStory.author"
                  loading="lazy"
                  class="h-full w-full object-cover"
                />
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Testimoni sebelumnya"
                  class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C5CDD9] bg-white text-[#14171C] hover:border-[#0B56CC] hover:text-[#0B56CC] cursor-pointer"
                  @click="prevStory"
                >
                  <ArrowLeft :size="15" :stroke-width="2" />
                </button>
                <button
                  type="button"
                  aria-label="Testimoni berikutnya"
                  class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B56CC] text-white hover:bg-[#00358E] cursor-pointer"
                  @click="nextStory"
                >
                  <ArrowRight :size="15" :stroke-width="2" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Full-Bleed Visual Panel -->
        <div class="relative min-h-[380px] bg-[#1B1E23] lg:min-h-[500px]">
          <img
            :src="currentStory.photo"
            :alt="currentStory.author"
            loading="lazy"
            class="h-full w-full object-cover"
          />
          <div
            class="absolute inset-0"
            style="background: linear-gradient(180deg, rgba(20, 23, 28, 0.05) 55%, rgba(20, 23, 28, 0.82) 100%)"
          />
          <div class="absolute right-6 bottom-6 text-right text-white sm:right-8 sm:bottom-8">
            <p class="font-display text-lg font-bold">{{ currentStory.author }}</p>
            <p class="text-xs text-white/80">{{ currentStory.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         6. 4-STEP GEOMETRIC PROCESS STRIP (#F2F4F7)
    ================================================================= -->
    <section class="border-y border-[#D8DDE6] bg-[#F2F4F7] py-14 lg:py-16">
      <div class="container-suzuki">
        <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div class="flex items-center gap-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              class="h-12 w-12 shrink-0 text-[#0B56CC]"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <circle cx="24" cy="24" r="19" />
              <circle cx="24" cy="24" r="6" />
              <line x1="24" y1="2" x2="24" y2="46" />
              <line x1="2" y1="24" x2="46" y2="24" />
            </svg>
            <h2 class="max-w-[26ch] font-display text-xl font-bold leading-snug text-[#14171C]">
              Proses Pembelian Mudah, Langkah demi Langkah.
            </h2>
          </div>

          <!-- Signature 4-Circle Sequence -->
          <div class="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            <div v-for="(step, idx) in purchaseSteps" :key="step.label" class="flex flex-col items-center text-center">
              <div class="flex items-center justify-center">
                <span
                  class="inline-flex h-11 w-11 items-center justify-center rounded-full text-xs font-bold tabular-nums"
                  :class="[step.tone, idx === 1 ? 'text-[#14171C]' : 'text-white']"
                >
                  0{{ idx + 1 }}
                </span>
              </div>
              <p class="mt-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4F5663]">
                {{ step.label }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================================================================
         7. OVERSIZED SINGLE-LINE WORDMARK + PROMO SUBSCRIBE BAR
    ================================================================= -->
    <section class="relative overflow-hidden bg-[#14233C] pt-16 pb-12 lg:pt-20 lg:pb-16">
      <img
        src="/images/models/suzuki-fronx.jpg"
        alt="Suzuki Ketapang Update Promo"
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        class="absolute inset-0"
        style="background: linear-gradient(180deg, rgba(11, 86, 204, 0.45) 0%, rgba(13, 79, 184, 0.82) 100%)"
      />

      <div class="container-suzuki relative z-10">
        <!-- Single-Line Oversized Wordmark (Always 1 line via whitespace-nowrap) -->
        <p
          class="font-display whitespace-nowrap text-center font-extrabold uppercase leading-[0.88] tracking-[-0.035em] text-white/90 select-none"
          style="font-size: clamp(2rem, 7.6vw, 6.4rem)"
          aria-hidden="true"
        >
          SUZUKI KETAPANG
        </p>

        <!-- Floating Light-Silver Subscribe Card -->
        <div
          class="relative z-10 -mt-3 rounded-[22px] bg-[#ECEFF4] p-6 shadow-[0_18px_42px_rgba(14,26,46,0.28)] sm:-mt-5 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8"
        >
          <div class="max-w-md">
            <h2 class="font-display text-xl font-bold text-[#14171C] sm:text-2xl">
              Dapatkan Update Harga &amp; Promo Ketapang
            </h2>
            <p class="mt-1.5 text-xs leading-relaxed text-[#4F5663]">
              Terima info daftar harga OTR terbaru, cashback NIK 2026, serta jadwal pameran Suzuki
              di wilayah Ketapang &amp; Kayong Utara.
            </p>
          </div>

          <div class="mt-5 w-full max-w-md lg:mt-0">
            <form
              v-if="!subDone"
              class="flex items-center rounded-full border border-[#D8DDE6] bg-white p-1.5"
              @submit.prevent="handleSubscribe"
            >
              <input
                v-model="subInput"
                type="text"
                required
                placeholder="Email atau No. WhatsApp Anda"
                class="flex-1 bg-transparent px-4 py-2 text-xs text-[#14171C] placeholder:text-[#8C93A0] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                class="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#0B56CC] px-4 text-xs font-semibold text-white hover:bg-[#00358E] transition-colors cursor-pointer"
              >
                <span>Kirim</span>
                <ArrowRight :size="14" :stroke-width="2" />
              </button>
            </form>

            <div
              v-else
              class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#0B56CC]"
            >
              <CheckCircle2 :size="15" :stroke-width="2" />
              <span>Terima kasih! Update harga &amp; promo Suzuki Ketapang akan segera kami kirimkan.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
