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
  mode: 'Showroom Test Drive',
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
    address: form.mode === 'Home / Office Test Drive' ? form.address.trim() : siteConfig.showroom.name,
    date: form.date,
    time: form.time,
  })

  submittedUrl.value = url
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_14px_34px_rgba(17,19,23,0.06)] sm:p-8">
    <div v-if="submittedUrl" class="py-6 text-center">
      <div
        class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] text-[#1C69D4]"
      >
        <CheckCircle2 :size="24" :stroke-width="1.75" />
      </div>
      <h3 class="type-title mt-4 text-[#111317]">Jadwal Test Drive Siap Dikonfirmasi</h3>
      <p class="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#4B5563]">
        Detail booking Anda telah diformat otomatis untuk BMW Business Consultant kami. Jika
        WhatsApp belum terbuka, klik tombol di bawah.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <a :href="submittedUrl" target="_blank" rel="noopener noreferrer" class="btn-bmw-blue">
          <span>Buka WhatsApp</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </a>
        <button type="button" class="btn-bmw-outline" @click="submittedUrl = ''">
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

      <!-- Mode Toggle: Showroom vs Home/Office Test Drive -->
      <div>
        <span class="mb-2 block text-xs font-semibold text-[#4B5563]">Pilih Lokasi Layanan</span>
        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            class="flex items-center gap-2.5 rounded-[10px] border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer"
            :class="
              form.mode === 'Showroom Test Drive'
                ? 'border-[#1C69D4] bg-[#EFF6FF] text-[#1C69D4]'
                : 'border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:text-[#111317]'
            "
            @click="form.mode = 'Showroom Test Drive'"
          >
            <Building2 :size="16" :stroke-width="1.75" />
            <span>Showroom Test Drive</span>
          </button>

          <button
            type="button"
            class="flex items-center gap-2.5 rounded-[10px] border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer"
            :class="
              form.mode === 'Home / Office Test Drive'
                ? 'border-[#1C69D4] bg-[#EFF6FF] text-[#1C69D4]'
                : 'border-[#E5E7EB] bg-[#F6F7F9] text-[#4B5563] hover:text-[#111317]'
            "
            @click="form.mode = 'Home / Office Test Drive'"
          >
            <Home :size="16" :stroke-width="1.75" />
            <span>Home / Office Test Drive</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="bmw-td-name" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Nama Lengkap
          </label>
          <input
            id="bmw-td-name"
            v-model="form.name"
            type="text"
            required
            placeholder="cth. Andi Pratama"
            class="field-input"
          />
        </div>
        <div>
          <label for="bmw-td-phone" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Nomor WhatsApp
          </label>
          <input
            id="bmw-td-phone"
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
          <label for="bmw-td-model" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Model BMW Pilihan
          </label>
          <select id="bmw-td-model" v-model="form.modelSlug" class="field-input cursor-pointer">
            <option v-for="m in models" :key="m.slug" :value="m.slug">{{ m.name }}</option>
          </select>
        </div>

        <div v-if="form.mode === 'Home / Office Test Drive'">
          <label for="bmw-td-area" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Area / Alamat Pengantaran
          </label>
          <input
            id="bmw-td-area"
            v-model="form.address"
            type="text"
            placeholder="cth. Pondok Indah / SCBD Jakarta Selatan"
            class="field-input"
          />
        </div>

        <div v-else>
          <label for="bmw-td-email" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Email (Opsional)
          </label>
          <input
            id="bmw-td-email"
            v-model="form.email"
            type="email"
            placeholder="nama@email.com"
            class="field-input"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="bmw-td-date" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Tanggal Test Drive
          </label>
          <input
            id="bmw-td-date"
            v-model="form.date"
            type="date"
            required
            class="field-input tabular-nums"
          />
        </div>
        <div>
          <label for="bmw-td-time" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
            Waktu (WIB)
          </label>
          <select id="bmw-td-time" v-model="form.time" class="field-input cursor-pointer tabular-nums">
            <option v-for="slot in timeSlots" :key="slot" :value="slot">{{ slot }} WIB</option>
          </select>
        </div>
      </div>

      <div class="pt-2">
        <button type="submit" class="btn-bmw-blue w-full">
          <span>Konfirmasi Jadwal Test Drive</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </button>
      </div>
    </form>
  </div>
</template>
