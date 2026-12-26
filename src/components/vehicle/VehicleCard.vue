<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { formatRupiah } from '@/utils/format'
import { useLocationOtr } from '@/composables/useLocationOtr'

defineProps({
  model: {
    type: Object,
    required: true,
  },
})

const { getOtrPrice, currentLocation } = useLocationOtr()
</script>

<template>
  <article class="group flex flex-col">
    <!-- Clean Light Matte Image Frame -->
    <RouterLink
      :to="`/product/${model.slug}`"
      class="relative block aspect-[4/3] overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-[#F5F6F8] transition-all duration-300 group-hover:border-[#D91E2A]/40 group-hover:shadow-[0_14px_32px_rgba(17,19,23,0.08)]"
    >
      <img
        :src="model.image"
        :alt="model.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <span
        class="absolute left-3.5 top-3.5 rounded-full border bg-white px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.08em]"
        :class="
          model.powertrain === 'BEV'
            ? 'border-[#FECACA] text-[#D91E2A]'
            : 'border-[#BFDBFE] text-[#1D4ED8]'
        "
      >
        {{ model.powertrain }}
      </span>
      <span
        class="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#D91E2A] text-white opacity-0 transition-all duration-250 group-hover:opacity-100"
        aria-hidden="true"
      >
        <ArrowUpRight :size="15" :stroke-width="1.75" />
      </span>
    </RouterLink>

    <!-- Minimalist Caption Below Card -->
    <div class="mt-4 flex items-start justify-between gap-4 px-1">
      <div>
        <RouterLink :to="`/product/${model.slug}`">
          <h3 class="font-display text-base font-semibold uppercase tracking-[0.02em] text-[#111317] group-hover:text-[#D91E2A] transition-colors">
            {{ model.name }}
          </h3>
        </RouterLink>
        <p class="mt-1 text-xs uppercase tracking-[0.06em] text-[#6B7280]">
          {{ model.bodyType }} · {{ model.highlights[0]?.value }}
        </p>
      </div>

      <div class="text-right">
        <p class="font-display text-sm font-semibold text-[#111317] tabular-nums">
          {{ formatRupiah(getOtrPrice(model.basePriceJakarta)) }}
        </p>
        <p class="mt-0.5 text-[11px] text-[#6B7280]">OTR {{ currentLocation.label.split(' ')[0] }}</p>
      </div>
    </div>
  </article>
</template>
