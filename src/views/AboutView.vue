<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { ownershipPrograms } from '@/data/ownership'
import PageHero from '@/components/common/PageHero.vue'
import ConsultantCard from '@/components/content/ConsultantCard.vue'

const pillars = [
  'Penjualan resmi seluruh 10 lini Suzuki (Passenger, Hybrid, 4x4, EV & Commercial)',
  'Pengiriman unit menjangkau Delta Pawan, Kendawangan, Sandai, Nanga Tayap, & Kayong Utara',
  'Dukungan kredit DP ringan Suzuki Finance (SUFI), pembelian corporate/fleet & trade-in',
  'Layanan 3S lengkap dengan Gratis Jasa Servis 50.000 km & Garansi Baterai SHVS 8 Tahun',
]
</script>

<template>
  <div>
    <PageHero
      title-primary="Tentang"
      title-muted="Suzuki Ketapang."
      description="Dealer resmi mobil Suzuki untuk wilayah Kabupaten Ketapang dan Kabupaten Kayong Utara, Kalimantan Barat—hadir mendampingi mobilitas keluarga hingga pertumbuhan bisnis Anda."
      :breadcrumbs="[{ label: 'Tentang Kami' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="rounded-[24px] border border-[#D8DDE6] bg-white p-6 sm:p-9 lg:col-span-7">
            <div class="overflow-hidden rounded-[18px] bg-[#E5E8EE] aspect-[16/10]">
              <img
                src="/images/hero-suzuki.jpg"
                alt="Dealer Resmi Suzuki Ketapang"
                class="h-full w-full object-cover"
              />
            </div>

            <h2 class="type-headline mt-8 text-[#14171C]">
              Sahabat Mobilitas &amp;
              <span class="text-[#8C93A0]"> Usaha di Ketapang.</span>
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-[#4F5663]">
              {{ siteConfig.dealerName }} berkomitmen menghadirkan pelayanan transparan, mudah, dan
              bersahabat. Mulai dari konsultasi pemilihan tipe yang tepat, layanan jemput berkas
              kredit, test drive langsung, hingga purna jual yang andal di seluruh Kalimantan Barat.
            </p>

            <ul class="mt-6 space-y-3">
              <li
                v-for="item in pillars"
                :key="item"
                class="flex items-start gap-2.5 text-sm text-[#14171C]"
              >
                <CheckCircle2 :size="18" :stroke-width="2" class="mt-0.5 shrink-0 text-[#0B56CC]" />
                <span>{{ item }}</span>
              </li>
            </ul>

            <div class="mt-8 flex flex-wrap gap-3">
              <RouterLink to="/test-drive" class="btn-suzuki-blue">
                <span>Jadwalkan Test Drive</span>
                <ArrowRight :size="15" :stroke-width="2" />
              </RouterLink>
              <RouterLink to="/pricelist" class="btn-suzuki-outline">
                <span>Lihat Pricelist OTR</span>
              </RouterLink>
            </div>
          </div>

          <aside class="space-y-6 lg:col-span-5">
            <ConsultantCard />

            <div class="rounded-[22px] bg-[#1B1E23] p-7 text-white">
              <h3 class="font-display text-lg font-bold">Jaminan Kepemilikan Suzuki</h3>
              <ul class="mt-5 space-y-4">
                <li
                  v-for="prog in ownershipPrograms"
                  :key="prog.number"
                  class="flex items-start gap-3 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <span class="font-display text-sm font-bold text-[#93C5FD] tabular-nums">
                    {{ prog.number }}
                  </span>
                  <div>
                    <p class="text-sm font-semibold text-white">{{ prog.title }}</p>
                    <p class="mt-0.5 text-xs text-white/70">{{ prog.summary }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>
