<script setup>
import { RouterLink } from 'vue-router'
import { Calendar, ArrowRight, ArrowUpRight } from 'lucide-vue-next'
import { promos } from '@/data/promos'
import { buildPromoClaimUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'
</script>

<template>
  <div>
    <PageHero
      title-primary="Promo & Penawaran"
      title-muted="BMW Jakarta."
      description="Dapatkan program pembiayaan spesial BMW Financial Services, bonus BMW i Wallbox, serta kemudahan trade-in untuk pembelian unit BMW terbaru."
      :breadcrumbs="[{ label: 'Promo' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="promo in promos"
            :key="promo.slug"
            class="group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white transition-all hover:border-[#1C69D4]/40 hover:shadow-[0_14px_34px_rgba(17,19,23,0.07)]"
          >
            <RouterLink
              :to="`/promo/${promo.slug}`"
              class="relative block aspect-[16/10] overflow-hidden bg-[#F4F6F9]"
            >
              <img
                :src="promo.image"
                :alt="promo.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span
                class="absolute left-4 top-4 rounded-full bg-[#1C69D4] px-3 py-1 text-[11px] font-semibold text-white"
              >
                {{ promo.badge }}
              </span>
            </RouterLink>

            <div class="flex flex-1 flex-col justify-between p-6">
              <div>
                <p class="flex items-center gap-1.5 text-xs font-medium text-[#6B7280]">
                  <Calendar :size="13" :stroke-width="1.85" class="text-[#1C69D4]" />
                  <span>Berlaku hingga {{ promo.validUntil }}</span>
                </p>

                <RouterLink :to="`/promo/${promo.slug}`">
                  <h2
                    class="mt-2.5 font-display text-lg font-bold leading-snug text-[#111317] group-hover:text-[#1C69D4] transition-colors"
                  >
                    {{ promo.title }}
                  </h2>
                </RouterLink>

                <p class="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                  {{ promo.summary }}
                </p>
              </div>

              <div class="mt-6 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                <RouterLink
                  :to="`/promo/${promo.slug}`"
                  class="inline-flex items-center gap-1 text-xs font-semibold text-[#111317] hover:text-[#1C69D4]"
                >
                  <span>Detail Promo</span>
                  <ArrowRight :size="14" :stroke-width="2" />
                </RouterLink>

                <a
                  :href="buildPromoClaimUrl(promo.title)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 rounded-[8px] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1C69D4] hover:bg-[#1C69D4] hover:text-white transition-colors"
                >
                  <span>Klaim WA</span>
                  <ArrowUpRight :size="13" :stroke-width="2" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
