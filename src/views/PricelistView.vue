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

const categoryOrder = ['SUV & Hybrid', 'MPV & City Car', 'Commercial', 'Electric']
const categoryTabs = ['Semua', ...categoryOrder]
const activeCategory = ref('Semua')
const searchQuery = ref('')

const groupedModels = computed(() => {
  const kw = searchQuery.value.trim().toLowerCase()
  const cats = activeCategory.value === 'Semua' ? categoryOrder : [activeCategory.value]

  return cats
    .map((cat) => {
      const items = models.filter((m) => {
        const matchCat = m.category === cat
        const matchKw =
          !kw ||
          m.name.toLowerCase().includes(kw) ||
          m.powertrain.toLowerCase().includes(kw) ||
          m.variants?.some((v) => v.name.toLowerCase().includes(kw))
        return matchCat && matchKw
      })
      return { category: cat, items }
    })
    .filter((g) => g.items.length > 0)
})
</script>

<template>
  <div>
    <PageHero
      title-primary="Daftar Harga OTR"
      title-muted="Suzuki Ketapang 2026."
      description="Daftar lengkap harga On-The-Road (OTR) referensi Kalimantan untuk seluruh 10 lini mobil Suzuki—dari APV & New Carry hingga XL7 Hybrid, Fronx, Jimny, dan e-Vitara."
      :breadcrumbs="[{ label: 'Pricelist' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="flex flex-col justify-between gap-4 border-b border-[#D8DDE6] pb-5 lg:flex-row lg:items-center">
          <div class="flex items-center gap-2 overflow-x-auto overflow-y-hidden pb-1 no-scrollbar">
            <button
              v-for="cat in categoryTabs"
              :key="cat"
              type="button"
              class="shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeCategory === cat
                  ? 'bg-[#0B56CC] text-white'
                  : 'border border-[#D8DDE6] bg-white text-[#4F5663] hover:text-[#14171C]'
              "
              @click="activeCategory = cat"
            >
              {{ cat }}
            </button>
          </div>

          <div class="relative w-full lg:w-72">
            <Search
              :size="16"
              :stroke-width="1.85"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C93A0]"
            />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari model atau tipe..."
              class="field-input bg-white pl-10"
            />
          </div>
        </div>

        <div v-if="groupedModels.length" class="mt-10 space-y-12">
          <div v-for="group in groupedModels" :key="group.category">
            <div class="mb-4 flex items-center justify-between">
              <h2 class="font-display text-2xl font-bold text-[#14171C]">{{ group.category }}</h2>
              <span class="text-xs font-semibold text-[#8C93A0] tabular-nums">
                {{ group.items.length }} Lini Model
              </span>
            </div>

            <div class="overflow-x-auto rounded-[20px] border border-[#D8DDE6] bg-white">
              <table class="w-full min-w-[740px] border-collapse text-left text-sm">
                <thead>
                  <tr class="border-b border-[#D8DDE6] bg-[#E5E8EE]/60 text-xs font-semibold text-[#4F5663]">
                    <th class="px-5 py-3.5">Model &amp; Varian</th>
                    <th class="px-5 py-3.5">Powertrain</th>
                    <th class="px-5 py-3.5">Status</th>
                    <th class="px-5 py-3.5">Estimasi OTR Mulai</th>
                    <th class="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#E5E8EE]">
                  <tr
                    v-for="item in group.items"
                    :key="item.slug"
                    class="transition-colors hover:bg-[#F2F4F7]/65"
                  >
                    <td class="px-5 py-4">
                      <RouterLink
                        :to="`/models/${item.slug}`"
                        class="font-display font-bold text-[#14171C] hover:text-[#0B56CC]"
                      >
                        {{ item.name }}
                      </RouterLink>
                      <p class="mt-0.5 text-xs text-[#4F5663]">
                        {{ item.variantCount }} Tipe tersedia · {{ item.specsQuick.displacement }} · {{ item.specsQuick.transmission }}
                      </p>
                    </td>
                    <td class="px-5 py-4 text-xs font-medium text-[#4F5663]">
                      {{ item.powertrain }}
                    </td>
                    <td class="px-5 py-4">
                      <span
                        class="inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold"
                        :class="
                          item.stockStatus === 'Ready Stock'
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F2F4F7] text-[#4F5663]'
                        "
                      >
                        {{ item.stockStatus }}
                      </span>
                    </td>
                    <td class="px-5 py-4 font-display text-base font-bold text-[#0B56CC] tabular-nums">
                      {{ formatRupiah(item.otrPriceStart) }}
                    </td>
                    <td class="px-5 py-4">
                      <div class="flex items-center justify-end gap-2">
                        <RouterLink
                          :to="`/models/${item.slug}`"
                          class="inline-flex items-center gap-1 rounded-full border border-[#D8DDE6] px-3 py-1.5 text-xs font-semibold text-[#14171C] hover:border-[#0B56CC] hover:text-[#0B56CC]"
                        >
                          <Eye :size="13" :stroke-width="1.85" />
                          <span>Detail</span>
                        </RouterLink>
                        <button
                          type="button"
                          class="inline-flex items-center gap-1 rounded-full bg-[#ECF3FF] px-3 py-1.5 text-xs font-semibold text-[#0B56CC] hover:bg-[#0B56CC] hover:text-white transition-colors cursor-pointer"
                          @click="openCreditModal(item.slug)"
                        >
                          <Calculator :size="13" :stroke-width="1.85" />
                          <span>Simulasi</span>
                        </button>
                        <a
                          :href="buildModelInquiryUrl(item.name, '', 'Cek Harga OTR & Diskon Ketapang')"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex items-center gap-1 rounded-full bg-[#1B1E23] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B56CC] transition-colors"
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
          class="mt-10 rounded-[20px] border border-[#D8DDE6] bg-white py-12 text-center"
        >
          <p class="text-sm font-semibold text-[#14171C]">Model tidak ditemukan dalam daftar harga.</p>
        </div>

        <div
          class="mt-12 flex flex-col justify-between gap-5 rounded-[20px] border border-[#D8DDE6] bg-white p-6 sm:flex-row sm:items-center"
        >
          <div class="max-w-2xl text-xs leading-relaxed text-[#4F5663]">
            <strong class="text-[#14171C]">Catatan Harga OTR Ketapang:</strong> Harga di atas
            merupakan referensi estimasi OTR wilayah Kalimantan (belum dikurangi cashback/diskon
            promo bulan berjalan) dan dapat berubah sewaktu-waktu. Hubungi Sales Consultant untuk
            rincian brosur PDF &amp; harga nett terbaru.
          </div>
          <a
            :href="buildGeneralInquiryUrl('Minta PDF Pricelist Suzuki Ketapang 2026')"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-suzuki-blue shrink-0 text-xs"
          >
            <span>Minta PDF Pricelist via WA</span>
            <ArrowUpRight :size="14" :stroke-width="2" />
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
