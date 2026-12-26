<script setup>
import { onMounted, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'
import { useModal } from '@/composables/useModal'
import CreditSimulator from './CreditSimulator.vue'

const { modalState, closeCreditModal } = useModal()

function handleKeydown(e) {
  if (e.key === 'Escape' && modalState.creditOpen) {
    closeCreditModal()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Transition name="fade">
    <div
      v-if="modalState.creditOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#14171C]/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Simulasi Kredit Suzuki Ketapang"
      @click.self="closeCreditModal"
    >
      <div
        class="relative my-8 w-full max-w-4xl rounded-[24px] border border-[#D8DDE6] bg-white p-6 shadow-[0_24px_64px_rgba(20,23,28,0.28)] sm:p-8"
      >
        <div class="mb-6 flex items-start justify-between gap-4 border-b border-[#D8DDE6] pb-4">
          <div>
            <h2 class="font-display text-xl font-bold text-[#14171C]">
              Simulasi Kredit Suzuki Ketapang
            </h2>
            <p class="mt-1 text-xs text-[#4F5663]">
              Hitung estimasi DP ringan &amp; cicilan bulanan via Suzuki Finance (SUFI).
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D8DDE6] bg-[#F2F4F7] text-[#14171C] hover:border-[#0B56CC] cursor-pointer"
            aria-label="Tutup simulasi kredit"
            @click="closeCreditModal"
          >
            <X :size="18" :stroke-width="1.75" />
          </button>
        </div>

        <CreditSimulator
          :initial-model-slug="modalState.creditModelSlug"
          in-modal
          @close="closeCreditModal"
        />
      </div>
    </div>
  </Transition>
</template>
