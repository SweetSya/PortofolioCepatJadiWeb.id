<script setup>
import { RouterLink } from 'vue-router'
import { ArrowUpRight, Phone, MapPin } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
</script>

<template>
  <!-- Signature Full Suzuki Cobalt Blue Footer (Adapted directly from Swiss Studio Reference) -->
  <footer class="relative overflow-hidden bg-[#0D4FB8] text-white">
    <!-- Top Fine Tick Divider -->
    <div class="container-suzuki pt-6">
      <div class="tick-divider-dark" aria-hidden="true" />
    </div>

    <!-- Subtle Geometric Compass Watermark in Bottom-Left -->
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      class="pointer-events-none absolute -bottom-16 -left-10 h-64 w-64 text-white/[0.06] sm:h-80 sm:w-80"
      fill="none"
      stroke="currentColor"
      stroke-width="8"
    >
      <circle cx="120" cy="120" r="96" />
      <circle cx="120" cy="120" r="34" />
      <line x1="120" y1="8" x2="120" y2="232" />
      <line x1="8" y1="120" x2="232" y2="120" />
    </svg>

    <div class="container-suzuki relative z-10 pt-10 pb-12 lg:pt-14 lg:pb-14">
      <!-- Top Row: Brand Pill + Social Links -->
      <div class="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 sm:flex-row sm:items-start">
        <div class="max-w-sm">
          <RouterLink to="/" class="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2">
            <img :src="siteConfig.logoUrl" alt="Suzuki" class="h-5 w-auto object-contain" />
            <span class="h-3.5 w-[1px] bg-[#D8DDE6]" />
            <span class="font-display text-xs font-bold text-[#14171C]">Ketapang</span>
          </RouterLink>
          <p class="mt-4 text-xs leading-relaxed text-white/80">
            {{ siteConfig.dealerName }} — layanan resmi penjualan tunai, kredit DP ringan,
            armada niaga, test drive, serta purna jual 3S di Ketapang &amp; Kayong Utara,
            Kalimantan Barat.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <a
            v-for="social in siteConfig.socials"
            :key="social.name"
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white hover:text-[#0D4FB8] transition-colors"
          >
            <span>{{ social.name }}</span>
            <ArrowUpRight :size="12" :stroke-width="2" />
          </a>
        </div>
      </div>

      <!-- Main Footer Grid -->
      <div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <!-- Contact Lead Column -->
        <div class="lg:col-span-5">
          <p class="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
            Kontak Sales Resmi
          </p>
          <a
            :href="`mailto:${siteConfig.consultant.email}`"
            class="mt-2 inline-block font-display text-xl font-bold text-white hover:underline sm:text-2xl"
          >
            {{ siteConfig.consultant.email }}
          </a>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <a
              :href="buildGeneralInquiryUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0D4FB8] hover:bg-[#ECF3FF] transition-colors tabular-nums"
            >
              <Phone :size="14" :stroke-width="2" />
              <span>WA {{ siteConfig.consultant.phoneDisplay }}</span>
            </a>
          </div>
        </div>

        <!-- 3 Navigation & Address Columns -->
        <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h3 class="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
              Model Suzuki
            </h3>
            <ul class="mt-4 space-y-2.5 text-xs text-white/90">
              <li><RouterLink to="/models" class="hover:underline">Semua 10 Model</RouterLink></li>
              <li><RouterLink to="/models?category=SUV%20%26%20Hybrid" class="hover:underline">SUV &amp; Hybrid</RouterLink></li>
              <li><RouterLink to="/models?category=Commercial" class="hover:underline">New Carry &amp; APV</RouterLink></li>
              <li><RouterLink to="/pricelist" class="hover:underline">Pricelist OTR Ketapang</RouterLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
              Layanan
            </h3>
            <ul class="mt-4 space-y-2.5 text-xs text-white/90">
              <li><RouterLink to="/test-drive" class="hover:underline">Book Test Drive</RouterLink></li>
              <li><RouterLink to="/credit-simulation" class="hover:underline">Simulasi Kredit</RouterLink></li>
              <li><RouterLink to="/promo" class="hover:underline">Promo &amp; DP Ringan</RouterLink></li>
              <li><RouterLink to="/after-sales" class="hover:underline">Servis 3S &amp; Garansi SHVS</RouterLink></li>
            </ul>
          </div>

          <div class="col-span-2 sm:col-span-1">
            <h3 class="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/65">
              Showroom Ketapang
            </h3>
            <p class="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/85">
              <MapPin :size="14" :stroke-width="1.85" class="mt-0.5 shrink-0 text-white/75" />
              <span>{{ siteConfig.showroom.address }}</span>
            </p>
            <RouterLink
              to="/contact"
              class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white hover:underline"
            >
              <span>Buka Peta &amp; Kontak</span>
              <ArrowUpRight :size="13" :stroke-width="2" />
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright -->
      <div
        class="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70"
      >
        <p>© {{ new Date().getFullYear() }} {{ siteConfig.brandName }}. Seluruh hak cipta dilindungi.</p>
        <p>Gratis Jasa Servis 50.000 km · Garansi Baterai SHVS 8 Tahun</p>
      </div>
    </div>
  </footer>
</template>
