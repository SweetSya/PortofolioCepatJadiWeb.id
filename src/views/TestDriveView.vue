<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/common/PageHero.vue'
import TestDriveForm from '@/components/forms/TestDriveForm.vue'

const route = useRoute()
const initialModelSlug = computed(() => String(route.query.model || ''))
const initialDealerId = computed(() => String(route.query.dealer || ''))

const steps = [
  {
    number: '01',
    title: 'PILIH UNIT & CABANG',
    desc: 'Tentukan model BYD (BEV atau DM-i) serta cabang BYD Jakarta terdekat dari lokasi Anda.',
  },
  {
    number: '02',
    title: 'KONFIRMASI JADWAL',
    desc: 'Tim Sales Consultant kami segera menghubungi Anda untuk memastikan kesiapan unit.',
  },
  {
    number: '03',
    title: 'EXPERIENCE ELECTRIC DRIVING',
    desc: 'Uji langsung akselerasi instan, ketenangan kabin, dan sistem keselamatan DiPilot ADAS.',
  },
]
</script>

<template>
  <PageHero
    title="Book A Test Drive"
    description="Silakan isi data diri Anda pada formulir di bawah ini untuk mengatur jadwal Test Drive di cabang BYD Jakarta pilihan Anda."
    :breadcrumbs="[{ label: 'Test Drive' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div class="space-y-4 lg:col-span-5">
        <article v-for="step in steps" :key="step.number" class="card-matte p-6">
          <span class="font-display text-xs font-semibold text-[#D91E2A] tabular-nums">
            {{ step.number }}
          </span>
          <h2 class="mt-2 font-display text-base font-semibold uppercase tracking-[0.04em] text-[#111317]">
            {{ step.title }}
          </h2>
          <p class="mt-1.5 text-sm leading-relaxed text-[#4B5563]">{{ step.desc }}</p>
        </article>
      </div>

      <div class="lg:col-span-7">
        <TestDriveForm
          :initial-model-slug="initialModelSlug"
          :initial-dealer-id="initialDealerId"
        />
      </div>
    </div>
  </section>
</template>
