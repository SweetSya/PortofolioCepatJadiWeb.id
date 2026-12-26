<script setup>
import { Phone, Mail, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
</script>

<template>
  <div class="rounded-[20px] border border-[#E5E7EB] bg-[#F6F7F9] p-6 sm:p-7">
    <div class="flex items-center gap-3.5">
      <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-2 border border-[#E5E7EB]">
        <img :src="siteConfig.logoUrl" alt="BMW" class="h-full w-full object-contain" />
      </div>
      <div>
        <h3 class="font-display text-base font-bold text-[#111317]">
          {{ siteConfig.consultant.name }}
        </h3>
        <p class="text-xs text-[#4B5563]">{{ siteConfig.consultant.role }}</p>
      </div>
    </div>

    <ul class="mt-5 space-y-2.5 text-xs text-[#4B5563]">
      <li class="flex items-center gap-2">
        <CheckCircle2 :size="14" :stroke-width="2" class="text-[#1C69D4] shrink-0" />
        <span>Konsultasi Ready Stock NIK 2026 &amp; warna pilihan</span>
      </li>
      <li class="flex items-center gap-2">
        <CheckCircle2 :size="14" :stroke-width="2" class="text-[#1C69D4] shrink-0" />
        <span>Antar unit Home / Office Test Drive area Jakarta</span>
      </li>
      <li class="flex items-center gap-2">
        <CheckCircle2 :size="14" :stroke-width="2" class="text-[#1C69D4] shrink-0" />
        <span>Bantuan proses kredit hingga approve &amp; trade-in</span>
      </li>
    </ul>

    <div class="mt-5 space-y-2 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5563]">
      <p class="flex items-center gap-2 font-semibold text-[#111317] tabular-nums">
        <Phone :size="14" :stroke-width="1.75" class="text-[#1C69D4]" />
        <span>{{ siteConfig.consultant.phoneDisplay }}</span>
      </p>
      <p class="flex items-center gap-2">
        <Mail :size="14" :stroke-width="1.75" class="text-[#1C69D4]" />
        <span>{{ siteConfig.consultant.email }}</span>
      </p>
      <p class="flex items-start gap-2">
        <MapPin :size="14" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#1C69D4]" />
        <span>{{ siteConfig.showroom.address }}</span>
      </p>
    </div>

    <a
      :href="buildGeneralInquiryUrl('Konsultasi Business Consultant')"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-bmw-blue mt-5 w-full text-xs"
    >
      <span>Hubungi via WhatsApp</span>
      <ArrowUpRight :size="14" :stroke-width="1.75" />
    </a>
  </div>
</template>
