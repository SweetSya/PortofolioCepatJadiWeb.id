<script setup>
import { watch, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { useCreditCalculator } from '@/composables/useCreditCalculator'
import { formatRupiah } from '@/utils/format'
import { buildCreditMessage } from '@/utils/whatsapp'

const props = defineProps({
  initialModelSlug: {
    type: String,
    default: '',
  },
  inModal: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const {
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
  dpOptions,
  tenorOptions,
  setModelBySlug,
} = useCreditCalculator(props.initialModelSlug)

watch(
  () => props.initialModelSlug,
  (slug) => {
    if (slug) setModelBySlug(slug)
  }
)

const hasMultipleVariants = computed(() => (currentModel.value?.variants?.length || 0) > 1)

const whatsappApplyUrl = computed(() =>
  buildCreditMessage({
    locationLabel: currentLocation.value?.label || '',
    modelName: currentModel.value?.name || '',
    variantName: hasMultipleVariants.value ? currentVariant.value?.name || '' : '',
    otrPrice: otrPrice.value,
    dpPercent: dpPercent.value,
    dpAmount: dpAmount.value,
    tenor: tenor.value,
    monthly: monthlyInstallment.value,
  })
)
</script>

<template>
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
    <!-- Input Panel -->
    <div class="space-y-5 lg:col-span-7">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="byd-cc-loc" class="type-label mb-1.5 block text-[#4B5563]">
            Lokasi OTR
          </label>
          <select id="byd-cc-loc" v-model="selectedLocationId" class="field-input cursor-pointer">
            <option v-for="loc in locations" :key="loc.id" :value="loc.id">{{ loc.label }}</option>
          </select>
        </div>

        <div>
          <label for="byd-cc-model" class="type-label mb-1.5 block text-[#4B5563]">
            Model BYD
          </label>
          <select id="byd-cc-model" v-model="selectedModelSlug" class="field-input cursor-pointer">
            <option v-for="m in models" :key="m.slug" :value="m.slug">{{ m.name }}</option>
          </select>
        </div>
      </div>

      <div v-if="hasMultipleVariants">
        <label for="byd-cc-variant" class="type-label mb-1.5 block text-[#4B5563]">
          Tipe / Varian
        </label>
        <select id="byd-cc-variant" v-model="selectedVariantId" class="field-input cursor-pointer">
          <option v-for="v in currentModel?.variants || []" :key="v.id" :value="v.id">
            {{ v.name }}
          </option>
        </select>
      </div>

      <div>
        <div class="mb-2 flex items-center justify-between">
          <span class="type-label text-[#4B5563]">Uang Muka (DP)</span>
          <span class="text-sm font-semibold text-[#111317] tabular-nums">
            {{ dpPercent }}% ({{ formatRupiah(dpAmount) }})
          </span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="pct in dpOptions"
            :key="pct"
            type="button"
            class="rounded-full border px-4 py-2 font-display text-xs font-semibold transition-colors cursor-pointer tabular-nums"
            :class="
              dpPercent === pct
                ? 'border-[#D91E2A] bg-[#D91E2A] text-white'
                : 'border-[#E5E7EB] bg-[#F5F6F8] text-[#4B5563] hover:border-[#D91E2A]/40 hover:text-[#111317]'
            "
            @click="dpPercent = pct"
          >
            {{ pct }}%
          </button>
        </div>
      </div>

      <div>
        <div class="mb-2 flex items-center justify-between">
          <span class="type-label text-[#4B5563]">Tenor Cicilan</span>
          <span class="text-xs text-[#6B7280] tabular-nums">
            Est. bunga {{ annualRate }}% / thn
          </span>
        </div>
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="t in tenorOptions"
            :key="t"
            type="button"
            class="rounded-[10px] border py-2.5 text-center font-display text-xs font-semibold transition-colors cursor-pointer tabular-nums"
            :class="
              tenor === t
                ? 'border-[#D91E2A] bg-[#D91E2A] text-white'
                : 'border-[#E5E7EB] bg-[#F5F6F8] text-[#4B5563] hover:border-[#D91E2A]/40 hover:text-[#111317]'
            "
            @click="tenor = t"
          >
            {{ t }} Bln
          </button>
        </div>
      </div>

      <p class="text-xs leading-relaxed text-[#6B7280]">
        Perhitungan merupakan simulasi estimasi dan bukan merupakan harga atau angsuran final.
      </p>
    </div>

    <!-- Result Summary Panel -->
    <div
      class="flex flex-col justify-between rounded-[18px] bg-[#111317] p-6 text-white lg:col-span-5"
    >
      <div>
        <p class="type-label text-[#FECACA]">Estimasi Cicilan / Bulan</p>
        <p
          class="mt-2 font-display text-[2rem] font-semibold tracking-tight text-white tabular-nums sm:text-[2.3rem]"
        >
          {{ formatRupiah(monthlyInstallment) }}
        </p>

        <dl class="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Harga OTR ({{ currentLocation.label.split(' ')[0] }})</dt>
            <dd class="font-semibold text-white tabular-nums">{{ formatRupiah(otrPrice) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Total DP ({{ dpPercent }}%)</dt>
            <dd class="font-semibold text-white tabular-nums">{{ formatRupiah(dpAmount) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Pokok Hutang</dt>
            <dd class="font-semibold text-white tabular-nums">
              {{ formatRupiah(loanPrincipal) }}
            </dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Tenor</dt>
            <dd class="font-semibold text-white tabular-nums">{{ tenor }} Bulan</dd>
          </div>
        </dl>
      </div>

      <div class="mt-7 flex flex-col gap-2.5">
        <a
          :href="whatsappApplyUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary-red w-full text-center"
        >
          <span>Ajukan via WhatsApp</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </a>
        <RouterLink
          :to="{ path: '/test-drive', query: { model: selectedModelSlug } }"
          class="inline-flex w-full items-center justify-center rounded-full border border-white/25 px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-white hover:bg-white/10 transition-colors"
          @click="inModal && emit('close')"
        >
          Book Test Drive Unit Ini
        </RouterLink>
      </div>
    </div>
  </div>
</template>
