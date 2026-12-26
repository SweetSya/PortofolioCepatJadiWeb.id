<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/common/PageHero.vue'
import TestDriveForm from '@/components/forms/TestDriveForm.vue'

const route = useRoute()
const initialModelSlug = computed(() => String(route.query.model || ''))

const steps = [
  {
    number: '01',
    title: 'Pilih Unit & Jadwal',
    desc: 'Tentukan model JAECOO yang ingin Anda coba beserta tanggal dan jam yang nyaman.',
  },
  {
    number: '02',
    title: 'Konfirmasi Cepat',
    desc: 'Sales Executive kami segera mengonfirmasi kesiapan unit di showroom atau menuju alamat Anda.',
  },
  {
    number: '03',
    title: 'Rasakan Performanya',
    desc: 'Uji langsung kesenyapan kabin, akselerasi EV/SHS, serta kenyamanan suspensi JAECOO.',
  },
]
</script>

<template>
  <PageHero
    title="Book A Test Drive"
    description="Atur jadwal test drive resmi di Showroom Gubeng Surabaya atau pilih layanan Home Test Drive fleksibel untuk area Surabaya, Sidoarjo, dan sekitarnya."
    :breadcrumbs="[{ label: 'Test Drive' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div class="space-y-4 lg:col-span-5">
          <article
            v-for="step in steps"
            :key="step.number"
            class="rounded-[20px] bg-[#F5F6F8] p-6"
          >
            <span class="text-xs font-semibold text-[#667085] tabular-nums">{{ step.number }}</span>
            <h2 class="mt-2 font-display text-lg font-semibold text-[#0D0E10]">{{ step.title }}</h2>
            <p class="mt-1.5 text-sm leading-relaxed text-[#525866]">{{ step.desc }}</p>
          </article>
        </div>

        <div class="lg:col-span-7">
          <TestDriveForm :initial-model-slug="initialModelSlug" />
        </div>
      </div>
    </div>
  </section>
</template>
