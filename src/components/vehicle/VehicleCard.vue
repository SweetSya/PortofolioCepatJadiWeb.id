<script setup>
import { RouterLink } from 'vue-router'
import { Cpu, Gauge, Fuel, Settings2 } from 'lucide-vue-next'
import { formatRupiah } from '@/utils/format'

defineProps({
  model: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <!-- Clean White REVEX-Style Vehicle Card with BMW Blue OTR Price & 4 Icon Specs -->
  <article
    class="group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white transition-all duration-250 hover:border-[#1C69D4]/45 hover:shadow-[0_14px_34px_rgba(17,19,23,0.08)]"
  >
    <!-- Studio Image Area with Status & Family Badges -->
    <RouterLink
      :to="`/models/${model.slug}`"
      class="relative block aspect-[16/10] overflow-hidden bg-[#F4F6F9]"
    >
      <img
        :src="model.image"
        :alt="model.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <span
        class="absolute left-3.5 top-3.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold shadow-xs"
        :class="model.stockStatus === 'Ready Stock' ? 'text-[#15803D]' : 'text-[#4B5563]'"
      >
        {{ model.stockStatus }}
      </span>
      <span
        class="absolute right-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-semibold"
        :class="
          model.family === 'BMW M'
            ? 'bg-[#FEF2F2] text-[#D91E2A]'
            : 'bg-[#EFF6FF] text-[#1C69D4]'
        "
      >
        {{ model.family }}
      </span>
    </RouterLink>

    <!-- Pricing, Title & 4 Mini-Specs Row -->
    <div class="flex flex-1 flex-col justify-between p-5">
      <div>
        <p class="font-display text-xl font-bold text-[#1C69D4] tabular-nums">
          {{ formatRupiah(model.otrPriceJakarta) }}
        </p>
        <RouterLink :to="`/models/${model.slug}`">
          <h3 class="mt-1 font-display text-[1.05rem] font-bold text-[#111317] group-hover:text-[#1C69D4] transition-colors">
            {{ model.name }} <span class="font-medium text-[#6B7280]">[{{ model.nikYear }}]</span>
          </h3>
        </RouterLink>
      </div>

      <div class="mt-5 grid grid-cols-4 gap-2 border-t border-[#E5E7EB] pt-4 text-center">
        <div class="flex flex-col items-center gap-1">
          <Cpu :size="15" :stroke-width="1.6" class="text-[#6B7280]" />
          <span class="text-[11px] font-medium text-[#4B5563] tabular-nums">
            {{ model.specsQuick.displacement }}
          </span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Gauge :size="15" :stroke-width="1.6" class="text-[#6B7280]" />
          <span class="text-[11px] font-medium text-[#4B5563] tabular-nums">
            {{ model.specsQuick.power }}
          </span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Fuel :size="15" :stroke-width="1.6" class="text-[#6B7280]" />
          <span class="text-[11px] font-medium text-[#4B5563]">
            {{ model.specsQuick.fuel }}
          </span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Settings2 :size="15" :stroke-width="1.6" class="text-[#6B7280]" />
          <span class="truncate max-w-full text-[11px] font-medium text-[#4B5563]">
            {{ model.specsQuick.transmission }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
