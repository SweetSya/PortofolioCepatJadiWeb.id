<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ChevronRight, ArrowLeft } from 'lucide-vue-next'
import { getNewsBySlug, newsArticles } from '@/data/news'
import { formatDateIndo } from '@/utils/format'
import ConsultantCard from '@/components/content/ConsultantCard.vue'

const route = useRoute()
const article = computed(() => getNewsBySlug(route.params.slug))
const relatedArticles = computed(() =>
  newsArticles.filter((a) => a.slug !== route.params.slug).slice(0, 2)
)
</script>

<template>
  <div v-if="article" class="bg-white pt-[136px] pb-20 lg:pt-[148px]">
    <div class="container-bmw">
      <nav
        aria-label="Breadcrumb"
        class="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B7280]"
      >
        <RouterLink to="/" class="hover:text-[#1C69D4]">Home</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
        <RouterLink to="/news" class="hover:text-[#1C69D4]">Berita</RouterLink>
        <ChevronRight :size="14" :stroke-width="1.75" class="text-[#9CA3AF]" />
        <span class="font-semibold text-[#111317]">{{ article.category }}</span>
      </nav>

      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <article class="lg:col-span-8">
          <div class="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
            <span class="rounded-full bg-[#EFF6FF] px-3 py-1 font-semibold text-[#1C69D4]">
              {{ article.category }}
            </span>
            <span class="tabular-nums">{{ formatDateIndo(article.publishedAt) }}</span>
            <span>·</span>
            <span>{{ article.readTime }}</span>
          </div>

          <h1 class="type-headline mt-3 text-[#111317]">{{ article.title }}</h1>

          <div class="mt-6 overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-[#F4F6F9] aspect-[16/9]">
            <img
              :src="article.coverImage"
              :alt="article.title"
              class="h-full w-full object-cover"
            />
          </div>

          <div class="mt-8 space-y-4 text-[0.95rem] leading-relaxed text-[#4B5563]">
            <p v-for="(para, idx) in article.content" :key="idx">{{ para }}</p>
          </div>

          <div v-if="relatedArticles.length" class="mt-12 border-t border-[#E5E7EB] pt-10">
            <h2 class="font-display text-xl font-bold text-[#111317]">Artikel Terkait</h2>
            <div class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <RouterLink
                v-for="rel in relatedArticles"
                :key="rel.slug"
                :to="`/news/${rel.slug}`"
                class="group rounded-[16px] border border-[#E5E7EB] bg-[#F6F7F9] p-5 transition-colors hover:border-[#1C69D4]/40 hover:bg-white"
              >
                <span class="text-[11px] font-semibold text-[#1C69D4]">{{ rel.category }}</span>
                <h3
                  class="mt-1.5 font-display text-sm font-bold leading-snug text-[#111317] group-hover:text-[#1C69D4]"
                >
                  {{ rel.title }}
                </h3>
              </RouterLink>
            </div>
          </div>
        </article>

        <aside class="lg:col-span-4">
          <div class="lg:sticky lg:top-28">
            <ConsultantCard />
          </div>
        </aside>
      </div>
    </div>
  </div>

  <div v-else class="bg-white pt-[160px] pb-24 text-center">
    <div class="container-bmw max-w-lg">
      <h1 class="type-headline text-[#111317]">Artikel tidak ditemukan</h1>
      <RouterLink to="/news" class="btn-bmw-blue mt-6">
        <ArrowLeft :size="15" :stroke-width="2" />
        <span>Kembali ke Berita</span>
      </RouterLink>
    </div>
  </div>
</template>
