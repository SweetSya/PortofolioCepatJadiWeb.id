<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  X,
  Phone,
  Search,
  Calculator,
  Calendar,
  MapPin,
  Wrench,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { models } from '@/data/models'
import { formatRupiah } from '@/utils/format'
import { useLocationOtr } from '@/composables/useLocationOtr'
import { useModal } from '@/composables/useModal'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'

const route = useRoute()
const { currentLocation, getOtrPrice } = useLocationOtr()
const { modalState, openCreditModal, toggleMobileMenu } = useModal()

const isAtTop = ref(true)
const isScrolled = ref(false)
const productMenuOpen = ref(false)
const activeMegaTab = ref('Semua')
let closeTimer = null

const megaTabs = [
  { key: 'Semua', label: 'Semua Model' },
  { key: 'BEV', label: 'Electric (BEV)' },
  { key: 'DM-i Hybrid', label: 'Super Hybrid (DM-i)' },
  { key: 'SUV', label: 'SUV' },
  { key: 'MPV', label: 'MPV' },
]

const filteredMegaModels = computed(() => {
  if (activeMegaTab.value === 'Semua') return models
  if (activeMegaTab.value === 'BEV' || activeMegaTab.value === 'DM-i Hybrid') {
    return models.filter((m) => m.powertrain === activeMegaTab.value)
  }
  return models.filter((m) => m.bodyType === activeMegaTab.value)
})

const isHeroHeader = computed(
  () => (route.name === 'home' || route.path === '/') && !isScrolled.value && !productMenuOpen.value
)

const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'Product', to: '/product', isMega: true },
  { label: 'Promotion', to: '/promosi' },
  { label: 'Dealers', to: '/jaringan-dealer' },
  { label: 'Booking Service', to: '/booking-servis' },
  { label: 'About Us', to: '/tentang-kami' },
]

const drawerServices = [
  { label: 'Book A Test Drive', to: '/test-drive', icon: Calendar },
  { label: 'Konsultasi Pembelian', to: '/konsultasi-pembelian', icon: Phone },
  { label: 'Kalkulator Cicilan', to: '/kalkulator-cicilan', icon: Calculator },
  { label: 'Booking Service 3S', to: '/booking-servis', icon: Wrench },
  { label: 'Jaringan Dealer', to: '/jaringan-dealer', icon: MapPin },
]

function openProductMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  productMenuOpen.value = true
}

function scheduleCloseProductMenu() {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    productMenuOpen.value = false
  }, 160)
}

function toggleProductMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  productMenuOpen.value = !productMenuOpen.value
}

function closeProductMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  productMenuOpen.value = false
}

function handleScroll() {
  isAtTop.value = window.scrollY === 0
  isScrolled.value = window.scrollY > 48
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    if (productMenuOpen.value) closeProductMenu()
    if (modalState.mobileMenuOpen) toggleMobileMenu(false)
  }
}

watch(
  () => route.fullPath,
  () => {
    closeProductMenu()
    toggleMobileMenu(false)
  }
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  if (closeTimer) clearTimeout(closeTimer)
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="fixed inset-x-0 top-0 z-40" @mouseleave="scheduleCloseProductMenu">
    <!-- TopBar (White, visible when scrollY === 0, justify-between) -->
    <div
      class="relative z-30 w-full bg-white text-[#111317] transition-all duration-300 overflow-hidden"
      :class="
        isAtTop
          ? 'max-h-11 opacity-100 border-b border-[#E5E7EB]'
          : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
      "
    >
      <div
        class="container-byd flex h-9 items-center justify-between gap-4 text-[12px] font-medium"
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="truncate font-semibold text-[#111317]">
            {{ siteConfig.dealerName }}
          </span>
          <span class="hidden md:inline text-[#D1D5DB]">|</span>
          <span class="hidden md:inline text-[#4B5563]">
            OTR Aktif: <strong class="text-[#D91E2A]">{{ currentLocation.label }}</strong>
          </span>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <RouterLink
            to="/jaringan-dealer"
            class="hidden sm:inline-flex items-center gap-1 text-[#4B5563] hover:text-[#D91E2A] transition-colors"
          >
            <MapPin :size="13" :stroke-width="1.75" />
            <span>Cek Dealer</span>
          </RouterLink>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-semibold text-[#111317] hover:text-[#D91E2A] transition-colors tabular-nums"
          >
            <Phone :size="13" :stroke-width="1.75" class="text-[#D91E2A]" />
            <span>{{ siteConfig.contact.phoneDisplay }}</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main Header (Crisp Solid White, subtle top gradient only on Hero scrollY=0) -->
    <header
      class="relative z-20 transition-colors duration-250"
      :class="
        isHeroHeader
          ? 'bg-gradient-to-b from-[#111317]/75 to-transparent border-b border-white/20'
          : 'bg-white border-b border-[#E5E7EB] shadow-[0_6px_24px_rgba(17,19,23,0.04)]'
      "
    >
      <div class="container-byd flex h-[76px] items-center justify-between gap-6">
        <!-- Official BYD SVG Logo -->
        <RouterLink
          to="/"
          class="inline-flex items-center gap-3 transition-opacity hover:opacity-90"
          aria-label="BYD Jakarta Beranda"
          @mouseenter="closeProductMenu"
        >
          <img
            :src="siteConfig.logoUrl"
            alt="BYD"
            class="h-6 sm:h-[26px] w-auto object-contain"
          />
          <span
            class="h-4 w-px"
            :class="isHeroHeader ? 'bg-white/40' : 'bg-[#D1D5DB]'"
            aria-hidden="true"
          />
          <span
            class="text-sm font-semibold tracking-wide"
            :class="isHeroHeader ? 'text-white' : 'text-[#111317]'"
          >
            {{ siteConfig.brandMarkRight }}
          </span>
        </RouterLink>

        <!-- Desktop Navigation (Clean & Relaxed Font) -->
        <nav aria-label="Navigasi utama" class="hidden lg:flex items-center gap-7">
          <template v-for="item in primaryNav" :key="item.to">
            <button
              v-if="item.isMega"
              type="button"
              class="inline-flex items-center gap-1.5 py-2 text-[0.9rem] font-medium transition-colors cursor-pointer"
              :class="[
                isHeroHeader
                  ? 'text-white/90 hover:text-white'
                  : 'text-[#4B5563] hover:text-[#111317]',
                productMenuOpen || route.path.startsWith('/product')
                  ? isHeroHeader
                    ? '!text-white font-semibold'
                    : '!text-[#D70C19] font-semibold'
                  : '',
              ]"
              :aria-expanded="productMenuOpen"
              aria-controls="byd-product-megamenu"
              @mouseenter="openProductMenu"
              @click="toggleProductMenu"
            >
              <span>{{ item.label }}</span>
              <ChevronDown
                :size="15"
                :stroke-width="1.75"
                class="transition-transform duration-200"
                :class="productMenuOpen ? 'rotate-180' : ''"
              />
            </button>

            <RouterLink
              v-else
              :to="item.to"
              class="py-2 text-[0.9rem] font-medium transition-colors"
              :class="[
                isHeroHeader
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#4B5563] hover:text-[#111317]',
                route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
                  ? isHeroHeader
                    ? '!text-white font-semibold'
                    : '!text-[#D70C19] font-semibold'
                  : '',
              ]"
              @mouseenter="closeProductMenu"
            >
              {{ item.label }}
            </RouterLink>
          </template>
        </nav>

        <!-- Right Controls (Search + BYD Red Test Drive Pill + Staggered Menu Button) -->
        <div class="flex items-center gap-2.5" @mouseenter="closeProductMenu">
          <RouterLink
            to="/search"
            class="inline-flex h-[40px] w-[40px] items-center justify-center rounded-[10px] border transition-colors"
            :class="
              isHeroHeader
                ? 'border-white/25 bg-[#111317]/40 text-white hover:bg-[#111317]/65'
                : 'border-[#E5E7EB] bg-[#F5F6F8] text-[#4B5563] hover:border-[#D1D5DB] hover:text-[#111317]'
            "
            aria-label="Cari produk dan dealer"
          >
            <Search :size="16" :stroke-width="1.75" />
          </RouterLink>

          <RouterLink
            to="/test-drive"
            class="hidden sm:inline-flex items-center justify-center rounded-full bg-[#D70C19] px-5 py-2.5 text-[0.8125rem] font-semibold text-white hover:bg-[#B50914] transition-colors"
          >
            Test Drive
          </RouterLink>

          <button
            type="button"
            class="group inline-flex h-[40px] w-[40px] items-center justify-center rounded-[10px] border transition-colors cursor-pointer"
            :class="
              isHeroHeader
                ? 'border-white/25 bg-[#111317]/40 text-white hover:bg-[#111317]/65'
                : 'border-[#E5E7EB] bg-[#F5F6F8] text-[#111317] hover:border-[#D1D5DB]'
            "
            :aria-expanded="modalState.mobileMenuOpen"
            aria-label="Buka menu navigasi"
            @click="toggleMobileMenu()"
          >
            <span class="flex w-[18px] flex-col items-end gap-[4.5px]" aria-hidden="true">
              <span
                class="h-[1.75px] w-[10px] rounded-full bg-current transition-all duration-200 group-hover:w-[18px]"
              />
              <span class="h-[1.75px] w-[18px] rounded-full bg-current transition-all duration-200" />
              <span
                class="h-[1.75px] w-[14px] rounded-full bg-current transition-all duration-200 group-hover:w-[10px]"
              />
            </span>
          </button>
        </div>
      </div>
    </header>

    <!-- Desktop Full-Width Product Mega-Menu (Crisp White Solid, BYD Red Dot-Tabs + Vehicle Images) -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="productMenuOpen"
        id="byd-product-megamenu"
        class="hidden lg:block relative z-10 w-full border-b border-[#E5E7EB] bg-white shadow-[0_24px_60px_rgba(17,19,23,0.12)]"
        @mouseenter="openProductMenu"
      >
        <div class="container-byd py-7">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
            <div class="flex flex-wrap items-center gap-6" role="tablist">
              <button
                v-for="tab in megaTabs"
                :key="tab.key"
                type="button"
                role="tab"
                :aria-selected="activeMegaTab === tab.key"
                class="relative inline-flex items-center gap-2 pb-3 text-[0.8125rem] font-semibold transition-colors cursor-pointer"
                :class="
                  activeMegaTab === tab.key
                    ? 'text-[#111317]'
                    : 'text-[#6B7280] hover:text-[#111317]'
                "
                @click="activeMegaTab = tab.key"
              >
                <span
                  class="h-1.5 w-1.5 rounded-full"
                  :class="activeMegaTab === tab.key ? 'bg-[#D70C19]' : 'bg-[#CBD5E1]'"
                />
                <span>{{ tab.label }}</span>
                <span
                  v-if="activeMegaTab === tab.key"
                  class="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#D70C19]"
                />
              </button>
            </div>

            <div class="flex items-center gap-5 text-xs font-semibold">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 text-[#4B5563] hover:text-[#D91E2A] cursor-pointer"
                @click="
                  closeProductMenu();
                  openCreditModal()
                "
              >
                <Calculator :size="14" :stroke-width="1.75" />
                <span>Kalkulator Cicilan</span>
              </button>
              <RouterLink
                to="/product"
                class="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#F5F6F8] px-4 py-1.5 text-xs font-semibold text-[#111317] hover:border-[#D70C19] hover:text-[#D70C19] transition-colors"
                @click="closeProductMenu"
              >
                <span>Semua Produk</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </RouterLink>
            </div>
          </div>

          <div class="mt-4 grid grid-cols-4 gap-x-7 gap-y-1">
            <RouterLink
              v-for="model in filteredMegaModels"
              :key="model.id"
              :to="`/product/${model.slug}`"
              class="group flex items-center gap-3.5 border-b border-[#E5E7EB] py-3.5 transition-colors duration-200 hover:border-[#D70C19]"
              @click="closeProductMenu"
            >
              <div class="w-[104px] shrink-0 aspect-[16/10] overflow-hidden rounded-[8px] bg-[#111317]">
                <img
                  :src="model.image"
                  :alt="model.name"
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div class="min-w-0 flex-1">
                <span
                  class="inline-block text-[10px] font-semibold uppercase tracking-[0.06em]"
                  :class="model.powertrain === 'BEV' ? 'text-[#D70C19]' : 'text-[#1D4ED8]'"
                >
                  {{ model.powertrain }} · {{ model.bodyType }}
                </span>
                <p class="mt-1 truncate font-display text-sm font-semibold text-[#111317] group-hover:text-[#D70C19] transition-colors">
                  {{ model.name }}
                </p>
                <p class="mt-0.5 text-xs font-medium text-[#4B5563] tabular-nums">
                  {{ formatRupiah(getOtrPrice(model.basePriceJakarta)) }}
                </p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </div>

  <!-- Backdrop Scrim when Product Mega-Menu is Open -->
  <Transition name="fade">
    <div
      v-if="productMenuOpen"
      class="hidden lg:block fixed inset-0 z-30 bg-[#111317]/35"
      aria-hidden="true"
      @click="closeProductMenu"
    />
  </Transition>

  <!-- Slide-Over Navigation Drawer (White Solid; Mobile Product navigates to /product) -->
  <Transition name="fade">
    <div
      v-if="modalState.mobileMenuOpen"
      class="fixed inset-0 z-50 flex justify-end bg-[#111317]/50"
      @click.self="toggleMobileMenu(false)"
    >
      <aside
        class="flex h-full w-full max-w-[380px] flex-col justify-between border-l border-[#E5E7EB] bg-white p-7 overflow-y-auto shadow-[0_24px_64px_rgba(17,19,23,0.18)]"
        aria-label="Menu navigasi lengkap"
      >
        <div>
          <div class="flex items-center justify-between border-b border-[#E5E7EB] pb-5">
            <div class="inline-flex items-center gap-2.5">
              <img :src="siteConfig.logoUrl" alt="BYD" class="h-[22px] w-auto object-contain" />
              <span class="h-3.5 w-px bg-[#D1D5DB]" aria-hidden="true" />
              <span class="text-sm font-semibold text-[#111317]">{{ siteConfig.brandMarkRight }}</span>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-[#F5F6F8] text-[#111317] hover:border-[#D1D5DB] cursor-pointer"
              aria-label="Tutup menu"
              @click="toggleMobileMenu(false)"
            >
              <X :size="18" :stroke-width="1.75" />
            </button>
          </div>

          <div class="mt-6 flex flex-col gap-1">
            <RouterLink
              v-for="item in primaryNav"
              :key="item.to"
              :to="item.to"
              class="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-[0.95rem] font-medium transition-colors"
              :class="
                route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
                  ? 'bg-[#FEF2F2] text-[#D70C19] font-semibold'
                  : 'text-[#4B5563] hover:bg-[#F5F6F8] hover:text-[#111317]'
              "
            >
              <span>{{ item.label }}</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" class="opacity-50" />
            </RouterLink>
          </div>

          <div class="mt-6 border-t border-[#E5E7EB] pt-6">
            <p class="px-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">
              Layanan BYD Jakarta
            </p>
            <div class="mt-3 flex flex-col gap-1.5">
              <RouterLink
                v-for="srv in drawerServices"
                :key="srv.to"
                :to="srv.to"
                class="flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-sm font-medium text-[#111317] hover:bg-[#F5F6F8]"
              >
                <component :is="srv.icon" :size="16" :stroke-width="1.75" class="text-[#D91E2A]" />
                <span>{{ srv.label }}</span>
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="mt-8 rounded-[16px] border border-[#E5E7EB] bg-[#F5F6F8] p-5">
          <p class="text-sm font-semibold text-[#111317]">Hotline BYD Jakarta</p>
          <p class="mt-1 text-xs leading-relaxed text-[#4B5563]">
            {{ siteConfig.contact.hqAddress }}
          </p>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary-red mt-4 w-full text-center"
          >
            <Phone :size="14" :stroke-width="1.75" />
            <span>{{ siteConfig.contact.phoneDisplay }}</span>
          </a>
        </div>
      </aside>
    </div>
  </Transition>
</template>
