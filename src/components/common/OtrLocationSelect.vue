<script setup>
import { MapPin } from 'lucide-vue-next'
import { useLocationOtr } from '@/composables/useLocationOtr'

defineProps({
  id: {
    type: String,
    default: 'otr-location',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const { locations, selectedLocationId } = useLocationOtr()
</script>

<template>
  <div :class="compact ? 'inline-flex items-center gap-2.5' : 'w-full'">
    <label
      :for="id"
      class="flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#4B5563]"
      :class="compact ? 'shrink-0' : 'mb-1.5'"
    >
      <MapPin :size="14" :stroke-width="1.75" class="text-[#D91E2A]" />
      <span>Lokasi OTR</span>
    </label>
    <select
      :id="id"
      v-model="selectedLocationId"
      class="field-input cursor-pointer"
      :class="compact ? '!h-10 !w-auto min-w-[210px] !text-xs !bg-white' : '!bg-white'"
    >
      <option v-for="loc in locations" :key="loc.id" :value="loc.id">
        {{ loc.label }}
      </option>
    </select>
  </div>
</template>
