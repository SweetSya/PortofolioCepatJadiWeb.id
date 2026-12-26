<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUpRight, Search } from 'lucide-vue-next'
import { newsArticles } from '@/data/news'
import { formatDateIndo } from '@/utils/format'
import PageHero from '@/components/common/PageHero.vue'

const query = ref('')
const activeCategory = ref('Semua')

const categories = ['Semua', ...new Set(newsArticles.map((a) => a.category))]

const filteredArticles = computed(() => {
  return newsArticles.filter((article) => {
    const matchesCat =
      activeCategory.value === 'Semua' || article.category === activeCategory.value
    const q = query.value.trim().toLowerCase()
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })
})
</script>

<template>
  <PageHero
    title="Newsroom"
    description="Informasi terkini seputar lini produk JAECOO, panduan teknologi Super Hybrid & EV, serta promo dealer wilayah Surabaya dan Jawa Timur."
    :breadcrumbs="[{ label: 'Newsroom' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeCategory === cat
                ? 'bg-[#0D0E10] text-white'
                : 'bg-[#F5F6F8] text-[#525866] hover:text-[#0D0E10]'
            "
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="relative w-full sm:w-72">
          <Search
            :size="16"
            :stroke-width="1.75"
            class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#667085]"
          />
          <input
            v-model="query"
            type="search"
            placeholder="Cari artikel..."
            class="field-input !pl-10"
          />
        </div>
      </div>

      <div
        v-if="filteredArticles.length"
        class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        <article
          v-for="post in filteredArticles"
          :key="post.id"
          class="group flex flex-col overflow-hidden rounded-[20px] bg-[#F5F6F8] card-lift"
        >
          <RouterLink
            :to="`/newsroom/${post.slug}`"
            class="block aspect-[16/10] overflow-hidden bg-[#E6E8EC]"
          >
            <img
              :src="post.coverImage"
              :alt="post.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </RouterLink>
          <div class="flex flex-1 flex-col justify-between p-6">
            <div>
              <div class="flex items-center gap-2 text-xs text-[#667085]">
                <span class="font-semibold text-[#0D0E10]">{{ post.category }}</span>
                <span>·</span>
                <time :datetime="post.publishedAt">{{ formatDateIndo(post.publishedAt) }}</time>
              </div>
              <RouterLink :to="`/newsroom/${post.slug}`">
                <h2 class="mt-2.5 font-display text-lg font-semibold leading-snug text-[#0D0E10] group-hover:underline">
                  {{ post.title }}
                </h2>
              </RouterLink>
              <p class="mt-2.5 text-sm leading-relaxed text-[#525866]">{{ post.excerpt }}</p>
            </div>
            <RouterLink
              :to="`/newsroom/${post.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D0E10] hover:underline"
            >
              <span>Baca Artikel</span>
              <ArrowUpRight :size="14" :stroke-width="1.75" />
            </RouterLink>
          </div>
        </article>
      </div>

      <div v-else class="mt-10 rounded-[24px] bg-[#F5F6F8] p-12 text-center">
        <p class="type-title text-[#0D0E10]">Artikel tidak ditemukan</p>
        <p class="mt-2 text-sm text-[#525866]">Coba gunakan kata kunci lain.</p>
      </div>
    </div>
  </section>
</template>
