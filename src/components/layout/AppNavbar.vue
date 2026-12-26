<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  X,
  Phone,
  Calculator,
  Calendar,
  FileSpreadsheet,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-vue-next'
import { siteConfig } from '@/config/site.config'
import { models } from '@/data/models'
import { formatRupiah } from '@/utils/format'
import { useModal } from '@/composables/useModal'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'

const route = useRoute()
const { modalState, openCreditModal, toggleMobileMenu } = useModal()

const isAtTop = ref(true)
const isScrolled = ref(false)
const modelsMenuOpen = ref(false)
const activeMegaTab = ref('Semua')
let closeTimer = null

const megaTabs = [
  { key: 'Semua', label: 'Semua Model' },
  { key: 'BMW i', label: 'BMW i (Electric)' },
  { key: 'BMW X', label: 'BMW X (SUV)' },
  { key: 'Sedan & Coupé', label: 'Sedan & Coupé' },
  { key: 'BMW M', label: 'BMW M' },
]

const filteredMegaModels = computed(() => {
  const list =
    activeMegaTab.value === 'Semua'
      ? models
      : models.filter((m) => m.family === activeMegaTab.value)
  return list.slice(0, 8)
})

const isFloatingCapsule = computed(
  () => (route.name === 'home' || route.path === '/') && !isScrolled.value && !modelsMenuOpen.value
)

const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'Models', to: '/models', isMega: true },
  { label: 'Pricelist', to: '/pricelist' },
  { label: 'Promo', to: '/promo' },
  { label: 'After Sales', to: '/after-sales' },
  { label: 'News', to: '/news' },
  { label: 'About', to: '/about' },
]

const drawerServices = [
  { label: 'Daftar Harga OTR Jakarta', to: '/pricelist', icon: FileSpreadsheet },
  { label: 'Book Showroom / Home Test Drive', to: '/test-drive', icon: Calendar },
  { label: 'Simulasi Kredit BMW', to: '/credit-simulation', icon: Calculator },
  { label: 'Service Inclusive & Warranty', to: '/after-sales', icon: ShieldCheck },
]

function openModelsMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  modelsMenuOpen.value = true
}

function scheduleCloseModelsMenu() {
  if (closeTimer) clearTimeout(closeTimer)
  closeTimer = setTimeout(() => {
    modelsMenuOpen.value = false
  }, 160)
}

function toggleModelsMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  modelsMenuOpen.value = !modelsMenuOpen.value
}

function closeModelsMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
  modelsMenuOpen.value = false
}

function handleScroll() {
  isAtTop.value = window.scrollY === 0
  isScrolled.value = window.scrollY > 48
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    if (modelsMenuOpen.value) closeModelsMenu()
    if (modalState.mobileMenuOpen) toggleMobileMenu(false)
  }
}

watch(
  () => route.fullPath,
  () => {
    closeModelsMenu()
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
  <div class="fixed inset-x-0 top-0 z-40" @mouseleave="scheduleCloseModelsMenu">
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
        class="container-bmw flex h-9 items-center justify-between gap-4 text-[12px] font-medium"
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="truncate font-semibold text-[#111317]">{{ siteConfig.dealerName }}</span>
          <span class="hidden md:inline text-[#D1D5DB]">|</span>
          <span class="hidden md:inline text-[#4B5563]">
            Home &amp; Showroom Test Drive · Ready Stock NIK 2026
          </span>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <RouterLink
            to="/pricelist"
            class="hidden sm:inline-flex items-center gap-1 text-[#4B5563] hover:text-[#1C69D4] transition-colors"
          >
            <span>Pricelist OTR</span>
          </RouterLink>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-semibold text-[#111317] hover:text-[#1C69D4] transition-colors tabular-nums"
          >
            <Phone :size="13" :stroke-width="1.75" class="text-[#1C69D4]" />
            <span>{{ siteConfig.consultant.phoneDisplay }}</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main Navbar: Floating White Capsule on Hero Top (REVEX media0), Sticky Full Bar on Scroll/Inner -->
    <header
      class="relative z-20 transition-all duration-300"
      :class="isFloatingCapsule ? 'pt-3.5 px-4 sm:px-6' : 'bg-white border-b border-[#E5E7EB] shadow-[0_6px_24px_rgba(17,19,23,0.05)]'"
    >
      <div
        class="mx-auto flex items-center justify-between gap-6 transition-all duration-300"
        :class="
          isFloatingCapsule
            ? 'max-w-[1232px] h-[68px] rounded-[14px] bg-white px-5 sm:px-6 shadow-[0_18px_45px_rgba(17,19,23,0.16)]'
            : 'container-bmw h-[74px]'
        "
      >
        <!-- Official BMW Roundel SVG + "BMW Jakarta" -->
        <RouterLink
          to="/"
          class="inline-flex items-center gap-3 transition-opacity hover:opacity-85"
          aria-label="BMW Jakarta Beranda"
          @mouseenter="closeModelsMenu"
        >
          <img
            :src="siteConfig.logoUrl"
            alt="BMW Logo"
            class="h-9 w-9 shrink-0 object-contain"
          />
          <span class="font-display text-[1.05rem] font-bold tracking-tight text-[#111317]">
            BMW <span class="text-[#1C69D4]">Jakarta</span>
          </span>
        </RouterLink>

        <!-- Desktop Navigation (Relaxed Normal-Case) -->
        <nav aria-label="Navigasi utama" class="hidden lg:flex items-center gap-6">
          <template v-for="item in primaryNav" :key="item.to">
            <button
              v-if="item.isMega"
              type="button"
              class="inline-flex items-center gap-1.5 py-2 text-[0.875rem] font-medium transition-colors cursor-pointer"
              :class="
                modelsMenuOpen || route.path.startsWith('/models')
                  ? 'text-[#1C69D4] font-semibold'
                  : 'text-[#4B5563] hover:text-[#111317]'
              "
              :aria-expanded="modelsMenuOpen"
              aria-controls="bmw-models-megamenu"
              @mouseenter="openModelsMenu"
              @click="toggleModelsMenu"
            >
              <span>{{ item.label }}</span>
              <ChevronDown
                :size="15"
                :stroke-width="1.75"
                class="transition-transform duration-200"
                :class="modelsMenuOpen ? 'rotate-180' : ''"
              />
            </button>

            <RouterLink
              v-else
              :to="item.to"
              class="py-2 text-[0.875rem] font-medium transition-colors"
              :class="
                route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
                  ? 'text-[#1C69D4] font-semibold'
                  : 'text-[#4B5563] hover:text-[#111317]'
              "
              @mouseenter="closeModelsMenu"
            >
              {{ item.label }}
            </RouterLink>
          </template>
        </nav>

        <!-- Right Controls (REVEX media0: Solid Black CTA + BMW Blue Square Menu Button) -->
        <div class="flex items-center gap-2.5" @mouseenter="closeModelsMenu">
          <RouterLink
            to="/test-drive"
            class="hidden sm:inline-flex items-center gap-2 rounded-[10px] bg-[#111317] px-5 py-2.5 text-[0.8125rem] font-semibold text-white hover:bg-[#232730] transition-colors"
          >
            <span>Test Drive</span>
            <ArrowRight :size="14" :stroke-width="1.75" />
          </RouterLink>

          <button
            type="button"
            class="group inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-[#1C69D4] text-white hover:bg-[#1452A8] transition-colors cursor-pointer"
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

    <!-- Desktop Full-Width Models Mega-Menu (Non-Card Editorial border-b list) -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="modelsMenuOpen"
        id="bmw-models-megamenu"
        class="hidden lg:block relative z-10 w-full border-b border-[#E5E7EB] bg-white shadow-[0_24px_60px_rgba(17,19,23,0.14)]"
        @mouseenter="openModelsMenu"
      >
        <div class="container-bmw py-7">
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
                  :class="activeMegaTab === tab.key ? 'bg-[#1C69D4]' : 'bg-[#CBD5E1]'"
                />
                <span>{{ tab.label }}</span>
                <span
                  v-if="activeMegaTab === tab.key"
                  class="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#1C69D4]"
                />
              </button>
            </div>

            <div class="flex items-center gap-5 text-xs font-semibold">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 text-[#4B5563] hover:text-[#1C69D4] cursor-pointer"
                @click="
                  closeModelsMenu();
                  openCreditModal()
                "
              >
                <Calculator :size="14" :stroke-width="1.75" />
                <span>Simulasi Kredit</span>
              </button>
              <RouterLink
                to="/pricelist"
                class="text-[#4B5563] hover:text-[#1C69D4]"
                @click="closeModelsMenu"
              >
                Pricelist OTR
              </RouterLink>
              <RouterLink
                to="/models"
                class="inline-flex items-center gap-1 rounded-[8px] border border-[#E5E7EB] bg-[#F6F7F9] px-3.5 py-1.5 text-xs font-semibold text-[#111317] hover:border-[#1C69D4] hover:text-[#1C69D4] transition-colors"
                @click="closeModelsMenu"
              >
                <span>Semua Model</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </RouterLink>
            </div>
          </div>

          <!-- Non-Card Editorial border-b Model List -->
          <div class="mt-4 grid grid-cols-4 gap-x-7 gap-y-1">
            <RouterLink
              v-for="model in filteredMegaModels"
              :key="model.id"
              :to="`/models/${model.slug}`"
              class="group flex items-center gap-3.5 border-b border-[#E5E7EB] py-3.5 transition-colors duration-200 hover:border-[#1C69D4]"
              @click="closeModelsMenu"
            >
              <div class="w-[100px] shrink-0 aspect-[16/10] overflow-hidden rounded-[8px] bg-[#F4F6F9]">
                <img
                  :src="model.image"
                  :alt="model.name"
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div class="min-w-0 flex-1">
                <span
                  class="inline-block text-[10px] font-semibold uppercase tracking-[0.05em]"
                  :class="model.family === 'BMW M' ? 'text-[#D91E2A]' : 'text-[#1C69D4]'"
                >
                  {{ model.family }} · {{ model.powertrain }}
                </span>
                <p class="mt-0.5 truncate font-display text-sm font-semibold text-[#111317] group-hover:text-[#1C69D4] transition-colors">
                  {{ model.name }}
                </p>
                <p class="mt-0.5 text-xs font-semibold text-[#4B5563] tabular-nums">
                  {{ formatRupiah(model.otrPriceJakarta) }}
                </p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </div>

  <!-- Backdrop Scrim when Desktop Models Mega-Menu is Open -->
  <Transition name="fade">
    <div
      v-if="modelsMenuOpen"
      class="hidden lg:block fixed inset-0 z-30 bg-[#111317]/35"
      aria-hidden="true"
      @click="closeModelsMenu"
    />
  </Transition>

  <!-- Slide-Over Navigation Drawer (Mobile: Models navigates directly to /models) -->
  <Transition name="fade">
    <div
      v-if="modalState.mobileMenuOpen"
      class="fixed inset-0 z-50 flex justify-end bg-[#111317]/55"
      @click.self="toggleMobileMenu(false)"
    >
      <aside
        class="flex h-full w-full max-w-[380px] flex-col justify-between border-l border-[#E5E7EB] bg-white p-7 overflow-y-auto shadow-[0_24px_64px_rgba(17,19,23,0.22)]"
        aria-label="Menu lengkap BMW Jakarta"
      >
        <div>
          <div class="flex items-center justify-between border-b border-[#E5E7EB] pb-5">
            <div class="inline-flex items-center gap-2.5">
              <img :src="siteConfig.logoUrl" alt="BMW" class="h-8 w-8 object-contain" />
              <span class="font-display text-base font-bold text-[#111317]">
                BMW <span class="text-[#1C69D4]">Jakarta</span>
              </span>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-[#F6F7F9] text-[#111317] hover:border-[#D1D5DB] cursor-pointer"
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
              class="flex items-center justify-between rounded-[10px] px-3.5 py-3 text-[0.95rem] font-medium transition-colors"
              :class="
                route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
                  ? 'bg-[#EFF6FF] text-[#1C69D4] font-semibold'
                  : 'text-[#4B5563] hover:bg-[#F6F7F9] hover:text-[#111317]'
              "
            >
              <span>{{ item.label }}</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" class="opacity-50" />
            </RouterLink>
            <RouterLink
              to="/contact"
              class="flex items-center justify-between rounded-[10px] px-3.5 py-3 text-[0.95rem] font-medium transition-colors"
              :class="
                route.path === '/contact'
                  ? 'bg-[#EFF6FF] text-[#1C69D4] font-semibold'
                  : 'text-[#4B5563] hover:bg-[#F6F7F9] hover:text-[#111317]'
              "
            >
              <span>Contact Us</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" class="opacity-50" />
            </RouterLink>
          </div>

          <div class="mt-6 border-t border-[#E5E7EB] pt-6">
            <p class="px-3.5 text-xs font-semibold text-[#6B7280]">Layanan Cepat</p>
            <div class="mt-3 flex flex-col gap-1.5">
              <RouterLink
                v-for="srv in drawerServices"
                :key="srv.to"
                :to="srv.to"
                class="flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-sm font-medium text-[#111317] hover:bg-[#F6F7F9]"
              >
                <component :is="srv.icon" :size="16" :stroke-width="1.75" class="text-[#1C69D4]" />
                <span>{{ srv.label }}</span>
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="mt-8 rounded-[16px] border border-[#E5E7EB] bg-[#F6F7F9] p-5">
          <p class="text-sm font-semibold text-[#111317]">{{ siteConfig.consultant.name }}</p>
          <p class="mt-1 text-xs leading-relaxed text-[#4B5563]">
            {{ siteConfig.showroom.address }}
          </p>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-bmw-blue mt-4 w-full text-center text-xs"
          >
            <Phone :size="14" :stroke-width="1.75" />
            <span>WhatsApp {{ siteConfig.consultant.phoneDisplay }}</span>
          </a>
        </div>
      </aside>
    </div>
  </Transition>
</template>
