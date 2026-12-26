<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Wrench,
  ShieldCheck,
  Calculator,
  Pause,
  Play,
} from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { models } from '@/data/models'
import { dealers } from '@/data/dealers'
import { promos } from '@/data/promos'
import { formatRupiah } from '@/utils/format'
import { useLocationOtr } from '@/composables/useLocationOtr'
import { useModal } from '@/composables/useModal'
import DotCategoryTabs from '@/components/common/DotCategoryTabs.vue'
import OtrLocationSelect from '@/components/common/OtrLocationSelect.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'
import NumberedFacilityRows from '@/components/home/NumberedFacilityRows.vue'
import DealerCard from '@/components/dealer/DealerCard.vue'
import ConsultationForm from '@/components/forms/ConsultationForm.vue'

const { getOtrPrice } = useLocationOtr()
const { openCreditModal } = useModal()

// Hero Video State (auto-falls back to poster image if /videos/hero-byd.mp4 is not present yet)
const heroVideoRef = ref(null)
const videoReady = ref(false)
const videoFailed = ref(false)
const videoPaused = ref(false)

function toggleHeroVideo() {
  const el = heroVideoRef.value
  if (!el) return
  if (el.paused) {
    el.play()
    videoPaused.value = false
  } else {
    el.pause()
    videoPaused.value = true
  }
}

const featuredModels = computed(() => models.filter((m) => m.featured).slice(0, 2))
const featuredDealers = dealers.slice(0, 3)

const pillarIcons = {
  MapPin,
  Wrench,
  ShieldCheck,
}

const activeTab = ref('Semua')
const collectionTabs = [
  { key: 'Semua', label: 'Semua' },
  { key: 'SUV', label: 'SUV' },
  { key: 'Sedan', label: 'Sedan' },
  { key: 'MPV', label: 'MPV' },
  { key: 'Hatchback', label: 'Hatchback' },
  { key: 'DM-i Hybrid', label: 'Hybrid DM-i' },
]

const filteredModels = computed(() => {
  if (activeTab.value === 'Semua') return models.slice(0, 6)
  if (activeTab.value === 'DM-i Hybrid') {
    return models.filter((m) => m.powertrain === 'DM-i Hybrid')
  }
  return models.filter((m) => m.bodyType === activeTab.value)
})
</script>

<template>
  <!-- 1. FULL 100VH CINEMATIC HERO (Video Background Ready + Dual Featured Cards) -->
  <section class="relative bg-white">
    <div
      class="relative flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden pt-[140px] pb-12 lg:pb-16"
    >
      <!-- Fallback Poster Image -->
      <img
        :src="siteConfig.heroPosterUrl"
        alt="BYD Jakarta — Kendaraan Listrik Masa Depan"
        class="absolute inset-0 h-full w-full object-cover object-center"
      />

      <!-- Hero Video Background (Active automatically when public/videos/hero-byd.mp4 exists) -->
      <video
        v-if="siteConfig.heroVideoUrl && !videoFailed"
        ref="heroVideoRef"
        :src="siteConfig.heroVideoUrl"
        :poster="siteConfig.heroPosterUrl"
        autoplay
        muted
        loop
        playsinline
        preload="metadata"
        class="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700"
        :class="videoReady ? 'opacity-100' : 'opacity-0'"
        @canplay="videoReady = true"
        @error="videoFailed = true"
      />

      <!-- Balanced Scrim for White Headline Readability -->
      <div
        class="pointer-events-none absolute inset-0"
        style="
          background: linear-gradient(
              180deg,
              rgba(17, 19, 23, 0.52) 0%,
              rgba(17, 19, 23, 0.18) 38%,
              rgba(17, 19, 23, 0.72) 100%
            ),
            linear-gradient(90deg, rgba(17, 19, 23, 0.78) 0%, rgba(17, 19, 23, 0.1) 62%);
        "
      />

      <!-- Video Play/Pause Control (visible when video is active) -->
      <button
        v-if="videoReady && !videoFailed"
        type="button"
        class="absolute right-6 top-[132px] z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#111317]/60 text-white hover:bg-[#111317]/85 transition-colors cursor-pointer"
        :aria-label="videoPaused ? 'Putar video hero' : 'Jeda video hero'"
        @click="toggleHeroVideo"
      >
        <Play v-if="videoPaused" :size="15" :stroke-width="1.75" />
        <Pause v-else :size="15" :stroke-width="1.75" />
      </button>

      <div class="container-byd relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
        <!-- Left Display Headline & BYD Red Primary CTA -->
        <div class="lg:col-span-7">
          <h1 class="type-display text-white">
            {{ siteConfig.heroHeadlineLine1 }}<br />{{ siteConfig.heroHeadlineLine2 }}
          </h1>
          <p class="mt-4 max-w-[54ch] text-sm font-medium leading-relaxed text-white/85 sm:text-base">
            {{ siteConfig.heroSubline }}
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <RouterLink to="/product" class="btn-primary-red">
              <span>Jelajahi Produk</span>
              <ArrowRight :size="15" :stroke-width="1.75" />
            </RouterLink>
            <RouterLink to="/test-drive" class="btn-hero-outline">
              <span>Book Test Drive</span>
            </RouterLink>
          </div>
        </div>

        <!-- Right Dual Featured Model Cards (Crisp Solid White Matte, Zero Glassy Blur) -->
        <div class="hidden sm:grid grid-cols-2 gap-4 lg:col-span-5">
          <RouterLink
            v-for="item in featuredModels"
            :key="item.id"
            :to="`/product/${item.slug}`"
            class="group overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-white p-3 shadow-[0_18px_40px_rgba(17,19,23,0.22)] transition-all duration-250 hover:border-[#D70C19]"
          >
            <div class="aspect-[16/10] overflow-hidden rounded-[10px] bg-[#111317]">
              <img
                :src="item.image"
                :alt="item.name"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div class="mt-3 px-1">
              <p class="font-display text-xs font-semibold text-[#111317] group-hover:text-[#D70C19] transition-colors">
                {{ item.name }}
              </p>
              <p class="mt-0.5 text-[11px] font-semibold text-[#4B5563] tabular-nums">
                {{ formatRupiah(getOtrPrice(item.basePriceJakarta)) }}
              </p>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- 2. EDITORIAL FEATURE SHOWCASE (Inspired by media1: Headline + Divider + 2 Minimal White Cards + Large Photo) -->
    <div class="container-byd section-space">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
        <!-- Left Column -->
        <div class="flex flex-col justify-between lg:col-span-6">
          <div>
            <h2
              class="font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111317]"
            >
              Standar Baru<br />Mobilitas Listrik.
            </h2>

            <div class="my-6 h-px w-full bg-[#E5E7EB]" />

            <p class="text-base font-medium text-[#111317]">
              Temukan keunggulan teknologi BYD dan layanan resmi 3S di Jakarta.
            </p>
          </div>

          <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <article
              v-for="pillar in siteConfig.pillars.slice(0, 2)"
              :key="pillar.id"
              class="flex flex-col justify-between rounded-[18px] border border-[#E5E7EB] bg-white p-6 transition-all duration-250 hover:border-[#D70C19]/40 hover:shadow-[0_12px_30px_rgba(17,19,23,0.06)] min-h-[210px]"
            >
              <div
                class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF2F2] text-[#D70C19]"
              >
                <component :is="pillarIcons[pillar.icon]" :size="18" :stroke-width="1.75" />
              </div>
              <div class="mt-8">
                <h3 class="font-display text-base font-semibold text-[#111317]">
                  {{ pillar.title }}
                </h3>
                <p class="mt-2 text-xs leading-relaxed text-[#6B7280]">
                  {{ pillar.description }}
                </p>
              </div>
            </article>
          </div>
        </div>

        <!-- Right Column: Large Clean Automotive Visual -->
        <div class="lg:col-span-6">
          <div
            class="h-full min-h-[360px] lg:min-h-[470px] overflow-hidden rounded-[24px] bg-[#111317]"
          >
            <img
              src="/images/models/byd-sealion7.jpg"
              alt="BYD Sealion 7 — BYD Jakarta"
              loading="lazy"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. EXCLUSIVE BYD COLLECTION GRID WITH DOT TABS -->
  <section class="section-space border-t border-[#E5E7EB] bg-white">
    <div class="container-byd">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="type-headline text-[#111317]">Jelajahi Produk BYD</h2>
        <p class="mt-3 text-sm leading-relaxed text-[#4B5563]">
          Temukan lini kendaraan listrik murni (BEV) dan Super Hybrid DM-i yang dirancang dengan
          teknologi BYD Blade Battery untuk mobilitas Indonesia.
        </p>
        <div class="mt-6 flex justify-center">
          <OtrLocationSelect id="home-otr-select" compact />
        </div>
      </div>

      <div class="mt-12">
        <DotCategoryTabs v-model="activeTab" :tabs="collectionTabs" />
      </div>

      <div class="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        <VehicleCard v-for="model in filteredModels" :key="model.id" :model="model" />
      </div>

      <div class="mt-12 flex justify-center">
        <RouterLink to="/product" class="btn-secondary-matte">
          <span>Lihat Semua 8 Produk BYD</span>
          <ArrowRight :size="15" :stroke-width="1.75" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 4. NUMBERED FACILITIES & SERVICES ROWS -->
  <section class="section-space border-t border-[#E5E7EB] bg-[#F5F6F8]">
    <div class="container-byd mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
      <div class="lg:col-span-6">
        <h2 class="type-headline text-[#111317]">
          Fasilitas Lengkap, Terstandar, dan Terpercaya.
        </h2>
      </div>
      <div class="lg:col-span-5 lg:col-start-8">
        <p class="text-sm leading-relaxed text-[#4B5563]">
          Setiap dealer BYD Jakarta dirancang menghadirkan pengalaman menyeluruh—mulai dari layanan
          servis 3S EV, ruang tunggu modern, hingga stasiun pengisian daya di lokasi.
        </p>
      </div>
    </div>

    <NumberedFacilityRows />
  </section>

  <!-- 5. HOT DEALS & KALKULATOR BANNER -->
  <section class="bg-white py-14">
    <div class="container-byd">
      <div
        class="grid grid-cols-1 gap-8 overflow-hidden rounded-[22px] bg-[#111317] p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center"
      >
        <div class="lg:col-span-7">
          <span
            class="inline-flex rounded-full bg-[#D91E2A] px-3.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-white"
          >
            {{ promos[0].badge }} · s/d {{ promos[0].validUntil }}
          </span>
          <h2 class="type-headline mt-4 text-white">
            {{ promos[0].title }}
          </h2>
          <p class="mt-3 max-w-[56ch] text-sm leading-relaxed text-white/80">
            {{ promos[0].summary }}
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <RouterLink to="/promosi" class="btn-primary-red">
              <span>Lihat Promo Bulan Ini</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" />
            </RouterLink>
            <button type="button" class="btn-hero-outline" @click="openCreditModal()">
              <Calculator :size="15" :stroke-width="1.75" />
              <span>Kalkulator Cicilan</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="aspect-[16/10] overflow-hidden rounded-[16px] bg-white/10">
            <img
              :src="promos[0].image"
              :alt="promos[0].title"
              loading="lazy"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. JARINGAN DEALER PREVIEW -->
  <section class="section-space border-t border-[#E5E7EB] bg-white">
    <div class="container-byd">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 class="type-headline text-[#111317]">Jaringan Dealer BYD Jakarta</h2>
          <p class="mt-2.5 max-w-[54ch] text-sm text-[#4B5563]">
            Kunjungi cabang resmi terdekat di kota Anda untuk melihat unit display, test drive, atau
            perawatan berkala.
          </p>
        </div>
        <RouterLink to="/jaringan-dealer" class="btn-secondary-matte self-start sm:self-auto">
          <span>Cek Semua 9 Cabang</span>
          <ArrowRight :size="15" :stroke-width="1.75" />
        </RouterLink>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <DealerCard v-for="dealer in featuredDealers" :key="dealer.id" :dealer="dealer" />
      </div>
    </div>
  </section>

  <!-- 7. SPLIT CONTACT & CONSULTATION SECTION -->
  <section class="section-space border-t border-[#E5E7EB] bg-[#F5F6F8]">
    <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div class="lg:col-span-5">
        <h2 class="type-headline text-[#111317]">
          Ada Pertanyaan?<br />Kami Siap Membantu.
        </h2>
        <p class="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#4B5563]">
          Konsultasikan pilihan model BYD, perbandingan EV vs DM-i, instalasi Home Wall Charger,
          maupun simulasi kredit bersama konsultan resmi BYD Jakarta.
        </p>

        <div class="mt-8 grid grid-cols-2 gap-3">
          <RouterLink
            to="/test-drive"
            class="rounded-[14px] border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#D91E2A]"
          >
            <p class="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111317]">
              Test Drive
            </p>
            <p class="mt-1 text-xs text-[#4B5563]">Jadwalkan uji coba</p>
          </RouterLink>
          <button
            type="button"
            class="rounded-[14px] border border-[#E5E7EB] bg-white p-4 text-left transition-colors hover:border-[#D91E2A] cursor-pointer"
            @click="openCreditModal()"
          >
            <p class="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111317]">
              Cicilan
            </p>
            <p class="mt-1 text-xs text-[#4B5563]">Hitung estimasi DP</p>
          </button>
          <RouterLink
            to="/booking-servis"
            class="rounded-[14px] border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#D91E2A]"
          >
            <p class="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111317]">
              Booking Servis
            </p>
            <p class="mt-1 text-xs text-[#4B5563]">Bengkel resmi 3S</p>
          </RouterLink>
          <RouterLink
            to="/jaringan-dealer"
            class="rounded-[14px] border border-[#E5E7EB] bg-white p-4 transition-colors hover:border-[#D91E2A]"
          >
            <p class="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111317]">
              Cek Dealer
            </p>
            <p class="mt-1 text-xs text-[#4B5563]">9 cabang Jabodetabek</p>
          </RouterLink>
        </div>
      </div>

      <div class="lg:col-span-7">
        <ConsultationForm />
      </div>
    </div>
  </section>
</template>
