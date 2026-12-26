<script setup>
import { ref, computed } from 'vue'
import { Search } from 'lucide-vue-next'
import { dealers } from '@/data/dealers'
import PageHero from '@/components/common/PageHero.vue'
import DotCategoryTabs from '@/components/common/DotCategoryTabs.vue'
import DealerCard from '@/components/dealer/DealerCard.vue'

const activeRegion = ref('Semua')
const query = ref('')

const regionTabs = [
  { key: 'Semua', label: 'Semua Wilayah' },
  { key: 'Jakarta Pusat', label: 'Jakarta Pusat' },
  { key: 'Jakarta Selatan', label: 'Jakarta Selatan' },
  { key: 'Jakarta Utara', label: 'Jakarta Utara' },
  { key: 'Jakarta Barat', label: 'Jakarta Barat' },
  { key: 'Jakarta Timur', label: 'Jakarta Timur' },
  { key: 'Bodetabek', label: 'Bodetabek' },
]

const filteredDealers = computed(() => {
  return dealers.filter((d) => {
    const matchRegion = activeRegion.value === 'Semua' || d.region === activeRegion.value
    const q = query.value.trim().toLowerCase()
    const matchQuery =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q) ||
      d.address.toLowerCase().includes(q)
    return matchRegion && matchQuery
  })
})
</script>

<template>
  <PageHero
    title="Jaringan Dealer BYD Jakarta"
    description="Temukan cabang resmi BYD Jakarta terdekat di DKI Jakarta dan Bodetabek lengkap dengan layanan 3S (Sales, Service, Spare Part), unit test drive, dan fasilitas EV charging."
    :breadcrumbs="[{ label: 'Jaringan Dealer' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd">
      <div class="flex flex-col gap-5">
        <DotCategoryTabs v-model="activeRegion" :tabs="regionTabs" />

        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs font-medium text-[#6B7280] tabular-nums">
            Menampilkan {{ filteredDealers.length }} dari {{ dealers.length }} cabang resmi BYD Jakarta
          </p>

          <div class="relative w-full sm:w-80">
            <Search
              :size="16"
              :stroke-width="1.75"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
            <input
              v-model="query"
              type="search"
              placeholder="Cari area atau cabang..."
              class="field-input !h-11 !pl-10"
            />
          </div>
        </div>
      </div>

      <div
        v-if="filteredDealers.length"
        class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <DealerCard v-for="dealer in filteredDealers" :key="dealer.id" :dealer="dealer" />
      </div>

      <div v-else class="card-matte mt-8 p-12 text-center">
        <p class="type-title uppercase text-[#111317]">Cabang tidak ditemukan</p>
        <p class="mt-2 text-sm text-[#4B5563]">Coba pilih wilayah lain atau ubah kata pencarian.</p>
      </div>
    </div>
  </section>
</template>
