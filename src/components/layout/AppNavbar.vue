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
  { key: 'SUV & Hybrid', label: 'SUV & Hybrid' },
  { key: 'MPV & City Car', label: 'MPV & City Car' },
  { key: 'Commercial', label: 'Commercial / Niaga' },
  { key: 'Electric', label: 'Electric (BEV)' },
]

const filteredMegaModels = computed(() => {
  const list =
    activeMegaTab.value === 'Semua'
      ? models
      : models.filter((m) => m.category === activeMegaTab.value)
  return list.slice(0, 8)
})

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
  { label: 'Daftar Harga OTR Ketapang', to: '/pricelist', icon: FileSpreadsheet },
  { label: 'Book Test Drive', to: '/test-drive', icon: Calendar },
  { label: 'Simulasi Kredit DP Ringan', to: '/credit-simulation', icon: Calculator },
  { label: 'Garansi SHVS & Servis 3S', to: '/after-sales', icon: ShieldCheck },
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
  isScrolled.value = window.scrollY > 36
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
    <!-- TopBar (Pure White when scrollY === 0, justify-between) -->
    <div
      class="relative z-30 w-full bg-white text-[#14171C] transition-all duration-300 overflow-hidden"
      :class="
        isAtTop
          ? 'max-h-11 opacity-100 border-b border-[#D8DDE6]'
          : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
      "
    >
      <div
        class="container-suzuki flex h-9 items-center justify-between gap-4 text-[12px] font-medium"
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="truncate font-semibold text-[#14171C]">{{ siteConfig.dealerName }}</span>
          <span class="hidden md:inline text-[#C5CDD9]">|</span>
          <span class="hidden md:inline text-[#4F5663]">
            Ketapang &amp; Kayong Utara · Ready Stock &amp; DP Ringan 15%
          </span>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <RouterLink
            to="/pricelist"
            class="hidden sm:inline-flex items-center gap-1 text-[#4F5663] hover:text-[#0B56CC] transition-colors"
          >
            <span>Pricelist OTR</span>
          </RouterLink>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-semibold text-[#14171C] hover:text-[#0B56CC] transition-colors tabular-nums"
          >
            <Phone :size="13" :stroke-width="1.85" class="text-[#0B56CC]" />
            <span>{{ siteConfig.consultant.phoneDisplay }}</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Main Swiss Studio Navbar -->
    <header
      class="relative z-20 transition-all duration-300"
      :class="
        isScrolled || modelsMenuOpen
          ? 'bg-white border-b border-[#D8DDE6] shadow-[0_6px_24px_rgba(20,23,28,0.06)]'
          : 'bg-[#E5E8EE]/95 border-b border-[#D8DDE6]/70'
      "
    >
      <div class="container-suzuki flex h-[70px] items-center justify-between gap-6">
        <!-- Official Suzuki Logo + Ketapang -->
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2.5 transition-opacity hover:opacity-85"
          aria-label="Suzuki Ketapang Beranda"
          @mouseenter="closeModelsMenu"
        >
          <img
            :src="siteConfig.logoUrl"
            alt="Suzuki"
            class="h-6 w-auto shrink-0 object-contain sm:h-7"
          />
          <span class="h-4 w-[1px] bg-[#C5CDD9]" aria-hidden="true" />
          <span class="font-display text-[0.95rem] font-semibold tracking-tight text-[#14171C]">
            Ketapang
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
                  ? 'text-[#0B56CC] font-semibold'
                  : 'text-[#4F5663] hover:text-[#14171C]'
              "
              :aria-expanded="modelsMenuOpen"
              aria-controls="suzuki-models-megamenu"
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
                  ? 'text-[#0B56CC] font-semibold'
                  : 'text-[#4F5663] hover:text-[#14171C]'
              "
              @mouseenter="closeModelsMenu"
            >
              {{ item.label }}
            </RouterLink>
          </template>
        </nav>

        <!-- Right Controls: Solid Charcoal Pill CTA + Staggered 3-Line Menu Button -->
        <div class="flex items-center gap-2.5" @mouseenter="closeModelsMenu">
          <RouterLink
            to="/test-drive"
            class="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1B1E23] px-5 py-2.5 text-[0.8125rem] font-semibold text-white hover:bg-[#0B56CC] transition-colors"
          >
            <span>Book Test Drive</span>
          </RouterLink>

          <button
            type="button"
            class="group inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#0B56CC] text-white hover:bg-[#00358E] transition-colors cursor-pointer"
            :aria-expanded="modalState.mobileMenuOpen"
            aria-label="Buka menu navigasi"
            @click="toggleMobileMenu()"
          >
            <span class="flex w-[16px] flex-col items-end gap-[4px]" aria-hidden="true">
              <span
                class="h-[1.75px] w-[9px] rounded-full bg-current transition-all duration-200 group-hover:w-[16px]"
              />
              <span class="h-[1.75px] w-[16px] rounded-full bg-current transition-all duration-200" />
              <span
                class="h-[1.75px] w-[12px] rounded-full bg-current transition-all duration-200 group-hover:w-[9px]"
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
        id="suzuki-models-megamenu"
        class="hidden lg:block relative z-10 w-full border-b border-[#D8DDE6] bg-white shadow-[0_24px_60px_rgba(20,23,28,0.12)]"
        @mouseenter="openModelsMenu"
      >
        <div class="container-suzuki py-7">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8DDE6] pb-4">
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
                    ? 'text-[#14171C]'
                    : 'text-[#8C93A0] hover:text-[#14171C]'
                "
                @click="activeMegaTab = tab.key"
              >
                <span
                  class="h-1.5 w-1.5 rounded-full"
                  :class="activeMegaTab === tab.key ? 'bg-[#0B56CC]' : 'bg-[#C5CDD9]'"
                />
                <span>{{ tab.label }}</span>
                <span
                  v-if="activeMegaTab === tab.key"
                  class="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#0B56CC]"
                />
              </button>
            </div>

            <div class="flex items-center gap-5 text-xs font-semibold">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 text-[#4F5663] hover:text-[#0B56CC] cursor-pointer"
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
                class="text-[#4F5663] hover:text-[#0B56CC]"
                @click="closeModelsMenu"
              >
                Pricelist OTR
              </RouterLink>
              <RouterLink
                to="/models"
                class="inline-flex items-center gap-1 rounded-full border border-[#D8DDE6] bg-[#F2F4F7] px-3.5 py-1.5 text-xs font-semibold text-[#14171C] hover:border-[#0B56CC] hover:text-[#0B56CC] transition-colors"
                @click="closeModelsMenu"
              >
                <span>Semua 10 Model</span>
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
              class="group flex items-center gap-3.5 border-b border-[#D8DDE6] py-3.5 transition-colors duration-200 hover:border-[#0B56CC]"
              @click="closeModelsMenu"
            >
              <div class="w-[96px] shrink-0 aspect-[16/10] overflow-hidden rounded-[8px] bg-[#E5E8EE]">
                <img
                  :src="model.image"
                  :alt="model.name"
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div class="min-w-0 flex-1">
                <span
                  class="inline-block text-[10px] font-semibold uppercase tracking-[0.05em]"
                  :class="model.category === 'Commercial' ? 'text-[#E30613]' : 'text-[#0B56CC]'"
                >
                  {{ model.category }} · {{ model.variantCount }} Tipe
                </span>
                <p class="mt-0.5 truncate font-display text-sm font-semibold text-[#14171C] group-hover:text-[#0B56CC] transition-colors">
                  {{ model.name }}
                </p>
                <p class="mt-0.5 text-xs font-semibold text-[#4F5663] tabular-nums">
                  Mulai {{ formatRupiah(model.otrPriceStart) }}
                </p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </Transition>
  </div>

  <!-- Backdrop Scrim for Desktop Mega-Menu -->
  <Transition name="fade">
    <div
      v-if="modelsMenuOpen"
      class="hidden lg:block fixed inset-0 z-30 bg-[#14171C]/30"
      aria-hidden="true"
      @click="closeModelsMenu"
    />
  </Transition>

  <!-- Slide-Over Mobile / Full Navigation Drawer -->
  <Transition name="fade">
    <div
      v-if="modalState.mobileMenuOpen"
      class="fixed inset-0 z-50 flex justify-end bg-[#14171C]/50"
      @click.self="toggleMobileMenu(false)"
    >
      <aside
        class="flex h-full w-full max-w-[380px] flex-col justify-between border-l border-[#D8DDE6] bg-white p-7 overflow-y-auto shadow-[0_24px_64px_rgba(20,23,28,0.22)]"
        aria-label="Menu lengkap Suzuki Ketapang"
      >
        <div>
          <div class="flex items-center justify-between border-b border-[#D8DDE6] pb-5">
            <div class="inline-flex items-center gap-2.5">
              <img :src="siteConfig.logoUrl" alt="Suzuki" class="h-6 w-auto object-contain" />
              <span class="font-display text-sm font-bold text-[#14171C]">Ketapang</span>
            </div>
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8DDE6] bg-[#F2F4F7] text-[#14171C] hover:border-[#0B56CC] cursor-pointer"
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
                  ? 'bg-[#ECF3FF] text-[#0B56CC] font-semibold'
                  : 'text-[#4F5663] hover:bg-[#F2F4F7] hover:text-[#14171C]'
              "
            >
              <span>{{ item.label }}</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" class="opacity-50" />
            </RouterLink>
            <RouterLink
              to="/contact"
              class="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-[0.95rem] font-medium transition-colors"
              :class="
                route.path === '/contact'
                  ? 'bg-[#ECF3FF] text-[#0B56CC] font-semibold'
                  : 'text-[#4F5663] hover:bg-[#F2F4F7] hover:text-[#14171C]'
              "
            >
              <span>Kontak &amp; Lokasi</span>
              <ArrowUpRight :size="15" :stroke-width="1.75" class="opacity-50" />
            </RouterLink>
          </div>

          <div class="mt-6 border-t border-[#D8DDE6] pt-6">
            <p class="px-3.5 text-xs font-semibold text-[#8C93A0]">Layanan Cepat</p>
            <div class="mt-3 flex flex-col gap-1.5">
              <RouterLink
                v-for="srv in drawerServices"
                :key="srv.to"
                :to="srv.to"
                class="flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-sm font-medium text-[#14171C] hover:bg-[#F2F4F7]"
              >
                <component :is="srv.icon" :size="16" :stroke-width="1.75" class="text-[#0B56CC]" />
                <span>{{ srv.label }}</span>
              </RouterLink>
            </div>
          </div>
        </div>

        <div class="mt-8 rounded-[16px] border border-[#D8DDE6] bg-[#F2F4F7] p-5">
          <p class="text-sm font-semibold text-[#14171C]">{{ siteConfig.consultant.name }}</p>
          <p class="mt-1 text-xs leading-relaxed text-[#4F5663]">
            {{ siteConfig.showroom.address }}
          </p>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-suzuki-blue mt-4 w-full text-center text-xs"
          >
            <Phone :size="14" :stroke-width="1.75" />
            <span>WhatsApp {{ siteConfig.consultant.phoneDisplay }}</span>
          </a>
        </div>
      </aside>
    </div>
  </Transition>
</template>
