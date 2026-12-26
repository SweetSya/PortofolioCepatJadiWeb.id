<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/common/PageHero.vue'
import TestDriveForm from '@/components/forms/TestDriveForm.vue'
import ConsultantCard from '@/components/content/ConsultantCard.vue'

const route = useRoute()
const initialModelSlug = computed(() => String(route.query.model || ''))

const steps = [
  {
    number: '01',
    title: 'Pilih Unit & Lokasi Test Drive',
    desc: 'Pilih model Suzuki favorit Anda dan tentukan sesi di Showroom Delta Pawan atau antar unit ke rumah/kantor Anda di Ketapang.',
  },
  {
    number: '02',
    title: 'Konfirmasi Cepat via Sales Consultant',
    desc: 'Tim Suzuki Ketapang segera mengonfirmasi jadwal dan ketersediaan unit test car pilihan Anda.',
  },
  {
    number: '03',
    title: 'Coba Langsung & Dapatkan Penawaran Terbaik',
    desc: 'Rasakan kenyamanan suspensi, efisiensi SHVS Hybrid, serta dapatkan hitungan kredit DP ringan di tempat.',
  },
]
</script>

<template>
  <div>
    <PageHero
      title-primary="Jadwalkan"
      title-muted="Test Drive Suzuki."
      description="Uji langsung performa Suzuki XL7 Hybrid, Fronx, All New Ertiga, Grand Vitara, maupun Jimny di Showroom Delta Pawan atau lokasi pilihan Anda di Ketapang."
      :breadcrumbs="[{ label: 'Test Drive' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="space-y-8 lg:col-span-5">
            <div class="rounded-[22px] border border-[#D8DDE6] bg-white p-6 space-y-5">
              <div
                v-for="step in steps"
                :key="step.number"
                class="flex items-start gap-4 border-b border-[#E5E8EE] pb-5 last:border-b-0 last:pb-0"
              >
                <span class="font-display text-2xl font-bold text-[#0B56CC] tabular-nums">
                  {{ step.number }}
                </span>
                <div>
                  <h2 class="font-display text-base font-bold text-[#14171C]">{{ step.title }}</h2>
                  <p class="mt-1 text-xs leading-relaxed text-[#4F5663]">{{ step.desc }}</p>
                </div>
              </div>
            </div>

            <ConsultantCard />
          </div>

          <div class="lg:col-span-7">
            <TestDriveForm :initial-model-slug="initialModelSlug" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
