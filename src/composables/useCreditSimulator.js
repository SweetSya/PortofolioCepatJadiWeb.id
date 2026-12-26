import { ref, computed } from 'vue'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'

export function useCreditSimulator(initialModelSlug = '') {
  const defaultModel = models.find((m) => m.slug === initialModelSlug) || models[0]
  const selectedModelSlug = ref(defaultModel.slug)
  const dpPercent = ref(20)
  const tenor = ref(60)

  const currentModel = computed(
    () => models.find((m) => m.slug === selectedModelSlug.value) || models[0]
  )

  const otrPrice = computed(() => currentModel.value?.otrPriceStart || 0)

  const annualRate = computed(
    () => siteConfig.creditDefaults.interestRatesByTenor[tenor.value] || 4.65
  )

  const dpAmount = computed(() => Math.round((otrPrice.value * dpPercent.value) / 100))

  const loanPrincipal = computed(() => Math.max(otrPrice.value - dpAmount.value, 0))

  const monthlyInstallment = computed(() => {
    const years = tenor.value / 12
    const totalInterest = loanPrincipal.value * (annualRate.value / 100) * years
    return Math.round((loanPrincipal.value + totalInterest) / tenor.value)
  })

  function setModelBySlug(slug) {
    if (models.some((m) => m.slug === slug)) {
      selectedModelSlug.value = slug
    }
  }

  return {
    models,
    selectedModelSlug,
    dpPercent,
    tenor,
    currentModel,
    otrPrice,
    annualRate,
    dpAmount,
    loanPrincipal,
    monthlyInstallment,
    dpOptions: siteConfig.creditDefaults.dpOptions,
    tenorOptions: siteConfig.creditDefaults.tenorOptions,
    setModelBySlug,
  }
}
