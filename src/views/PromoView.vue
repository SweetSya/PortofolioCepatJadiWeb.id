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
    title="Promo &amp; Penawaran Spesial"
    description="Program pembiayaan DP ringan, paket home wall charger, dan trade-in eksklusif khusus pemesanan melalui Dealer Resmi JAECOO Surabaya Jawa Timur."
    :breadcrumbs="[{ label: 'Promo' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <article
          v-for="promo in promos"
          :key="promo.id"
          class="flex flex-col overflow-hidden rounded-[24px] bg-[#F5F6F8] p-5 sm:p-6 card-lift"
        >
          <RouterLink
            :to="`/promo/${promo.slug}`"
            class="relative block aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E6E8EC]"
          >
            <img :src="promo.image" :alt="promo.title" class="h-full w-full object-cover" />
            <span
              class="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#B45309]"
            >
              {{ promo.badge }}
            </span>
          </RouterLink>

          <div class="mt-5 flex flex-1 flex-col justify-between">
            <div>
              <p class="text-xs font-medium text-[#667085]">
                Berlaku hingga {{ promo.validUntil }}
              </p>
              <RouterLink :to="`/promo/${promo.slug}`">
                <h2 class="type-title mt-2 text-[#0D0E10] hover:underline">{{ promo.title }}</h2>
              </RouterLink>
              <p class="mt-2.5 text-sm leading-relaxed text-[#525866]">
                {{ promo.summary }}
              </p>
            </div>

            <div class="mt-6 flex flex-wrap gap-2.5">
              <RouterLink :to="`/promo/${promo.slug}`" class="btn-pill-dark flex-1 !py-2.5 text-xs">
                Lihat Detail
              </RouterLink>
              <a
                :href="buildPromoClaimUrl(promo.title)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-pill-light !py-2.5 text-xs"
              >
                <span>Klaim WA</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </a>
            </div>
          </div>
        </article>
      </div>

      <div
        class="mt-14 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#0D0E10] p-8 text-white sm:flex-row sm:items-center sm:p-10"
      >
        <div>
          <h2 class="type-title text-white">Hitung simulasi DP 15% hingga tenor 60 bulan</h2>
          <p class="mt-1.5 text-sm text-white/75">
            Cek estimasi cicilan bulanan sesuai unit JAECOO yang Anda inginkan.
          </p>
        </div>
        <button type="button" class="btn-pill-hero shrink-0" @click="openCreditModal()">
          <Calculator :size="16" :stroke-width="1.75" />
          <span>Simulasi Cicilan</span>
        </button>
      </div>
    </div>
  </section>
</template>
