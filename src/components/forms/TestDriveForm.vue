<script setup>
import { reactive, ref, watch } from 'vue'
import { CheckCircle2, ArrowUpRight, AlertCircle } from 'lucide-vue-next'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'
import { buildTestDriveMessage } from '@/utils/whatsapp'

const props = defineProps({
  initialModelSlug: {
    type: String,
    default: '',
  },
  compact: {
    type: Boolean,
    default: false,
  },
})

const form = reactive({
  name: '',
  phone: '',
  email: '',
  location: siteConfig.locations[0],
  modelSlug: props.initialModelSlug || models[0].slug,
  date: '',
  time: '10:00',
  notes: '',
})

const errorMessage = ref('')
const submittedUrl = ref('')

watch(
  () => props.initialModelSlug,
  (slug) => {
    if (slug && models.some((m) => m.slug === slug)) {
      form.modelSlug = slug
    }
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
  const waUrl = buildTestDriveMessage({
    name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    model: chosenModel ? chosenModel.shortName : form.modelSlug,
    location: form.location,
    date: form.date,
    time: form.time,
    notes: form.notes.trim(),
  })

  submittedUrl.value = waUrl
  window.open(waUrl, '_blank', 'noopener,noreferrer')
}

function resetForm() {
  submittedUrl.value = ''
  form.name = ''
  form.phone = ''
  form.email = ''
  form.date = ''
  form.notes = ''
}
</script>

<template>
  <div
    class="rounded-[24px] bg-white"
    :class="compact ? 'p-6 sm:p-7 shadow-floating' : 'p-6 sm:p-8 border border-[#E6E8EC]'"
  >
    <div v-if="submittedUrl" class="py-6 text-center">
      <div
        class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F6F8] text-[#1F6F5B]"
      >
        <CheckCircle2 :size="24" :stroke-width="1.75" />
      </div>
      <h3 class="type-title mt-4 text-[#0D0E10]">Jadwal Test Drive Siap Dikonfirmasi</h3>
      <p class="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#525866]">
        Pesan booking Anda telah diformat otomatis untuk tim Sales Executive JAECOO Surabaya. Jika
        jendela WhatsApp belum terbuka, klik tombol di bawah.
      </p>
      <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          :href="submittedUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-pill-dark text-xs"
        >
          <span>Buka WhatsApp Sekarang</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </a>
        <button type="button" class="btn-pill-light text-xs" @click="resetForm">
          Isi Jadwal Lain
        </button>
      </div>
    </div>

    <form v-else class="space-y-4" @submit.prevent="handleSubmit" novalidate>
      <div
        v-if="errorMessage"
        role="alert"
        class="flex items-start gap-2.5 rounded-[12px] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
      >
        <AlertCircle :size="16" :stroke-width="1.75" class="mt-0.5 shrink-0" />
        <span>{{ errorMessage }}</span>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="td-name" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Nama Lengkap
          </label>
          <input
            id="td-name"
            v-model="form.name"
            type="text"
            required
            placeholder="cth. Budi Santoso"
            class="field-input"
          />
        </div>
        <div>
          <label for="td-phone" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Nomor WhatsApp / HP
          </label>
          <input
            id="td-phone"
            v-model="form.phone"
            type="tel"
            required
            placeholder="cth. 0812 3456 7890"
            class="field-input"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="td-model" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Pilih Model JAECOO
          </label>
          <select id="td-model" v-model="form.modelSlug" class="field-input cursor-pointer">
            <option v-for="m in models" :key="m.slug" :value="m.slug">
              {{ m.shortName }}
            </option>
          </select>
        </div>
        <div>
          <label for="td-location" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Lokasi / Cabang Test Drive
          </label>
          <select id="td-location" v-model="form.location" class="field-input cursor-pointer">
            <option v-for="loc in siteConfig.locations" :key="loc" :value="loc">
              {{ loc }}
            </option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label for="td-date" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Tanggal
          </label>
          <input
            id="td-date"
            v-model="form.date"
            type="date"
            required
            class="field-input tabular-nums"
          />
        </div>
        <div>
          <label for="td-time" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Jam (WIB)
          </label>
          <select id="td-time" v-model="form.time" class="field-input cursor-pointer tabular-nums">
            <option v-for="slot in timeSlots" :key="slot" :value="slot">
              {{ slot }} WIB
            </option>
          </select>
        </div>
        <div>
          <label for="td-email" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
            Email (Opsional)
          </label>
          <input
            id="td-email"
            v-model="form.email"
            type="email"
            placeholder="nama@email.com"
            class="field-input"
          />
        </div>
      </div>

      <div v-if="!compact">
        <label for="td-notes" class="mb-1.5 block text-[13px] font-semibold text-[#0D0E10]">
          Catatan Tambahan (Opsional)
        </label>
        <textarea
          id="td-notes"
          v-model="form.notes"
          rows="3"
          placeholder="Misal: ingin Home Test Drive di alamat rumah atau sekaligus simulasi trade-in"
          class="field-textarea"
        />
      </div>

      <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-xs text-[#667085]">
          Jadwal fleksibel di showroom atau langsung ke lokasi Anda.
        </p>
        <button type="submit" class="btn-pill-dark shrink-0">
          <span>Daftar Test Drive</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </button>
      </div>
    </form>
  </div>
</template>
