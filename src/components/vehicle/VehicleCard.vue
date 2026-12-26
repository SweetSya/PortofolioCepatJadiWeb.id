<script setup>
import { RouterLink } from 'vue-router'
import { Cpu, Gauge, Fuel, Settings2, ArrowUpRight } from 'lucide-vue-next'
import { formatRupiah } from '@/utils/format'

defineProps({
  model: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-[22px] border border-[#D8DDE6] bg-white p-3.5 transition-all duration-250 hover:border-[#0B56CC]/45 hover:shadow-[0_14px_34px_rgba(20,23,28,0.08)]"
  >
    <!-- Studio Photo Frame -->
    <RouterLink
      :to="`/models/${model.slug}`"
      class="relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-[#E5E8EE]"
    >
      <img
        :src="model.image"
        :alt="model.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <span
        class="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[11px] font-semibold"
        :class="model.stockStatus === 'Ready Stock' ? 'text-[#15803D]' : 'text-[#4F5663]'"
      >
        {{ model.stockStatus }}
      </span>
      <span
        class="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#14171C] transition-colors group-hover:bg-[#0B56CC] group-hover:text-white"
        aria-hidden="true"
      >
        <ArrowUpRight :size="15" :stroke-width="2" />
      </span>
    </RouterLink>

    <!-- Info & Specs -->
    <div class="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1.5">
      <div>
        <div class="flex items-center justify-between gap-2">
          <span
            class="text-[11px] font-semibold uppercase tracking-[0.06em]"
            :class="model.category === 'Commercial' ? 'text-[#E30613]' : 'text-[#0B56CC]'"
          >
            {{ model.category }}
          </span>
          <span class="text-[11px] font-medium text-[#8C93A0] tabular-nums">
            {{ model.variantCount }} Tipe
          </span>
        </div>

        <RouterLink :to="`/models/${model.slug}`">
          <h3 class="mt-1 font-display text-[1.08rem] font-bold text-[#14171C] group-hover:text-[#0B56CC] transition-colors">
            {{ model.name }}
          </h3>
        </RouterLink>

        <p class="mt-1.5 font-display text-lg font-bold text-[#0B56CC] tabular-nums">
          Mulai {{ formatRupiah(model.otrPriceStart) }}
        </p>
      </div>

      <div class="mt-4 grid grid-cols-4 gap-2 border-t border-[#E5E8EE] pt-3.5 text-center">
        <div class="flex flex-col items-center gap-1">
          <Cpu :size="14" :stroke-width="1.65" class="text-[#8C93A0]" />
          <span class="text-[11px] font-medium text-[#4F5663] tabular-nums">
            {{ model.specsQuick.displacement }}
          </span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Gauge :size="14" :stroke-width="1.65" class="text-[#8C93A0]" />
          <span class="text-[11px] font-medium text-[#4F5663] tabular-nums">
            {{ model.specsQuick.power }}
          </span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Fuel :size="14" :stroke-width="1.65" class="text-[#8C93A0]" />
          <span class="truncate max-w-full text-[11px] font-medium text-[#4F5663]">
            {{ model.specsQuick.fuel }}
          </span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <Settings2 :size="14" :stroke-width="1.65" class="text-[#8C93A0]" />
          <span class="truncate max-w-full text-[11px] font-medium text-[#4F5663]">
            {{ model.specsQuick.transmission }}
          </span>
        </div>
      </div>
    </div>
  </article>
</template>
