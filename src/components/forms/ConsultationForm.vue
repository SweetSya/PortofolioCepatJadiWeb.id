<script setup>
import { reactive, ref } from 'vue'
import { CheckCircle2, ArrowUpRight, AlertCircle } from 'lucide-vue-next'
import { models } from '@/data/models'
import { siteConfig } from '@/config/site.config'
import { buildConsultationMessage } from '@/utils/whatsapp'

const form = reactive({
  name: '',
  phone: '',
  email: '',
  location: siteConfig.otrLocations[0].label,
  model: models[0].name,
  method: 'Kredit / Simulasi Cicilan',
  message: '',
})

const methods = ['Kredit / Simulasi Cicilan', 'Pembelian Tunai', 'Trade-In', 'Corporate / Fleet']
const error = ref('')
const sentUrl = ref('')

function handleSubmit() {
  error.value = ''
  if (!form.name.trim() || !form.phone.trim()) {
    error.value = 'Mohon lengkapi nama dan nomor WhatsApp Anda.'
    return
  }

  const url = buildConsultationMessage({
    name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    location: form.location,
    model: form.model,
    method: form.method,
    message: form.message.trim(),
  })
  sentUrl.value = url
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="card-white p-6 shadow-[0_12px_30px_rgba(17,19,23,0.05)] sm:p-8">
    <div v-if="sentUrl" class="py-6 text-center">
      <div
        class="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FECACA] bg-[#FEF2F2] text-[#D91E2A]"
      >
        <CheckCircle2 :size="24" :stroke-width="1.75" />
      </div>
      <h3 class="type-title mt-4 uppercase text-[#111317]">Konsultasi Siap Dikirim</h3>
      <p class="mt-2 text-sm text-[#4B5563]">
        Pesan Anda siap diteruskan ke Sales Consultant BYD Jakarta melalui WhatsApp.
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <a :href="sentUrl" target="_blank" rel="noopener noreferrer" class="btn-primary-red">
          <span>Buka WhatsApp</span>
          <ArrowUpRight :size="14" :stroke-width="1.75" />
        </a>
        <button type="button" class="btn-secondary-matte" @click="sentUrl = ''">Kirim Ulang</button>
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
          <label for="cons-name" class="type-label mb-1.5 block text-[#4B5563]">Nama Lengkap</label>
          <input
            id="cons-name"
            v-model="form.name"
            type="text"
            required
            placeholder="Masukkan nama Anda"
            class="field-input"
          />
        </div>
        <div>
          <label for="cons-phone" class="type-label mb-1.5 block text-[#4B5563]">
            Nomor WhatsApp
          </label>
          <input
            id="cons-phone"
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
          <label for="cons-email" class="type-label mb-1.5 block text-[#4B5563]">
            Email (Opsional)
          </label>
          <input
            id="cons-email"
            v-model="form.email"
            type="email"
            placeholder="nama@email.com"
            class="field-input"
          />
        </div>
        <div>
          <label for="cons-loc" class="type-label mb-1.5 block text-[#4B5563]">Wilayah / Kota</label>
          <select id="cons-loc" v-model="form.location" class="field-input cursor-pointer">
            <option v-for="loc in siteConfig.otrLocations" :key="loc.id" :value="loc.label">
              {{ loc.label }}
            </option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label for="cons-model" class="type-label mb-1.5 block text-[#4B5563]">Unit Diminati</label>
          <select id="cons-model" v-model="form.model" class="field-input cursor-pointer">
            <option v-for="m in models" :key="m.id" :value="m.name">{{ m.name }}</option>
          </select>
        </div>
        <div>
          <label for="cons-method" class="type-label mb-1.5 block text-[#4B5563]">
            Rencana Pembelian
          </label>
          <select id="cons-method" v-model="form.method" class="field-input cursor-pointer">
            <option v-for="mt in methods" :key="mt" :value="mt">{{ mt }}</option>
          </select>
        </div>
      </div>

      <div>
        <label for="cons-msg" class="type-label mb-1.5 block text-[#4B5563]">Pesan</label>
        <textarea
          id="cons-msg"
          v-model="form.message"
          rows="4"
          placeholder="Tuliskan pertanyaan mengenai harga OTR, paket Wall Charger, atau promo..."
          class="field-textarea"
        />
      </div>

      <button type="submit" class="btn-primary-red w-full">
        <span>Kirim Konsultasi</span>
        <ArrowUpRight :size="15" :stroke-width="1.75" />
      </button>
    </form>
  </div>
</template>
