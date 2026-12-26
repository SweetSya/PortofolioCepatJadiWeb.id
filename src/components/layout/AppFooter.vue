<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowUp, Phone, Mail, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'

const newsletterEmail = ref('')
const subscribed = ref(false)

function handleSubscribe() {
  if (!newsletterEmail.value.trim()) return
  subscribed.value = true
  newsletterEmail.value = ''
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="border-t border-[#E6E8EC] bg-[#F5F6F8] text-[#0D0E10]">
    <div class="container-showroom py-16 lg:py-20">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <!-- Brand Column -->
        <div class="lg:col-span-4">
          <RouterLink
            to="/"
            class="inline-flex items-center transition-opacity hover:opacity-80"
            aria-label="OMODA JAECOO Beranda"
          >
            <img
              :src="siteConfig.logoUrl"
              :alt="siteConfig.brandName"
              class="h-7 w-auto object-contain brightness-0"
            />
          </RouterLink>
          <p class="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#525866]">
            {{ siteConfig.dealerName }}. Menghadirkan lini SUV listrik &amp; Super Hybrid modern
            dengan layanan 3S resmi, promo terbaik, dan pengalaman pembelian yang tenang.
          </p>

          <div class="mt-6 flex flex-wrap gap-2">
            <a
              v-for="social in siteConfig.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-[#0D0E10] border border-[#E6E8EC] hover:border-[#0D0E10] transition-colors"
            >
              <span>{{ social.name }}</span>
              <ArrowUpRight :size="13" :stroke-width="1.75" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="lg:col-span-2">
          <h3 class="text-sm font-semibold text-[#0D0E10]">Eksplorasi</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-[#525866]">
            <li><RouterLink to="/" class="hover:text-[#0D0E10]">Home</RouterLink></li>
            <li><RouterLink to="/profile" class="hover:text-[#0D0E10]">Profile</RouterLink></li>
            <li><RouterLink to="/models" class="hover:text-[#0D0E10]">Models</RouterLink></li>
            <li><RouterLink to="/promo" class="hover:text-[#0D0E10]">Promo</RouterLink></li>
            <li><RouterLink to="/gallery" class="hover:text-[#0D0E10]">Gallery</RouterLink></li>
            <li><RouterLink to="/newsroom" class="hover:text-[#0D0E10]">Newsroom</RouterLink></li>
          </ul>
        </div>

        <!-- Services -->
        <div class="lg:col-span-2">
          <h3 class="text-sm font-semibold text-[#0D0E10]">Layanan</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-[#525866]">
            <li><RouterLink to="/test-drive" class="hover:text-[#0D0E10]">Book Test Drive</RouterLink></li>
            <li>
              <RouterLink to="/credit-calculator" class="hover:text-[#0D0E10]">
                Simulasi Cicilan
              </RouterLink>
            </li>
            <li><RouterLink to="/dealers" class="hover:text-[#0D0E10]">Jaringan Dealer</RouterLink></li>
            <li><RouterLink to="/contact" class="hover:text-[#0D0E10]">Hubungi Sales</RouterLink></li>
          </ul>
        </div>

        <!-- Contact & Newsletter -->
        <div class="lg:col-span-4">
          <h3 class="text-sm font-semibold text-[#0D0E10]">Showroom Utama</h3>
          <ul class="mt-4 space-y-3 text-sm text-[#525866]">
            <li class="flex items-start gap-2.5">
              <MapPin :size="16" :stroke-width="1.75" class="mt-0.5 shrink-0 text-[#0D0E10]" />
              <span>{{ siteConfig.contact.address }}</span>
            </li>
            <li class="flex items-center gap-2.5">
              <Phone :size="16" :stroke-width="1.75" class="shrink-0 text-[#0D0E10]" />
              <a
                :href="buildGeneralInquiryUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="font-medium text-[#0D0E10] hover:underline tabular-nums"
              >
                {{ siteConfig.contact.phoneDisplay }}
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              <Mail :size="16" :stroke-width="1.75" class="shrink-0 text-[#0D0E10]" />
              <span>{{ siteConfig.contact.email }}</span>
            </li>
          </ul>

          <div class="mt-6">
            <p class="text-xs font-semibold text-[#0D0E10]">Info Promo &amp; Unit Terbaru</p>
            <form
              v-if="!subscribed"
              class="mt-2.5 flex gap-2"
              @submit.prevent="handleSubscribe"
            >
              <input
                v-model="newsletterEmail"
                type="email"
                required
                placeholder="Masukkan email Anda"
                class="h-11 flex-1 rounded-full bg-white px-4 text-sm text-[#0D0E10] border border-[#E6E8EC] placeholder:text-[#667085] focus:border-[#0D0E10] focus:outline-none"
              />
              <button type="submit" class="btn-pill-dark !py-2.5 !px-5 text-xs">
                Daftar
              </button>
            </form>
            <div
              v-else
              class="mt-2.5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#1F6F5B] border border-[#E6E8EC]"
            >
              <CheckCircle2 :size="15" :stroke-width="1.75" />
              <span>Terima kasih! Info promo terbaru akan dikirim ke email Anda.</span>
            </div>
          </div>
        </div>
      </div>

      <div
        class="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E6E8EC] pt-6 text-xs text-[#667085] sm:flex-row sm:items-center"
      >
        <p>© {{ new Date().getFullYear() }} {{ siteConfig.dealerName }}. Seluruh hak cipta dilindungi.</p>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-[#0D0E10] border border-[#E6E8EC] hover:border-[#0D0E10] transition-colors cursor-pointer"
          @click="scrollToTop"
        >
          <span>Kembali ke Atas</span>
          <ArrowUp :size="14" :stroke-width="1.75" />
        </button>
      </div>
    </div>
  </footer>
</template>
