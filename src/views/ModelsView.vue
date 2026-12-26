<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Calculator, RotateCcw, SlidersHorizontal } from 'lucide-vue-next'
import { models } from '@/data/models'
import { useModal } from '@/composables/useModal'
import PageHero from '@/components/common/PageHero.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const route = useRoute()
const router = useRouter()
const { openCreditModal } = useModal()

const category = ref('Semua')
const drivetrain = ref('')
const priceRange = ref('')
const sortBy = ref('featured')
const keyword = ref('')

const categories = ['Semua', 'BEV', 'SHS Hybrid', 'AWD']

function syncFromQuery() {
  category.value = route.query.category || 'Semua'
  drivetrain.value = route.query.drivetrain || ''
  priceRange.value = route.query.price || ''
  if (route.query.model) {
    const matched = models.find((m) => m.slug === route.query.model)
    keyword.value = matched ? matched.series : String(route.query.model)
  } else {
    keyword.value = ''
  }
}

watch(() => route.query, syncFromQuery, { immediate: true })

const filteredModels = computed(() => {
  let list = [...models]

  if (category.value !== 'Semua') {
    list = list.filter((m) => m.category === category.value)
  }
  if (drivetrain.value) {
    list = list.filter((m) => m.drivetrain === drivetrain.value)
  }
  if (priceRange.value === 'under-400') {
    list = list.filter((m) => m.startingPrice < 400000000)
  } else if (priceRange.value === '400-700') {
    list = list.filter((m) => m.startingPrice >= 400000000 && m.startingPrice <= 700000000)
  } else if (priceRange.value === 'above-700') {
    list = list.filter((m) => m.startingPrice > 700000000)
  }
  if (keyword.value.trim()) {
    const q = keyword.value.trim().toLowerCase()
    list = list.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.shortName.toLowerCase().includes(q) ||
        m.series.toLowerCase().includes(q)
    )
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.startingPrice - b.startingPrice)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.startingPrice - a.startingPrice)
  }

  return list
})

function resetFilters() {
  category.value = 'Semua'
  drivetrain.value = ''
  priceRange.value = ''
  sortBy.value = 'featured'
  keyword.value = ''
  router.replace({ path: '/models' })
}
</script>

<template>
  <PageHero
    title="Lini Model JAECOO"
    description="Bandingkan seluruh lini SUV listrik murni (BEV), Super Hybrid System (SHS), dan All-Wheel Drive (ARDIS) dengan harga OTR resmi Surabaya & Jawa Timur."
    :breadcrumbs="[{ label: 'Models' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <!-- Filter Controls Bar -->
      <div class="rounded-[20px] bg-[#F5F6F8] p-5 sm:p-6">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label for="m-search" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
              Cari Model
            </label>
            <input
              id="m-search"
              v-model="keyword"
              type="search"
              placeholder="cth. J8, J7, J5..."
              class="field-input !bg-white"
            />
          </div>

          <div>
            <label for="m-price" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
              Rentang Harga
            </label>
            <select id="m-price" v-model="priceRange" class="field-input !bg-white cursor-pointer">
              <option value="">Semua harga</option>
              <option value="under-400">Di bawah Rp 400 Juta</option>
              <option value="400-700">Rp 400 Jt – Rp 700 Jt</option>
              <option value="above-700">Di atas Rp 700 Juta</option>
            </select>
          </div>

          <div>
            <label for="m-drive" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
              Penggerak
            </label>
            <select id="m-drive" v-model="drivetrain" class="field-input !bg-white cursor-pointer">
              <option value="">Semua penggerak</option>
              <option value="AWD">AWD</option>
              <option value="FWD">FWD</option>
            </select>
          </div>

          <div>
            <label for="m-sort" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
              Urutkan
            </label>
            <select id="m-sort" v-model="sortBy" class="field-input !bg-white cursor-pointer">
              <option value="featured">Rekomendasi</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
            </select>
          </div>

          <div class="flex items-end">
            <button
              type="button"
              class="btn-pill-light w-full !h-[46px] !py-0 text-xs"
              @click="resetFilters"
            >
              <RotateCcw :size="14" :stroke-width="1.75" />
              <span>Reset Filter</span>
            </button>
          </div>
        </div>

        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E8EC] pt-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 text-xs font-medium text-[#667085] mr-1">
              <SlidersHorizontal :size="14" :stroke-width="1.75" />
              Kategori:
            </span>
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                category === cat
                  ? 'bg-[#0D0E10] text-white'
                  : 'bg-white text-[#525866] hover:text-[#0D0E10]'
              "
              @click="category = cat"
            >
              {{ cat }}
            </button>
          </div>
          <p class="text-xs font-medium text-[#667085] tabular-nums">
            Menampilkan {{ filteredModels.length }} dari {{ models.length }} unit
          </p>
        </div>
      </div>

      <!-- Models Grid -->
      <div
        v-if="filteredModels.length"
        class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <VehicleCard v-for="model in filteredModels" :key="model.id" :model="model" />
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="mt-10 rounded-[24px] bg-[#F5F6F8] p-12 text-center"
      >
        <p class="type-title text-[#0D0E10]">Belum ada unit yang cocok dengan filter tersebut</p>
        <p class="mt-2 text-sm text-[#525866]">
          Coba ubah rentang harga atau reset filter untuk melihat seluruh lini JAECOO.
        </p>
        <button type="button" class="btn-pill-dark mt-6 text-xs" @click="resetFilters">
          Tampilkan Semua Unit
        </button>
      </div>

      <!-- Bottom Credit Simulation Prompt -->
      <div
        class="mt-16 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#0D0E10] p-8 text-white sm:flex-row sm:items-center sm:p-10"
      >
        <div>
          <h2 class="type-title text-white">Ingin tahu estimasi cicilan unit pilihan Anda?</h2>
          <p class="mt-1.5 text-sm text-white/75">
            Gunakan kalkulator simulasi kredit instan dengan pilihan DP 15%–50% dan tenor hingga 60
            bulan.
          </p>
        </div>
        <button type="button" class="btn-pill-hero shrink-0" @click="openCreditModal()">
          <Calculator :size="16" :stroke-width="1.75" />
          <span>Buka Kalkulator Cicilan</span>
        </button>
      </div>
    </div>
  </section>
</template>
