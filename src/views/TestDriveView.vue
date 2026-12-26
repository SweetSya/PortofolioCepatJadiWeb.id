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
    title: 'Pilih Model & Lokasi Test Drive',
    desc: 'Tentukan unit BMW favorit Anda serta pilih sesi Showroom Test Drive atau Home / Office Test Drive area Jakarta.',
  },
  {
    number: '02',
    title: 'Konfirmasi Cepat via Business Consultant',
    desc: 'Tim kami segera memverifikasi jadwal dan ketersediaan unit test car yang terawat dengan standar resmi BMW.',
  },
  {
    number: '03',
    title: 'Rasakan Sheer Driving Pleasure',
    desc: 'Uji performa, kenyamanan kabin, serta dapatkan simulasi pembiayaan dan penawaran eksklusif di tempat.',
  },
]
</script>

<template>
  <div>
    <PageHero
      title-primary="Jadwalkan"
      title-muted="Test Drive BMW."
      description="Rasakan langsung akselerasi, keheningan BMW i Electric, maupun karakter dinamis BMW 3 Series & BMW X di showroom kami atau langsung dari rumah dan kantor Anda."
      :breadcrumbs="[{ label: 'Test Drive' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="space-y-8 lg:col-span-5">
            <div class="space-y-6">
              <div
                v-for="step in steps"
                :key="step.number"
                class="flex items-start gap-4 border-b border-[#E5E7EB] pb-5 last:border-b-0 last:pb-0"
              >
                <span class="font-display text-2xl font-bold text-[#1C69D4] tabular-nums">
                  {{ step.number }}
                </span>
                <div>
                  <h2 class="font-display text-base font-bold text-[#111317]">{{ step.title }}</h2>
                  <p class="mt-1 text-xs leading-relaxed text-[#4B5563]">{{ step.desc }}</p>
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
