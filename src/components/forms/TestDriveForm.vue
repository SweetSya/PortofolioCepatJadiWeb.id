<script setup>
import { reactive, ref, watch } from 'vue'
import { CheckCircle2, ArrowUpRight, AlertCircle } from 'lucide-vue-next'
import { models } from '@/data/models'
import { dealers } from '@/data/dealers'
import { buildTestDriveMessage } from '@/utils/whatsapp'

const props = defineProps({
  initialModelSlug: {
    type: String,
    default: '',
  },
  initialDealerId: {
    type: String,
    default: '',
  },
})

const form = reactive({
  modelSlug: props.initialModelSlug || models[0].slug,
  dealerId: props.initialDealerId || dealers[0].id,
  name: '',
  phone: '',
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

watch(
  () => props.initialDealerId,
  (id) => {
    if (id && dealers.some((d) => d.id === id)) form.dealerId = id
  }
)

const timeSlots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00']

function handleSubmit() {
  errorMessage.value = ''
  if (!form.name.trim() || !form.phone.trim() || !form.date) {
    errorMessage.value = 'Mohon lengkapi nama, nomor WhatsApp, dan tanggal test drive.'
    return
  }

  const chosenModel = models.find((m) => m.slug === form.modelSlug)
  const chosenDealer = dealers.find((d) => d.id === form.dealerId)
  const waUrl = buildTestDriveMessage({
    name: form.name.trim(),
    phone: form.phone.trim(),
    model: chosenModel ? chosenModel.name : form.modelSlug,
    dealer: chosenDealer ? chosenDealer.name : form.dealerId,
    date: form.date,
    time: form.time,
  })

  submittedUrl.value = waUrl
  window.open(waUrl, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="card-white p-6 shadow-[0_12px_30px_rgba(17,19,23,0.05)] sm:p-8">
    <div v-if="submittedUrl" class="py-6 text-center">
      <div
        class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FECACA] bg-[#FEF2F2] text-[#D91E2A]"
      >
        <CheckCircle2 :size="24" :stroke-width="1.75" />
      </div>
      <h3 class="type-title mt-4 uppercase text-[#111317]">Jadwal Test Drive Siap Dikirim</h3>
      <p class="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#4B5563]">
        Formulir Anda telah diformat untuk tim cabang BYD Jakarta pilihan Anda. Klik tombol di bawah
        jika WhatsApp belum terbuka otomatis.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <a :href="submittedUrl" target="_blank" rel="noopener noreferrer" class="btn-primary-red">
          <span>Buka WhatsApp</span>
          <ArrowUpRight :size="14" :stroke-width="1.75" />
        </a>
        <button type="button" class="btn-secondary-matte" @click="submittedUrl = ''">
          Jadwal Lain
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

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="byd-td-model" class="type-label mb-1.5 block text-[#4B5563]">
            Model BYD
          </label>
          <select id="byd-td-model" v-model="form.modelSlug" class="field-input cursor-pointer">
            <option v-for="m in models" :key="m.slug" :value="m.slug">{{ m.name }}</option>
          </select>
        </div>

        <div>
          <label for="byd-td-dealer" class="type-label mb-1.5 block text-[#4B5563]">
            Cabang Dealer
          </label>
          <select id="byd-td-dealer" v-model="form.dealerId" class="field-input cursor-pointer">
            <option v-for="d in dealers" :key="d.id" :value="d.id">
              {{ d.name }} ({{ d.city }})
            </option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="byd-td-name" class="type-label mb-1.5 block text-[#4B5563]">
            Nama Lengkap
          </label>
          <input
            id="byd-td-name"
            v-model="form.name"
            type="text"
            required
            placeholder="Masukkan nama lengkap"
            class="field-input"
          />
        </div>

        <div>
          <label for="byd-td-phone" class="type-label mb-1.5 block text-[#4B5563]">
            Nomor WhatsApp
          </label>
          <input
            id="byd-td-phone"
            v-model="form.phone"
            type="tel"
            required
            placeholder="cth. 0800-0000-0000"
            class="field-input"
          />
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="byd-td-date" class="type-label mb-1.5 block text-[#4B5563]">
            Tanggal Test Drive
          </label>
          <input
            id="byd-td-date"
            v-model="form.date"
            type="date"
            required
            class="field-input tabular-nums"
          />
        </div>

        <div>
          <label for="byd-td-time" class="type-label mb-1.5 block text-[#4B5563]">
            Waktu (WIB)
          </label>
          <select id="byd-td-time" v-model="form.time" class="field-input cursor-pointer tabular-nums">
            <option v-for="slot in timeSlots" :key="slot" :value="slot">{{ slot }} WIB</option>
          </select>
        </div>
      </div>

      <div class="pt-2">
        <button type="submit" class="btn-primary-red w-full">
          <span>Book A Test Drive</span>
          <ArrowUpRight :size="15" :stroke-width="1.75" />
        </button>
      </div>
    </form>
  </div>
</template>
