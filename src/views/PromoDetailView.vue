<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Check, ArrowUpRight, ArrowLeft } from 'lucide-vue-next'
import { getPromoBySlug } from '@/data/promos'
import { buildPromoClaimUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'

const route = useRoute()
const promo = computed(() => getPromoBySlug(route.params.slug))
</script>

<template>
  <template v-if="promo">
    <PageHero
      :title="promo.title"
      :description="`${promo.badge} · Berlaku hingga ${promo.validUntil}`"
      :breadcrumbs="[{ label: 'Promotion', to: '/promosi' }, { label: promo.badge }]"
    />

    <section class="section-space !pt-10">
      <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="aspect-[16/10] overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[#F5F6F8]">
            <img :src="promo.image" :alt="promo.title" class="h-full w-full object-cover" />
          </div>
          <p class="mt-6 text-sm leading-relaxed text-[#4B5563]">{{ promo.description }}</p>

          <h2 class="type-title mt-8 uppercase text-[#111317]">Syarat &amp; Ketentuan</h2>
          <ul class="mt-4 space-y-3">
            <li
              v-for="term in promo.terms"
              :key="term"
              class="flex items-start gap-3 rounded-[14px] border border-[#E5E7EB] bg-[#F5F6F8] p-4 text-sm text-[#111317]"
            >
              <Check :size="16" :stroke-width="2" class="mt-0.5 shrink-0 text-[#D91E2A]" />
              <span>{{ term }}</span>
            </li>
          </ul>
        </div>

        <aside class="lg:col-span-5">
          <div class="card-matte sticky top-28 p-7">
            <h3 class="type-title uppercase text-[#111317]">Model yang Berlaku</h3>
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="m in promo.applicableModels"
                :key="m"
                class="rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111317]"
              >
                {{ m }}
              </span>
            </div>

            <div class="mt-7 flex flex-col gap-3">
              <a
                :href="buildPromoClaimUrl(promo.title)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary-red w-full"
              >
                <span>Klaim Promo via WA</span>
                <ArrowUpRight :size="15" :stroke-width="1.75" />
              </a>
              <RouterLink to="/test-drive" class="btn-secondary-matte w-full">
                Book Test Drive
              </RouterLink>
              <RouterLink
                to="/promosi"
                class="mt-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#D91E2A]"
              >
                <ArrowLeft :size="14" :stroke-width="1.75" />
                <span>Kembali ke Daftar Promo</span>
              </RouterLink>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </template>

  <div v-else class="container-byd pt-44 pb-28 text-center">
    <h1 class="type-headline uppercase text-[#111317]">Promo tidak ditemukan</h1>
    <RouterLink to="/promosi" class="btn-primary-red mt-6">Lihat Semua Promo</RouterLink>
  </div>
</template>
