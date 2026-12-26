<script setup>
import { MapPin, Phone, Clock, ArrowUpRight } from 'lucide-vue-next'
import { dealers } from '@/data/dealers'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
import PageHero from '@/components/common/PageHero.vue'
</script>

<template>
  <PageHero
    title="Jaringan Dealer Jawa Timur"
    description="Temukan lokasi showroom dan fasilitas 3S JAECOO terdekat di Surabaya untuk melihat unit display, test drive, maupun servis berkala."
    :breadcrumbs="[{ label: 'Jaringan Dealer' }]"
  />

  <section class="pb-20 pt-4">
    <div class="container-showroom">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <article
          v-for="dealer in dealers"
          :key="dealer.id"
          class="flex flex-col justify-between rounded-[24px] bg-[#F5F6F8] p-7 card-lift"
        >
          <div>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="srv in dealer.services"
                :key="srv"
                class="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#0D0E10]"
              >
                {{ srv }}
              </span>
            </div>

            <h2 class="type-title mt-4 text-[#0D0E10]">{{ dealer.name }}</h2>

            <ul class="mt-4 space-y-3 text-sm text-[#525866]">
              <li class="flex items-start gap-2.5">
                <MapPin :size="16" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#0D0E10]" />
                <span>{{ dealer.address }}</span>
              </li>
              <li class="flex items-center gap-2.5">
                <Phone :size="16" :stroke-width="1.75" class="shrink-0 text-[#0D0E10]" />
                <span class="font-medium text-[#0D0E10] tabular-nums">{{ dealer.phone }}</span>
              </li>
              <li class="flex items-start gap-2.5">
                <Clock :size="16" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#0D0E10]" />
                <span>{{ dealer.hours }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-7 flex flex-wrap gap-2.5">
            <a
              :href="dealer.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-pill-dark flex-1 !py-2.5 text-xs"
            >
              <span>Lihat Lokasi</span>
              <ArrowUpRight :size="14" :stroke-width="1.75" />
            </a>
            <a
              :href="buildGeneralInquiryUrl(`Cabang ${dealer.name}`)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-pill-light !py-2.5 text-xs"
            >
              WhatsApp
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
