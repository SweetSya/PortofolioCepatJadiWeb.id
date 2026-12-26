<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { facilities } from '@/data/facilities'

const activeId = ref(facilities[0].id)
</script>

<template>
  <div class="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] bg-white">
    <RouterLink
      v-for="item in facilities"
      :key="item.id"
      :to="item.to"
      class="group relative block overflow-hidden transition-colors duration-300"
      @mouseenter="activeId = item.id"
      @focus="activeId = item.id"
    >
      <!-- High-Contrast Photographic Reveal on Active / Hover (Matte Scrim, Zero Glassy Blur) -->
      <img
        :src="item.image"
        :alt="item.title"
        loading="lazy"
        class="pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
        :class="activeId === item.id ? 'opacity-100' : 'opacity-0'"
      />
      <div
        class="pointer-events-none absolute inset-0 transition-opacity duration-300"
        :class="activeId === item.id ? 'opacity-100' : 'opacity-0'"
        style="background: linear-gradient(90deg, rgba(17,19,23,0.86) 0%, rgba(17,19,23,0.68) 55%, rgba(17,19,23,0.82) 100%)"
      />

      <div class="container-byd relative z-10 grid grid-cols-1 gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:items-center">
        <div class="flex items-baseline gap-6 lg:col-span-5">
          <span
            class="font-display text-lg font-semibold tabular-nums transition-colors"
            :class="activeId === item.id ? 'text-[#D91E2A]' : 'text-[#9CA3AF]'"
          >
            {{ item.number }}
          </span>
          <h3
            class="font-display text-xl font-semibold uppercase tracking-[0.02em] transition-colors sm:text-2xl"
            :class="activeId === item.id ? 'text-white' : 'text-[#111317]'"
          >
            {{ item.title }}
          </h3>
        </div>

        <p
          class="max-w-[52ch] text-xs uppercase leading-relaxed tracking-[0.04em] transition-colors lg:col-span-5"
          :class="activeId === item.id ? 'text-white/85' : 'text-[#4B5563]'"
        >
          {{ item.description }}
        </p>

        <div class="flex lg:col-span-2 lg:justify-end">
          <span
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-250"
            :class="
              activeId === item.id
                ? 'border-[#D91E2A] bg-[#D91E2A] text-white'
                : 'border-[#E5E7EB] bg-[#F5F6F8] text-[#111317]'
            "
            aria-hidden="true"
          >
            <ArrowUpRight :size="17" :stroke-width="1.75" />
          </span>
        </div>
      </div>
    </RouterLink>
  </div>
</template>
