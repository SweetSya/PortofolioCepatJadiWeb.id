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
    title: 'Paket DP Ringan Mulai 15%',
    desc: 'Didukung Suzuki Finance Indonesia (SUFI) & leasing terkemuka dengan pilihan tenor fleksibel hingga 5 tahun.',
  },
  {
    icon: FileCheck2,
    title: 'Data Dijemput & Proses Dibantu',
    desc: 'Sales Consultant Suzuki Ketapang siap membantu pengajuan perorangan, UMKM, maupun fleet perusahaan/koperasi.',
  },
  {
    icon: ShieldCheck,
    title: 'Bisa Tukar Tambah (Trade-In)',
    desc: 'Nilai jual kendaraan lama Anda dapat langsung dijadikan uang muka untuk membawa pulang Suzuki baru.',
  },
]
</script>

<template>
  <div>
    <PageHero
      title-primary="Simulasi Kredit"
      title-muted="Suzuki Ketapang."
      description="Hitung estimasi uang muka (DP ringan mulai 15%) dan angsuran bulanan untuk seluruh 10 lini mobil Suzuki di Ketapang."
      :breadcrumbs="[{ label: 'Simulasi Kredit' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="rounded-[24px] border border-[#D8DDE6] bg-white p-6 sm:p-9">
          <CreditSimulator :initial-model-slug="initialModelSlug" />
        </div>

        <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div
            v-for="item in financingHighlights"
            :key="item.title"
            class="rounded-[20px] border border-[#D8DDE6] bg-white p-6"
          >
            <div
              class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#ECF3FF] text-[#0B56CC]"
            >
              <component :is="item.icon" :size="18" :stroke-width="1.85" />
            </div>
            <h2 class="mt-4 font-display text-base font-bold text-[#14171C]">{{ item.title }}</h2>
            <p class="mt-2 text-xs leading-relaxed text-[#4F5663]">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
