<script setup>
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { ArrowUpRight, MapPin, Clock, Calculator } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { models } from '@/data/models'
import { promos } from '@/data/promos'
import { testimonials } from '@/data/testimonials'
import { galleryItems } from '@/data/gallery'
import { newsArticles } from '@/data/news'
import { formatDateIndo } from '@/utils/format'
import { useModal } from '@/composables/useModal'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'
import TestDriveForm from '@/components/forms/TestDriveForm.vue'
import LightboxModal from '@/components/content/LightboxModal.vue'

const router = useRouter()
const { openCreditModal } = useModal()

// Floating Quick-Finder State (matches media0)
const finder = ref({
  model: '',
  priceRange: '',
  drivetrain: '',
  location: siteConfig.locations[0],
  category: 'Semua',
})

const categoryTabs = ['Semua', 'BEV', 'SHS Hybrid', 'AWD']

function submitFinder() {
  const query = {}
  if (finder.value.model) query.model = finder.value.model
  if (finder.value.priceRange) query.price = finder.value.priceRange
  if (finder.value.drivetrain) query.drivetrain = finder.value.drivetrain
  if (finder.value.category && finder.value.category !== 'Semua') {
    query.category = finder.value.category
  }
  router.push({ path: '/models', query })
}

// Inline Katalog Filter on Home
const activeCatalogFilter = ref('Semua')
const filteredModels = computed(() => {
  if (activeCatalogFilter.value === 'Semua') return models
  return models.filter((m) => m.category === activeCatalogFilter.value)
})

// Lightbox for Gallery Preview
const lightboxIndex = ref(-1)
const previewGallery = galleryItems.slice(0, 4)
</script>

<template>
  <!-- 1. FULL-BLEED HORIZON HERO + FLOATING FINDER BAR (Inspired directly by media0) -->
  <section class="relative bg-white">
    <div
      class="relative flex min-h-[620px] sm:min-h-[700px] lg:h-[84vh] lg:min-h-[720px] lg:max-h-[860px] flex-col justify-between overflow-hidden pt-[136px] pb-32 sm:pb-40"
      style="background: linear-gradient(180deg, #7490ae 0%, #99b1c9 48%, #dbe3ec 88%, #ffffff 100%)"
    >
      <!-- Hero Photography -->
      <img
        src="/images/hero-jaecoo.jpg"
        alt="Lini SUV Premium JAECOO Surabaya Jawa Timur"
        class="absolute inset-0 h-full w-full object-cover object-center"
      />

      <!-- Subtle Scrim for Crisp Text Readability + Bottom Mist Fade into Pure White -->
      <div
        class="pointer-events-none absolute inset-0"
        style="
          background: linear-gradient(
              180deg,
              rgba(31, 47, 68, 0.34) 0%,
              rgba(31, 47, 68, 0.1) 40%,
              rgba(255, 255, 255, 0) 74%,
              #ffffff 100%
            ),
            linear-gradient(90deg, rgba(24, 38, 56, 0.32) 0%, rgba(24, 38, 56, 0) 58%);
        "
      />

      <!-- Left-Aligned Display Typography -->
      <div class="container-showroom relative z-10 mt-4 lg:mt-8">
        <h1 class="type-display max-w-[14ch] text-white drop-shadow-[0_2px_18px_rgba(15,23,42,0.16)]">
          {{ siteConfig.heroHeadlineLine1 }}<br />{{ siteConfig.heroHeadlineLine2 }}
        </h1>
      </div>
    </div>

    <!-- Floating Quick-Finder Card Overlapping Hero Bottom Fade -->
    <div class="container-showroom relative z-20 -mt-28 sm:-mt-32">
      <form
        class="rounded-[20px] bg-white p-5 sm:p-7 shadow-floating border border-[#E6E8EC]/60"
        @submit.prevent="submitFinder"
      >
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <!-- Model -->
          <div>
            <label for="finder-model" class="mb-2 block text-[13px] font-semibold text-[#0D0E10]">
              Model
            </label>
            <select
              id="finder-model"
              v-model="finder.model"
              class="field-input cursor-pointer"
            >
              <option value="">cth. J8 SHS, J7, J5 EV</option>
              <option v-for="m in models" :key="m.slug" :value="m.slug">
                {{ m.shortName }}
              </option>
            </select>
          </div>

          <!-- Price -->
          <div>
            <label for="finder-price" class="mb-2 block text-[13px] font-semibold text-[#0D0E10]">
              Rentang Harga
            </label>
            <select
              id="finder-price"
              v-model="finder.priceRange"
              class="field-input cursor-pointer"
            >
              <option value="">Semua harga OTR</option>
              <option value="under-400">Di bawah Rp 400 Juta</option>
              <option value="400-700">Rp 400 Juta – Rp 700 Juta</option>
              <option value="above-700">Di atas Rp 700 Juta</option>
            </select>
          </div>

          <!-- Drivetrain -->
          <div>
            <label for="finder-drive" class="mb-2 block text-[13px] font-semibold text-[#0D0E10]">
              Penggerak
            </label>
            <select
              id="finder-drive"
              v-model="finder.drivetrain"
              class="field-input cursor-pointer"
            >
              <option value="">Semua penggerak</option>
              <option value="AWD">AWD (All-Wheel Drive)</option>
              <option value="FWD">FWD (Front-Wheel Drive)</option>
            </select>
          </div>

          <!-- Location -->
          <div>
            <label for="finder-loc" class="mb-2 block text-[13px] font-semibold text-[#0D0E10]">
              Lokasi Dealer
            </label>
            <select
              id="finder-loc"
              v-model="finder.location"
              class="field-input cursor-pointer"
            >
              <option v-for="loc in siteConfig.locations" :key="loc" :value="loc">
                {{ loc }}
              </option>
            </select>
          </div>
        </div>

        <!-- Bottom Filter Chips + Pill Submit CTA -->
        <div
          class="mt-5 flex flex-col gap-4 border-t border-[#F0F2F5] pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="mr-1 font-medium text-[#667085]">Filter:</span>
            <button
              v-for="tab in categoryTabs"
              :key="tab"
              type="button"
              class="rounded-[6px] px-3 py-1.5 font-medium transition-colors cursor-pointer"
              :class="
                finder.category === tab
                  ? 'bg-[#ECEEF2] text-[#0D0E10] font-semibold'
                  : 'text-[#667085] hover:text-[#0D0E10]'
              "
              @click="finder.category = tab"
            >
              {{ tab }}
            </button>
          </div>

          <button type="submit" class="btn-pill-dark !py-3 !px-7 text-[13px] self-start sm:self-auto">
            Cari Unit
          </button>
        </div>
      </form>
    </div>
  </section>

  <!-- 2. EDITORIAL SPLIT INTRO + NUMBERED SOFT CARDS (Matches media0 lower fold) -->
  <section class="section-space">
    <div class="container-showroom">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-6">
          <h2 class="type-headline max-w-[16ch] text-[#0D0E10]">
            {{ siteConfig.aboutHeadline }}
          </h2>
        </div>

        <div class="lg:col-span-5 lg:col-start-8">
          <p class="text-base leading-relaxed text-[#525866]">
            {{ siteConfig.aboutSummary }}
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <RouterLink to="/profile" class="btn-pill-dark">
              Selengkapnya
            </RouterLink>
            <button
              type="button"
              class="btn-pill-light"
              @click="openCreditModal()"
            >
              <Calculator :size="15" :stroke-width="1.75" />
              <span>Simulasi Cicilan</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 4 Soft-Surface Numbered Cards (Why Us) -->
      <div class="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article
          v-for="item in siteConfig.whyUs"
          :key="item.number"
          class="flex flex-col justify-between rounded-[24px] bg-[#F5F6F8] p-7 sm:p-9 min-h-[200px]"
        >
          <span class="text-sm font-medium text-[#525866] tabular-nums">
            {{ item.number }}
          </span>
          <div class="mt-8">
            <p class="text-xs font-medium text-[#667085]">{{ item.label }}</p>
            <h3 class="mt-2 font-display text-lg font-medium leading-snug text-[#0D0E10]">
              {{ item.title }}
            </h3>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 3. KATALOG UNIT JAECOO -->
  <section class="section-space border-t border-[#F0F2F5]">
    <div class="container-showroom">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 class="type-headline text-[#0D0E10]">Lini Unit JAECOO</h2>
          <p class="mt-3 max-w-[54ch] text-base text-[#525866]">
            Penawaran spesial dealer Jawa Timur dengan DP rendah, tenor panjang, dan proses
            pembelian yang transparan.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            v-for="tab in categoryTabs"
            :key="tab"
            type="button"
            class="rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeCatalogFilter === tab
                ? 'bg-[#0D0E10] text-white'
                : 'bg-[#F5F6F8] text-[#525866] hover:text-[#0D0E10]'
            "
            @click="activeCatalogFilter = tab"
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <VehicleCard v-for="model in filteredModels" :key="model.id" :model="model" />
      </div>

      <div class="mt-10 flex justify-center">
        <RouterLink to="/models" class="btn-pill-light">
          <span>Jelajahi Semua Spesifikasi &amp; Brosur</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 4. PROMO HIGHLIGHT STRIP -->
  <section class="py-12">
    <div class="container-showroom">
      <div
        class="grid grid-cols-1 gap-8 overflow-hidden rounded-[28px] bg-[#0D0E10] p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center"
      >
        <div class="lg:col-span-7">
          <span class="inline-flex rounded-full bg-white/12 px-3.5 py-1 text-xs font-medium text-white/90">
            {{ promos[0].badge }} · Berlaku hingga {{ promos[0].validUntil }}
          </span>
          <h2 class="type-headline mt-4 text-white">
            {{ promos[0].title }}
          </h2>
          <p class="mt-4 max-w-[56ch] text-sm leading-relaxed text-white/75 sm:text-base">
            {{ promos[0].summary }}
          </p>
          <div class="mt-7 flex flex-wrap items-center gap-3">
            <RouterLink to="/promo" class="btn-pill-hero">
              <span>Lihat Semua Promo</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" />
            </RouterLink>
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              @click="openCreditModal()"
            >
              <Calculator :size="15" :stroke-width="1.75" />
              <span>Hitung Cicilan Sekarang</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="aspect-[16/10] overflow-hidden rounded-[20px] bg-white/10">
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

  <!-- 5. TESTIMONI SERAH TERIMA & GALERI PREVIEW -->
  <section class="section-space">
    <div class="container-showroom">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 class="type-headline text-[#0D0E10]">Kepercayaan Pelanggan</h2>
          <p class="mt-2.5 max-w-[52ch] text-base text-[#525866]">
            Cerita singkat dan momen serah terima unit bersama pemilik JAECOO di Surabaya dan Jawa
            Timur.
          </p>
        </div>
        <RouterLink to="/gallery" class="btn-pill-light self-start sm:self-auto">
          <span>Lihat Galeri Lengkap</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </RouterLink>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <article
          v-for="item in testimonials"
          :key="item.id"
          class="flex flex-col justify-between rounded-[24px] bg-[#F5F6F8] p-7"
        >
          <p class="text-sm leading-relaxed text-[#0D0E10]">
            “{{ item.quote }}”
          </p>
          <div class="mt-6 flex items-center gap-3.5 border-t border-[#E6E8EC] pt-5">
            <img
              :src="item.photo"
              :alt="item.customerName"
              loading="lazy"
              class="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p class="text-sm font-semibold text-[#0D0E10]">{{ item.customerName }}</p>
              <p class="text-xs text-[#667085]">{{ item.modelPurchased }} · {{ item.city }}</p>
            </div>
          </div>
        </article>
      </div>

      <!-- Gallery Strip (Click to Open Lightbox) -->
      <div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <button
          v-for="(gal, idx) in previewGallery"
          :key="gal.id"
          type="button"
          class="group relative aspect-[16/11] overflow-hidden rounded-[18px] bg-[#F5F6F8] text-left cursor-pointer"
          @click="lightboxIndex = idx"
        >
          <img
            :src="gal.image"
            :alt="gal.title"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0E10]/70 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            <p class="text-xs font-medium text-white">{{ gal.title }}</p>
          </div>
        </button>
      </div>
    </div>
  </section>

  <!-- 6. BOOKING TEST DRIVE INLINE & KUNJUNGI DEALER -->
  <section id="test-drive-section" class="section-space bg-[#F5F6F8]">
    <div class="container-showroom">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-5">
          <h2 class="type-headline text-[#0D0E10]">Rasakan Langsung di Balik Kemudi.</h2>
          <p class="mt-4 max-w-[46ch] text-base leading-relaxed text-[#525866]">
            Jadwalkan sesi test drive resmi JAECOO di showroom Gubeng Surabaya atau pilih layanan
            Home Test Drive yang datang langsung ke lokasi Anda.
          </p>

          <div class="mt-8 space-y-4 rounded-[20px] bg-white p-6 border border-[#E6E8EC]">
            <div class="flex items-start gap-3">
              <MapPin :size="18" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#0D0E10]" />
              <div>
                <p class="text-sm font-semibold text-[#0D0E10]">Kunjungi Dealer Kami</p>
                <p class="mt-1 text-xs leading-relaxed text-[#525866]">
                  {{ siteConfig.contact.address }}
                </p>
              </div>
            </div>
            <div class="flex items-start gap-3 border-t border-[#F0F2F5] pt-4">
              <Clock :size="18" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#0D0E10]" />
              <div>
                <p class="text-sm font-semibold text-[#0D0E10]">Jam Operasional</p>
                <p class="mt-1 text-xs text-[#525866]">
                  {{ siteConfig.contact.operationalHours }}
                </p>
              </div>
            </div>
            <div class="pt-1">
              <a
                :href="siteConfig.contact.mapsDirectUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D0E10] hover:underline"
              >
                <span>Buka Petunjuk Arah Google Maps</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </a>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7">
          <TestDriveForm compact />
        </div>
      </div>
    </div>
  </section>

  <!-- 7. NEWSROOM TERBARU -->
  <section class="section-space">
    <div class="container-showroom">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 class="type-headline text-[#0D0E10]">Newsroom</h2>
          <p class="mt-2.5 text-base text-[#525866]">
            Berita terbaru, panduan teknologi Super Hybrid &amp; EV, serta info promo dealer Jawa
            Timur.
          </p>
        </div>
        <RouterLink to="/newsroom" class="btn-pill-light self-start sm:self-auto">
          <span>Semua Artikel</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </RouterLink>
      </div>

      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <article
          v-for="post in newsArticles"
          :key="post.id"
          class="group flex flex-col overflow-hidden rounded-[20px] bg-[#F5F6F8] card-lift"
        >
          <RouterLink
            :to="`/newsroom/${post.slug}`"
            class="block aspect-[16/10] overflow-hidden bg-[#E6E8EC]"
          >
            <img
              :src="post.coverImage"
              :alt="post.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </RouterLink>
          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center gap-2 text-xs text-[#667085]">
                <span class="font-semibold text-[#0D0E10]">{{ post.category }}</span>
                <span>·</span>
                <time :datetime="post.publishedAt">{{ formatDateIndo(post.publishedAt) }}</time>
              </div>
              <RouterLink :to="`/newsroom/${post.slug}`">
                <h3 class="mt-2.5 font-display text-lg font-semibold leading-snug text-[#0D0E10] group-hover:underline">
                  {{ post.title }}
                </h3>
              </RouterLink>
              <p class="mt-2.5 text-sm leading-relaxed text-[#525866] line-clamp-3">
                {{ post.excerpt }}
              </p>
            </div>

            <RouterLink
              :to="`/newsroom/${post.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D0E10] hover:underline"
            >
              <span>Baca Selengkapnya</span>
              <ArrowUpRight :size="14" :stroke-width="1.75" />
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>

  <LightboxModal
    :items="previewGallery"
    :active-index="lightboxIndex"
    @close="lightboxIndex = -1"
    @update:active-index="lightboxIndex = $event"
  />
</template>
