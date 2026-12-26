<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
</script>

<template>
  <footer class="border-t border-[#E5E7EB] bg-[#F5F6F8] text-[#111317]">
    <div class="container-byd pt-16 pb-12 lg:pt-20">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-6">
          <RouterLink to="/" class="mb-5 inline-flex items-center gap-3">
            <img :src="siteConfig.logoUrl" alt="BYD" class="h-6 w-auto object-contain" />
            <span class="h-4 w-px bg-[#D1D5DB]" aria-hidden="true" />
            <span class="text-sm font-semibold text-[#111317]">{{ siteConfig.brandMarkRight }}</span>
          </RouterLink>
          <div>
            <a
              :href="`mailto:${siteConfig.contact.email}`"
              class="group inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight text-[#111317] hover:text-[#D70C19] transition-colors sm:text-3xl"
            >
              <span>{{ siteConfig.contact.email }}</span>
              <ArrowUpRight
                :size="24"
                :stroke-width="1.75"
                class="text-[#D70C19] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
          <p class="mt-4 max-w-[44ch] text-sm leading-relaxed text-[#4B5563]">
            {{ siteConfig.dealerName }}. Jaringan resmi Sales, Service, dan Spare Part kendaraan
            listrik BYD untuk wilayah Jakarta dan Jabodetabek.
          </p>
          <div class="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-[#4B5563]">
            <a
              :href="buildGeneralInquiryUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="font-semibold text-[#111317] hover:text-[#D91E2A] tabular-nums"
            >
              WhatsApp {{ siteConfig.contact.phoneDisplay }}
            </a>
            <span class="text-[#D1D5DB]">·</span>
            <a
              v-for="social in siteConfig.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-[#D91E2A]"
            >
              {{ social.name }}
            </a>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-8 lg:col-span-6">
          <div>
            <h3 class="text-sm font-semibold text-[#111317]">Produk</h3>
            <ul class="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li><RouterLink to="/product/byd-sealion-7" class="hover:text-[#D70C19]">Sealion 7</RouterLink></li>
              <li><RouterLink to="/product/byd-seal" class="hover:text-[#D70C19]">Seal</RouterLink></li>
              <li><RouterLink to="/product/byd-atto-3" class="hover:text-[#D70C19]">Atto 3</RouterLink></li>
              <li><RouterLink to="/product/byd-m6" class="hover:text-[#D70C19]">M6</RouterLink></li>
              <li><RouterLink to="/product" class="font-semibold text-[#D70C19] hover:underline">Semua Unit</RouterLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-[#111317]">Layanan</h3>
            <ul class="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li><RouterLink to="/test-drive" class="hover:text-[#D70C19]">Test Drive</RouterLink></li>
              <li><RouterLink to="/kalkulator-cicilan" class="hover:text-[#D70C19]">Cicilan</RouterLink></li>
              <li><RouterLink to="/booking-servis" class="hover:text-[#D70C19]">Booking Servis</RouterLink></li>
              <li><RouterLink to="/konsultasi-pembelian" class="hover:text-[#D70C19]">Konsultasi</RouterLink></li>
              <li><RouterLink to="/promosi" class="hover:text-[#D70C19]">Promo</RouterLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-[#111317]">Perusahaan</h3>
            <ul class="mt-4 space-y-2.5 text-sm text-[#4B5563]">
              <li><RouterLink to="/tentang-kami" class="hover:text-[#D70C19]">Tentang Kami</RouterLink></li>
              <li><RouterLink to="/jaringan-dealer" class="hover:text-[#D70C19]">Jaringan Dealer</RouterLink></li>
              <li><RouterLink to="/search" class="hover:text-[#D70C19]">Pencarian</RouterLink></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280]">
        <p>© {{ new Date().getFullYear() }} {{ siteConfig.brandName }}. Seluruh hak cipta dilindungi.</p>
        <p>Sales · Service · Spare Part</p>
      </div>
    </div>

    <!-- Single-Line Brand Wordmark -->
    <div class="relative overflow-hidden border-t border-[#E5E7EB] bg-white select-none">
      <div class="container-byd relative z-10 overflow-hidden py-5 sm:py-7">
        <p
          class="font-display whitespace-nowrap text-center font-bold uppercase leading-[0.9] tracking-[-0.03em]"
          style="font-size: clamp(2.1rem, 8.8vw, 7.25rem)"
          aria-hidden="true"
        >
          <span class="text-[#D70C19]/14">BYD</span>
          <span class="text-[#111317]/9"> JAKARTA</span>
        </p>
      </div>
    </div>
  </footer>
</template>
