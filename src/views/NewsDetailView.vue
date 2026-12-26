<script setup>
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, Share2, Check, ArrowUpRight } from 'lucide-vue-next'
import { newsArticles, getNewsBySlug } from '@/data/news'
import { formatDateIndo } from '@/utils/format'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'

const route = useRoute()
const article = computed(() => getNewsBySlug(route.params.slug))
const related = computed(() =>
  newsArticles.filter((a) => a.slug !== article.value?.slug).slice(0, 2)
)

const copied = ref(false)

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <template v-if="article">
    <PageHero
      :title="article.title"
      :description="`${article.category} · ${formatDateIndo(article.publishedAt)} · ${article.readTime}`"
      :breadcrumbs="[{ label: 'Newsroom', to: '/newsroom' }, { label: article.category }]"
    />

    <article class="pb-20 pt-2">
      <div class="container-showroom">
        <div class="mx-auto max-w-3xl">
          <div class="aspect-[16/9] overflow-hidden rounded-[24px] bg-[#F5F6F8]">
            <img
              :src="article.coverImage"
              :alt="article.title"
              class="h-full w-full object-cover"
            />
          </div>

          <div class="mt-8 space-y-5 text-base leading-relaxed text-[#343A46]">
            <p v-for="(paragraph, idx) in article.content" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <div
            class="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#E6E8EC] py-5"
          >
            <RouterLink
              to="/newsroom"
              class="inline-flex items-center gap-2 text-xs font-semibold text-[#0D0E10] hover:underline"
            >
              <ArrowLeft :size="15" :stroke-width="1.75" />
              <span>Kembali ke Newsroom</span>
            </RouterLink>

            <button type="button" class="btn-pill-light !py-2 !px-4 text-xs" @click="copyLink">
              <Check v-if="copied" :size="14" :stroke-width="2" />
              <Share2 v-else :size="14" :stroke-width="1.75" />
              <span>{{ copied ? 'Tautan Disalin' : 'Salin Tautan' }}</span>
            </button>
          </div>

          <div class="mt-10 rounded-[24px] bg-[#F5F6F8] p-7 sm:p-8">
            <h2 class="type-title text-[#0D0E10]">Tertarik mengenal lini JAECOO lebih dekat?</h2>
            <p class="mt-2 text-sm text-[#525866]">
              Hubungi tim Sales Executive Surabaya kami untuk info harga OTR terbaru, promo bulan
              ini, dan jadwal test drive.
            </p>
            <div class="mt-5 flex flex-wrap gap-3">
              <a
                :href="buildGeneralInquiryUrl(article.title)"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-pill-dark text-xs"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </a>
              <RouterLink to="/test-drive" class="btn-pill-light text-xs">
                Book Test Drive
              </RouterLink>
            </div>
          </div>

          <div v-if="related.length" class="mt-14">
            <h3 class="type-title text-[#0D0E10]">Artikel Lainnya</h3>
            <div class="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <RouterLink
                v-for="item in related"
                :key="item.id"
                :to="`/newsroom/${item.slug}`"
                class="group rounded-[20px] bg-[#F5F6F8] p-5 card-lift"
              >
                <p class="text-xs font-semibold text-[#667085]">{{ item.category }}</p>
                <h4 class="mt-1.5 font-display text-base font-semibold text-[#0D0E10] group-hover:underline">
                  {{ item.title }}
                </h4>
                <p class="mt-2 text-xs text-[#525866]">{{ formatDateIndo(item.publishedAt) }}</p>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  </template>

  <div v-else class="container-showroom pt-40 pb-28 text-center">
    <h1 class="type-headline text-[#0D0E10]">Artikel tidak ditemukan</h1>
    <RouterLink to="/newsroom" class="btn-pill-dark mt-6">Kembali ke Newsroom</RouterLink>
  </div>
</template>
