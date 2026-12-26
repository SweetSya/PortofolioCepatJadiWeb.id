<script setup>
import { watch, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { useCreditSimulator } from '@/composables/useCreditSimulator'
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
} = useCreditSimulator(props.initialModelSlug)

watch(
  () => props.initialModelSlug,
  (slug) => {
    if (slug) setModelBySlug(slug)
  }
)

const whatsappApplyUrl = computed(() =>
  buildCreditMessage({
    modelName: currentModel.value?.name || '',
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
    <div class="space-y-5 lg:col-span-7">
      <!-- Single Model Suzuki Dropdown -->
      <div>
        <label for="sz-cc-model" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
          Model Suzuki
        </label>
        <select id="sz-cc-model" v-model="selectedModelSlug" class="field-input cursor-pointer">
          <option v-for="m in models" :key="m.slug" :value="m.slug">
            {{ m.name }} — Mulai {{ formatRupiah(m.otrPriceStart) }}
          </option>
        </select>
      </div>

      <div>
        <div class="mb-2 flex items-center justify-between">
          <span class="text-xs font-semibold text-[#4F5663]">Uang Muka (DP Ringan)</span>
          <span class="text-sm font-bold text-[#14171C] tabular-nums">
            {{ dpPercent }}% ({{ formatRupiah(dpAmount) }})
          </span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="pct in dpOptions"
            :key="pct"
            type="button"
            class="rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer tabular-nums"
            :class="
              dpPercent === pct
                ? 'border-[#0B56CC] bg-[#0B56CC] text-white'
                : 'border-[#D8DDE6] bg-[#F2F4F7] text-[#4F5663] hover:border-[#0B56CC]/45 hover:text-[#14171C]'
            "
            @click="dpPercent = pct"
          >
            {{ pct }}%
          </button>
        </div>
      </div>

      <div>
        <div class="mb-2 flex items-center justify-between">
          <span class="text-xs font-semibold text-[#4F5663]">Tenor Pembiayaan</span>
          <span class="text-xs text-[#8C93A0] tabular-nums">
            Est. suku bunga {{ annualRate }}% / tahun
          </span>
        </div>
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="t in tenorOptions"
            :key="t"
            type="button"
            class="rounded-full border py-2.5 text-center text-xs font-semibold transition-colors cursor-pointer tabular-nums"
            :class="
              tenor === t
                ? 'border-[#0B56CC] bg-[#0B56CC] text-white'
                : 'border-[#D8DDE6] bg-[#F2F4F7] text-[#4F5663] hover:border-[#0B56CC]/45 hover:text-[#14171C]'
            "
            @click="tenor = t"
          >
            {{ t }} Bln
          </button>
        </div>
      </div>

      <p class="text-xs leading-relaxed text-[#4F5663]">
        Estimasi di samping berdasarkan harga OTR referensi Kalimantan/Ketapang (belum dipotong
        diskon/cashback promo bulan ini). Hubungi Sales Consultant untuk hitungan resmi Suzuki
        Finance (SUFI) dan leasing rekanan.
      </p>
    </div>

    <!-- Matte Charcoal Summary Panel -->
    <div
      class="flex flex-col justify-between rounded-[20px] bg-[#1B1E23] p-6 text-white lg:col-span-5"
    >
      <div>
        <p class="text-xs font-semibold text-[#93C5FD]">Estimasi Angsuran / Bulan</p>
        <p
          class="mt-2 font-display text-[1.95rem] font-bold tracking-tight text-white tabular-nums sm:text-[2.2rem]"
        >
          {{ formatRupiah(monthlyInstallment) }}
        </p>

        <dl class="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Estimasi OTR Ketapang</dt>
            <dd class="font-semibold text-white tabular-nums">{{ formatRupiah(otrPrice) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Estimasi DP ({{ dpPercent }}%)</dt>
            <dd class="font-semibold text-white tabular-nums">{{ formatRupiah(dpAmount) }}</dd>
          </div>
          <div class="flex items-center justify-between gap-4">
            <dt class="text-white/70">Pokok Pembiayaan</dt>
            <dd class="font-semibold text-white tabular-nums">{{ formatRupiah(loanPrincipal) }}</dd>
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
          class="btn-suzuki-blue w-full text-center"
        >
          <span>Ajukan Simulasi via WA</span>
          <ArrowUpRight :size="15" :stroke-width="1.85" />
        </a>
        <RouterLink
          :to="{ path: '/test-drive', query: { model: selectedModelSlug } }"
          class="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
          @click="inModal && emit('close')"
        >
          Jadwalkan Test Drive Unit Ini
        </RouterLink>
      </div>
    </div>
  </div>
</template>
