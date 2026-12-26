<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { formatRupiah } from '@/utils/format'

const props = defineProps({
  model: {
    type: Object,
    required: true,
  },
})

const badgeClass = computed(() => {
  if (props.model.category === 'BEV') return 'text-[#1F6F5B] bg-white/92'
  if (props.model.category === 'SHS Hybrid') return 'text-[#2B547E] bg-white/92'
  return 'text-[#0D0E10] bg-white/92'
})
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-[24px] bg-[#F5F6F8] p-5 sm:p-6 card-lift"
  >
    <RouterLink
      :to="`/models/${model.slug}`"
      class="relative block aspect-[16/10] overflow-hidden rounded-[16px] bg-[#E8EDF3]"
    >
      <img
        :src="model.image"
        :alt="model.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span
        class="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm"
        :class="badgeClass"
      >
        {{ model.category }}
      </span>
    </RouterLink>

    <div class="mt-5 flex flex-1 flex-col justify-between">
      <div>
        <div class="flex items-start justify-between gap-3">
          <RouterLink :to="`/models/${model.slug}`" class="hover:underline">
            <h3 class="type-title text-[#0D0E10]">{{ model.shortName }}</h3>
          </RouterLink>
          <span class="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#525866]">
            {{ model.drivetrain }}
          </span>
        </div>

        <p class="mt-2 font-display text-[1.125rem] font-semibold text-[#0D0E10] tabular-nums">
          {{ formatRupiah(model.startingPrice) }}
        </p>
        <p class="text-xs text-[#667085]">{{ model.otrRegion }}</p>

        <!-- 4 Key Specs -->
        <dl class="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#E6E8EC] pt-4">
          <div v-for="spec in model.highlights" :key="spec.label">
            <dt class="text-[11px] font-medium text-[#667085]">{{ spec.label }}</dt>
            <dd class="mt-0.5 text-sm font-semibold text-[#0D0E10] tabular-nums">
              {{ spec.value }}
            </dd>
          </div>
        </dl>
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-2.5">
        <RouterLink :to="`/models/${model.slug}`" class="btn-pill-dark flex-1 !px-5 !py-2.5 text-xs">
          <span>Lihat Detail</span>
          <ArrowUpRight :size="14" :stroke-width="1.75" />
        </RouterLink>
        <RouterLink
          :to="{ path: '/test-drive', query: { model: model.slug } }"
          class="btn-pill-light !px-5 !py-2.5 text-xs"
        >
          Test Drive
        </RouterLink>
      </div>
    </div>
  </article>
</template>
