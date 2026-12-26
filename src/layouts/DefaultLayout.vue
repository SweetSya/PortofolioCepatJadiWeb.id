<script setup>
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp.vue'
import FloatingCjwBadge from '@/components/layout/FloatingCjwBadge.vue'
import CreditCalculatorModal from '@/components/forms/CreditCalculatorModal.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-[#111317]">
    <AppNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <FloatingWhatsApp />
    <CreditCalculatorModal />
  </div>

  <FloatingCjwBadge />
</template>
