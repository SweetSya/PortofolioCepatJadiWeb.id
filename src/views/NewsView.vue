<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import { newsArticles } from '@/data/news'
import { formatDateIndo } from '@/utils/format'
import PageHero from '@/components/common/PageHero.vue'

const categories = ['Semua', ...new Set(newsArticles.map((a) => a.category))]
const activeCategory = ref('Semua')

const filteredArticles = computed(() => {
  if (activeCategory.value === 'Semua') return newsArticles
  return newsArticles.filter((a) => a.category === activeCategory.value)
})
</script>

<template>
  <div>
    <PageHero
      title-primary="Berita & Panduan"
      title-muted="Suzuki Ketapang."
      description="Artikel seputar daftar harga OTR terbaru, ulasan teknologi Smart Hybrid SHVS, serta panduan memilih armada niaga New Carry di Kalimantan Barat."
      :breadcrumbs="[{ label: 'Berita' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div
          class="flex items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-[#D8DDE6] pb-4 no-scrollbar"
        >
          <button
            v-for="cat in categories"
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

        <div class="mt-9 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="post in filteredArticles"
            :key="post.slug"
            class="group flex flex-col overflow-hidden rounded-[22px] border border-[#D8DDE6] bg-white p-3.5 transition-all hover:border-[#0B56CC]/45 hover:shadow-[0_14px_34px_rgba(20,23,28,0.08)]"
          >
            <RouterLink
              :to="`/news/${post.slug}`"
              class="block aspect-[16/10] overflow-hidden rounded-[14px] bg-[#E5E8EE]"
            >
              <img
                :src="post.coverImage"
                :alt="post.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </RouterLink>
            <div class="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
              <div>
                <div class="flex items-center justify-between gap-2 text-xs text-[#8C93A0]">
                  <span class="font-semibold text-[#0B56CC]">{{ post.category }}</span>
                  <span class="tabular-nums">{{ formatDateIndo(post.publishedAt) }}</span>
                </div>
                <RouterLink :to="`/news/${post.slug}`">
                  <h2
                    class="mt-2 font-display text-lg font-bold leading-snug text-[#14171C] group-hover:text-[#0B56CC] transition-colors"
                  >
                    {{ post.title }}
                  </h2>
                </RouterLink>
                <p class="mt-2 text-xs leading-relaxed text-[#4F5663]">{{ post.excerpt }}</p>
              </div>
              <div class="mt-5 flex items-center justify-between border-t border-[#E5E8EE] pt-4 text-xs">
                <span class="text-[#8C93A0]">{{ post.readTime }}</span>
                <RouterLink
                  :to="`/news/${post.slug}`"
                  class="inline-flex items-center gap-1 font-semibold text-[#14171C] group-hover:text-[#0B56CC]"
                >
                  <span>Baca</span>
                  <ArrowRight :size="13" :stroke-width="2" />
                </RouterLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
