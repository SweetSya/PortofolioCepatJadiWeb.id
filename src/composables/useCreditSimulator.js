import { ref, computed } from 'vue'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'

export function useCreditSimulator(initialSlug = '') {
  const selectedModelSlug = ref(initialSlug || models[0]?.slug || '')
  const dpPercent = ref(25)
  const tenor = ref(60)

  const currentModel = computed(
    () => models.find((m) => m.slug === selectedModelSlug.value) || models[0]
  )

  const otrPrice = computed(() => currentModel.value?.otrPriceJakarta || 0)

  const annualRate = computed(
    () => siteConfig.creditDefaults.interestRatesByTenor[tenor.value] ?? 4.25
  )

  const dpAmount = computed(() => Math.round(otrPrice.value * (dpPercent.value / 100)))
  const loanPrincipal = computed(() => Math.max(0, otrPrice.value - dpAmount.value))
  const totalInterest = computed(() =>
    Math.round(loanPrincipal.value * (annualRate.value / 100) * (tenor.value / 12))
  )
  const monthlyInstallment = computed(() =>
    tenor.value > 0 ? Math.round((loanPrincipal.value + totalInterest.value) / tenor.value) : 0
  )

  function setModelBySlug(slug) {
    if (slug && models.some((m) => m.slug === slug)) {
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
