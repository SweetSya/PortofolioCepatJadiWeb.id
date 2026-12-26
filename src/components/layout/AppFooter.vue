<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'

const email = ref('')
const subscribed = ref(false)

function submitNewsletter() {
  if (!email.value.trim()) return
  subscribed.value = true
  email.value = ''
}
</script>

<template>
  <!-- Dark Architectural Footer (Inspired directly by REVEX media8 with BMW Blue Accent) -->
  <footer class="bg-[#0E1013] text-white">
    <!-- Top Newsletter Block -->
    <div class="container-bmw pt-16 pb-10 text-center lg:pt-20">
      <h2 class="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Stay Ahead of the Drive.
      </h2>
      <p class="mx-auto mt-3 max-w-[50ch] text-sm leading-relaxed text-[#9CA3AF]">
        Dapatkan informasi peluncuran model BMW terbaru, daftar harga NIK 2026, serta penawaran
        eksklusif dari BMW Jakarta.
      </p>

      <form
        v-if="!subscribed"
        class="mx-auto mt-7 flex max-w-md items-center rounded-full border border-[#2A2F38] bg-[#181B20] p-1.5"
        @submit.prevent="submitNewsletter"
      >
        <input
          v-model="email"
          type="email"
          required
          placeholder="Masukkan alamat email Anda"
          class="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-[#6B7280] focus:outline-none"
        />
        <button
          type="submit"
          class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1C69D4] text-white hover:bg-[#1452A8] transition-colors cursor-pointer"
          aria-label="Daftar info promo BMW Jakarta"
        >
          <ArrowRight :size="16" :stroke-width="2" />
        </button>
      </form>

      <div
        v-else
        class="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-[#1C69D4]/40 bg-[#181B20] px-5 py-2.5 text-xs font-medium text-[#93C5FD]"
      >
        <CheckCircle2 :size="15" :stroke-width="1.75" />
        <span>Terima kasih! Pembaruan promo &amp; unit terbaru BMW akan dikirim ke email Anda.</span>
      </div>
    </div>

    <!-- Single-Line Massive Brand Wordmark (REVEX media8, kept cleanly in 1 line) -->
    <div class="container-bmw overflow-hidden py-4 select-none">
      <p
        class="font-display whitespace-nowrap text-center font-extrabold uppercase leading-[0.92] tracking-[-0.035em]"
        style="font-size: clamp(2.3rem, 9.4vw, 8.2rem)"
        aria-hidden="true"
      >
        <span class="text-white">BMW </span>
        <span class="text-[#1C69D4]">JAKARTA</span>
      </p>
    </div>

    <!-- Bottom Navigation Columns -->
    <div class="container-bmw border-t border-[#22262D] py-12">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <RouterLink to="/" class="inline-flex items-center gap-3">
            <img :src="siteConfig.logoUrl" alt="BMW" class="h-9 w-9 object-contain" />
            <span class="font-display text-lg font-bold text-white">
              BMW <span class="text-[#1C69D4]">Jakarta</span>
            </span>
          </RouterLink>
          <p class="mt-4 max-w-[36ch] text-xs leading-relaxed text-[#9CA3AF]">
            {{ siteConfig.dealerName }}. Layanan resmi penjualan, konsultasi pembiayaan,
            Showroom &amp; Home Test Drive, serta purna jual BMW di wilayah Jakarta.
          </p>
          <div class="mt-5 flex flex-wrap items-center gap-2">
            <a
              :href="buildGeneralInquiryUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-[8px] border border-[#2A2F38] bg-[#181B20] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#1C69D4] tabular-nums"
            >
              WA {{ siteConfig.consultant.phoneDisplay }}
            </a>
            <a
              v-for="social in siteConfig.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="rounded-[8px] border border-[#2A2F38] bg-[#181B20] px-3 py-1.5 text-xs font-medium text-[#9CA3AF] hover:border-[#1C69D4] hover:text-white"
            >
              {{ social.name }}
            </a>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-8 lg:col-span-8">
          <div>
            <h3 class="text-sm font-semibold text-white">Explore</h3>
            <ul class="mt-4 space-y-2.5 text-xs text-[#9CA3AF]">
              <li><RouterLink to="/models" class="hover:text-white">All BMW Models</RouterLink></li>
              <li><RouterLink to="/pricelist" class="hover:text-white">Pricelist OTR Jakarta</RouterLink></li>
              <li><RouterLink to="/models?family=BMW%20i" class="hover:text-white">BMW i (Electric)</RouterLink></li>
              <li><RouterLink to="/models?family=BMW%20M" class="hover:text-white">BMW M Performance</RouterLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-white">Experience</h3>
            <ul class="mt-4 space-y-2.5 text-xs text-[#9CA3AF]">
              <li><RouterLink to="/test-drive" class="hover:text-white">Book a Test Drive</RouterLink></li>
              <li><RouterLink to="/credit-simulation" class="hover:text-white">Simulasi Kredit</RouterLink></li>
              <li><RouterLink to="/promo" class="hover:text-white">Promo &amp; Penawaran</RouterLink></li>
              <li><RouterLink to="/after-sales" class="hover:text-white">Service &amp; Warranty</RouterLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-white">Discover</h3>
            <ul class="mt-4 space-y-2.5 text-xs text-[#9CA3AF]">
              <li><RouterLink to="/about" class="hover:text-white">Tentang BMW Jakarta</RouterLink></li>
              <li><RouterLink to="/news" class="hover:text-white">News &amp; Articles</RouterLink></li>
              <li><RouterLink to="/contact" class="hover:text-white">Hubungi Consultant</RouterLink></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#22262D] pt-6 text-xs text-[#6B7280]">
        <p>© {{ new Date().getFullYear() }} {{ siteConfig.brandName }}. Seluruh hak cipta dilindungi.</p>
        <p>BMW Service Inclusive · BMW Warranty · BMW Tire Coverage</p>
      </div>
    </div>
  </footer>
</template>
