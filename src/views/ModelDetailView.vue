<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ChevronRight,
  CheckCircle2,
  Calculator,
  CalendarCheck,
  MessageCircle,
  FileText,
  ChevronDown,
  ArrowLeft,
  ArrowUpRight,
} from 'lucide-vue-next'
import { models, getModelBySlug } from '@/data/models'
import { formatRupiah } from '@/utils/format'
import { buildModelInquiryUrl } from '@/utils/whatsapp'
import { useModal } from '@/composables/useModal'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const route = useRoute()
const { openCreditModal } = useModal()

const model = computed(() => getModelBySlug(route.params.slug))

const activePhotoIdx = ref(0)
const activeColorIdx = ref(0)
const activeFeatureTab = ref('exterior')
const openSpecGroups = ref([0])

watch(
  () => route.params.slug,
  () => {
    activePhotoIdx.value = 0
    activeColorIdx.value = 0
    activeFeatureTab.value = 'exterior'
    openSpecGroups.value = [0]
  }
)

const activeColor = computed(() => {
  if (!model.value?.colors?.length) return null
  return model.value.colors[activeColorIdx.value] || model.value.colors[0]
})

const currentPhoto = computed(() => {
  if (!model.value) return ''
  return model.value.gallery?.[activePhotoIdx.value] || model.value.image
})

const featureTabs = [
  { key: 'exterior', label: 'Eksterior' },
  { key: 'interior', label: 'Interior' },
  { key: 'performance', label: 'Performa' },
  { key: 'safety', label: 'Keselamatan' },
]

const relatedModels = computed(() => {
  if (!model.value) return []
  const sameCat = models.filter(
    (m) => m.slug !== model.value.slug && m.category === model.value.category
  )
  const others = models.filter(
    (m) => m.slug !== model.value.slug && m.category !== model.value.category
  )
  return [...sameCat, ...others].slice(0, 3)
})

function toggleSpecGroup(idx) {
  if (openSpecGroups.value.includes(idx)) {
    openSpecGroups.value = openSpecGroups.value.filter((i) => i !== idx)
  } else {
    openSpecGroups.value = [...openSpecGroups.value, idx]
  }
}
</script>

<template>
  <div v-if="model" class="bg-[#F2F4F7] pt-[134px] pb-20 lg:pt-[144px]">
    <div class="container-suzuki">
      <!-- Breadcrumb -->
      <nav
        aria-label="Breadcrumb"
        class="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4F5663]"
      >
        <RouterLink to="/" class="hover:text-[#0B56CC]">Home</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#8C93A0]" />
        <RouterLink to="/models" class="hover:text-[#0B56CC]">Models</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#8C93A0]" />
        <span class="font-semibold text-[#14171C]">{{ model.name }}</span>
      </nav>

      <!-- Main Studio Split -->
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="relative overflow-hidden rounded-[22px] border border-[#D8DDE6] bg-[#E5E8EE] aspect-[16/10]">
            <img
              :src="currentPhoto"
              :alt="model.name"
              class="h-full w-full object-cover transition-all duration-300"
              :style="activePhotoIdx === 0 && activeColor ? { filter: activeColor.filter } : {}"
            />
            <span
              class="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1 text-xs font-semibold"
              :class="model.stockStatus === 'Ready Stock' ? 'text-[#15803D]' : 'text-[#4F5663]'"
            >
              {{ model.stockStatus }} · NIK {{ model.nikYear }}
            </span>
          </div>

          <div
            v-if="model.gallery?.length > 1"
            class="mt-3.5 grid grid-cols-3 gap-3 sm:grid-cols-4"
          >
            <button
              v-for="(img, idx) in model.gallery"
              :key="`${img}-${idx}`"
              type="button"
              class="overflow-hidden rounded-[12px] border-2 bg-[#E5E8EE] aspect-[16/10] transition-colors cursor-pointer"
              :class="
                activePhotoIdx === idx
                  ? 'border-[#0B56CC]'
                  : 'border-transparent opacity-75 hover:opacity-100'
              "
              @click="activePhotoIdx = idx"
            >
              <img :src="img" :alt="`${model.name} view ${idx + 1}`" class="h-full w-full object-cover" />
            </button>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="rounded-full px-3 py-1 text-xs font-semibold"
              :class="
                model.category === 'Commercial'
                  ? 'bg-[#FEF2F2] text-[#E30613]'
                  : 'bg-[#ECF3FF] text-[#0B56CC]'
              "
            >
              {{ model.category }}
            </span>
            <span class="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#4F5663] border border-[#D8DDE6]">
              {{ model.powertrain }}
            </span>
          </div>

          <h1 class="type-headline mt-3 text-[#14171C]">{{ model.name }}</h1>
          <p class="mt-2.5 text-sm leading-relaxed text-[#4F5663]">{{ model.tagline }}</p>

          <div class="mt-6 rounded-[18px] border border-[#D8DDE6] bg-white p-5">
            <p class="text-xs font-medium text-[#8C93A0]">Estimasi Harga OTR Ketapang (Mulai)</p>
            <p class="mt-1 font-display text-3xl font-bold text-[#0B56CC] tabular-nums">
              {{ formatRupiah(model.otrPriceStart) }}
            </p>
            <p class="mt-1 text-xs text-[#4F5663]">
              Tersedia {{ model.variantCount }} pilihan tipe · Gratis Jasa Servis s/d 50.000 km.
            </p>
          </div>

          <!-- Interactive Color Picker -->
          <div v-if="model.colors?.length" class="mt-6">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[#4F5663]">Pilihan Warna</span>
              <span class="font-semibold text-[#14171C]">{{ activeColor?.name }}</span>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-3">
              <button
                v-for="(clr, idx) in model.colors"
                :key="clr.name"
                type="button"
                :aria-label="clr.name"
                class="h-9 w-9 rounded-full border border-black/15 transition-transform cursor-pointer"
                :class="
                  activeColorIdx === idx
                    ? 'ring-2 ring-[#0B56CC] ring-offset-2 scale-105'
                    : 'hover:scale-105'
                "
                :style="{ backgroundColor: clr.hex }"
                @click="
                  activeColorIdx = idx;
                  activePhotoIdx = 0
                "
              />
            </div>
          </div>

          <!-- 4 Conversion Actions -->
          <div class="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <RouterLink
              :to="{ path: '/test-drive', query: { model: model.slug } }"
              class="btn-suzuki-blue"
            >
              <CalendarCheck :size="16" :stroke-width="1.85" />
              <span>Book Test Drive</span>
            </RouterLink>
            <button type="button" class="btn-suzuki-dark" @click="openCreditModal(model.slug)">
              <Calculator :size="16" :stroke-width="1.85" />
              <span>Simulasi Kredit</span>
            </button>
            <a
              :href="buildModelInquiryUrl(model.name, activeColor?.name)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-suzuki-outline"
            >
              <MessageCircle :size="16" :stroke-width="1.85" />
              <span>Tanya Sales WA</span>
            </a>
            <a
              :href="buildModelInquiryUrl(model.name, activeColor?.name, 'Permintaan E-Brosur Resmi')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-suzuki-outline"
            >
              <FileText :size="16" :stroke-width="1.85" />
              <span>Minta E-Brosur</span>
            </a>
          </div>
        </div>
      </div>

      <!-- 4 Highlights -->
      <div class="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div
          v-for="item in model.highlights"
          :key="item.label"
          class="rounded-[18px] border border-[#D8DDE6] bg-white p-5"
        >
          <p class="text-xs font-medium text-[#8C93A0]">{{ item.label }}</p>
          <p class="mt-1.5 font-display text-2xl font-bold text-[#14171C] tabular-nums">
            {{ item.value }}
          </p>
        </div>
      </div>

      <!-- Sub-Variant OTR Table -->
      <div v-if="model.variants?.length" class="mt-14">
        <h2 class="type-headline text-[#14171C]">
          Daftar Tipe &amp;
          <span class="text-[#8C93A0]"> Harga OTR Ketapang.</span>
        </h2>
        <div class="mt-6 overflow-x-auto rounded-[20px] border border-[#D8DDE6] bg-white">
          <table class="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr class="border-b border-[#D8DDE6] bg-[#E5E8EE]/60 text-xs font-semibold text-[#4F5663]">
                <th class="px-5 py-3.5">Tipe / Varian</th>
                <th class="px-5 py-3.5">Transmisi</th>
                <th class="px-5 py-3.5">Estimasi OTR</th>
                <th class="px-5 py-3.5 text-right">Cek Promo</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E5E8EE]">
              <tr v-for="v in model.variants" :key="v.name" class="hover:bg-[#F2F4F7]/60">
                <td class="px-5 py-3.5 font-semibold text-[#14171C]">{{ v.name }}</td>
                <td class="px-5 py-3.5 text-xs text-[#4F5663]">{{ v.transmission }}</td>
                <td class="px-5 py-3.5 font-display font-bold text-[#0B56CC] tabular-nums">
                  {{ formatRupiah(v.priceOtr) }}
                </td>
                <td class="px-5 py-3.5 text-right">
                  <a
                    :href="buildModelInquiryUrl(v.name, activeColor?.name, 'Cek Diskon & DP Ringan')"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 rounded-full bg-[#ECF3FF] px-3.5 py-1.5 text-xs font-semibold text-[#0B56CC] hover:bg-[#0B56CC] hover:text-white transition-colors"
                  >
                    <span>Tanya WA</span>
                    <ArrowUpRight :size="13" :stroke-width="2" />
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Overview & 4 Feature Tabs -->
      <div class="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="type-headline text-[#14171C]">
            Ikhtisar &amp;
            <span class="text-[#8C93A0]"> Fitur Utama.</span>
          </h2>
          <p class="mt-4 text-sm leading-relaxed text-[#4F5663]">
            {{ model.description }}
          </p>
        </div>

        <div class="lg:col-span-7">
          <div
            class="flex items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-[#D8DDE6] pb-3 no-scrollbar"
          >
            <button
              v-for="tab in featureTabs"
              :key="tab.key"
              type="button"
              class="shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeFeatureTab === tab.key
                  ? 'bg-[#0B56CC] text-white'
                  : 'bg-white text-[#4F5663] border border-[#D8DDE6] hover:text-[#14171C]'
              "
              @click="activeFeatureTab = tab.key"
            >
              {{ tab.label }}
            </button>
          </div>

          <ul class="mt-6 space-y-3">
            <li
              v-for="feat in model.features[activeFeatureTab]"
              :key="feat"
              class="flex items-start gap-3 rounded-[16px] border border-[#D8DDE6] bg-white p-4 text-sm text-[#14171C]"
            >
              <CheckCircle2 :size="18" :stroke-width="2" class="mt-0.5 shrink-0 text-[#0B56CC]" />
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Specifications Accordion -->
      <div v-if="model.specifications?.length" class="mt-16 border-t border-[#D8DDE6] pt-14">
        <h2 class="type-headline text-[#14171C]">
          Spesifikasi
          <span class="text-[#8C93A0]"> Teknis.</span>
        </h2>

        <div class="mt-7 space-y-3">
          <div
            v-for="(group, idx) in model.specifications"
            :key="group.group"
            class="overflow-hidden rounded-[18px] border border-[#D8DDE6] bg-white"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between px-6 py-4 text-left font-display text-base font-bold text-[#14171C] cursor-pointer hover:bg-[#F2F4F7]"
              @click="toggleSpecGroup(idx)"
            >
              <span>{{ group.group }}</span>
              <ChevronDown
                :size="18"
                :stroke-width="2"
                class="text-[#8C93A0] transition-transform"
                :class="openSpecGroups.includes(idx) ? 'rotate-180' : ''"
              />
            </button>

            <div
              v-if="openSpecGroups.includes(idx)"
              class="border-t border-[#D8DDE6] divide-y divide-[#E5E8EE]"
            >
              <div
                v-for="row in group.items"
                :key="row.label"
                class="flex flex-col justify-between gap-1 px-6 py-3.5 text-sm sm:flex-row sm:items-center"
              >
                <span class="text-[#4F5663]">{{ row.label }}</span>
                <span class="font-semibold text-[#14171C] tabular-nums">{{ row.value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Models -->
      <div class="mt-16 border-t border-[#D8DDE6] pt-14">
        <h2 class="type-headline text-[#14171C]">
          Model Lainnya
          <span class="text-[#8C93A0]"> di Suzuki Ketapang.</span>
        </h2>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <VehicleCard v-for="rel in relatedModels" :key="rel.slug" :model="rel" />
        </div>
      </div>
    </div>
  </div>

  <div v-else class="bg-[#F2F4F7] pt-[160px] pb-24 text-center">
    <div class="container-suzuki max-w-lg">
      <h1 class="type-headline text-[#14171C]">Model tidak ditemukan</h1>
      <p class="mt-3 text-sm text-[#4F5663]">
        Model Suzuki yang Anda cari tidak tersedia atau tautan sudah berubah.
      </p>
      <RouterLink to="/models" class="btn-suzuki-blue mt-6">
        <ArrowLeft :size="15" :stroke-width="2" />
        <span>Kembali ke Katalog Suzuki</span>
      </RouterLink>
    </div>
  </div>
</template>
