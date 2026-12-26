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
    <FloatingWhatsApp />
    <CreditSimulationModal />
  </div>

  <FloatingCjwBadge />
</template>
