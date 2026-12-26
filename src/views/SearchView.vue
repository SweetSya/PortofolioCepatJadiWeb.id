<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Search, ArrowUpRight } from 'lucide-vue-next'
import { models } from '@/data/models'
import { dealers } from '@/data/dealers'
import { promos } from '@/data/promos'
import PageHero from '@/components/common/PageHero.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'
import DealerCard from '@/components/dealer/DealerCard.vue'

const query = ref('')
const q = computed(() => query.value.trim().toLowerCase())

const matchedModels = computed(() =>
  !q.value
    ? models.slice(0, 3)
    : models.filter(
        (m) =>
          m.name.toLowerCase().includes(q.value) ||
          m.bodyType.toLowerCase().includes(q.value) ||
          m.powertrain.toLowerCase().includes(q.value)
      )
)

const matchedDealers = computed(() =>
  !q.value
    ? dealers.slice(0, 3)
    : dealers.filter(
        (d) =>
          d.name.toLowerCase().includes(q.value) ||
          d.city.toLowerCase().includes(q.value) ||
          d.region.toLowerCase().includes(q.value)
      )
)

const matchedPromos = computed(() =>
  !q.value
    ? promos
    : promos.filter(
        (p) =>
          p.title.toLowerCase().includes(q.value) ||
          p.summary.toLowerCase().includes(q.value)
      )
)
</script>

<template>
  <PageHero
    title="Pencarian BYD Jakarta"
    description="Cari cepat model kendaraan BYD, lokasi cabang dealer terdekat, atau promo yang sedang berlangsung."
    :breadcrumbs="[{ label: 'Search' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd">
      <div class="relative max-w-2xl">
        <Search
          :size="18"
          :stroke-width="1.75"
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#D91E2A]"
        />
        <input
          v-model="query"
          type="search"
          autofocus
          placeholder="Ketik nama model (Sealion 7, M6, Seal), area (Samanhudi, PIK, BSD), atau promo..."
          class="field-input !h-14 !pl-12 !text-base"
        />
      </div>

      <!-- Models Results -->
      <div class="mt-12">
        <div class="flex items-center justify-between gap-4">
          <h2 class="type-title uppercase text-[#111317]">
            Produk BYD ({{ matchedModels.length }})
          </h2>
          <RouterLink to="/product" class="text-xs font-semibold text-[#D91E2A] hover:underline">
            Lihat Semua
          </RouterLink>
        </div>
        <div v-if="matchedModels.length" class="mt-6 grid grid-cols-1 gap-7 md:grid-cols-3">
          <VehicleCard v-for="m in matchedModels" :key="m.id" :model="m" />
        </div>
        <p v-else class="mt-4 text-sm text-[#6B7280]">Tidak ada produk yang cocok.</p>
      </div>

      <!-- Dealers Results -->
      <div class="mt-14 border-t border-[#E5E7EB] pt-12">
        <div class="flex items-center justify-between gap-4">
          <h2 class="type-title uppercase text-[#111317]">
            Jaringan Dealer ({{ matchedDealers.length }})
          </h2>
          <RouterLink
            to="/jaringan-dealer"
            class="text-xs font-semibold text-[#D91E2A] hover:underline"
          >
            Lihat Semua
          </RouterLink>
        </div>
        <div v-if="matchedDealers.length" class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          <DealerCard v-for="d in matchedDealers" :key="d.id" :dealer="d" />
        </div>
        <p v-else class="mt-4 text-sm text-[#6B7280]">Tidak ada cabang dealer yang cocok.</p>
      </div>

      <!-- Promo Results -->
      <div class="mt-14 border-t border-[#E5E7EB] pt-12">
        <h2 class="type-title uppercase text-[#111317]">
          Promosi ({{ matchedPromos.length }})
        </h2>
        <div v-if="matchedPromos.length" class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <RouterLink
            v-for="p in matchedPromos"
            :key="p.id"
            :to="`/promosi/${p.slug}`"
            class="card-matte-interactive flex flex-col justify-between p-5"
          >
            <div>
              <span class="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#D91E2A]">
                {{ p.badge }}
              </span>
              <h3 class="mt-2 font-display text-base font-semibold text-[#111317]">{{ p.title }}</h3>
            </div>
            <span class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#D91E2A]">
              <span>Lihat Detail</span>
              <ArrowUpRight :size="14" :stroke-width="1.75" />
            </span>
          </RouterLink>
        </div>
        <p v-else class="mt-4 text-sm text-[#6B7280]">Tidak ada promo yang cocok.</p>
      </div>
    </div>
  </section>
</template>
