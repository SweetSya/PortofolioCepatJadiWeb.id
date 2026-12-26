<script setup>
import { RouterLink } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'

defineProps({
  titlePrimary: {
    type: String,
    required: true,
  },
  titleMuted: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  breadcrumbs: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section class="relative border-b border-[#D8DDE6] bg-[#E5E8EE] pt-[142px] pb-12 lg:pt-[152px] lg:pb-14">
    <div class="container-suzuki">
      <div class="tick-divider-light mb-6" aria-hidden="true" />

      <nav
        v-if="breadcrumbs.length"
        aria-label="Breadcrumb"
        class="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4F5663]"
      >
        <RouterLink to="/" class="hover:text-[#0B56CC]">Home</RouterLink>
        <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.label">
          <ChevronRight :size="14" :stroke-width="1.75" class="text-[#8C93A0]" />
          <RouterLink
            v-if="crumb.to && idx < breadcrumbs.length - 1"
            :to="crumb.to"
            class="hover:text-[#0B56CC]"
          >
            {{ crumb.label }}
          </RouterLink>
          <span v-else class="font-semibold text-[#14171C]">{{ crumb.label }}</span>
        </template>
      </nav>

      <div class="max-w-3xl">
        <h1 class="type-headline text-[#14171C]">
          {{ titlePrimary }}
          <span v-if="titleMuted" class="text-[#8C93A0]"> {{ titleMuted }}</span>
        </h1>
        <p
          v-if="description"
          class="mt-4 max-w-[64ch] text-[0.9375rem] leading-relaxed text-[#4F5663]"
        >
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>
