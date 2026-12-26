<script setup>
import { reactive, ref, watch } from 'vue'
import { CheckCircle2, ArrowUpRight, AlertCircle, Building2, Home } from 'lucide-vue-next'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'
import { buildTestDriveMessage } from '@/utils/whatsapp'

const props = defineProps({
  initialModelSlug: {
    type: String,
    default: '',
  },
})

const form = reactive({
  mode: 'Showroom Test Drive (Delta Pawan)',
  modelSlug: props.initialModelSlug || models[0].slug,
  name: '',
  phone: '',
  email: '',
  address: siteConfig.serviceAreas[0],
  date: '',
  time: '10:00',
})

const errorMessage = ref('')
const submittedUrl = ref('')

watch(
  () => props.initialModelSlug,
  (slug) => {
    if (slug && models.some((m) => m.slug === slug)) form.modelSlug = slug
  }
)

const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']

function handleSubmit() {
  errorMessage.value = ''
  if (!form.name.trim() || !form.phone.trim() || !form.date) {
    errorMessage.value = 'Mohon lengkapi nama lengkap, nomor WhatsApp, dan tanggal test drive.'
    return
  }

  const chosenModel = models.find((m) => m.slug === form.modelSlug)
  const url = buildTestDriveMessage({
    name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    model: chosenModel ? chosenModel.name : form.modelSlug,
    mode: form.mode,
    address:
      form.mode === 'Home / Kantor Test Drive (Ketapang)'
        ? form.address.trim()
        : siteConfig.showroom.name,
    date: form.date,
    time: form.time,
  })

  submittedUrl.value = url
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="rounded-[22px] border border-[#D8DDE6] bg-white p-6 sm:p-8">
    <div v-if="submittedUrl" class="py-6 text-center">
      <div
        class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#ECF3FF] text-[#0B56CC]"
      >
        <CheckCircle2 :size="24" :stroke-width="1.75" />
      </div>
      <h3 class="type-title mt-4 text-[#14171C]">Jadwal Test Drive Siap Dikonfirmasi</h3>
      <p class="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#4F5663]">
        Detail booking Anda sudah disiapkan otomatis untuk Suzuki Sales Consultant Ketapang. Jika
        WhatsApp belum terbuka, klik tombol di bawah.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <a :href="submittedUrl" target="_blank" rel="noopener noreferrer" class="btn-suzuki-blue">
          <span>Buka WhatsApp</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </a>
        <button type="button" class="btn-suzuki-outline" @click="submittedUrl = ''">
          Atur Jadwal Lain
        </button>
      </div>
    </div>

    <form v-else class="space-y-4" @submit.prevent="handleSubmit" novalidate>
      <div
        v-if="errorMessage"
        role="alert"
        class="flex items-start gap-2.5 rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
      >
        <AlertCircle :size="15" :stroke-width="1.75" class="mt-0.5 shrink-0" />
        <span>{{ errorMessage }}</span>
      </div>

      <div>
        <span class="mb-2 block text-xs font-semibold text-[#4F5663]">Pilih Lokasi Test Drive</span>
        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            class="flex items-center gap-2.5 rounded-[12px] border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer"
            :class="
              form.mode === 'Showroom Test Drive (Delta Pawan)'
                ? 'border-[#0B56CC] bg-[#ECF3FF] text-[#0B56CC]'
                : 'border-[#D8DDE6] bg-[#F2F4F7] text-[#4F5663] hover:text-[#14171C]'
            "
            @click="form.mode = 'Showroom Test Drive (Delta Pawan)'"
          >
            <Building2 :size="16" :stroke-width="1.75" />
            <span>Showroom Delta Pawan</span>
          </button>

          <button
            type="button"
            class="flex items-center gap-2.5 rounded-[12px] border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer"
            :class="
              form.mode === 'Home / Kantor Test Drive (Ketapang)'
                ? 'border-[#0B56CC] bg-[#ECF3FF] text-[#0B56CC]'
                : 'border-[#D8DDE6] bg-[#F2F4F7] text-[#4F5663] hover:text-[#14171C]'
            "
            @click="form.mode = 'Home / Kantor Test Drive (Ketapang)'"
          >
            <Home :size="16" :stroke-width="1.75" />
            <span>Home / Kantor (Ketapang)</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="sz-td-name" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Nama Lengkap
          </label>
          <input
            id="sz-td-name"
            v-model="form.name"
            type="text"
            required
            placeholder="cth. Hendra Wijaya"
            class="field-input"
          />
        </div>
        <div>
          <label for="sz-td-phone" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Nomor WhatsApp
          </label>
          <input
            id="sz-td-phone"
            v-model="form.phone"
            type="tel"
            required
            placeholder="0800-0000-0000"
            class="field-input"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="sz-td-model" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Model Suzuki Pilihan
          </label>
          <select id="sz-td-model" v-model="form.modelSlug" class="field-input cursor-pointer">
            <option v-for="m in models" :key="m.slug" :value="m.slug">{{ m.name }}</option>
          </select>
        </div>

        <div v-if="form.mode === 'Home / Kantor Test Drive (Ketapang)'">
          <label for="sz-td-area" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Area / Kecamatan Ketapang
          </label>
          <select id="sz-td-area" v-model="form.address" class="field-input cursor-pointer">
            <option v-for="area in siteConfig.serviceAreas" :key="area" :value="area">
              {{ area }}
            </option>
          </select>
        </div>

        <div v-else>
          <label for="sz-td-email" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Email (Opsional)
          </label>
          <input
            id="sz-td-email"
            v-model="form.email"
            type="email"
            placeholder="nama@email.com"
            class="field-input"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="sz-td-date" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Tanggal Test Drive
          </label>
          <input
            id="sz-td-date"
            v-model="form.date"
            type="date"
            required
            class="field-input tabular-nums"
          />
        </div>
        <div>
          <label for="sz-td-time" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
            Waktu (WIB)
          </label>
          <select id="sz-td-time" v-model="form.time" class="field-input cursor-pointer tabular-nums">
            <option v-for="slot in timeSlots" :key="slot" :value="slot">{{ slot }} WIB</option>
          </select>
        </div>
      </div>

      <div class="pt-2">
        <button type="submit" class="btn-suzuki-blue w-full">
          <span>Konfirmasi Jadwal Test Drive</span>
          <ArrowUpRight :size="15" :stroke-width="1.85" />
        </button>
      </div>
    </form>
  </div>
</template>
