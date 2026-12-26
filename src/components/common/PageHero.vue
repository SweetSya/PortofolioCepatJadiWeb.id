<script setup>
import { RouterLink } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'

defineProps({
  title: {
    type: String,
    required: true,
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
  <section
    class="relative border-b border-[#E5E7EB] pt-[146px] pb-12 lg:pt-[160px] lg:pb-14"
    style="background: linear-gradient(180deg, #f5f6f8 0%, #ffffff 100%)"
  >
    <div class="container-byd">
      <nav
        v-if="breadcrumbs.length"
        aria-label="Breadcrumb"
        class="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B7280]"
      >
        <RouterLink to="/" class="hover:text-[#D91E2A]">Home</RouterLink>
        <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.label">
          <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
          <RouterLink
            v-if="crumb.to && idx < breadcrumbs.length - 1"
            :to="crumb.to"
            class="hover:text-[#D91E2A]"
          >
            {{ crumb.label }}
          </RouterLink>
          <span v-else class="font-semibold text-[#111317]">{{ crumb.label }}</span>
        </template>
      </nav>

      <div class="max-w-3xl">
        <h1 class="type-headline text-[#111317]">{{ title }}</h1>
        <p
          v-if="description"
          class="mt-4 max-w-[64ch] text-[0.9375rem] leading-relaxed text-[#4B5563]"
        >
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>
