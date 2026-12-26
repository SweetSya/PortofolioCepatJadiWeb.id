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

const whatsappApplyUrl = computed(() =>
  buildCreditMessage({
    modelName: currentModel.value?.shortName || currentModel.value?.name || '',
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
      <div>
        <label for="cc-model" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
          Model Kendaraan
        </label>
        <select id="cc-model" v-model="selectedModelSlug" class="field-input cursor-pointer">
          <option v-for="m in models" :key="m.slug" :value="m.slug">
            {{ m.shortName }} — {{ formatRupiah(m.startingPrice) }}
          </option>
        </select>
      </div>

      <div>
        <div class="mb-2 flex items-center justify-between">
          <span class="text-[13px] font-semibold text-[#0D0E10]">Uang Muka (DP)</span>
          <span class="text-sm font-semibold text-[#0D0E10] tabular-nums">
            {{ dpPercent }}% ({{ formatRupiah(dpAmount) }})
          </span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="pct in dpOptions"
            :key="pct"
            type="button"
            class="rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer tabular-nums"
            :class="
              dpPercent === pct
                ? 'bg-[#0D0E10] text-white'
                : 'bg-[#F2F4F7] text-[#525866] hover:bg-[#E6E8EC] hover:text-[#0D0E10]'
            "
            @click="dpPercent = pct"
          >
            {{ pct }}%
          </button>
        </div>
      </div>

      <div>
        <div class="mb-2 flex items-center justify-between">
          <span class="text-[13px] font-semibold text-[#0D0E10]">Tenor Cicilan</span>
          <span class="text-xs font-medium text-[#667085] tabular-nums">
            Est. suku bunga {{ annualRate }}% / tahun
          </span>
        </div>
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="t in tenorOptions"
            :key="t"
            type="button"
            class="rounded-[10px] py-2.5 text-center text-xs font-semibold transition-all cursor-pointer tabular-nums"
            :class="
              tenor === t
                ? 'bg-[#0D0E10] text-white'
                : 'bg-[#F2F4F7] text-[#525866] hover:bg-[#E6E8EC] hover:text-[#0D0E10]'
            "
            @click="tenor = t"
          >
            {{ t }} Bln
          </button>
        </div>
      </div>

      <p class="text-xs leading-relaxed text-[#667085]">
        Perhitungan di samping merupakan simulasi estimasi berdasarkan harga OTR Surabaya &amp; Jawa
        Timur dan bukan merupakan angka final. Hubungi tim sales untuk penawaran leasing resmi.
      </p>
    </div>

    <!-- Result Summary Panel -->
    <div
      class="flex flex-col justify-between rounded-[20px] bg-[#0D0E10] p-6 text-white lg:col-span-5"
    >
      <div>
        <p class="text-xs font-medium text-white/65">Estimasi Angsuran per Bulan</p>
        <p
          class="mt-2 font-display text-[1.95rem] font-semibold tracking-tight text-white tabular-nums sm:text-[2.25rem]"
        >
          {{ formatRupiah(monthlyInstallment) }}
        </p>

        <dl class="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/65">Harga OTR</dt>
            <dd class="font-semibold tabular-nums">{{ formatRupiah(otrPrice) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/65">Estimasi DP ({{ dpPercent }}%)</dt>
            <dd class="font-semibold tabular-nums">{{ formatRupiah(dpAmount) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/65">Pokok Pembiayaan</dt>
            <dd class="font-semibold tabular-nums">{{ formatRupiah(loanPrincipal) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/65">Tenor</dt>
            <dd class="font-semibold tabular-nums">{{ tenor }} Bulan</dd>
          </div>
        </dl>
      </div>

      <div class="mt-7 flex flex-col gap-2.5">
        <a
          :href="whatsappApplyUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-pill-hero w-full text-center text-xs"
        >
          <span>Ajukan Simulasi via WhatsApp</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </a>
        <RouterLink
          :to="{ path: '/test-drive', query: { model: selectedModelSlug } }"
          class="inline-flex w-full items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
          @click="inModal && emit('close')"
        >
          Jadwalkan Test Drive Unit Ini
        </RouterLink>
      </div>
    </div>
  </div>
</template>
