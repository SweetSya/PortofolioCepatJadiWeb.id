<script setup>
import { Phone, Mail, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
</script>

<template>
  <div class="rounded-[22px] border border-[#D8DDE6] bg-white p-6 sm:p-7">
    <div class="flex items-center gap-3.5">
      <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] p-2 border border-[#D8DDE6]">
        <img :src="siteConfig.logoUrl" alt="Suzuki" class="h-full w-full object-contain" />
      </div>
      <div>
        <h3 class="font-display text-base font-bold text-[#14171C]">
          {{ siteConfig.consultant.name }}
        </h3>
        <p class="text-xs text-[#4F5663]">{{ siteConfig.consultant.role }}</p>
      </div>
    </div>

    <ul class="mt-5 space-y-2.5 text-xs text-[#4F5663]">
      <li class="flex items-center gap-2">
        <CheckCircle2 :size="14" :stroke-width="2" class="text-[#0B56CC] shrink-0" />
        <span>Bantu proses kredit SUFI &amp; leasing — data bisa dijemput</span>
      </li>
      <li class="flex items-center gap-2">
        <CheckCircle2 :size="14" :stroke-width="2" class="text-[#0B56CC] shrink-0" />
        <span>Ready Stock unit penumpang &amp; armada niaga New Carry</span>
      </li>
      <li class="flex items-center gap-2">
        <CheckCircle2 :size="14" :stroke-width="2" class="text-[#0B56CC] shrink-0" />
        <span>Antar unit ke seluruh kecamatan Ketapang &amp; Kayong Utara</span>
      </li>
    </ul>

    <div class="mt-5 space-y-2 border-t border-[#E5E8EE] pt-4 text-xs text-[#4F5663]">
      <p class="flex items-center gap-2 font-semibold text-[#14171C] tabular-nums">
        <Phone :size="14" :stroke-width="1.85" class="text-[#0B56CC]" />
        <span>{{ siteConfig.consultant.phoneDisplay }}</span>
      </p>
      <p class="flex items-center gap-2">
        <Mail :size="14" :stroke-width="1.85" class="text-[#0B56CC]" />
        <span>{{ siteConfig.consultant.email }}</span>
      </p>
      <p class="flex items-start gap-2">
        <MapPin :size="14" :stroke-width="1.85" class="mt-0.5 shrink-0 text-[#0B56CC]" />
        <span>{{ siteConfig.showroom.address }}</span>
      </p>
    </div>

    <a
      :href="buildGeneralInquiryUrl('Konsultasi Sales Suzuki Ketapang')"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-suzuki-blue mt-5 w-full text-xs"
    >
      <span>Hubungi via WhatsApp</span>
      <ArrowUpRight :size="14" :stroke-width="1.85" />
    </a>
  </div>
</template>
