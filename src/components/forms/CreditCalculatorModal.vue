<script setup>
import { onMounted, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'
import { useModal } from '@/composables/useModal'
import CreditCalculator from './CreditCalculator.vue'

const { modalState, closeCreditModal } = useModal()

function onKeydown(e) {
  if (e.key === 'Escape' && modalState.creditOpen) {
    closeCreditModal()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Transition name="fade">
    <div
      v-if="modalState.creditOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0E10]/50 p-4 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credit-modal-title"
      @click.self="closeCreditModal"
    >
      <div class="relative w-full max-w-4xl rounded-[24px] bg-white p-6 shadow-modal sm:p-8">
        <div class="mb-6 flex items-start justify-between gap-4 border-b border-[#E6E8EC] pb-4">
          <div>
            <h2 id="credit-modal-title" class="type-title text-[#0D0E10]">
              Kalkulator Simulasi Cicilan
            </h2>
            <p class="mt-1 text-sm text-[#525866]">
              Hitung estimasi uang muka dan cicilan bulanan unit JAECOO pilihan Anda.
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#F2F4F7] text-[#0D0E10] hover:bg-[#E6E8EC] cursor-pointer"
            aria-label="Tutup kalkulator cicilan"
            @click="closeCreditModal"
          >
            <X :size="18" :stroke-width="1.75" />
          </button>
        </div>

        <CreditCalculator
          :initial-model-slug="modalState.creditModelSlug"
          in-modal
          @close="closeCreditModal"
        />
      </div>
    </div>
  </Transition>
</template>
