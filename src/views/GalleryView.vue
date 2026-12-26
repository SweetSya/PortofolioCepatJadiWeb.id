<script setup>
import { ref, computed } from 'vue'
import { galleryItems } from '@/data/gallery'
import PageHero from '@/components/common/PageHero.vue'
import LightboxModal from '@/components/content/LightboxModal.vue'

const activeCategory = ref('all')
const lightboxIndex = ref(-1)

const filters = [
  { key: 'all', label: 'Semua' },
  { key: 'unit', label: 'Unit & Eksterior' },
  { key: 'interior', label: 'Interior' },
  { key: 'showroom', label: 'Showroom & Delivery' },
]

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') return galleryItems
  return galleryItems.filter((item) => item.category === activeCategory.value)
})
</script>

<template>
  <PageHero
    title="Gallery"
    description="Dokumentasi visual lini kendaraan JAECOO, detail kabin premium, dan ruang showroom kami di Surabaya."
    :breadcrumbs="[{ label: 'Gallery' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          class="rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
          :class="
            activeCategory === f.key
              ? 'bg-[#0D0E10] text-white'
              : 'bg-[#F5F6F8] text-[#525866] hover:text-[#0D0E10]'
          "
          @click="activeCategory = f.key"
        >
          {{ f.label }}
        </button>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="(item, idx) in filteredItems"
          :key="item.id"
          type="button"
          class="group overflow-hidden rounded-[20px] bg-[#F5F6F8] text-left card-lift cursor-pointer"
          @click="lightboxIndex = idx"
        >
          <div class="aspect-[16/11] overflow-hidden">
            <img
              :src="item.image"
              :alt="item.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div class="p-5">
            <p class="text-[11px] font-semibold text-[#667085]">{{ item.categoryLabel }}</p>
            <h2 class="mt-1 font-display text-base font-semibold text-[#0D0E10]">
              {{ item.title }}
            </h2>
            <p class="mt-1 text-xs leading-relaxed text-[#525866]">{{ item.caption }}</p>
          </div>
        </button>
      </div>
    </div>
  </section>

  <LightboxModal
    :items="filteredItems"
    :active-index="lightboxIndex"
    @close="lightboxIndex = -1"
    @update:active-index="lightboxIndex = $event"
  />
</template>
