<script setup>
defineProps({
  tabs: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="w-full border-b border-[#E5E7EB] overflow-x-auto overflow-y-hidden no-scrollbar">
    <div
      class="flex min-w-max items-center justify-between gap-6 sm:gap-8"
      role="tablist"
    >
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        role="tab"
        :aria-selected="modelValue === tab.key"
        class="relative inline-flex items-center gap-2.5 pb-4 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
        :class="
          modelValue === tab.key
            ? 'text-[#111317]'
            : 'text-[#6B7280] hover:text-[#111317]'
        "
        @click="emit('update:modelValue', tab.key)"
      >
        <span
          class="h-1.5 w-1.5 rounded-full transition-colors"
          :class="modelValue === tab.key ? 'bg-[#D70C19]' : 'bg-[#CBD5E1]'"
        />
        <span>{{ tab.label }}</span>
        <span
          v-if="modelValue === tab.key"
          class="absolute inset-x-0 bottom-0 h-[2px] bg-[#D70C19]"
        />
      </button>
    </div>
  </div>
</template>
