<script setup>
import { onMounted, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'
import { useModal } from '@/composables/useModal'
import CreditCalculator from './CreditCalculator.vue'

const { modalState, closeCreditModal } = useModal()

function onKeydown(e) {
  if (e.key === 'Escape' && modalState.creditOpen) closeCreditModal()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Transition name="fade">
    <div
      v-if="modalState.creditOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#111317]/55 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="byd-credit-title"
      @click.self="closeCreditModal"
    >
      <div
        class="relative w-full max-w-4xl rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_24px_64px_rgba(17,19,23,0.2)] sm:p-8"
      >
        <div class="mb-6 flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <h2 id="byd-credit-title" class="type-title uppercase text-[#111317]">
              Kalkulator Cicilan BYD Jakarta
            </h2>
            <p class="mt-1 text-sm text-[#4B5563]">
              Simulasikan DP dan angsuran bulanan sesuai lokasi pembelian OTR Anda.
            </p>
          </div>
          <button
            type="button"
            class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-[#F5F6F8] text-[#111317] hover:border-[#D1D5DB] cursor-pointer"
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
