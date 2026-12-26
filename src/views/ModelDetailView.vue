<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ChevronRight,
  Calculator,
  Calendar,
  MessageCircle,
  Check,
  ChevronDown,
  FileText,
} from 'lucide-vue-next'
import { models, getModelBySlug } from '@/data/models'
import { formatRupiah } from '@/utils/format'
import { buildModelInquiryUrl } from '@/utils/whatsapp'
import { useModal } from '@/composables/useModal'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const route = useRoute()
const { openCreditModal } = useModal()

const model = computed(() => getModelBySlug(route.params.slug))
const selectedVariantIdx = ref(0)
const selectedColorIdx = ref(0)
const selectedPhotoIdx = ref(0)
const activeFeatureTab = ref('exterior')
const openSpecGroups = ref([0])

watch(
  () => route.params.slug,
  () => {
    selectedVariantIdx.value = 0
    selectedColorIdx.value = 0
    selectedPhotoIdx.value = 0
    activeFeatureTab.value = 'exterior'
    openSpecGroups.value = [0]
  }
)

const activeVariant = computed(
  () => model.value?.variants?.[selectedVariantIdx.value] || model.value?.variants?.[0]
)
const activeColor = computed(
  () => model.value?.colors?.[selectedColorIdx.value] || model.value?.colors?.[0]
)

const activePhoto = computed(
  () => model.value?.gallery?.[selectedPhotoIdx.value] || model.value?.image || ''
)

const relatedModels = computed(() =>
  models.filter((m) => m.slug !== model.value?.slug).slice(0, 3)
)

const featureTabs = [
  { key: 'exterior', label: 'Eksterior' },
  { key: 'interior', label: 'Interior' },
  { key: 'technology', label: 'Teknologi' },
  { key: 'safety', label: 'Keselamatan' },
]

function toggleSpecGroup(index) {
  if (openSpecGroups.value.includes(index)) {
    openSpecGroups.value = openSpecGroups.value.filter((i) => i !== index)
  } else {
    openSpecGroups.value = [...openSpecGroups.value, index]
  }
}
</script>

<template>
  <div v-if="model" class="pt-[138px] pb-20">
    <!-- Breadcrumb & Main Showcase -->
    <section class="container-showroom">
      <nav
        aria-label="Breadcrumb"
        class="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#525866]"
      >
        <RouterLink to="/" class="hover:text-[#0D0E10]">Home</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="opacity-55" />
        <RouterLink to="/models" class="hover:text-[#0D0E10]">Models</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="opacity-55" />
        <span class="text-[#0D0E10]">{{ model.name }}</span>
      </nav>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <!-- Left: Gallery & Color Switcher -->
        <div class="lg:col-span-7">
          <div class="relative overflow-hidden rounded-[24px] bg-[#F5F6F8] aspect-[16/10]">
            <img
              :src="activePhoto"
              :alt="`${model.name} — ${activeColor?.name || ''}`"
              class="h-full w-full object-cover transition-all duration-300"
              :style="selectedPhotoIdx === 0 && activeColor?.filter ? { filter: activeColor.filter } : {}"
            />
            <span
              class="absolute left-4 top-4 rounded-full bg-white/92 px-3.5 py-1 text-xs font-semibold text-[#0D0E10] backdrop-blur-sm"
            >
              {{ model.category }} · {{ model.drivetrain }}
            </span>
          </div>

          <!-- Thumbnail Strip -->
          <div class="mt-4 grid grid-cols-3 gap-3">
            <button
              v-for="(img, idx) in model.gallery"
              :key="img + idx"
              type="button"
              class="aspect-[16/10] overflow-hidden rounded-[12px] border-2 transition-all cursor-pointer"
              :class="
                selectedPhotoIdx === idx
                  ? 'border-[#0D0E10]'
                  : 'border-transparent opacity-70 hover:opacity-100'
              "
              @click="selectedPhotoIdx = idx"
            >
              <img :src="img" :alt="`${model.name} angle ${idx + 1}`" class="h-full w-full object-cover" />
            </button>
          </div>

          <!-- Interactive Exterior Color Picker -->
          <div class="mt-6 rounded-[20px] bg-[#F5F6F8] p-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-xs font-semibold text-[#0D0E10]">Pilihan Warna Eksterior</p>
              <p class="text-xs font-medium text-[#525866]">{{ activeColor?.name }}</p>
            </div>
            <div class="mt-3.5 flex flex-wrap items-center gap-3">
              <button
                v-for="(color, idx) in model.colors"
                :key="color.name"
                type="button"
                class="relative h-9 w-9 rounded-full border border-[#D0D5DD] transition-transform cursor-pointer"
                :class="
                  selectedColorIdx === idx
                    ? 'ring-2 ring-[#0D0E10] ring-offset-2 ring-offset-[#F5F6F8] scale-105'
                    : 'hover:scale-105'
                "
                :style="{ backgroundColor: color.hex }"
                :aria-label="`Pilih warna ${color.name}`"
                :title="color.name"
                @click="
                  selectedColorIdx = idx;
                  selectedPhotoIdx = 0
                "
              />
            </div>
            <p class="mt-3 text-[11px] text-[#667085]">
              *Visual warna merupakan ilustrasi dan dapat sedikit berbeda dengan unit fisik di
              showroom.
            </p>
          </div>
        </div>

        <!-- Right: Summary, Variants & Actions -->
        <div class="lg:col-span-5">
          <h1 class="type-headline text-[#0D0E10]">{{ model.name }}</h1>
          <p class="mt-3 text-base leading-relaxed text-[#525866]">
            {{ model.tagline }}
          </p>

          <div class="mt-6 rounded-[20px] bg-[#F5F6F8] p-6">
            <p class="text-xs font-medium text-[#667085]">{{ model.otrRegion }}</p>
            <p class="mt-1 font-display text-[2rem] font-semibold text-[#0D0E10] tabular-nums">
              {{ formatRupiah(activeVariant?.price || model.startingPrice) }}
            </p>
            <p class="mt-1 text-xs text-[#667085]">
              Harga OTR dapat menyesuaikan wilayah domisili STNK di Jawa Timur.
            </p>
          </div>

          <!-- Variant Selector -->
          <div class="mt-6">
            <p class="text-xs font-semibold text-[#0D0E10]">Pilih Varian / Tipe</p>
            <div class="mt-2.5 space-y-2.5">
              <button
                v-for="(variant, idx) in model.variants"
                :key="variant.id"
                type="button"
                class="flex w-full items-start justify-between gap-4 rounded-[16px] p-4 text-left transition-all cursor-pointer border"
                :class="
                  selectedVariantIdx === idx
                    ? 'bg-white border-[#0D0E10] shadow-[0_8px_24px_rgba(13,14,16,0.06)]'
                    : 'bg-[#F5F6F8] border-transparent hover:border-[#D0D5DD]'
                "
                @click="selectedVariantIdx = idx"
              >
                <div>
                  <p class="text-sm font-semibold text-[#0D0E10]">{{ variant.name }}</p>
                  <p class="mt-1 text-xs leading-relaxed text-[#525866]">{{ variant.summary }}</p>
                </div>
                <span class="shrink-0 text-sm font-semibold text-[#0D0E10] tabular-nums">
                  {{ formatRupiah(variant.price) }}
                </span>
              </button>
            </div>
          </div>

          <!-- Primary Conversion CTAs -->
          <div class="mt-7 flex flex-col gap-2.5">
            <RouterLink
              :to="{ path: '/test-drive', query: { model: model.slug } }"
              class="btn-pill-dark w-full"
            >
              <Calendar :size="16" :stroke-width="1.75" />
              <span>Book Test Drive Unit Ini</span>
            </RouterLink>

            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                class="btn-pill-light w-full text-xs"
                @click="openCreditModal(model.slug)"
              >
                <Calculator :size="15" :stroke-width="1.75" />
                <span>Simulasi Cicilan</span>
              </button>

              <a
                :href="buildModelInquiryUrl(model.name, activeColor?.name, activeVariant?.name)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-pill-light w-full text-xs"
              >
                <MessageCircle :size="15" :stroke-width="1.75" />
                <span>Tanya Sales (WA)</span>
              </a>
            </div>

            <a
              :href="buildModelInquiryUrl(model.name, activeColor?.name, 'Request E-Brosur PDF')"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-1 inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#525866] hover:text-[#0D0E10]"
            >
              <FileText :size="14" :stroke-width="1.75" />
              <span>Minta E-Brosur Lengkap PDF via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Highlights Strip -->
    <section class="container-showroom mt-14">
      <div class="grid grid-cols-2 gap-4 rounded-[24px] bg-[#F5F6F8] p-6 sm:grid-cols-4 sm:p-8">
        <div v-for="spec in model.highlights" :key="spec.label">
          <p class="text-xs font-medium text-[#667085]">{{ spec.label }}</p>
          <p class="mt-1.5 font-display text-2xl font-semibold text-[#0D0E10] tabular-nums">
            {{ spec.value }}
          </p>
        </div>
      </div>
    </section>

    <!-- Description & Feature Tabs -->
    <section class="container-showroom mt-16">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="type-headline text-[#0D0E10]">Tentang {{ model.shortName }}</h2>
          <p class="mt-4 text-base leading-relaxed text-[#525866]">
            {{ model.description }}
          </p>
        </div>

        <div class="lg:col-span-7">
          <div class="flex flex-wrap gap-2 border-b border-[#E6E8EC] pb-4">
            <button
              v-for="tab in featureTabs"
              :key="tab.key"
              type="button"
              class="rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
              :class="
                activeFeatureTab === tab.key
                  ? 'bg-[#0D0E10] text-white'
                  : 'bg-[#F5F6F8] text-[#525866] hover:text-[#0D0E10]'
              "
              @click="activeFeatureTab = tab.key"
            >
              {{ tab.label }}
            </button>
          </div>

          <ul class="mt-6 space-y-3.5">
            <li
              v-for="feat in model.features[activeFeatureTab] || []"
              :key="feat"
              class="flex items-start gap-3 rounded-[14px] bg-[#F5F6F8] px-4 py-3.5 text-sm text-[#0D0E10]"
            >
              <Check :size="17" :stroke-width="2" class="mt-0.5 shrink-0 text-[#0D0E10]" />
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Technical Specifications Accordion -->
    <section class="container-showroom mt-16">
      <h2 class="type-headline text-[#0D0E10]">Spesifikasi Teknis</h2>
      <div class="mt-6 space-y-3">
        <div
          v-for="(group, idx) in model.specifications"
          :key="group.group"
          class="overflow-hidden rounded-[20px] border border-[#E6E8EC] bg-white"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between px-6 py-4 text-left font-display text-base font-semibold text-[#0D0E10] hover:bg-[#F5F6F8] transition-colors cursor-pointer"
            @click="toggleSpecGroup(idx)"
          >
            <span>{{ group.group }}</span>
            <ChevronDown
              :size="18"
              :stroke-width="1.75"
              class="transition-transform duration-200"
              :class="openSpecGroups.includes(idx) ? 'rotate-180' : ''"
            />
          </button>

          <div
            v-if="openSpecGroups.includes(idx)"
            class="border-t border-[#E6E8EC] divide-y divide-[#F0F2F5]"
          >
            <div
              v-for="row in group.items"
              :key="row.label"
              class="flex flex-col justify-between gap-1 px-6 py-3.5 text-sm sm:flex-row sm:items-center"
            >
              <span class="text-[#525866]">{{ row.label }}</span>
              <span class="font-semibold text-[#0D0E10] tabular-nums">{{ row.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Models -->
    <section class="container-showroom mt-20 border-t border-[#E6E8EC] pt-16">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <h2 class="type-headline text-[#0D0E10]">Model JAECOO Lainnya</h2>
        <RouterLink to="/models" class="btn-pill-light text-xs">Lihat Semua Model</RouterLink>
      </div>
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <VehicleCard v-for="other in relatedModels" :key="other.id" :model="other" />
      </div>
    </section>
  </div>

  <!-- Fallback if slug not found -->
  <div v-else class="container-showroom pt-40 pb-28 text-center">
    <h1 class="type-headline text-[#0D0E10]">Model tidak ditemukan</h1>
    <p class="mt-3 text-sm text-[#525866]">
      Unit yang Anda cari mungkin telah diperbarui. Silakan lihat daftar lengkap model kami.
    </p>
    <RouterLink to="/models" class="btn-pill-dark mt-6">Kembali ke Katalog Model</RouterLink>
  </div>
</template>
