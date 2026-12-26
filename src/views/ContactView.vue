<script setup>
import { reactive, ref } from 'vue'
import { Phone, Mail, MapPin, Clock, ArrowUpRight, AlertCircle } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'
import ConsultantCard from '@/components/content/ConsultantCard.vue'

const form = reactive({
  name: '',
  phone: '',
  topic: 'Daftar Harga OTR & Ready Stock',
  message: '',
})
const errorMsg = ref('')

const topicOptions = [
  'Daftar Harga OTR & Ready Stock',
  'Home / Office Test Drive',
  'Simulasi Kredit BMW Financial Services',
  'Program Trade-In / Tukar Tambah',
  'Pembelian Corporate / Fleet',
]

function handleSend() {
  errorMsg.value = ''
  if (!form.name.trim() || !form.phone.trim()) {
    errorMsg.value = 'Mohon isi nama lengkap dan nomor WhatsApp Anda.'
    return
  }

  const lines = [
    `Halo ${siteConfig.brandName}, saya ingin berkonsultasi:`,
    '',
    `Nama: ${form.name.trim()}`,
    `No. WhatsApp: ${form.phone.trim()}`,
    `Keperluan: ${form.topic}`,
  ]
  if (form.message.trim()) lines.push(`Pesan: ${form.message.trim()}`)

  window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div>
    <PageHero
      title-primary="Hubungi"
      title-muted="BMW Jakarta."
      description="Kunjungi showroom kami atau kirim pesan langsung kepada BMW Business Consultant untuk konsultasi pembelian, pricelist OTR Jakarta, dan test drive."
      :breadcrumbs="[{ label: 'Kontak' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <!-- Quick Info Cards -->
        <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div class="rounded-[18px] border border-[#E5E7EB] bg-[#F6F7F9] p-6">
            <Phone :size="20" :stroke-width="1.85" class="text-[#1C69D4]" />
            <h2 class="mt-3 font-display text-sm font-bold text-[#111317]">Telepon &amp; WhatsApp</h2>
            <p class="mt-1 text-sm font-semibold text-[#1C69D4] tabular-nums">
              {{ siteConfig.consultant.phoneDisplay }}
            </p>
            <p class="mt-1 text-xs text-[#6B7280]">Respon cepat setiap hari kerja &amp; akhir pekan</p>
          </div>

          <div class="rounded-[18px] border border-[#E5E7EB] bg-[#F6F7F9] p-6">
            <Mail :size="20" :stroke-width="1.85" class="text-[#1C69D4]" />
            <h2 class="mt-3 font-display text-sm font-bold text-[#111317]">Email Resmi</h2>
            <p class="mt-1 text-sm font-semibold text-[#111317]">
              {{ siteConfig.consultant.email }}
            </p>
            <p class="mt-1 text-xs text-[#6B7280]">Untuk penawaran korporat, COP &amp; brosur PDF</p>
          </div>

          <div class="rounded-[18px] border border-[#E5E7EB] bg-[#F6F7F9] p-6">
            <Clock :size="20" :stroke-width="1.85" class="text-[#1C69D4]" />
            <h2 class="mt-3 font-display text-sm font-bold text-[#111317]">Jam Operasional</h2>
            <p class="mt-1 text-xs leading-relaxed text-[#4B5563]">
              {{ siteConfig.showroom.operationalHours }}
            </p>
          </div>
        </div>

        <!-- Form + Consultant -->
        <div class="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_14px_34px_rgba(17,19,23,0.05)] sm:p-8">
              <h2 class="font-display text-xl font-bold text-[#111317]">
                Kirim Pesan ke Business Consultant
              </h2>
              <p class="mt-1.5 text-xs text-[#6B7280]">
                Formulir ini akan mengarahkan Anda langsung ke chat WhatsApp resmi BMW Jakarta.
              </p>

              <form class="mt-6 space-y-4" @submit.prevent="handleSend" novalidate>
                <div
                  v-if="errorMsg"
                  role="alert"
                  class="flex items-center gap-2 rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                >
                  <AlertCircle :size="15" :stroke-width="1.85" />
                  <span>{{ errorMsg }}</span>
                </div>

                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label for="ct-name" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
                      Nama Lengkap
                    </label>
                    <input
                      id="ct-name"
                      v-model="form.name"
                      type="text"
                      required
                      placeholder="Nama Anda"
                      class="field-input"
                    />
                  </div>
                  <div>
                    <label for="ct-phone" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="ct-phone"
                      v-model="form.phone"
                      type="tel"
                      required
                      placeholder="0812 xxxx xxxx"
                      class="field-input"
                    />
                  </div>
                </div>

                <div>
                  <label for="ct-topic" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
                    Topik Konsultasi
                  </label>
                  <select id="ct-topic" v-model="form.topic" class="field-input cursor-pointer">
                    <option v-for="t in topicOptions" :key="t" :value="t">{{ t }}</option>
                  </select>
                </div>

                <div>
                  <label for="ct-msg" class="mb-1.5 block text-xs font-semibold text-[#4B5563]">
                    Pesan / Model yang Diminati (Opsional)
                  </label>
                  <textarea
                    id="ct-msg"
                    v-model="form.message"
                    rows="4"
                    placeholder="cth. Mohon info stok BMW 320i M Sport warna Portimao Blue dan simulasi DP 30%..."
                    class="field-textarea"
                  />
                </div>

                <button type="submit" class="btn-bmw-blue w-full">
                  <span>Kirim via WhatsApp</span>
                  <ArrowUpRight :size="15" :stroke-width="2" />
                </button>
              </form>
            </div>
          </div>

          <div class="space-y-6 lg:col-span-5">
            <ConsultantCard />

            <div class="overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white">
              <div class="h-56 bg-[#F4F6F9]">
                <iframe
                  :src="siteConfig.showroom.mapsEmbedUrl"
                  title="Peta Showroom BMW Jakarta"
                  class="h-full w-full border-0"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                />
              </div>
              <div class="p-5">
                <p class="flex items-start gap-2 text-xs text-[#4B5563]">
                  <MapPin :size="15" :stroke-width="1.85" class="mt-0.5 shrink-0 text-[#1C69D4]" />
                  <span>{{ siteConfig.showroom.address }}</span>
                </p>
                <a
                  :href="siteConfig.showroom.mapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1C69D4] hover:underline"
                >
                  <span>Buka di Google Maps</span>
                  <ArrowUpRight :size="13" :stroke-width="2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
