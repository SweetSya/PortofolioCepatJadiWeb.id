<script setup>
import { Phone, Mail, MapPin } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import PageHero from '@/components/common/PageHero.vue'
import ConsultationForm from '@/components/forms/ConsultationForm.vue'
</script>

<template>
  <PageHero
    title="Konsultasi Pembelian"
    description="Silakan isi data diri Anda di bawah ini untuk berkonsultasi mengenai harga OTR, simulasi kredit, instalasi Home Wall Charger, trade-in, atau pengadaan corporate fleet."
    :breadcrumbs="[{ label: 'Konsultasi Pembelian' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div class="space-y-4 lg:col-span-5">
        <div class="card-matte p-6">
          <Phone :size="18" :stroke-width="1.75" class="text-[#D91E2A]" />
          <h2 class="mt-3 font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#111317]">
            Hotline WhatsApp Resmi
          </h2>
          <p class="mt-1 font-display text-lg font-semibold text-[#111317] tabular-nums">
            {{ siteConfig.contact.phoneDisplay }}
          </p>
          <p class="mt-1 text-xs text-[#4B5563]">{{ siteConfig.contact.operationalHours }}</p>
        </div>

        <div class="card-matte p-6">
          <Mail :size="18" :stroke-width="1.75" class="text-[#D91E2A]" />
          <h2 class="mt-3 font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#111317]">
            Email Resmi
          </h2>
          <p class="mt-1 text-sm text-[#4B5563]">{{ siteConfig.contact.email }}</p>
        </div>

        <div class="card-matte p-6">
          <MapPin :size="18" :stroke-width="1.75" class="text-[#D91E2A]" />
          <h2 class="mt-3 font-display text-sm font-semibold uppercase tracking-[0.06em] text-[#111317]">
            Kantor Pusat &amp; Flagship
          </h2>
          <p class="mt-1 text-sm leading-relaxed text-[#4B5563]">
            {{ siteConfig.contact.hqAddress }}
          </p>
        </div>
      </div>

      <div class="lg:col-span-7">
        <ConsultationForm />
      </div>
    </div>
  </section>
</template>
