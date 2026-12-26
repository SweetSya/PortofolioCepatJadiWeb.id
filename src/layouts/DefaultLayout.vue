<script setup>
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import FloatingActions from '@/components/layout/FloatingActions.vue'
import FloatingCjwBadge from '@/components/layout/FloatingCjwBadge.vue'
import CreditCalculatorModal from '@/components/forms/CreditCalculatorModal.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-[#0D0E10]">
    <AppNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <FloatingCjwBadge />
    <FloatingActions />
    <CreditCalculatorModal />
  </div>
</template>
