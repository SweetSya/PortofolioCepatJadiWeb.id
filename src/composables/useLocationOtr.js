import { ref, computed } from 'vue'
import { siteConfig } from '@/config/site.config'

const selectedLocationId = ref(siteConfig.otrLocations[0].id)

export function useLocationOtr() {
  const currentLocation = computed(
    () =>
      siteConfig.otrLocations.find((loc) => loc.id === selectedLocationId.value) ||
      siteConfig.otrLocations[0]
  )

  function getOtrPrice(baseJakartaPrice) {
    return (baseJakartaPrice || 0) + (currentLocation.value?.priceOffset || 0)
  }

  return {
    locations: siteConfig.otrLocations,
    selectedLocationId,
    currentLocation,
    getOtrPrice,
  }
}
