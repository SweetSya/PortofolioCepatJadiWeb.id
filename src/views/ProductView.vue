<script setup>
import { ref, computed } from 'vue'
import { Calculator, RotateCcw } from 'lucide-vue-next'
import { models } from '@/data/models'
import { useLocationOtr } from '@/composables/useLocationOtr'
import { useModal } from '@/composables/useModal'
import PageHero from '@/components/common/PageHero.vue'
import DotCategoryTabs from '@/components/common/DotCategoryTabs.vue'
import OtrLocationSelect from '@/components/common/OtrLocationSelect.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const { getOtrPrice } = useLocationOtr()
const { openCreditModal } = useModal()

const activeTab = ref('Semua')
const keyword = ref('')
const sortBy = ref('featured')

const tabs = [
  { key: 'Semua', label: 'Semua' },
  { key: 'SUV', label: 'SUV' },
  { key: 'Sedan', label: 'Sedan' },
  { key: 'MPV', label: 'MPV' },
  { key: 'Hatchback', label: 'Hatchback' },
  { key: 'DM-i Hybrid', label: 'Hybrid DM-i' },
]

const filteredModels = computed(() => {
  let list = [...models]

  if (activeTab.value === 'DM-i Hybrid') {
    list = list.filter((m) => m.powertrain === 'DM-i Hybrid')
  } else if (activeTab.value !== 'Semua') {
    list = list.filter((m) => m.bodyType === activeTab.value)
  }

  if (keyword.value.trim()) {
    const q = keyword.value.trim().toLowerCase()
    list = list.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.bodyType.toLowerCase().includes(q) ||
        m.powertrain.toLowerCase().includes(q)
    )
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => getOtrPrice(a.basePriceJakarta) - getOtrPrice(b.basePriceJakarta))
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => getOtrPrice(b.basePriceJakarta) - getOtrPrice(a.basePriceJakarta))
  }

  return list
})

function resetFilters() {
  activeTab.value = 'Semua'
  keyword.value = ''
  sortBy.value = 'featured'
}
</script>

<template>
  <PageHero
    title="Produk BYD Jakarta"
    description="Pilih lokasi pembelian untuk melihat estimasi harga OTR di kota Anda, lalu jelajahi 8 lini kendaraan listrik dan Super Hybrid DM-i BYD."
    :breadcrumbs="[{ label: 'Product' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd">
      <!-- Location OTR & Search Controls -->
      <div class="card-matte p-5 sm:p-6">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <OtrLocationSelect id="prod-otr" />

          <div>
            <label for="prod-search" class="type-label mb-1.5 block text-[#4B5563]">
              Cari Model
            </label>
            <input
              id="prod-search"
              v-model="keyword"
              type="search"
              placeholder="cth. Sealion 7, M6, Dolphin..."
              class="field-input !bg-white"
            />
          </div>

          <div>
            <label for="prod-sort" class="type-label mb-1.5 block text-[#4B5563]">Urutkan</label>
            <select id="prod-sort" v-model="sortBy" class="field-input !bg-white cursor-pointer">
              <option value="featured">Rekomendasi</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
            </select>
          </div>

          <div class="flex items-end">
            <button
              type="button"
              class="btn-secondary-matte w-full !h-[48px] !py-0"
              @click="resetFilters"
            >
              <RotateCcw :size="14" :stroke-width="1.75" />
              <span>Reset Filter</span>
            </button>
          </div>
        </div>
      </div>

      <div class="mt-10">
        <DotCategoryTabs v-model="activeTab" :tabs="tabs" />
      </div>

      <div
        v-if="filteredModels.length"
        class="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        <VehicleCard v-for="model in filteredModels" :key="model.id" :model="model" />
      </div>

      <div v-else class="card-matte mt-10 p-12 text-center">
        <p class="type-title uppercase text-[#111317]">Unit tidak ditemukan</p>
        <p class="mt-2 text-sm text-[#4B5563]">Ubah kata kunci atau reset filter kategori.</p>
        <button type="button" class="btn-primary-red mt-6" @click="resetFilters">
          Tampilkan Semua Model
        </button>
      </div>

      <!-- Calculator Prompt -->
      <div
        class="mt-16 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-[#111317] p-8 text-white sm:flex-row sm:items-center sm:p-10"
      >
        <div>
          <h2 class="type-title uppercase text-white">Simulasikan Cicilan BYD Pilihan Anda</h2>
          <p class="mt-1.5 text-sm text-white/75">
            Harga OTR otomatis mengikuti lokasi pembelian yang sedang Anda pilih.
          </p>
        </div>
        <button type="button" class="btn-primary-red shrink-0" @click="openCreditModal()">
          <Calculator :size="15" :stroke-width="1.75" />
          <span>Kalkulator Cicilan</span>
        </button>
      </div>
    </div>
  </section>
</template>
