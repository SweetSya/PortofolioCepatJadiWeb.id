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
    class="relative overflow-hidden pt-[146px] pb-14 lg:pt-[160px] lg:pb-16"
    style="background: linear-gradient(180deg, #e7eef6 0%, #f4f7fa 62%, #ffffff 100%)"
  >
    <div class="container-showroom">
      <nav
        v-if="breadcrumbs.length"
        aria-label="Breadcrumb"
        class="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#525866]"
      >
        <RouterLink to="/" class="hover:text-[#0D0E10]">Home</RouterLink>
        <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.label">
          <ChevronRight :size="14" :stroke-width="1.75" class="opacity-55" />
          <RouterLink
            v-if="crumb.to && idx < breadcrumbs.length - 1"
            :to="crumb.to"
            class="hover:text-[#0D0E10]"
          >
            {{ crumb.label }}
          </RouterLink>
          <span v-else class="text-[#0D0E10]">{{ crumb.label }}</span>
        </template>
      </nav>

      <div class="max-w-3xl">
        <h1 class="type-headline text-[#0D0E10]">{{ title }}</h1>
        <p
          v-if="description"
          class="mt-4 max-w-[62ch] text-base leading-relaxed text-[#525866]"
        >
          {{ description }}
        </p>
      </div>
    </div>
  </section>
</template>
