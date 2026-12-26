<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Wrench, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-vue-next'
import { models } from '@/data/models'
import { dealers } from '@/data/dealers'
import { buildServiceBookingMessage } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'

const form = reactive({
  name: '',
  phone: '',
  model: models[0].name,
  plate: '',
  dealer: dealers[0].name,
  date: '',
  serviceType: 'Servis Berkala EV / DM',
})

const serviceTypes = [
  'Servis Berkala EV / DM',
  'Pemeriksaan Blade Battery & Software Update',
  'Pengecekan AC & Kaki-kaki',
  'Perbaikan Umum / Klaim Garansi',
]

const error = ref('')
const sentUrl = ref('')

function handleSubmit() {
  error.value = ''
  if (!form.name.trim() || !form.phone.trim() || !form.plate.trim() || !form.date) {
    error.value = 'Mohon lengkapi nama, nomor WhatsApp, nomor polisi, dan tanggal servis.'
    return
  }

  const url = buildServiceBookingMessage({
    name: form.name.trim(),
    phone: form.phone.trim(),
    model: form.model,
    plate: form.plate.trim().toUpperCase(),
    dealer: form.dealer,
    date: form.date,
    serviceType: form.serviceType,
  })
  sentUrl.value = url
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <PageHero
    title="Booking Service 3S"
    description="Jadwalkan perawatan berkala kendaraan listrik BYD Anda di jaringan bengkel resmi BYD Jakarta & Jabodetabek."
    :breadcrumbs="[{ label: 'Booking Service' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div class="space-y-5 lg:col-span-5">
        <div class="card-matte p-7">
          <div
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FECACA] bg-[#FEF2F2] text-[#D91E2A]"
          >
            <Wrench :size="18" :stroke-width="1.75" />
          </div>
          <h2 class="type-title mt-5 text-[#111317]">Layanan Servis Resmi 3S</h2>
          <p class="mt-2 text-sm leading-relaxed text-[#4B5563]">
            Teknisi tersertifikasi BYD siap menangani servis berkala EV, diagnostik Blade Battery,
            pembaruan perangkat lunak, hingga ketersediaan suku cadang asli.
          </p>
          <RouterLink to="/jaringan-dealer" class="btn-secondary-matte mt-6">
            <span>Lihat Lokasi Bengkel 3S</span>
            <ArrowUpRight :size="14" :stroke-width="1.75" />
          </RouterLink>
        </div>

        <div class="aspect-[16/10] overflow-hidden rounded-[18px] border border-[#E5E7EB] bg-[#111317]">
          <img
            src="/images/facilities/byd-service.jpg"
            alt="Fasilitas Service Centre BYD Jakarta"
            class="h-full w-full object-cover"
          />
        </div>
      </div>

      <div class="card-white p-6 shadow-[0_12px_30px_rgba(17,19,23,0.05)] sm:p-8 lg:col-span-7">
        <div v-if="sentUrl" class="py-6 text-center">
          <CheckCircle2 :size="28" :stroke-width="1.75" class="mx-auto text-[#D91E2A]" />
          <h3 class="type-title mt-4 uppercase text-[#111317]">Booking Servis Siap Dikirim</h3>
          <p class="mt-2 text-sm text-[#4B5563]">
            Konfirmasikan jadwal servis Anda bersama Service Advisor BYD Jakarta via WhatsApp.
          </p>
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <a :href="sentUrl" target="_blank" rel="noopener noreferrer" class="btn-primary-red">
              Buka WhatsApp
            </a>
            <button type="button" class="btn-secondary-matte" @click="sentUrl = ''">
              Booking Lainnya
            </button>
          </div>
        </div>

        <form v-else class="space-y-4" @submit.prevent="handleSubmit" novalidate>
          <div
            v-if="error"
            role="alert"
            class="flex items-start gap-2 rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
          >
            <AlertCircle :size="15" :stroke-width="1.75" class="mt-0.5 shrink-0" />
            <span>{{ error }}</span>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label for="bs-name" class="type-label mb-1.5 block text-[#4B5563]">Nama Pemilik</label>
              <input id="bs-name" v-model="form.name" type="text" required placeholder="Nama lengkap" class="field-input" />
            </div>
            <div>
              <label for="bs-phone" class="type-label mb-1.5 block text-[#4B5563]">Nomor WhatsApp</label>
              <input id="bs-phone" v-model="form.phone" type="tel" required placeholder="0800-0000-0000" class="field-input" />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label for="bs-model" class="type-label mb-1.5 block text-[#4B5563]">Model BYD</label>
              <select id="bs-model" v-model="form.model" class="field-input cursor-pointer">
                <option v-for="m in models" :key="m.id" :value="m.name">{{ m.name }}</option>
              </select>
            </div>
            <div>
              <label for="bs-plate" class="type-label mb-1.5 block text-[#4B5563]">Nomor Polisi</label>
              <input id="bs-plate" v-model="form.plate" type="text" required placeholder="cth. B 1234 EV" class="field-input uppercase" />
            </div>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label for="bs-dealer" class="type-label mb-1.5 block text-[#4B5563]">Cabang Bengkel</label>
              <select id="bs-dealer" v-model="form.dealer" class="field-input cursor-pointer">
                <option v-for="d in dealers" :key="d.id" :value="d.name">{{ d.name }}</option>
              </select>
            </div>
            <div>
              <label for="bs-date" class="type-label mb-1.5 block text-[#4B5563]">Tanggal Servis</label>
              <input id="bs-date" v-model="form.date" type="date" required class="field-input tabular-nums" />
            </div>
          </div>

          <div>
            <label for="bs-type" class="type-label mb-1.5 block text-[#4B5563]">Jenis Layanan</label>
            <select id="bs-type" v-model="form.serviceType" class="field-input cursor-pointer">
              <option v-for="st in serviceTypes" :key="st" :value="st">{{ st }}</option>
            </select>
          </div>

          <div class="pt-2">
            <button type="submit" class="btn-primary-red w-full">
              <span>Booking Service via WhatsApp</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" />
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
