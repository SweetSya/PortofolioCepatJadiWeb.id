<script setup>
import { RouterLink } from 'vue-router'
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-vue-next'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'

defineProps({
  dealer: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="card-matte-interactive flex flex-col justify-between p-6">
    <div>
      <div class="flex flex-wrap items-center gap-1.5">
        <span
          v-for="srv in dealer.services"
          :key="srv"
          class="rounded-full border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.06em] text-[#D91E2A]"
        >
          {{ srv }}
        </span>
      </div>

      <h3 class="type-title mt-4 uppercase text-[#111317]">{{ dealer.name }}</h3>
      <p class="mt-0.5 text-xs font-medium text-[#6B7280]">{{ dealer.city }} · {{ dealer.region }}</p>

      <ul class="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563]">
        <li class="flex items-start gap-2.5">
          <MapPin :size="15" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#D91E2A]" />
          <span>{{ dealer.address }}</span>
        </li>
        <li class="flex items-center gap-2.5">
          <Phone :size="15" :stroke-width="1.75" class="shrink-0 text-[#D91E2A]" />
          <span class="font-semibold text-[#111317] tabular-nums">{{ dealer.phone }}</span>
        </li>
        <li class="flex items-start gap-2.5">
          <Clock :size="15" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#D91E2A]" />
          <span>{{ dealer.hours }}</span>
        </li>
      </ul>
    </div>

    <div class="mt-6 flex flex-wrap gap-2 border-t border-[#E5E7EB] pt-5">
      <a
        :href="dealer.mapsUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-primary-red flex-1 !py-2.5 !px-4"
      >
        <span>Lihat Lokasi</span>
        <ArrowUpRight :size="14" :stroke-width="1.75" />
      </a>
      <RouterLink
        :to="{ path: '/test-drive', query: { dealer: dealer.id } }"
        class="btn-secondary-matte !py-2.5 !px-4"
      >
        Test Drive
      </RouterLink>
      <a
        :href="buildGeneralInquiryUrl(`Cabang ${dealer.name}`)"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-secondary-matte !py-2.5 !px-4"
      >
        WA
      </a>
    </div>
  </article>
</template>
