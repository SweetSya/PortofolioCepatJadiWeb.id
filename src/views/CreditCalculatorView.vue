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
    title="Kalkulator Simulasi Cicilan"
    description="Hitung estimasi uang muka (DP) dan cicilan bulanan seluruh lini JAECOO berdasarkan harga OTR Surabaya & Jawa Timur."
    :breadcrumbs="[{ label: 'Simulasi Cicilan' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <div class="rounded-[24px] border border-[#E6E8EC] bg-white p-6 shadow-floating sm:p-9">
        <CreditCalculator :initial-model-slug="initialModelSlug" />
      </div>
    </div>
  </section>
</template>
