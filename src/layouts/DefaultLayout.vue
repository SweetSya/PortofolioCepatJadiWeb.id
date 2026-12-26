<script setup>
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp.vue'
import FloatingCjwBadge from '@/components/layout/FloatingCjwBadge.vue'
import CreditSimulationModal from '@/components/forms/CreditSimulationModal.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[#F2F4F7] text-[#14171C]">
    <AppNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <FloatingCjwBadge />
    <FloatingWhatsApp />
    <CreditSimulationModal />
  </div>

  <!-- Floating Portfolio Attribution & Disclaimer (Outside Main Wrapper, Centered Bottom) -->
  <div
    class="fixed bottom-3 left-1/2 z-40 flex w-max max-w-[calc(100vw-136px)] -translate-x-1/2 flex-col items-center gap-0.5 rounded-[14px] border border-black/10 bg-white/95 px-3.5 py-1.5 text-center shadow-[0_8px_24px_rgba(13,14,16,0.12)] sm:max-w-[540px]"
  >
    <a
      href="https://cepatjadiweb.id"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Portofolio of CepatJadiWeb.id"
      class="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4A4F57] hover:text-[#14171C] transition-colors"
    >
      <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B47843]" aria-hidden="true" />
      <span>Portofolio of <strong class="font-semibold text-[#14171C]">CepatJadiWeb.id</strong></span>
    </a>
    <p class="text-[9.5px] leading-snug text-[#6B7280] sm:text-[10px]">
      Disclaimer: Situs ini merupakan demo portofolio. Seluruh konten, data, dan harga bersifat
      simulasi serta tidak terafiliasi dengan pihak resmi mana pun.
    </p>
  </div>
</template>
