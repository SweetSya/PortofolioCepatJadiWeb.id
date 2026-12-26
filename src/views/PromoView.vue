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
      title-muted="Suzuki Ketapang."
      description="Nikmati program DP ringan mulai 15%, cashback spesial, paket usaha New Carry Pick-Up, serta layanan tukar tambah semua merek."
      :breadcrumbs="[{ label: 'Promo' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="promo in promos"
            :key="promo.slug"
            class="group flex flex-col overflow-hidden rounded-[22px] border border-[#D8DDE6] bg-white p-3.5 transition-all hover:border-[#0B56CC]/45 hover:shadow-[0_14px_34px_rgba(20,23,28,0.08)]"
          >
            <RouterLink
              :to="`/promo/${promo.slug}`"
              class="relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-[#E5E8EE]"
            >
              <img
                :src="promo.image"
                :alt="promo.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <span
                class="absolute left-3 top-3 rounded-full bg-[#0B56CC] px-3 py-1 text-[11px] font-semibold text-white"
              >
                {{ promo.badge }}
              </span>
            </RouterLink>

            <div class="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
              <div>
                <p class="flex items-center gap-1.5 text-xs font-medium text-[#8C93A0]">
                  <Calendar :size="13" :stroke-width="1.85" class="text-[#0B56CC]" />
                  <span>Berlaku hingga {{ promo.validUntil }}</span>
                </p>

                <RouterLink :to="`/promo/${promo.slug}`">
                  <h2
                    class="mt-2 font-display text-lg font-bold leading-snug text-[#14171C] group-hover:text-[#0B56CC] transition-colors"
                  >
                    {{ promo.title }}
                  </h2>
                </RouterLink>

                <p class="mt-2 text-xs leading-relaxed text-[#4F5663]">
                  {{ promo.summary }}
                </p>
              </div>

              <div class="mt-6 flex items-center justify-between gap-3 border-t border-[#E5E8EE] pt-4">
                <RouterLink
                  :to="`/promo/${promo.slug}`"
                  class="inline-flex items-center gap-1 text-xs font-semibold text-[#14171C] hover:text-[#0B56CC]"
                >
                  <span>Detail Promo</span>
                  <ArrowRight :size="14" :stroke-width="2" />
                </RouterLink>

                <a
                  :href="buildPromoClaimUrl(promo.title)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 rounded-full bg-[#ECF3FF] px-3.5 py-1.5 text-xs font-semibold text-[#0B56CC] hover:bg-[#0B56CC] hover:text-white transition-colors"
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
