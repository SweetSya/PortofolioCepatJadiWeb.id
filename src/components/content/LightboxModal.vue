<script setup>
import { watch, onMounted, onUnmounted } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useModal } from '@/composables/useModal'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  activeIndex: {
    type: Number,
    default: -1,
  },
})

const emit = defineEmits(['close', 'update:activeIndex'])
const { setLightboxOpen } = useModal()

watch(
  () => props.activeIndex >= 0,
  (isOpen) => setLightboxOpen(isOpen),
  { immediate: true }
)

function prev() {
  if (props.items.length < 2) return
  const nextIdx = (props.activeIndex - 1 + props.items.length) % props.items.length
  emit('update:activeIndex', nextIdx)
}

function next() {
  if (props.items.length < 2) return
  const nextIdx = (props.activeIndex + 1) % props.items.length
  emit('update:activeIndex', nextIdx)
}

function onKeydown(e) {
  if (props.activeIndex < 0) return
  if (e.key === 'Escape') emit('close')
  if (e.key === 'ArrowLeft') prev()
  if (e.key === 'ArrowRight') next()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  setLightboxOpen(false)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Transition name="fade">
    <div
      v-if="activeIndex >= 0 && items[activeIndex]"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0E10]/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      @click.self="emit('close')"
    >
      <button
        type="button"
        class="fixed right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
        aria-label="Tutup tampilan foto"
        @click="emit('close')"
      >
        <X :size="20" :stroke-width="1.75" />
      </button>

      <button
        v-if="items.length > 1"
        type="button"
        class="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer mr-4"
        aria-label="Foto sebelumnya"
        @click="prev"
      >
        <ChevronLeft :size="22" :stroke-width="1.75" />
      </button>

      <figure class="max-w-5xl w-full">
        <img
          :src="items[activeIndex].image"
          :alt="items[activeIndex].title"
          class="max-h-[78vh] w-full rounded-[20px] object-contain bg-[#0D0E10]"
        />
        <figcaption class="mt-4 flex flex-wrap items-center justify-between gap-2 text-white">
          <div>
            <p class="font-display text-base font-semibold">{{ items[activeIndex].title }}</p>
            <p v-if="items[activeIndex].caption" class="mt-0.5 text-sm text-white/75">
              {{ items[activeIndex].caption }}
            </p>
          </div>
          <span class="text-xs font-medium text-white/65 tabular-nums">
            {{ activeIndex + 1 }} / {{ items.length }}
          </span>
        </figcaption>
      </figure>

      <button
        v-if="items.length > 1"
        type="button"
        class="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer ml-4"
        aria-label="Foto berikutnya"
        @click="next"
      >
        <ChevronRight :size="22" :stroke-width="1.75" />
      </button>
    </div>
  </Transition>
</template>
