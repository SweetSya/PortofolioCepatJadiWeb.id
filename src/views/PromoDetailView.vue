<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Calendar, CheckCircle2, ArrowUpRight, ArrowLeft, ChevronRight } from 'lucide-vue-next'
import { getPromoBySlug } from '@/data/promos'
import { buildPromoClaimUrl } from '@/utils/whatsapp'
import ConsultantCard from '@/components/content/ConsultantCard.vue'

const route = useRoute()
const promo = computed(() => getPromoBySlug(route.params.slug))
</script>

<template>
  <div v-if="promo" class="bg-[#F2F4F7] pt-[134px] pb-20 lg:pt-[144px]">
    <div class="container-suzuki">
      <nav
        aria-label="Breadcrumb"
        class="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4F5663]"
      >
        <RouterLink to="/" class="hover:text-[#0B56CC]">Home</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#8C93A0]" />
        <RouterLink to="/promo" class="hover:text-[#0B56CC]">Promo</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#8C93A0]" />
        <span class="font-semibold text-[#14171C]">{{ promo.badge }}</span>
      </nav>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="rounded-[24px] border border-[#D8DDE6] bg-white p-6 sm:p-8 lg:col-span-8">
          <div class="overflow-hidden rounded-[18px] bg-[#E5E8EE] aspect-[16/9]">
            <img :src="promo.image" :alt="promo.title" class="h-full w-full object-cover" />
          </div>

          <div class="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span class="rounded-full bg-[#ECF3FF] px-3 py-1 font-semibold text-[#0B56CC]">
              {{ promo.badge }}
            </span>
            <span class="flex items-center gap-1.5 font-medium text-[#8C93A0]">
              <Calendar :size="14" :stroke-width="1.85" class="text-[#0B56CC]" />
              <span>Berlaku hingga {{ promo.validUntil }}</span>
            </span>
          </div>

          <h1 class="type-headline mt-3 text-[#14171C]">{{ promo.title }}</h1>
          <p class="mt-4 text-sm leading-relaxed text-[#4F5663]">{{ promo.description }}</p>

          <div class="mt-8">
            <h2 class="font-display text-lg font-bold text-[#14171C]">Model yang Berlaku</h2>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="m in promo.applicableModels"
                :key="m"
                class="rounded-full border border-[#D8DDE6] bg-[#F2F4F7] px-3.5 py-1.5 text-xs font-semibold text-[#14171C]"
              >
                {{ m }}
              </span>
            </div>
          </div>

          <div class="mt-8">
            <h2 class="font-display text-lg font-bold text-[#14171C]">Syarat &amp; Ketentuan</h2>
            <ul class="mt-3 space-y-2.5">
              <li
                v-for="term in promo.terms"
                :key="term"
                class="flex items-start gap-2.5 text-sm text-[#4F5663]"
              >
                <CheckCircle2 :size="17" :stroke-width="2" class="mt-0.5 shrink-0 text-[#0B56CC]" />
                <span>{{ term }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-9 flex flex-wrap items-center gap-3">
            <a
              :href="buildPromoClaimUrl(promo.title)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-suzuki-blue"
            >
              <span>Klaim Penawaran via WhatsApp</span>
              <ArrowUpRight :size="15" :stroke-width="2" />
            </a>
            <RouterLink to="/credit-simulation" class="btn-suzuki-outline">
              <span>Hitung Simulasi Kredit</span>
            </RouterLink>
          </div>
        </div>

        <aside class="lg:col-span-4">
          <div class="lg:sticky lg:top-28">
            <ConsultantCard />
          </div>
        </aside>
      </div>
    </div>
  </div>

  <div v-else class="bg-[#F2F4F7] pt-[160px] pb-24 text-center">
    <div class="container-suzuki max-w-lg">
      <h1 class="type-headline text-[#14171C]">Promo tidak ditemukan</h1>
      <RouterLink to="/promo" class="btn-suzuki-blue mt-6">
        <ArrowLeft :size="15" :stroke-width="2" />
        <span>Kembali ke Daftar Promo</span>
      </RouterLink>
    </div>
  </div>
</template>
