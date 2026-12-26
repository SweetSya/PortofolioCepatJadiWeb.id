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
      title-muted="BMW Jakarta."
      description="Informasi terbaru seputar daftar harga OTR Jakarta, teknologi BMW i Electric, tips kepemilikan, serta layanan Home & Office Test Drive."
      :breadcrumbs="[{ label: 'Berita' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <div
          class="flex items-center gap-2 overflow-x-auto overflow-y-hidden border-b border-[#E5E7EB] pb-4 no-scrollbar"
        >
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="shrink-0 rounded-[10px] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeCategory === cat
                ? 'bg-[#1C69D4] text-white'
                : 'border border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:text-[#111317]'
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
            class="group flex flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white transition-all hover:border-[#1C69D4]/40 hover:shadow-[0_14px_34px_rgba(17,19,23,0.07)]"
          >
            <RouterLink
              :to="`/news/${post.slug}`"
              class="block aspect-[16/10] overflow-hidden bg-[#F4F6F9]"
            >
              <img
                :src="post.coverImage"
                :alt="post.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </RouterLink>
            <div class="flex flex-1 flex-col justify-between p-6">
              <div>
                <div class="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                  <span class="font-semibold text-[#1C69D4]">{{ post.category }}</span>
                  <span class="tabular-nums">{{ formatDateIndo(post.publishedAt) }}</span>
                </div>
                <RouterLink :to="`/news/${post.slug}`">
                  <h2
                    class="mt-2.5 font-display text-lg font-bold leading-snug text-[#111317] group-hover:text-[#1C69D4] transition-colors"
                  >
                    {{ post.title }}
                  </h2>
                </RouterLink>
                <p class="mt-2.5 text-xs leading-relaxed text-[#4B5563]">{{ post.excerpt }}</p>
              </div>
              <div class="mt-5 flex items-center justify-between border-t border-[#E5E7EB] pt-4 text-xs">
                <span class="text-[#6B7280]">{{ post.readTime }}</span>
                <RouterLink
                  :to="`/news/${post.slug}`"
                  class="inline-flex items-center gap-1 font-semibold text-[#111317] group-hover:text-[#1C69D4]"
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
