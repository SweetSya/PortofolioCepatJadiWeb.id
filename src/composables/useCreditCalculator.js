import { ref, computed, watch } from 'vue'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'
import { useLocationOtr } from './useLocationOtr'

export function useCreditCalculator(initialSlug = '') {
  const { selectedLocationId, currentLocation, getOtrPrice, locations } = useLocationOtr()

  const selectedModelSlug = ref(initialSlug || models[0]?.slug || '')
  const selectedVariantId = ref('')
  const dpPercent = ref(20)
  const tenor = ref(60)

  const currentModel = computed(
    () => models.find((m) => m.slug === selectedModelSlug.value) || models[0]
  )

  watch(
    currentModel,
    (model) => {
      if (model?.variants?.length) {
        selectedVariantId.value = model.variants[0].id
      }
    },
    { immediate: true }
  )

  const currentVariant = computed(() => {
    const model = currentModel.value
    if (!model?.variants?.length) return null
    return model.variants.find((v) => v.id === selectedVariantId.value) || model.variants[0]
  })

  const otrPrice = computed(() =>
    getOtrPrice(currentVariant.value?.priceJakarta || currentModel.value?.basePriceJakarta || 0)
  )

  const annualRate = computed(
    () => siteConfig.creditDefaults.interestRatesByTenor[tenor.value] ?? 4.5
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
    locations,
    selectedLocationId,
    currentLocation,
    models,
    selectedModelSlug,
    selectedVariantId,
    dpPercent,
    tenor,
    currentModel,
    currentVariant,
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
