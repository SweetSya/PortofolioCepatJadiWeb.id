<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Search, Calculator, ArrowUpRight, Eye } from 'lucide-vue-next'
import { models } from '@/data/models'
import { formatRupiah } from '@/utils/format'
import { buildModelInquiryUrl, buildGeneralInquiryUrl } from '@/utils/whatsapp'
import { useModal } from '@/composables/useModal'
import PageHero from '@/components/common/PageHero.vue'

const { openCreditModal } = useModal()

const familyOrder = ['BMW i', 'BMW X', 'Sedan & Coupé', 'BMW M']
const familyTabs = ['Semua', ...familyOrder]
const activeFamily = ref('Semua')
const searchQuery = ref('')

const groupedModels = computed(() => {
  const kw = searchQuery.value.trim().toLowerCase()
  const familiesToRender = activeFamily.value === 'Semua' ? familyOrder : [activeFamily.value]

  return familiesToRender
    .map((fam) => {
      const items = models.filter((m) => {
        const matchFam = m.family === fam
        const matchKw =
          !kw ||
          m.name.toLowerCase().includes(kw) ||
          m.series.toLowerCase().includes(kw) ||
          m.powertrain.toLowerCase().includes(kw)
        return matchFam && matchKw
      })
      return { family: fam, items }
    })
    .filter((group) => group.items.length > 0)
})
</script>

<template>
  <div>
    <PageHero
      title-primary="Daftar Harga OTR"
      title-muted="BMW Jakarta 2026."
      description="Informasi resmi harga On-The-Road (OTR) DKI Jakarta untuk seluruh lini BMW i, BMW X, Sedan & Coupé, serta BMW M. Sudah termasuk BMW Service Inclusive 5 Tahun & Garansi 5 Tahun."
      :breadcrumbs="[{ label: 'Pricelist' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <!-- Filter Bar -->
        <div class="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-5 lg:flex-row lg:items-center">
          <div class="flex items-center gap-2 overflow-x-auto overflow-y-hidden pb-1 no-scrollbar">
            <button
              v-for="fam in familyTabs"
              :key="fam"
              type="button"
              class="shrink-0 rounded-[10px] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeFamily === fam
                  ? 'bg-[#1C69D4] text-white'
                  : 'border border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:text-[#111317]'
              "
              @click="activeFamily = fam"
            >
              {{ fam }}
            </button>
          </div>

          <div class="relative w-full lg:w-72">
            <Search
              :size="16"
              :stroke-width="1.85"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari tipe BMW..."
              class="field-input pl-10"
            />
          </div>
        </div>

        <!-- Grouped Pricelist Tables -->
        <div v-if="groupedModels.length" class="mt-10 space-y-12">
          <div v-for="group in groupedModels" :key="group.family">
            <div class="mb-4 flex items-center justify-between">
              <h2 class="font-display text-2xl font-bold text-[#111317]">{{ group.family }}</h2>
              <span class="text-xs font-semibold text-[#6B7280] tabular-nums">
                {{ group.items.length }} Model
              </span>
            </div>

            <div class="overflow-x-auto rounded-[18px] border border-[#E5E7EB] bg-white">
              <table class="w-full min-w-[740px] border-collapse text-left text-sm">
                <thead>
                  <tr class="border-b border-[#E5E7EB] bg-[#F6F7F9] text-xs font-semibold text-[#4B5563]">
                    <th class="px-5 py-3.5">Model BMW</th>
                    <th class="px-5 py-3.5">Powertrain</th>
                    <th class="px-5 py-3.5">Status</th>
                    <th class="px-5 py-3.5">Harga OTR Jakarta</th>
                    <th class="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#E5E7EB]">
                  <tr
                    v-for="item in group.items"
                    :key="item.slug"
                    class="transition-colors hover:bg-[#F6F7F9]/60"
                  >
                    <td class="px-5 py-4">
                      <RouterLink
                        :to="`/models/${item.slug}`"
                        class="font-display font-bold text-[#111317] hover:text-[#1C69D4]"
                      >
                        {{ item.name }}
                      </RouterLink>
                      <p class="mt-0.5 text-xs text-[#6B7280]">
                        {{ item.specsQuick.power }} · {{ item.specsQuick.transmission }} · NIK {{ item.nikYear }}
                      </p>
                    </td>
                    <td class="px-5 py-4 text-xs font-medium text-[#4B5563]">
                      {{ item.powertrain }}
                    </td>
                    <td class="px-5 py-4">
                      <span
                        class="inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold"
                        :class="
                          item.stockStatus === 'Ready Stock'
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F3F4F6] text-[#4B5563]'
                        "
                      >
                        {{ item.stockStatus }}
                      </span>
                    </td>
                    <td class="px-5 py-4 font-display text-base font-bold text-[#1C69D4] tabular-nums">
                      {{ formatRupiah(item.otrPriceJakarta) }}
                    </td>
                    <td class="px-5 py-4">
                      <div class="flex items-center justify-end gap-2">
                        <RouterLink
                          :to="`/models/${item.slug}`"
                          class="inline-flex items-center gap-1 rounded-[8px] border border-[#E5E7EB] px-3 py-1.5 text-xs font-semibold text-[#111317] hover:border-[#1C69D4] hover:text-[#1C69D4]"
                        >
                          <Eye :size="13" :stroke-width="1.85" />
                          <span>Detail</span>
                        </RouterLink>
                        <button
                          type="button"
                          class="inline-flex items-center gap-1 rounded-[8px] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1C69D4] hover:bg-[#1C69D4] hover:text-white transition-colors cursor-pointer"
                          @click="openCreditModal(item.slug)"
                        >
                          <Calculator :size="13" :stroke-width="1.85" />
                          <span>Simulasi</span>
                        </button>
                        <a
                          :href="buildModelInquiryUrl(item.name, '', 'Cek Pricelist & Diskon NIK')"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1 rounded-[8px] bg-[#111317] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1C69D4] transition-colors"
                        >
                          <span>WA</span>
                          <ArrowUpRight :size="13" :stroke-width="1.85" />
                        </a>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div
          v-else
          class="mt-10 rounded-[20px] border border-[#E5E7EB] bg-[#F6F7F9] py-12 text-center"
        >
          <p class="text-sm font-semibold text-[#111317]">Model tidak ditemukan dalam daftar harga.</p>
        </div>

        <!-- Disclaimer & PDF Request CTA -->
        <div
          class="mt-12 flex flex-col justify-between gap-5 rounded-[18px] border border-[#E5E7EB] bg-[#F6F7F9] p-6 sm:flex-row sm:items-center"
        >
          <div class="max-w-2xl text-xs leading-relaxed text-[#4B5563]">
            <strong class="text-[#111317]">Catatan Harga OTR:</strong> Harga di atas merupakan
            estimasi On-The-Road wilayah DKI Jakarta dan dapat berubah sewaktu-waktu tanpa
            pemberitahuan. Hubungi BMW Business Consultant kami untuk penawaran terbaik, diskon
            corporate/fleet, dan ketersediaan warna.
          </div>
          <a
            :href="buildGeneralInquiryUrl('Minta PDF Pricelist BMW Jakarta 2026')"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-bmw-blue shrink-0 text-xs"
          >
            <span>Minta PDF Pricelist via WA</span>
            <ArrowUpRight :size="14" :stroke-width="2" />
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
