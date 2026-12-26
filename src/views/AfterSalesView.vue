<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight, ArrowRight } from 'lucide-vue-next'
import { ownershipPrograms } from '@/data/ownership'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'
</script>

<template>
  <div>
    <PageHero
      title-primary="Layanan 3S &"
      title-muted="Garansi SHVS."
      description="Kepemilikan bebas khawatir dengan Garansi Baterai Lithium-Ion SHVS 8 Tahun, Gratis Jasa Servis s/d 50.000 km, Garansi Mesin 3 Tahun, serta suku cadang asli Suzuki Genuine Parts (SGP)."
      :breadcrumbs="[{ label: 'After-Sales' }]"
    />

    <section class="section-space bg-[#F2F4F7]">
      <div class="container-suzuki">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article
            v-for="prog in ownershipPrograms"
            :key="prog.number"
            class="flex flex-col justify-between rounded-[22px] border border-[#D8DDE6] bg-white p-7 sm:p-8"
          >
            <div>
              <span class="font-display text-3xl font-bold text-[#0B56CC] tabular-nums">
                {{ prog.number }}
              </span>
              <h2 class="mt-3 font-display text-xl font-bold text-[#14171C]">
                {{ prog.title }}
              </h2>
              <p class="mt-2.5 text-sm font-medium text-[#14171C]/90">
                {{ prog.summary }}
              </p>
              <p class="mt-3 text-xs leading-relaxed text-[#4F5663]">
                {{ prog.details }}
              </p>
            </div>
          </article>
        </div>

        <div
          class="mt-14 grid grid-cols-1 items-center gap-8 rounded-[24px] bg-[#1B1E23] p-8 text-white sm:p-11 lg:grid-cols-12"
        >
          <div class="lg:col-span-7">
            <h2 class="type-headline text-white">
              Booking Servis &amp;
              <span class="text-white/45"> Tukar Tambah Auto Value.</span>
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-white/75">
              Butuh jadwal perawatan berkala, suku cadang asli Suzuki Genuine Parts (SGP), atau
              ingin tukar tambah mobil lama Anda di wilayah Ketapang? Tim kami siap membantu.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <a
                :href="buildGeneralInquiryUrl('Booking Servis 3S / Trade-In Suzuki Ketapang')"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-suzuki-blue"
              >
                <span>Hubungi via WhatsApp</span>
                <ArrowUpRight :size="15" :stroke-width="2" />
              </a>
              <RouterLink
                to="/models"
                class="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <span>Lihat Lini Suzuki</span>
                <ArrowRight :size="15" :stroke-width="2" />
              </RouterLink>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="overflow-hidden rounded-[18px] aspect-[16/10] bg-black/30">
              <img
                src="/images/suzuki-interior.jpg"
                alt="Perawatan Berkala Suzuki Ketapang"
                loading="lazy"
                class="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
