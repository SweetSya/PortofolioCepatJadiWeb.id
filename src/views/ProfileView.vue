<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Check, ArrowUpRight } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { facilities } from '@/data/facilities'
import PageHero from '@/components/common/PageHero.vue'

const activeFacilityId = ref(facilities[0].id)
</script>

<template>
  <PageHero
    title="Tentang JAECOO Surabaya"
    description="Dealer resmi SUV & kendaraan listrik JAECOO di Jawa Timur yang mengutamakan pelayanan transparan, tim profesional, dan dukungan purna jual 3S."
    :breadcrumbs="[{ label: 'Profile' }]"
  />

  <!-- Narrative + Showroom Photo -->
  <section class="pb-16 pt-4">
    <div class="container-showroom">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-6">
          <div class="aspect-[16/11] overflow-hidden rounded-[24px] bg-[#F5F6F8]">
            <img
              src="/images/showroom-jaecoo.jpg"
              alt="Showroom Resmi JAECOO Surabaya"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
        <div class="lg:col-span-6">
          <h2 class="type-headline text-[#0D0E10]">
            Standar baru kepemilikan SUV modern di Jawa Timur.
          </h2>
          <p class="mt-5 text-base leading-relaxed text-[#525866]">
            Berlokasi strategis di pusat kota Surabaya, kami hadir membawa seluruh lini kendaraan
            JAECOO—mulai dari SUV listrik murni J5 EV hingga flagship Super Hybrid J8 SHS ARDIS.
          </p>
          <p class="mt-4 text-base leading-relaxed text-[#525866]">
            Didukung oleh Sales Executive berpengalaman, teknisi tersertifikasi EV &amp; Hybrid,
            serta rekanan pembiayaan terpercaya, setiap proses konsultasi, test drive, hingga serah
            terima unit dirancang tenang dan bebas repot.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <RouterLink to="/models" class="btn-pill-dark">Lihat Lini Model</RouterLink>
            <RouterLink to="/contact" class="btn-pill-light">Hubungi Showroom</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4 Pillars (Numbered Soft Cards) -->
  <section class="section-space border-t border-[#F0F2F5]">
    <div class="container-showroom">
      <h2 class="type-headline text-[#0D0E10]">Mengapa Memilih Kami</h2>
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article
          v-for="item in siteConfig.whyUs"
          :key="item.number"
          class="flex flex-col justify-between rounded-[24px] bg-[#F5F6F8] p-7 sm:p-9 min-h-[190px]"
        >
          <span class="text-sm font-medium text-[#525866] tabular-nums">{{ item.number }}</span>
          <div class="mt-7">
            <p class="text-xs font-medium text-[#667085]">{{ item.label }}</p>
            <h3 class="mt-2 font-display text-lg font-medium leading-snug text-[#0D0E10]">
              {{ item.title }}
            </h3>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- Interactive Showroom Facilities (Adopted from BYD Arista in Airy Luxury aesthetic) -->
  <section class="section-space bg-[#F5F6F8]">
    <div class="container-showroom">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 class="type-headline text-[#0D0E10]">Fasilitas Showroom &amp; 3S</h2>
          <p class="mt-2.5 max-w-[56ch] text-base text-[#525866]">
            Seluruh fasilitas dirancang untuk kenyamanan pelanggan sejak kunjungan pertama hingga
            perawatan berkala.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="fac in facilities"
            :key="fac.id"
            type="button"
            class="rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
            :class="
              activeFacilityId === fac.id
                ? 'bg-[#0D0E10] text-white'
                : 'bg-white text-[#525866] hover:text-[#0D0E10]'
            "
            @click="activeFacilityId = fac.id"
          >
            {{ fac.name }}
          </button>
        </div>
      </div>

      <template v-for="fac in facilities" :key="fac.id">
        <div
          v-if="fac.id === activeFacilityId"
          class="mt-10 grid grid-cols-1 gap-8 rounded-[24px] bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div class="lg:col-span-6">
            <div class="aspect-[16/10] overflow-hidden rounded-[18px] bg-[#F5F6F8]">
              <img :src="fac.image" :alt="fac.name" class="h-full w-full object-cover" />
            </div>
          </div>
          <div class="lg:col-span-6">
            <h3 class="type-title text-[#0D0E10]">{{ fac.name }}</h3>
            <p class="mt-3 text-base leading-relaxed text-[#525866]">{{ fac.description }}</p>
            <ul class="mt-6 space-y-2.5">
              <li
                v-for="hl in fac.highlights"
                :key="hl"
                class="flex items-center gap-2.5 text-sm font-medium text-[#0D0E10]"
              >
                <Check :size="16" :stroke-width="2" class="text-[#0D0E10]" />
                <span>{{ hl }}</span>
              </li>
            </ul>
            <RouterLink to="/dealers" class="btn-pill-light mt-7 text-xs">
              <span>Lihat Lokasi Cabang</span>
              <ArrowUpRight :size="14" :stroke-width="1.75" />
            </RouterLink>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>
