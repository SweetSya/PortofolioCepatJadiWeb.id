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
      title-primary="Purna Jual &"
      title-muted="Kepemilikan BMW."
      description="Ketenangan berkendara jangka panjang melalui BMW Service Inclusive 5 Tahun, Garansi Resmi 5 Tahun Unlimited Mileage, Tire Coverage 2 Tahun, dan 24/7 Roadside Assistance."
      :breadcrumbs="[{ label: 'After-Sales' }]"
    />

    <section class="section-space bg-white">
      <div class="container-bmw">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article
            v-for="prog in ownershipPrograms"
            :key="prog.number"
            class="flex flex-col justify-between rounded-[22px] border border-[#E5E7EB] bg-white p-7 sm:p-8"
          >
            <div>
              <span class="font-display text-3xl font-bold text-[#1C69D4] tabular-nums">
                {{ prog.number }}
              </span>
              <h2 class="mt-3 font-display text-xl font-bold text-[#111317]">
                {{ prog.title }}
              </h2>
              <p class="mt-2.5 text-sm font-medium text-[#111317]/85">
                {{ prog.summary }}
              </p>
              <p class="mt-3 text-xs leading-relaxed text-[#4B5563]">
                {{ prog.details }}
              </p>
            </div>
          </article>
        </div>

        <!-- Trade-In & Wallbox Support Banner -->
        <div
          class="mt-14 grid grid-cols-1 items-center gap-8 rounded-[24px] bg-[#111317] p-8 text-white sm:p-11 lg:grid-cols-12"
        >
          <div class="lg:col-span-7">
            <h2 class="type-headline text-white">
              Program Trade-In &amp;
              <span class="text-white/45"> Instalasi BMW i Wallbox.</span>
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-white/75">
              Ingin menukar kendaraan lama Anda ke BMW terbaru atau menjadwalkan survei instalasi
              BMW i Wallbox di rumah dan kantor Anda? Tim Business Consultant kami siap membantu
              dari awal hingga tuntas.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <a
                :href="buildGeneralInquiryUrl('Konsultasi Trade-In / After-Sales BMW')"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-bmw-blue"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight :size="15" :stroke-width="2" />
              </a>
              <RouterLink
                to="/models"
                class="inline-flex items-center gap-2 rounded-[10px] border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <span>Lihat Lini BMW</span>
                <ArrowRight :size="15" :stroke-width="2" />
              </RouterLink>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="overflow-hidden rounded-[18px] aspect-[16/10] bg-black/30">
              <img
                src="/images/bmw-interior.jpg"
                alt="BMW Ownership & Interior Care"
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
