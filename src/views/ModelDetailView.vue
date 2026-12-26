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
  const sameFamily = models.filter(
    (m) => m.slug !== model.value.slug && m.family === model.value.family
  )
  const others = models.filter(
    (m) => m.slug !== model.value.slug && m.family !== model.value.family
  )
  return [...sameFamily, ...others].slice(0, 3)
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
  <div v-if="model" class="bg-white pt-[136px] pb-20 lg:pt-[148px]">
    <div class="container-bmw">
      <!-- Breadcrumb -->
      <nav
        aria-label="Breadcrumb"
        class="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B7280]"
      >
        <RouterLink to="/" class="hover:text-[#1C69D4]">Home</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
        <RouterLink to="/models" class="hover:text-[#1C69D4]">Models</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
        <span class="font-semibold text-[#111317]">{{ model.name }}</span>
      </nav>

      <!-- Top Split: Gallery + Config & CTAs -->
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <!-- Left: Main Image + Thumbnails -->
        <div class="lg:col-span-7">
          <div class="relative overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-[#F4F6F9] aspect-[16/10]">
            <img
              :src="currentPhoto"
              :alt="model.name"
              class="h-full w-full object-cover transition-all duration-300"
              :style="activePhotoIdx === 0 && activeColor ? { filter: activeColor.filter } : {}"
            />
            <span
              class="absolute left-4 top-4 rounded-full bg-white px-3.5 py-1 text-xs font-semibold shadow-xs"
              :class="model.stockStatus === 'Ready Stock' ? 'text-[#15803D]' : 'text-[#4B5563]'"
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
              class="overflow-hidden rounded-[12px] border-2 bg-[#F4F6F9] aspect-[16/10] transition-colors cursor-pointer"
              :class="
                activePhotoIdx === idx
                  ? 'border-[#1C69D4]'
                  : 'border-transparent opacity-75 hover:opacity-100'
              "
              @click="activePhotoIdx = idx"
            >
              <img :src="img" :alt="`${model.name} view ${idx + 1}`" class="h-full w-full object-cover" />
            </button>
          </div>
        </div>

        <!-- Right: Pricing, Color Swatches & CTAs -->
        <div class="lg:col-span-5">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="rounded-full px-3 py-1 text-xs font-semibold"
              :class="
                model.family === 'BMW M'
                  ? 'bg-[#FEF2F2] text-[#D91E2A]'
                  : 'bg-[#EFF6FF] text-[#1C69D4]'
              "
            >
              {{ model.family }}
            </span>
            <span class="rounded-full bg-[#F6F7F9] px-3 py-1 text-xs font-medium text-[#4B5563]">
              {{ model.powertrain }}
            </span>
          </div>

          <h1 class="type-headline mt-3 text-[#111317]">{{ model.name }}</h1>
          <p class="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{{ model.tagline }}</p>

          <div class="mt-6 rounded-[16px] border border-[#E5E7EB] bg-[#F6F7F9] p-5">
            <p class="text-xs font-medium text-[#6B7280]">Harga OTR Jakarta</p>
            <p class="mt-1 font-display text-3xl font-bold text-[#1C69D4] tabular-nums">
              {{ formatRupiah(model.otrPriceJakarta) }}
            </p>
            <p class="mt-1 text-xs text-[#6B7280]">
              Termasuk BMW Service Inclusive 5 Tahun &amp; BMW Warranty 5 Tahun Unlimited Mileage.
            </p>
          </div>

          <!-- Interactive BMW Color Picker -->
          <div v-if="model.colors?.length" class="mt-6">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-[#4B5563]">Pilihan Warna Eksterior</span>
              <span class="font-semibold text-[#111317]">{{ activeColor?.name }}</span>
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
                    ? 'ring-2 ring-[#1C69D4] ring-offset-2 scale-105'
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

          <!-- Action Buttons -->
          <div class="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <RouterLink
              :to="{ path: '/test-drive', query: { model: model.slug } }"
              class="btn-bmw-blue"
            >
              <CalendarCheck :size="16" :stroke-width="1.85" />
              <span>Book Test Drive</span>
            </RouterLink>
            <button type="button" class="btn-bmw-dark" @click="openCreditModal(model.slug)">
              <Calculator :size="16" :stroke-width="1.85" />
              <span>Simulasi Kredit</span>
            </button>
            <a
              :href="buildModelInquiryUrl(model.name, activeColor?.name)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-bmw-outline"
            >
              <MessageCircle :size="16" :stroke-width="1.85" />
              <span>Tanya Consultant WA</span>
            </a>
            <a
              :href="buildModelInquiryUrl(model.name, activeColor?.name, 'Permintaan E-Brosur Resmi')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-bmw-outline"
            >
              <FileText :size="16" :stroke-width="1.85" />
              <span>Minta E-Brosur</span>
            </a>
          </div>
        </div>
      </div>

      <!-- 4 Key Performance Highlights -->
      <div class="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div
          v-for="item in model.highlights"
          :key="item.label"
          class="rounded-[16px] border border-[#E5E7EB] bg-[#F6F7F9] p-5"
        >
          <p class="text-xs font-medium text-[#6B7280]">{{ item.label }}</p>
          <p class="mt-1.5 font-display text-2xl font-bold text-[#111317] tabular-nums">
            {{ item.value }}
          </p>
        </div>
      </div>

      <!-- Overview & 4 Feature Tabs -->
      <div class="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="type-headline text-[#111317]">
            Ikhtisar &amp;
            <span class="text-[#9CA3AF]"> Fitur Utama.</span>
          </h2>
          <p class="mt-4 text-sm leading-relaxed text-[#4B5563]">
            {{ model.description }}
          </p>
        </div>

        <div class="lg:col-span-7">
          <div
            class="flex items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-[#E5E7EB] pb-3 no-scrollbar"
          >
            <button
              v-for="tab in featureTabs"
              :key="tab.key"
              type="button"
              class="shrink-0 rounded-[10px] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeFeatureTab === tab.key
                  ? 'bg-[#1C69D4] text-white'
                  : 'bg-[#F6F7F9] text-[#4B5563] hover:text-[#111317]'
              "
              @click="activeFeatureTab = tab.key"
            >
              {{ tab.label }}
            </button>
          </div>

          <ul class="mt-6 space-y-3.5">
            <li
              v-for="feat in model.features[activeFeatureTab]"
              :key="feat"
              class="flex items-start gap-3 rounded-[14px] border border-[#E5E7EB] bg-white p-4 text-sm text-[#111317]"
            >
              <CheckCircle2 :size="18" :stroke-width="2" class="mt-0.5 shrink-0 text-[#1C69D4]" />
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Technical Specifications Accordion -->
      <div v-if="model.specifications?.length" class="mt-16 border-t border-[#E5E7EB] pt-14">
        <h2 class="type-headline text-[#111317]">
          Spesifikasi
          <span class="text-[#9CA3AF]"> Teknis.</span>
        </h2>

        <div class="mt-7 space-y-3">
          <div
            v-for="(group, idx) in model.specifications"
            :key="group.group"
            class="overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-white"
          >
            <button
              type="button"
              class="flex w-full items-center justify-between px-6 py-4 text-left font-display text-base font-bold text-[#111317] cursor-pointer hover:bg-[#F6F7F9]"
              @click="toggleSpecGroup(idx)"
            >
              <span>{{ group.group }}</span>
              <ChevronDown
                :size="18"
                :stroke-width="2"
                class="text-[#6B7280] transition-transform"
                :class="openSpecGroups.includes(idx) ? 'rotate-180' : ''"
              />
            </button>

            <div
              v-if="openSpecGroups.includes(idx)"
              class="border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]"
            >
              <div
                v-for="row in group.items"
                :key="row.label"
                class="flex flex-col justify-between gap-1 px-6 py-3.5 text-sm sm:flex-row sm:items-center"
              >
                <span class="text-[#6B7280]">{{ row.label }}</span>
                <span class="font-semibold text-[#111317] tabular-nums">{{ row.value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Related BMW Models -->
      <div class="mt-16 border-t border-[#E5E7EB] pt-14">
        <h2 class="type-headline text-[#111317]">
          Model Lainnya
          <span class="text-[#9CA3AF]"> untuk Anda.</span>
        </h2>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <VehicleCard v-for="rel in relatedModels" :key="rel.slug" :model="rel" />
        </div>
      </div>
    </div>
  </div>

  <!-- Fallback if slug not found -->
  <div v-else class="bg-white pt-[160px] pb-24 text-center">
    <div class="container-bmw max-w-lg">
      <h1 class="type-headline text-[#111317]">Model tidak ditemukan</h1>
      <p class="mt-3 text-sm text-[#4B5563]">
        Model BMW yang Anda cari tidak tersedia atau tautan sudah berubah.
      </p>
      <RouterLink to="/models" class="btn-bmw-blue mt-6">
        <ArrowLeft :size="15" :stroke-width="2" />
        <span>Kembali ke Katalog BMW</span>
      </RouterLink>
    </div>
  </div>
</template>
