<script setup>
import { reactive, ref } from 'vue'
import { MapPin, Phone, Mail, Clock, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildWhatsAppUrl, buildGeneralInquiryUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  topic: 'Tanya Harga & Promo',
  message: '',
})

const topics = ['Tanya Harga & Promo', 'Jadwal Test Drive', 'Simulasi Kredit', 'Trade-In', 'Layanan After Sales']
const error = ref('')
const sentUrl = ref('')

function submitContact() {
  error.value = ''
  if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
    error.value = 'Mohon lengkapi nama, nomor WhatsApp, dan pesan Anda.'
    return
  }

  const lines = [
    `Halo ${siteConfig.shortDealerName}, saya mengirim pesan dari halaman Kontak:`,
    '',
    `Nama: ${form.name.trim()}`,
    `No. HP/WA: ${form.phone.trim()}`,
  ]
  if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`)
  lines.push(`Topik: ${form.topic}`)
  lines.push(`Pesan: ${form.message.trim()}`)

  const url = buildWhatsAppUrl(lines.join('\n'))
  sentUrl.value = url
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <PageHero
    title="Hubungi Kami"
    description="Dapatkan informasi harga OTR terbaru, promo eksklusif, penawaran kredit, atau jadwalkan kunjungan ke showroom resmi JAECOO Surabaya."
    :breadcrumbs="[{ label: 'Contact' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <!-- Quick Contact Cards -->
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div class="rounded-[20px] bg-[#F5F6F8] p-6">
          <Phone :size="20" :stroke-width="1.75" class="text-[#0D0E10]" />
          <h2 class="mt-4 font-display text-base font-semibold text-[#0D0E10]">
            Telepon &amp; WhatsApp
          </h2>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-1.5 inline-block text-sm font-semibold text-[#0D0E10] hover:underline tabular-nums"
          >
            {{ siteConfig.contact.phoneDisplay }}
          </a>
          <p class="mt-1 text-xs text-[#667085]">Respon cepat tim Sales Executive setiap hari.</p>
        </div>

        <div class="rounded-[20px] bg-[#F5F6F8] p-6">
          <MapPin :size="20" :stroke-width="1.75" class="text-[#0D0E10]" />
          <h2 class="mt-4 font-display text-base font-semibold text-[#0D0E10]">Alamat Showroom</h2>
          <p class="mt-1.5 text-sm leading-relaxed text-[#525866]">
            {{ siteConfig.contact.address }}
          </p>
        </div>

        <div class="rounded-[20px] bg-[#F5F6F8] p-6">
          <Clock :size="20" :stroke-width="1.75" class="text-[#0D0E10]" />
          <h2 class="mt-4 font-display text-base font-semibold text-[#0D0E10]">
            Jam Operasional &amp; Email
          </h2>
          <p class="mt-1.5 text-sm text-[#525866]">{{ siteConfig.contact.operationalHours }}</p>
          <p class="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#0D0E10]">
            <Mail :size="13" :stroke-width="1.75" />
            <span>{{ siteConfig.contact.email }}</span>
          </p>
        </div>
      </div>

      <!-- Form & Google Maps -->
      <div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div class="rounded-[24px] border border-[#E6E8EC] bg-white p-6 sm:p-8 lg:col-span-6">
          <h2 class="type-title text-[#0D0E10]">Kirim Pesan Konsultasi</h2>
          <p class="mt-1.5 text-sm text-[#525866]">
            Isi detail di bawah ini dan pesan Anda akan langsung terhubung dengan tim kami.
          </p>

          <div v-if="sentUrl" class="mt-6 rounded-[18px] bg-[#F5F6F8] p-6 text-center">
            <CheckCircle2 :size="28" :stroke-width="1.75" class="mx-auto text-[#1F6F5B]" />
            <p class="mt-3 font-display text-base font-semibold text-[#0D0E10]">
              Pesan Siap Dikirim via WhatsApp
            </p>
            <div class="mt-4 flex flex-wrap justify-center gap-2.5">
              <a
                :href="sentUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-pill-dark text-xs"
              >
                Buka WhatsApp
              </a>
              <button type="button" class="btn-pill-light text-xs" @click="sentUrl = ''">
                Kirim Pesan Baru
              </button>
            </div>
          </div>

          <form v-else class="mt-6 space-y-4" @submit.prevent="submitContact" novalidate>
            <div
              v-if="error"
              role="alert"
              class="flex items-start gap-2 rounded-[12px] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
            >
              <AlertCircle :size="15" :stroke-width="1.75" class="mt-0.5 shrink-0" />
              <span>{{ error }}</span>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label for="c-name" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
                  Nama Lengkap
                </label>
                <input
                  id="c-name"
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="Nama Anda"
                  class="field-input"
                />
              </div>
              <div>
                <label for="c-phone" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
                  Nomor WhatsApp
                </label>
                <input
                  id="c-phone"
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
                <label for="c-email" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
                  Email (Opsional)
                </label>
                <input
                  id="c-email"
                  v-model="form.email"
                  type="email"
                  placeholder="nama@email.com"
                  class="field-input"
                />
              </div>
              <div>
                <label for="c-topic" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
                  Topik Pertanyaan
                </label>
                <select id="c-topic" v-model="form.topic" class="field-input cursor-pointer">
                  <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
            </div>

            <div>
              <label for="c-msg" class="mb-1.5 block text-xs font-semibold text-[#0D0E10]">
                Pesan
              </label>
              <textarea
                id="c-msg"
                v-model="form.message"
                rows="4"
                required
                placeholder="Tuliskan unit yang diminati atau pertanyaan Anda..."
                class="field-textarea"
              />
            </div>

            <button type="submit" class="btn-pill-dark">
              <span>Kirim Pesan via WhatsApp</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" />
            </button>
          </form>
        </div>

        <!-- Embedded Map -->
        <div class="flex flex-col overflow-hidden rounded-[24px] bg-[#F5F6F8] lg:col-span-6">
          <iframe
            :src="siteConfig.contact.mapsEmbedUrl"
            title="Lokasi Showroom JAECOO Surabaya"
            class="min-h-[380px] w-full flex-1 border-0"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
          <div class="flex flex-wrap items-center justify-between gap-3 p-5">
            <p class="text-xs font-medium text-[#525866]">
              Showroom Utama — Jl. Sulawesi No. 33–37, Gubeng, Surabaya
            </p>
            <a
              :href="siteConfig.contact.mapsDirectUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D0E10] hover:underline"
            >
              <span>Buka di Google Maps</span>
              <ArrowUpRight :size="14" :stroke-width="1.75" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
