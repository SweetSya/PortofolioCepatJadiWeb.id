<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ShieldCheck, Percent, FileCheck2 } from 'lucide-vue-next'
import PageHero from '@/components/common/PageHero.vue'
import CreditSimulator from '@/components/forms/CreditSimulator.vue'

const route = useRoute()
const initialModelSlug = computed(() => String(route.query.model || ''))

const financingHighlights = [
  {
    icon: Percent,
    title: 'Bunga Kompetitif BMW Financial Services',
    desc: 'Pilihan tenor fleksibel 1 hingga 5 tahun dengan program bunga spesial & skema balloon payment.',
  },
  {
    icon: FileCheck2,
    title: 'Proses Persetujuan Cepat & Dibantu Penuh',
    desc: 'BMW Business Consultant membantu pengumpulan berkas perorangan maupun perusahaan (COP/Fleet).',
  },
  {
    icon: ShieldCheck,
    title: 'Opsi Trade-In Langsung Sebagai DP',
    desc: 'Kendaraan lama Anda dapat kami appraisal secara transparan untuk mengurangi uang muka BMW baru.',
  },
]
</script>

<template>
  <div>
    <PageHero
      title-primary="Simulasi Kredit"
      title-muted="BMW Jakarta."
      description="Hitung estimasi uang muka (DP) dan cicilan bulanan untuk seluruh lini model BMW berdasarkan harga OTR Jakarta terbaru."
      :breadcrumbs="[{ label: 'Simulasi Kredit' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="rounded-[22px] border border-[#E5E7EB] bg-white p-6 shadow-[0_14px_34px_rgba(17,19,23,0.05)] sm:p-9">
          <CreditSimulator :initial-model-slug="initialModelSlug" />
        </div>

        <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div
            v-for="item in financingHighlights"
            :key="item.title"
            class="rounded-[18px] border border-[#E5E7EB] bg-[#F6F7F9] p-6"
          >
            <div
              class="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-[#1C69D4] border border-[#E5E7EB]"
            >
              <component :is="item.icon" :size="18" :stroke-width="1.85" />
            </div>
            <h2 class="mt-4 font-display text-base font-bold text-[#111317]">{{ item.title }}</h2>
            <p class="mt-2 text-xs leading-relaxed text-[#4B5563]">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
