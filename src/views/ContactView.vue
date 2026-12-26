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
  topic: 'Daftar Harga OTR & Diskon Ketapang',
  message: '',
})
const errorMsg = ref('')

const topicOptions = [
  'Daftar Harga OTR & Diskon Ketapang',
  'Simulasi Kredit DP Ringan 15%',
  'Booking Test Drive (Showroom / Home)',
  'Pembelian Armada Usaha / Fleet New Carry',
  'Program Trade-In / Tukar Tambah',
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
      title-muted="Suzuki Ketapang."
      description="Kunjungi dealer kami di Jl. Jend. A. Yani, Delta Pawan, atau kirim pesan langsung ke Suzuki Sales Consultant untuk info harga OTR, stok unit, dan promo DP ringan."
      :breadcrumbs="[{ label: 'Kontak' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div class="rounded-[20px] border border-[#D8DDE6] bg-white p-6">
            <Phone :size="20" :stroke-width="1.85" class="text-[#0B56CC]" />
            <h2 class="mt-3 font-display text-sm font-bold text-[#14171C]">Telepon &amp; WhatsApp</h2>
            <p class="mt-1 text-sm font-semibold text-[#0B56CC] tabular-nums">
              {{ siteConfig.consultant.phoneDisplay }}
            </p>
            <p class="mt-1 text-xs text-[#8C93A0]">Respon cepat setiap hari untuk area Ketapang &amp; Kalbar</p>
          </div>

          <div class="rounded-[20px] border border-[#D8DDE6] bg-white p-6">
            <Mail :size="20" :stroke-width="1.85" class="text-[#0B56CC]" />
            <h2 class="mt-3 font-display text-sm font-bold text-[#14171C]">Email Resmi</h2>
            <p class="mt-1 text-sm font-semibold text-[#14171C]">
              {{ siteConfig.consultant.email }}
            </p>
            <p class="mt-1 text-xs text-[#8C93A0]">Untuk penawaran fleet perusahaan, koperasi &amp; brosur PDF</p>
          </div>

          <div class="rounded-[20px] border border-[#D8DDE6] bg-white p-6">
            <Clock :size="20" :stroke-width="1.85" class="text-[#0B56CC]" />
            <h2 class="mt-3 font-display text-sm font-bold text-[#14171C]">Jam Operasional</h2>
            <p class="mt-1 text-xs leading-relaxed text-[#4F5663]">
              {{ siteConfig.showroom.operationalHours }}
            </p>
          </div>
        </div>

        <div class="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="rounded-[22px] border border-[#D8DDE6] bg-white p-6 sm:p-8">
              <h2 class="font-display text-xl font-bold text-[#14171C]">
                Kirim Pesan ke Sales Consultant
              </h2>
              <p class="mt-1.5 text-xs text-[#4F5663]">
                Formulir ini akan langsung menghubungkan Anda ke chat WhatsApp resmi Suzuki Ketapang.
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
                    <label for="sz-ct-name" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
                      Nama Lengkap
                    </label>
                    <input
                      id="sz-ct-name"
                      v-model="form.name"
                      type="text"
                      required
                      placeholder="Nama Anda"
                      class="field-input"
                    />
                  </div>
                  <div>
                    <label for="sz-ct-phone" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="sz-ct-phone"
                      v-model="form.phone"
                      type="tel"
                      required
                      placeholder="0812 xxxx xxxx"
                      class="field-input"
                    />
                  </div>
                </div>

                <div>
                  <label for="sz-ct-topic" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
                    Topik Konsultasi
                  </label>
                  <select id="sz-ct-topic" v-model="form.topic" class="field-input cursor-pointer">
                    <option v-for="t in topicOptions" :key="t" :value="t">{{ t }}</option>
                  </select>
                </div>

                <div>
                  <label for="sz-ct-msg" class="mb-1.5 block text-xs font-semibold text-[#4F5663]">
                    Pesan / Model yang Diminati (Opsional)
                  </label>
                  <textarea
                    id="sz-ct-msg"
                    v-model="form.message"
                    rows="4"
                    placeholder="cth. Mohon info stok XL7 Hybrid Alpha atau New Carry Wide-Deck AC-PS..."
                    class="field-textarea"
                  />
                </div>

                <button type="submit" class="btn-suzuki-blue w-full">
                  <span>Kirim via WhatsApp</span>
                  <ArrowUpRight :size="15" :stroke-width="2" />
                </button>
              </form>
            </div>
          </div>

          <div class="space-y-6 lg:col-span-5">
            <ConsultantCard />

            <div class="overflow-hidden rounded-[22px] border border-[#D8DDE6] bg-white">
              <div class="h-56 bg-[#E5E8EE]">
                <iframe
                  :src="siteConfig.showroom.mapsEmbedUrl"
                  title="Peta Dealer Resmi Suzuki Ketapang"
                  class="h-full w-full border-0"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                />
              </div>
              <div class="p-5">
                <p class="flex items-start gap-2 text-xs text-[#4F5663]">
                  <MapPin :size="15" :stroke-width="1.85" class="mt-0.5 shrink-0 text-[#0B56CC]" />
                  <span>{{ siteConfig.showroom.address }}</span>
                </p>
                <a
                  :href="siteConfig.showroom.mapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0B56CC] hover:underline"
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
