<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight, Calculator } from 'lucide-vue-next'
import { promos } from '@/data/promos'
import { buildPromoClaimUrl } from '@/utils/whatsapp'
import { useModal } from '@/composables/useModal'
import PageHero from '@/components/common/PageHero.vue'

const { openCreditModal } = useModal()
</script>

<template>
  <PageHero
    title="Promosi &amp; Hot Deals"
    description="Penawaran eksklusif pembiayaan DP ringan, paket Home Wall Charger, dan program trade-in resmi dari jaringan dealer BYD Jakarta."
    :breadcrumbs="[{ label: 'Promotion' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <article
          v-for="promo in promos"
          :key="promo.id"
          class="card-matte-interactive flex flex-col overflow-hidden p-5"
        >
          <RouterLink
            :to="`/promosi/${promo.slug}`"
            class="relative block aspect-[16/10] overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#111317]"
          >
            <img :src="promo.image" :alt="promo.title" class="h-full w-full object-cover" />
            <span
              class="absolute left-3 top-3 rounded-full bg-[#D91E2A] px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-white"
            >
              {{ promo.badge }}
            </span>
          </RouterLink>

          <div class="mt-5 flex flex-1 flex-col justify-between">
            <div>
              <p class="text-xs text-[#6B7280]">Berlaku hingga {{ promo.validUntil }}</p>
              <RouterLink :to="`/promosi/${promo.slug}`">
                <h2 class="type-title mt-2 uppercase text-[#111317] hover:text-[#D91E2A] transition-colors">
                  {{ promo.title }}
                </h2>
              </RouterLink>
              <p class="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{{ promo.summary }}</p>
            </div>

            <div class="mt-6 flex flex-wrap gap-2.5 border-t border-[#E5E7EB] pt-5">
              <RouterLink :to="`/promosi/${promo.slug}`" class="btn-primary-red flex-1 !py-2.5">
                Detail Promo
              </RouterLink>
              <a
                :href="buildPromoClaimUrl(promo.title)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary-matte !py-2.5"
              >
                <span>Klaim WA</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </a>
            </div>
          </div>
        </article>
      </div>

      <div
        class="mt-14 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-[#111317] p-8 text-white sm:flex-row sm:items-center sm:p-10"
      >
        <div>
          <h2 class="type-title uppercase text-white">Hitung Estimasi Cicilan Promo</h2>
          <p class="mt-1.5 text-sm text-white/75">
            Bandingkan skema DP 15%–50% dan tenor hingga 60 bulan untuk semua model BYD.
          </p>
        </div>
        <button type="button" class="btn-primary-red shrink-0" @click="openCreditModal()">
          <Calculator :size="15" :stroke-width="1.75" />
          <span>Buka Kalkulator</span>
        </button>
      </div>
    </div>
  </section>
</template>
