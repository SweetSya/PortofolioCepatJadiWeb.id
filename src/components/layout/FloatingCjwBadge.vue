<script setup>
import { ref } from 'vue'
import { X } from 'lucide-vue-next'

const showDisclaimer = ref(true)
</script>

<template>
  <!-- Bottom-Left Unified CJW Stack (Logo shifts up while disclaimer is visible, glides down when closed) -->
  <div
    class="fixed left-4 bottom-4 z-40 flex flex-col items-start gap-2.5 sm:left-5 sm:bottom-5"
  >
    <a
      href="https://cepatjadiweb.id"
      target="_blank"
      rel="noopener noreferrer"
      title="CepatJadiWeb.id"
      aria-label="Kunjungi CepatJadiWeb.id"
      class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white p-1.5 shadow-[0_10px_28px_rgba(17,19,23,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_14px_32px_rgba(17,19,23,0.24)] sm:h-[52px] sm:w-[52px]"
    >
      <img
        src="/images/logo-cjw.svg"
        alt="CJW — CepatJadiWeb"
        class="h-full w-full object-contain"
      />
    </a>

    <Transition name="fade">
      <div
        v-if="showDisclaimer"
        class="relative w-[min(280px,calc(100vw-112px))] rounded-[14px] border border-black/10 bg-white/95 p-3 pr-8 text-left shadow-[0_10px_28px_rgba(13,14,16,0.16)] sm:w-[320px]"
      >
        <button
          type="button"
          aria-label="Tutup disclaimer"
          class="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[#6B7280] transition-colors hover:bg-black/5 hover:text-[#111317] cursor-pointer"
          @click="showDisclaimer = false"
        >
          <X :size="14" :stroke-width="2" />
        </button>

        <a
          href="https://cepatjadiweb.id"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4A4F57] hover:text-[#111317] transition-colors"
        >
          <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B47843]" aria-hidden="true" />
          <span>Portofolio of <strong class="font-semibold text-[#111317]">CepatJadiWeb.id</strong></span>
        </a>
        <p class="mt-1 text-[10px] leading-snug text-[#6B7280]">
          Disclaimer: Situs ini merupakan demo portofolio. Seluruh konten, data, dan harga bersifat
          simulasi serta tidak terafiliasi dengan pihak resmi mana pun.
        </p>
      </div>
    </Transition>
  </div>
</template>
