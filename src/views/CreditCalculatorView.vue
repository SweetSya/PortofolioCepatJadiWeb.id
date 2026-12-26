<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/common/PageHero.vue'
import CreditCalculator from '@/components/forms/CreditCalculator.vue'

const route = useRoute()
const initialModelSlug = computed(() => String(route.query.model || ''))
</script>

<template>
  <PageHero
    title="Kalkulator Cicilan"
    description="Simulasikan uang muka (DP) dan estimasi cicilan bulanan seluruh lini BYD sesuai lokasi OTR pembelian Anda."
    :breadcrumbs="[{ label: 'Kalkulator Cicilan' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd">
      <div class="card-white p-6 shadow-[0_12px_30px_rgba(17,19,23,0.05)] sm:p-9">
        <CreditCalculator :initial-model-slug="initialModelSlug" />
      </div>
    </div>
  </section>
</template>
