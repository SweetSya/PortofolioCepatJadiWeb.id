<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { ownershipPrograms } from '@/data/ownership'
import PageHero from '@/components/common/PageHero.vue'
import ConsultantCard from '@/components/content/ConsultantCard.vue'

const pillars = [
  'Unit resmi BMW Indonesia lengkap dengan sertifikat & garansi pabrik',
  'Layanan Home & Office Test Drive di seluruh area Jakarta & Bodetabek',
  'Pendampingan kredit BMW Financial Services, corporate fleet, & trade-in',
  'Dukungan penuh BMW Service Inclusive 5 Tahun & Roadside Assistance 24/7',
]
</script>

<template>
  <div>
    <PageHero
      title-primary="Tentang"
      title-muted="BMW Jakarta."
      description="Dealer resmi dan layanan konsultasi personal untuk kepemilikan kendaraan BMW i Electric, BMW X, Sedan & Coupé, serta BMW M di wilayah DKI Jakarta."
      :breadcrumbs="[{ label: 'Tentang Kami' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-[#F4F6F9] aspect-[16/10]">
              <img
                src="/images/hero-bmw.jpg"
                alt="Showroom BMW Jakarta"
                class="h-full w-full object-cover"
              />
            </div>

            <h2 class="type-headline mt-9 text-[#111317]">
              Standar Pelayanan
              <span class="text-[#9CA3AF]"> Sheer Driving Pleasure.</span>
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-[#4B5563]">
              {{ siteConfig.dealerName }} menghadirkan pengalaman konsultasi dan pembelian kendaraan
              premium yang transparan, cepat, dan personal. Mulai dari pemilihan model yang tepat,
              uji berkendara di lokasi pilihan Anda, hingga pengiriman unit dan instalasi BMW i
              Wallbox di kediaman Anda.
            </p>

            <ul class="mt-6 space-y-3">
              <li
                v-for="item in pillars"
                :key="item"
                class="flex items-start gap-2.5 text-sm text-[#111317]"
              >
                <CheckCircle2 :size="18" :stroke-width="2" class="mt-0.5 shrink-0 text-[#1C69D4]" />
                <span>{{ item }}</span>
              </li>
            </ul>

            <div class="mt-8 flex flex-wrap gap-3">
              <RouterLink to="/test-drive" class="btn-bmw-blue">
                <span>Jadwalkan Test Drive</span>
                <ArrowRight :size="15" :stroke-width="2" />
              </RouterLink>
              <RouterLink to="/pricelist" class="btn-bmw-outline">
                <span>Lihat Pricelist OTR</span>
              </RouterLink>
            </div>
          </div>

          <aside class="space-y-6 lg:col-span-5">
            <ConsultantCard />

            <div class="rounded-[20px] bg-[#111317] p-7 text-white">
              <h3 class="font-display text-lg font-bold">Ringkasan Kepemilikan BMW</h3>
              <ul class="mt-5 space-y-4">
                <li
                  v-for="prog in ownershipPrograms"
                  :key="prog.number"
                  class="flex items-start gap-3 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <span class="font-display text-sm font-bold text-[#60A5FA] tabular-nums">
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
