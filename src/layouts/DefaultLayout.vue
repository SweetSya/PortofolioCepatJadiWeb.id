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

  <!-- Floating Attribution Pill (Outside Main Wrapper, Centered Bottom) -->
  <a
    href="https://cepatjadiweb.id"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Portofolio of CepatJadiWeb.id"
    class="fixed bottom-5 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-black/10 bg-white/95 px-3.5 py-1.5 text-[11px] font-medium text-[#4A4F57] shadow-[0_8px_24px_rgba(13,14,16,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/25 hover:text-[#14171C]"
  >
    <span class="h-1.5 w-1.5 rounded-full bg-[#B47843]" aria-hidden="true" />
    <span>Portofolio of <strong class="font-semibold text-[#14171C]">CepatJadiWeb.id</strong></span>
  </a>
</template>
