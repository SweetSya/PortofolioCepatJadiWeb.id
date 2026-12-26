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

const familyTabs = ['Semua', 'BMW i', 'BMW X', 'Sedan & Coupé', 'BMW M']

const activeFamily = ref(route.query.family || 'Semua')
const activePowertrain = ref(route.query.powertrain || '')
const activePrice = ref(route.query.price || '')
const onlyReadyStock = ref(route.query.stock === 'ready')
const searchQuery = ref('')
const sortBy = ref('default')

watch(
  () => route.query,
  (q) => {
    activeFamily.value = q.family || 'Semua'
    activePowertrain.value = q.powertrain || ''
    activePrice.value = q.price || ''
    onlyReadyStock.value = q.stock === 'ready'
  }
)

function selectFamily(fam) {
  activeFamily.value = fam
  const nextQuery = { ...route.query }
  if (fam === 'Semua') delete nextQuery.family
  else nextQuery.family = fam
  router.replace({ query: nextQuery })
}

function resetFilters() {
  activeFamily.value = 'Semua'
  activePowertrain.value = ''
  activePrice.value = ''
  onlyReadyStock.value = false
  searchQuery.value = ''
  sortBy.value = 'default'
  router.replace({ query: {} })
}

const filteredModels = computed(() => {
  let list = [...models]

  if (activeFamily.value !== 'Semua') {
    list = list.filter((m) => m.family === activeFamily.value)
  }

  if (activePowertrain.value) {
    list = list.filter((m) => m.powertrain === activePowertrain.value)
  }

  if (onlyReadyStock.value) {
    list = list.filter((m) => m.stockStatus === 'Ready Stock')
  }

  if (activePrice.value === 'under-1500') {
    list = list.filter((m) => m.otrPriceJakarta < 1500000000)
  } else if (activePrice.value === '1500-2500') {
    list = list.filter(
      (m) => m.otrPriceJakarta >= 1500000000 && m.otrPriceJakarta <= 2500000000
    )
  } else if (activePrice.value === 'over-2500') {
    list = list.filter((m) => m.otrPriceJakarta > 2500000000)
  }

  if (searchQuery.value.trim()) {
    const kw = searchQuery.value.trim().toLowerCase()
    list = list.filter(
      (m) =>
        m.name.toLowerCase().includes(kw) ||
        m.family.toLowerCase().includes(kw) ||
        m.series.toLowerCase().includes(kw) ||
        m.powertrain.toLowerCase().includes(kw)
    )
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.otrPriceJakarta - b.otrPriceJakarta)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.otrPriceJakarta - a.otrPriceJakarta)
  }

  return list
})
</script>

<template>
  <div>
    <PageHero
      title-primary="Katalog Lengkap"
      title-muted="BMW Jakarta."
      description="Jelajahi jajaran resmi BMW i Electric, BMW X SAV, Sedan & Coupé, serta BMW M dengan harga OTR Jakarta terbaru dan status ketersediaan unit."
      :breadcrumbs="[{ label: 'Models' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <!-- Family Filter Tabs (Horizontal Scroll with overflow-y-hidden) -->
        <div
          class="flex items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-[#E5E7EB] pb-4 no-scrollbar"
        >
          <button
            v-for="fam in familyTabs"
            :key="fam"
            type="button"
            class="shrink-0 rounded-[10px] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeFamily === fam
                ? 'bg-[#1C69D4] text-white'
                : 'border border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:border-[#1C69D4]/40 hover:text-[#111317]'
            "
            @click="selectFamily(fam)"
          >
            {{ fam }}
          </button>
        </div>

        <!-- Secondary Filters Bar -->
        <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div class="relative lg:col-span-4">
            <Search
              :size="16"
              :stroke-width="1.85"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari model (cth. 320i, X5, i5, M4)..."
              class="field-input pl-10"
            />
          </div>

          <div class="lg:col-span-3">
            <select v-model="activePowertrain" class="field-input cursor-pointer">
              <option value="">Semua Powertrain</option>
              <option value="Electric (BEV)">Electric (BEV)</option>
              <option value="Mild-Hybrid">Mild-Hybrid</option>
              <option value="Petrol">Petrol</option>
              <option value="M Performance">M Performance</option>
            </select>
          </div>

          <div class="lg:col-span-3">
            <select v-model="sortBy" class="field-input cursor-pointer">
              <option value="default">Urutkan: Rekomendasi</option>
              <option value="price-asc">Harga OTR: Terendah</option>
              <option value="price-desc">Harga OTR: Tertinggi</option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-2 lg:col-span-2">
            <label class="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#111317]">
              <input v-model="onlyReadyStock" type="checkbox" class="h-4 w-4 accent-[#1C69D4]" />
              <span>Ready Stock</span>
            </label>
            <button
              type="button"
              aria-label="Reset filter"
              class="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E5E7EB] text-[#4B5563] hover:border-[#1C69D4] hover:text-[#1C69D4] cursor-pointer"
              @click="resetFilters"
            >
              <RotateCcw :size="15" :stroke-width="1.85" />
            </button>
          </div>
        </div>

        <!-- Results Count -->
        <p class="mt-5 text-xs font-medium text-[#6B7280] tabular-nums">
          Menampilkan <strong class="text-[#111317]">{{ filteredModels.length }}</strong> model BMW
        </p>

        <!-- Vehicle Grid -->
        <div
          v-if="filteredModels.length"
          class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <VehicleCard v-for="car in filteredModels" :key="car.slug" :model="car" />
        </div>

        <!-- Empty State -->
        <div
          v-else
          class="mt-8 rounded-[20px] border border-[#E5E7EB] bg-[#F6F7F9] px-6 py-14 text-center"
        >
          <h3 class="type-title text-[#111317]">Model tidak ditemukan</h3>
          <p class="mt-2 text-sm text-[#4B5563]">
            Coba ubah filter seri, powertrain, atau kata kunci pencarian Anda.
          </p>
          <button type="button" class="btn-bmw-blue mt-5" @click="resetFilters">
            Reset Semua Filter
          </button>
        </div>

        <!-- Bottom Credit Simulator Banner -->
        <div
          class="mt-14 flex flex-col justify-between gap-6 rounded-[22px] bg-[#111317] p-7 text-white sm:p-9 lg:flex-row lg:items-center"
        >
          <div class="max-w-xl">
            <h2 class="font-display text-2xl font-bold text-white">
              Ingin hitung simulasi cicilan BMW Financial Services?
            </h2>
            <p class="mt-2 text-sm text-white/75">
              Hitung estimasi DP dan angsuran bulanan untuk seluruh model BMW dengan tenor 12 hingga
              60 bulan secara instan.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" class="btn-bmw-blue" @click="openCreditModal('')">
              <Calculator :size="16" :stroke-width="1.85" />
              <span>Buka Simulasi Kredit</span>
            </button>
            <RouterLink
              to="/pricelist"
              class="inline-flex items-center gap-2 rounded-[10px] border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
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
