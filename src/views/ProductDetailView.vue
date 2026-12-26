<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  ChevronRight,
  ChevronDown,
  Calculator,
  Calendar,
  MessageCircle,
  Check,
  FileText,
} from 'lucide-vue-next'
import { models, getModelBySlug } from '@/data/models'
import { formatRupiah } from '@/utils/format'
import { useLocationOtr } from '@/composables/useLocationOtr'
import { useModal } from '@/composables/useModal'
import { buildModelInquiryUrl } from '@/utils/whatsapp'
import OtrLocationSelect from '@/components/common/OtrLocationSelect.vue'
import VehicleCard from '@/components/vehicle/VehicleCard.vue'

const route = useRoute()
const { currentLocation, getOtrPrice } = useLocationOtr()
const { openCreditModal } = useModal()

const model = computed(() => getModelBySlug(route.params.slug))
const selectedVariantIdx = ref(0)
const selectedColorIdx = ref(0)
const selectedPhotoIdx = ref(0)
const activeFeatureTab = ref('safety')
const openSpecGroups = ref([0])

watch(
  () => route.params.slug,
  () => {
    selectedVariantIdx.value = 0
    selectedColorIdx.value = 0
    selectedPhotoIdx.value = 0
    activeFeatureTab.value = 'safety'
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
const activeOtrPrice = computed(() =>
  getOtrPrice(activeVariant.value?.priceJakarta || model.value?.basePriceJakarta || 0)
)
const relatedModels = computed(() =>
  models.filter((m) => m.slug !== model.value?.slug).slice(0, 3)
)

function toggleSpecGroup(index) {
  if (openSpecGroups.value.includes(index)) {
    openSpecGroups.value = openSpecGroups.value.filter((i) => i !== index)
  } else {
    openSpecGroups.value = [...openSpecGroups.value, index]
  }
}
</script>

<template>
  <div v-if="model" class="bg-white pt-[138px] pb-20">
    <section class="container-byd">
      <!-- Breadcrumb + Inline OTR Location Switcher -->
      <div class="mb-7 flex flex-wrap items-center justify-between gap-4">
        <nav
          aria-label="Breadcrumb"
          class="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B7280]"
        >
          <RouterLink to="/" class="hover:text-[#D91E2A]">Home</RouterLink>
          <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
          <RouterLink to="/product" class="hover:text-[#D91E2A]">Product</RouterLink>
          <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
          <span class="font-semibold text-[#111317]">{{ model.name }}</span>
        </nav>

        <OtrLocationSelect id="detail-otr" compact />
      </div>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <!-- Left: Gallery & Interactive Color Picker -->
        <div class="lg:col-span-7">
          <div class="relative overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[#111317] aspect-[16/10]">
            <img
              :src="activePhoto"
              :alt="`${model.name} — ${activeColor?.name || ''}`"
              class="h-full w-full object-cover transition-all duration-300"
              :style="selectedPhotoIdx === 0 && activeColor?.filter ? { filter: activeColor.filter } : {}"
            />
            <span
              class="absolute left-4 top-4 rounded-full border bg-white px-3.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.08em]"
              :class="
                model.powertrain === 'BEV'
                  ? 'border-[#FECACA] text-[#D91E2A]'
                  : 'border-[#BFDBFE] text-[#1D4ED8]'
              "
            >
              {{ model.powertrain }} · {{ model.bodyType }}
            </span>
          </div>

          <div v-if="model.gallery.length > 1" class="mt-4 grid grid-cols-3 gap-3">
            <button
              v-for="(img, idx) in model.gallery"
              :key="img + idx"
              type="button"
              class="aspect-[16/10] overflow-hidden rounded-[12px] border-2 transition-all cursor-pointer"
              :class="
                selectedPhotoIdx === idx
                  ? 'border-[#D91E2A]'
                  : 'border-transparent opacity-70 hover:opacity-100'
              "
              @click="selectedPhotoIdx = idx"
            >
              <img :src="img" :alt="`${model.name} view ${idx + 1}`" class="h-full w-full object-cover" />
            </button>
          </div>

          <!-- Interactive Color Picker -->
          <div class="card-matte mt-6 p-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="type-label text-[#111317]">Pilihan Warna</p>
              <p class="text-xs font-semibold text-[#D91E2A]">{{ activeColor?.name }}</p>
            </div>
            <div class="mt-3.5 flex flex-wrap items-center gap-3">
              <button
                v-for="(color, idx) in model.colors"
                :key="color.name"
                type="button"
                class="h-9 w-9 rounded-full border border-[#D1D5DB] transition-transform cursor-pointer"
                :class="
                  selectedColorIdx === idx
                    ? 'ring-2 ring-[#D91E2A] ring-offset-2 ring-offset-[#F5F6F8] scale-105'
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
            <p class="mt-3 text-[11px] text-[#6B7280]">
              *Pilihan warna mungkin sedikit berbeda dengan warna mobil sebenarnya.
            </p>
          </div>
        </div>

        <!-- Right: OTR Price, Variants & Conversion CTAs -->
        <div class="lg:col-span-5">
          <h1 class="type-headline uppercase text-[#111317]">{{ model.name }}</h1>
          <p class="mt-3 text-sm leading-relaxed text-[#4B5563]">{{ model.tagline }}</p>

          <div class="card-matte mt-6 p-6">
            <p class="text-xs font-medium text-[#4B5563]">OTR {{ currentLocation.label }}</p>
            <p class="mt-1 font-display text-[2rem] font-semibold text-[#111317] tabular-nums">
              {{ formatRupiah(activeOtrPrice) }}
            </p>
            <p class="mt-1 text-xs text-[#6B7280]">
              Harga OTR bervariasi tergantung lokasi pembelian.
            </p>
          </div>

          <!-- Variant Selector (Only when model has >1 variant) -->
          <div v-if="model.variants.length > 1" class="mt-6">
            <p class="type-label text-[#4B5563]">Tipe</p>
            <div class="mt-2.5 space-y-2.5">
              <button
                v-for="(variant, idx) in model.variants"
                :key="variant.id"
                type="button"
                class="flex w-full items-start justify-between gap-4 rounded-[14px] border p-4 text-left transition-colors cursor-pointer"
                :class="
                  selectedVariantIdx === idx
                    ? 'border-[#D91E2A] bg-[#FEF2F2]/60'
                    : 'border-[#E5E7EB] bg-[#F5F6F8] hover:border-[#D1D5DB]'
                "
                @click="selectedVariantIdx = idx"
              >
                <div>
                  <p class="text-sm font-semibold text-[#111317]">{{ variant.name }}</p>
                  <p class="mt-1 text-xs leading-relaxed text-[#4B5563]">{{ variant.summary }}</p>
                </div>
                <span class="shrink-0 font-display text-sm font-semibold text-[#111317] tabular-nums">
                  {{ formatRupiah(getOtrPrice(variant.priceJakarta)) }}
                </span>
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="mt-7 flex flex-col gap-2.5">
            <RouterLink
              :to="{ path: '/test-drive', query: { model: model.slug } }"
              class="btn-primary-red w-full"
            >
              <Calendar :size="15" :stroke-width="1.75" />
              <span>Book A Test Drive</span>
            </RouterLink>

            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                class="btn-secondary-matte w-full"
                @click="openCreditModal(model.slug)"
              >
                <Calculator :size="15" :stroke-width="1.75" />
                <span>Kalkulator Cicilan</span>
              </button>

              <a
                :href="
                  buildModelInquiryUrl({
                    modelName: model.name,
                    variantName: activeVariant?.name,
                    colorName: activeColor?.name,
                    locationLabel: currentLocation.label,
                  })
                "
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary-matte w-full"
              >
                <MessageCircle :size="15" :stroke-width="1.75" />
                <span>Konsultasi WA</span>
              </a>
            </div>

            <a
              :href="
                buildModelInquiryUrl({
                  modelName: model.name,
                  variantName: 'Download Brosur PDF',
                  locationLabel: currentLocation.label,
                })
              "
              target="_blank"
              rel="noopener noreferrer"
              class="mt-1 inline-flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#4B5563] hover:text-[#D91E2A]"
            >
              <FileText :size="14" :stroke-width="1.75" />
              <span>Minta E-Brosur Resmi via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Highlights -->
    <section class="container-byd mt-14">
      <div class="card-matte grid grid-cols-2 gap-6 p-6 sm:grid-cols-4 sm:p-8">
        <div v-for="spec in model.highlights" :key="spec.label">
          <p class="text-xs font-medium text-[#6B7280]">{{ spec.label }}</p>
          <p class="mt-1.5 font-display text-2xl font-semibold text-[#111317] tabular-nums">
            {{ spec.value }}
          </p>
        </div>
      </div>
    </section>

    <!-- Description & Feature Tabs -->
    <section class="container-byd mt-16">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="type-headline uppercase text-[#111317]">Deskripsi</h2>
          <p class="mt-4 text-sm leading-relaxed text-[#4B5563]">{{ model.description }}</p>
        </div>

        <div class="lg:col-span-7">
          <div class="flex flex-wrap gap-6 border-b border-[#E5E7EB] pb-3">
            <button
              type="button"
              class="relative inline-flex items-center gap-2 pb-2 font-display text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              :class="activeFeatureTab === 'safety' ? 'text-[#111317]' : 'text-[#6B7280] hover:text-[#111317]'"
              @click="activeFeatureTab = 'safety'"
            >
              <span
                class="h-1.5 w-1.5 rounded-full"
                :class="activeFeatureTab === 'safety' ? 'bg-[#D91E2A]' : 'bg-[#CBD5E1]'"
              />
              <span>Fitur Keselamatan</span>
              <span
                v-if="activeFeatureTab === 'safety'"
                class="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#D91E2A]"
              />
            </button>

            <button
              type="button"
              class="relative inline-flex items-center gap-2 pb-2 font-display text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              :class="activeFeatureTab === 'other' ? 'text-[#111317]' : 'text-[#6B7280] hover:text-[#111317]'"
              @click="activeFeatureTab = 'other'"
            >
              <span
                class="h-1.5 w-1.5 rounded-full"
                :class="activeFeatureTab === 'other' ? 'bg-[#D91E2A]' : 'bg-[#CBD5E1]'"
              />
              <span>Fitur Lainnya</span>
              <span
                v-if="activeFeatureTab === 'other'"
                class="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#D91E2A]"
              />
            </button>
          </div>

          <ul class="mt-6 space-y-3">
            <li
              v-for="feat in model.features[activeFeatureTab] || []"
              :key="feat"
              class="flex items-start gap-3 rounded-[14px] border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-3.5 text-sm text-[#111317]"
            >
              <Check :size="16" :stroke-width="2" class="mt-0.5 shrink-0 text-[#D91E2A]" />
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Specifications Accordion -->
    <section class="container-byd mt-16">
      <h2 class="type-headline uppercase text-[#111317]">Spesifikasi</h2>
      <div class="mt-6 space-y-3">
        <div
          v-for="(group, idx) in model.specifications"
          :key="group.group"
          class="overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-white"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between px-6 py-4 text-left font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#111317] hover:bg-[#F5F6F8] transition-colors cursor-pointer"
            @click="toggleSpecGroup(idx)"
          >
            <span>{{ group.group }}</span>
            <ChevronDown
              :size="17"
              :stroke-width="1.75"
              class="text-[#4B5563] transition-transform duration-200"
              :class="openSpecGroups.includes(idx) ? 'rotate-180 text-[#D91E2A]' : ''"
            />
          </button>

          <div
            v-if="openSpecGroups.includes(idx)"
            class="border-t border-[#E5E7EB] divide-y divide-[#F3F4F6]"
          >
            <div
              v-for="row in group.items"
              :key="row.label"
              class="flex flex-col justify-between gap-1 px-6 py-3.5 text-sm sm:flex-row sm:items-center"
            >
              <span class="text-[#4B5563]">{{ row.label }}</span>
              <span class="font-semibold text-[#111317] tabular-nums">{{ row.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Models -->
    <section class="container-byd mt-20 border-t border-[#E5E7EB] pt-16">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <h2 class="type-headline uppercase text-[#111317]">Produk Lainnya</h2>
        <RouterLink to="/product" class="btn-secondary-matte">Semua Produk</RouterLink>
      </div>
      <div class="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
        <VehicleCard v-for="other in relatedModels" :key="other.id" :model="other" />
      </div>
    </section>
  </div>

  <div v-else class="container-byd pt-44 pb-28 text-center">
    <h1 class="type-headline uppercase text-[#111317]">Produk tidak ditemukan</h1>
    <RouterLink to="/product" class="btn-primary-red mt-6">Kembali ke Produk</RouterLink>
  </div>
</template>
