<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { Search, RotateCcw, Calculator, ArrowRight } from 'lucide-vue-next'
import { models } from '@/data/models'
import { useModal } from '@/composables/useModal'
import PageHero from '@/components/common/PageHero.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const route = useRoute()
const router = useRouter()
const { openCreditModal } = useModal()

const categoryTabs = ['Semua', 'SUV & Hybrid', 'MPV & City Car', 'Commercial', 'Electric']

const activeCategory = ref(route.query.category || 'Semua')
const activePowertrain = ref(route.query.powertrain || '')
const onlyReadyStock = ref(route.query.stock === 'ready')
const searchQuery = ref('')
const sortBy = ref('default')

watch(
  () => route.query,
  (q) => {
    activeCategory.value = q.category || 'Semua'
    activePowertrain.value = q.powertrain || ''
    onlyReadyStock.value = q.stock === 'ready'
  }
)

function selectCategory(cat) {
  activeCategory.value = cat
  const nextQuery = { ...route.query }
  if (cat === 'Semua') delete nextQuery.category
  else nextQuery.category = cat
  router.replace({ query: nextQuery })
}

function resetFilters() {
  activeCategory.value = 'Semua'
  activePowertrain.value = ''
  onlyReadyStock.value = false
  searchQuery.value = ''
  sortBy.value = 'default'
  router.replace({ query: {} })
}

const filteredModels = computed(() => {
  let list = [...models]

  if (activeCategory.value !== 'Semua') {
    list = list.filter((m) => m.category === activeCategory.value)
  }

  if (activePowertrain.value) {
    list = list.filter((m) => m.powertrain === activePowertrain.value)
  }

  if (onlyReadyStock.value) {
    list = list.filter((m) => m.stockStatus === 'Ready Stock')
  }

  if (searchQuery.value.trim()) {
    const kw = searchQuery.value.trim().toLowerCase()
    list = list.filter(
      (m) =>
        m.name.toLowerCase().includes(kw) ||
        m.category.toLowerCase().includes(kw) ||
        m.powertrain.toLowerCase().includes(kw)
    )
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.otrPriceStart - b.otrPriceStart)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.otrPriceStart - a.otrPriceStart)
  }

  return list
})
</script>

<template>
  <div>
    <PageHero
      title-primary="Katalog Lengkap"
      title-muted="Suzuki Ketapang."
      description="Seluruh 10 lini resmi mobil Suzuki mulai dari SUV Smart Hybrid, coupe-SUV Fronx, 4x4 Jimny, mobil listrik e-Vitara, hingga armada niaga New Carry & APV."
      :breadcrumbs="[{ label: 'Models' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <!-- Category Filter Tabs (Horizontal with overflow-y-hidden) -->
        <div
          class="flex items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-[#D8DDE6] pb-4 no-scrollbar"
        >
          <button
            v-for="cat in categoryTabs"
            :key="cat"
            type="button"
            class="shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeCategory === cat
                ? 'bg-[#0B56CC] text-white'
                : 'border border-[#D8DDE6] bg-white text-[#4F5663] hover:border-[#0B56CC]/40 hover:text-[#14171C]'
            "
            @click="selectCategory(cat)"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Filter Controls -->
        <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div class="relative lg:col-span-4">
            <Search
              :size="16"
              :stroke-width="1.85"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C93A0]"
            />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari model (cth. XL7, Fronx, Carry, Jimny)..."
              class="field-input bg-white pl-10"
            />
          </div>

          <div class="lg:col-span-3">
            <select v-model="activePowertrain" class="field-input bg-white cursor-pointer">
              <option value="">Semua Powertrain</option>
              <option value="Smart Hybrid (SHVS)">Smart Hybrid (SHVS)</option>
              <option value="Petrol">Petrol</option>
              <option value="4x4 Petrol">4x4 Petrol</option>
              <option value="Electric (BEV)">Electric (BEV)</option>
            </select>
          </div>

          <div class="lg:col-span-3">
            <select v-model="sortBy" class="field-input bg-white cursor-pointer">
              <option value="default">Urutkan: Rekomendasi</option>
              <option value="price-asc">Harga OTR: Terendah</option>
              <option value="price-desc">Harga OTR: Tertinggi</option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-2 lg:col-span-2">
            <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#14171C]">
              <input v-model="onlyReadyStock" type="checkbox" class="h-4 w-4 accent-[#0B56CC]" />
              <span>Ready Stock</span>
            </label>
            <button
              type="button"
              aria-label="Reset filter"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8DDE6] bg-white text-[#4F5663] hover:border-[#0B56CC] hover:text-[#0B56CC] cursor-pointer"
              @click="resetFilters"
            >
              <RotateCcw :size="15" :stroke-width="1.85" />
            </button>
          </div>
        </div>

        <p class="mt-5 text-xs font-medium text-[#4F5663] tabular-nums">
          Menampilkan <strong class="text-[#14171C]">{{ filteredModels.length }}</strong> model Suzuki
        </p>

        <div
          v-if="filteredModels.length"
          class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <VehicleCard v-for="car in filteredModels" :key="car.slug" :model="car" />
        </div>

        <div
          v-else
          class="mt-8 rounded-[22px] border border-[#D8DDE6] bg-white px-6 py-14 text-center"
        >
          <h3 class="type-title text-[#14171C]">Model tidak ditemukan</h3>
          <p class="mt-2 text-sm text-[#4F5663]">
            Coba ubah kategori, tipe mesin, atau kata kunci pencarian Anda.
          </p>
          <button type="button" class="btn-suzuki-blue mt-5" @click="resetFilters">
            Reset Semua Filter
          </button>
        </div>

        <!-- Bottom Credit CTA -->
        <div
          class="mt-14 flex flex-col justify-between gap-6 rounded-[24px] bg-[#1B1E23] p-7 text-white sm:p-9 lg:flex-row lg:items-center"
        >
          <div class="max-w-xl">
            <h2 class="font-display text-2xl font-bold text-white">
              Butuh simulasi DP ringan 15% via Suzuki Finance?
            </h2>
            <p class="mt-2 text-sm text-white/75">
              Hitung estimasi cicilan bulanan untuk mobil keluarga maupun armada usaha New Carry
              secara instan.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" class="btn-suzuki-blue" @click="openCreditModal('')">
              <Calculator :size="16" :stroke-width="1.85" />
              <span>Buka Simulasi Kredit</span>
            </button>
            <RouterLink
              to="/pricelist"
              class="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <span>Tabel Pricelist</span>
              <ArrowRight :size="15" :stroke-width="2" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
