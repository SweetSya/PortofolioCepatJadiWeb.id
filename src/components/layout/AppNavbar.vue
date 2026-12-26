<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import {
  X,
  Phone,
  Calculator,
  Calendar,
  MapPin,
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
const activeModelTab = ref('Semua')
let closeTimer = null

const modelTabs = [
  { key: 'Semua', label: 'Semua Model' },
  { key: 'BEV', label: 'Electric (BEV)' },
  { key: 'SHS Hybrid', label: 'Super Hybrid (SHS)' },
  { key: 'AWD', label: 'All-Wheel Drive (AWD)' },
]

const filteredMegaModels = computed(() => {
  if (activeModelTab.value === 'Semua') return models
  return models.filter((m) => m.category === activeModelTab.value)
})

const isHeroOverlay = computed(
  () =>
    (route.name === 'home' || route.path === '/') &&
    !isScrolled.value &&
    !modelsMenuOpen.value
)

const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'Models', to: '/models', isMega: true },
  { label: 'Promo', to: '/promo' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Newsroom', to: '/newsroom' },
  { label: 'Profile', to: '/profile' },
]

const drawerExtras = [
  { label: 'Book Test Drive', to: '/test-drive', icon: Calendar },
  { label: 'Simulasi Cicilan', to: '/credit-calculator', icon: Calculator },
  { label: 'Jaringan Dealer', to: '/dealers', icon: MapPin },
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
    <!-- TopBar (Visible only when scrollY === 0) -->
    <div
      class="relative z-30 w-full bg-white text-[#0D0E10] transition-all duration-300 overflow-hidden"
      :class="
        isAtTop
          ? 'max-h-12 opacity-100 border-b border-[#E6E8EC]'
          : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
      "
    >
      <div
        class="container-showroom flex h-9 items-center justify-between gap-4 text-[12px] font-medium"
      >
        <div class="flex items-center gap-3 min-w-0">
          <span class="truncate font-semibold text-[#0D0E10]">
            {{ siteConfig.dealerName }}
          </span>
          <span class="hidden md:inline text-[#D0D5DD]">|</span>
          <span class="hidden md:inline truncate text-[#525866]">
            Jl. Sulawesi No. 33–37, Gubeng, Surabaya
          </span>
        </div>

        <div class="flex shrink-0 items-center gap-4">
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 font-semibold text-[#0D0E10] hover:underline tabular-nums"
          >
            <Phone :size="13" :stroke-width="1.75" />
            <span>{{ siteConfig.contact.phoneDisplay }}</span>
          </a>

          <div class="hidden sm:flex items-center gap-3 border-l border-[#E6E8EC] pl-4 text-[#525866]">
            <a
              v-for="social in siteConfig.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-[#0D0E10] transition-colors"
            >
              {{ social.name }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <header
      class="relative z-20 transition-all duration-300"
      :class="
        isHeroOverlay
          ? 'bg-transparent border-b border-white/25'
          : 'bg-white/95 backdrop-blur-md border-b border-[#E6E8EC] shadow-[0_6px_24px_rgba(15,23,42,0.04)]'
      "
    >
      <div class="container-showroom flex h-[78px] items-center justify-between gap-6">
        <!-- Brand Logo -->
        <RouterLink
          to="/"
          class="inline-flex items-center transition-opacity hover:opacity-85"
          aria-label="OMODA JAECOO Showroom Beranda"
          @mouseenter="closeModelsMenu"
        >
          <img
            :src="siteConfig.logoUrl"
            :alt="siteConfig.brandName"
            class="h-7 w-auto sm:h-8 object-contain transition-all duration-300"
            :class="isHeroOverlay ? '' : 'brightness-0'"
          />
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav aria-label="Navigasi utama" class="hidden lg:flex items-center gap-7">
          <template v-for="item in primaryNav" :key="item.to">
            <!-- Models Trigger (Desktop opens full-width mega panel with tabs & model images) -->
            <button
              v-if="item.isMega"
              type="button"
              class="inline-flex items-center gap-1.5 py-2 text-[0.875rem] font-medium transition-colors cursor-pointer"
              :class="[
                isHeroOverlay
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#525866] hover:text-[#0D0E10]',
                modelsMenuOpen || route.path.startsWith('/models')
                  ? isHeroOverlay
                    ? '!text-white font-semibold'
                    : '!text-[#0D0E10] font-semibold'
                  : '',
              ]"
              :aria-expanded="modelsMenuOpen"
              aria-controls="desktop-models-megamenu"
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

            <!-- Regular Nav Links -->
            <RouterLink
              v-else
              :to="item.to"
              class="py-2 text-[0.875rem] font-medium transition-colors"
              :class="[
                isHeroOverlay
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#525866] hover:text-[#0D0E10]',
                route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
                  ? isHeroOverlay
                    ? '!text-white font-semibold'
                    : '!text-[#0D0E10] font-semibold'
                  : '',
              ]"
              @mouseenter="closeModelsMenu"
            >
              {{ item.label }}
            </RouterLink>
          </template>
        </nav>

        <!-- Right Actions -->
        <div class="flex items-center gap-2.5" @mouseenter="closeModelsMenu">
          <RouterLink
            to="/contact"
            class="hidden sm:inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[0.8125rem] font-semibold transition-all duration-200"
            :class="
              isHeroOverlay
                ? 'bg-white text-[#0D0E10] hover:bg-[#F3F5F8]'
                : 'bg-[#0D0E10] text-white hover:bg-[#23262B]'
            "
          >
            Contact Us
          </RouterLink>

          <button
            type="button"
            class="group inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] transition-all duration-200 cursor-pointer"
            :class="
              isHeroOverlay
                ? 'bg-[#0F172A]/22 text-white backdrop-blur-md hover:bg-[#0F172A]/35 border border-white/15'
                : 'bg-[#F2F4F7] text-[#0D0E10] hover:bg-[#E6E8EC]'
            "
            :aria-expanded="modalState.mobileMenuOpen"
            aria-label="Buka menu navigasi"
            @click="toggleMobileMenu()"
          >
            <span class="flex w-[18px] flex-col items-end gap-[4.5px]" aria-hidden="true">
              <span
                class="h-[1.75px] w-[10px] rounded-full bg-current transition-all duration-250 group-hover:w-[18px]"
              />
              <span class="h-[1.75px] w-[18px] rounded-full bg-current transition-all duration-250" />
              <span
                class="h-[1.75px] w-[14px] rounded-full bg-current transition-all duration-250 group-hover:w-[10px]"
              />
            </span>
          </button>
        </div>
      </div>
    </header>

    <!-- Desktop Full-Width Models Dropdown Panel (w-full with category tabs & model images) -->
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-180 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="modelsMenuOpen"
        id="desktop-models-megamenu"
        class="hidden lg:block relative z-10 w-full border-b border-[#E6E8EC] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.1)]"
        @mouseenter="openModelsMenu"
      >
        <div class="container-showroom py-7">
          <!-- Top Bar: Category Tabs + Quick Action Links -->
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0F2F5] pb-5">
            <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Kategori model JAECOO">
              <button
                v-for="tab in modelTabs"
                :key="tab.key"
                type="button"
                role="tab"
                :aria-selected="activeModelTab === tab.key"
                class="rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                :class="
                  activeModelTab === tab.key
                    ? 'bg-[#0D0E10] text-white'
                    : 'bg-[#F5F6F8] text-[#525866] hover:bg-[#ECEEF2] hover:text-[#0D0E10]'
                "
                @click="activeModelTab = tab.key"
              >
                {{ tab.label }}
              </button>
            </div>

            <div class="flex items-center gap-5 text-xs font-semibold">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 text-[#525866] hover:text-[#0D0E10] cursor-pointer"
                @click="
                  closeModelsMenu();
                  openCreditModal()
                "
              >
                <Calculator :size="14" :stroke-width="1.75" />
                <span>Simulasi Cicilan</span>
              </button>
              <RouterLink
                to="/test-drive"
                class="inline-flex items-center gap-1.5 text-[#525866] hover:text-[#0D0E10]"
                @click="closeModelsMenu"
              >
                <Calendar :size="14" :stroke-width="1.75" />
                <span>Book Test Drive</span>
              </RouterLink>
              <RouterLink
                to="/models"
                class="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] px-4 py-2 text-[#0D0E10] hover:bg-[#ECEEF2] transition-colors"
                @click="closeModelsMenu"
              >
                <span>Lihat Semua Model</span>
                <ArrowUpRight :size="14" :stroke-width="1.75" />
              </RouterLink>
            </div>
          </div>

          <!-- Models Grid with Images -->
          <div class="mt-6 grid grid-cols-3 gap-4">
            <RouterLink
              v-for="model in filteredMegaModels"
              :key="model.id"
              :to="`/models/${model.slug}`"
              class="group flex items-center gap-4 rounded-[18px] bg-[#F5F6F8] p-3.5 transition-all duration-200 hover:bg-[#ECEEF2]"
              @click="closeModelsMenu"
            >
              <div class="w-[136px] shrink-0 aspect-[16/10] overflow-hidden rounded-[12px] bg-[#E6E8EC]">
                <img
                  :src="model.image"
                  :alt="model.name"
                  class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                  <span
                    class="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold"
                    :class="
                      model.category === 'BEV'
                        ? 'text-[#1F6F5B]'
                        : model.category === 'SHS Hybrid'
                          ? 'text-[#2B547E]'
                          : 'text-[#0D0E10]'
                    "
                  >
                    {{ model.category }}
                  </span>
                  <span
                    v-if="model.drivetrain !== model.category"
                    class="text-[11px] font-medium text-[#667085]"
                  >
                    {{ model.drivetrain }}
                  </span>
                </div>
                <p class="mt-1.5 truncate font-display text-sm font-semibold text-[#0D0E10] group-hover:underline">
                  {{ model.shortName }}
                </p>
                <p class="mt-0.5 text-xs font-semibold text-[#525866] tabular-nums">
                  {{ formatRupiah(model.startingPrice) }}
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
      class="hidden lg:block fixed inset-0 z-30 bg-[#0D0E10]/25 backdrop-blur-[2px]"
      aria-hidden="true"
      @click="closeModelsMenu"
    />
  </Transition>

  <!-- Slide-over Navigation Drawer (Mobile: Models navigates directly to /models) -->
  <Transition name="fade">
    <div
      v-if="modalState.mobileMenuOpen"
      class="fixed inset-0 z-50 flex justify-end bg-[#0D0E10]/45 backdrop-blur-xs"
      @click.self="toggleMobileMenu(false)"
    >
      <aside
        class="flex h-full w-full max-w-[380px] flex-col justify-between bg-white p-7 shadow-modal overflow-y-auto"
        aria-label="Menu lengkap"
      >
        <div>
          <div class="flex items-center justify-between border-b border-[#E6E8EC] pb-5">
            <img
              :src="siteConfig.logoUrl"
              :alt="siteConfig.brandName"
              class="h-6 w-auto object-contain brightness-0"
            />
            <button
              type="button"
              class="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#F2F4F7] text-[#0D0E10] hover:bg-[#E6E8EC] cursor-pointer"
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
              class="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-[1.05rem] font-medium transition-colors"
              :class="
                route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
                  ? 'bg-[#F5F6F8] text-[#0D0E10] font-semibold'
                  : 'text-[#525866] hover:bg-[#F5F6F8] hover:text-[#0D0E10]'
              "
            >
              <span>{{ item.label }}</span>
              <ArrowUpRight :size="16" :stroke-width="1.75" class="opacity-45" />
            </RouterLink>
            <RouterLink
              to="/contact"
              class="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-[1.05rem] font-medium transition-colors"
              :class="
                route.path === '/contact'
                  ? 'bg-[#F5F6F8] text-[#0D0E10] font-semibold'
                  : 'text-[#525866] hover:bg-[#F5F6F8] hover:text-[#0D0E10]'
              "
            >
              <span>Contact Us</span>
              <ArrowUpRight :size="16" :stroke-width="1.75" class="opacity-45" />
            </RouterLink>
          </div>

          <div class="mt-6 border-t border-[#E6E8EC] pt-6">
            <p class="px-3.5 text-xs font-semibold text-[#667085]">Layanan Cepat</p>
            <div class="mt-2.5 flex flex-col gap-1.5">
              <RouterLink
                v-for="extra in drawerExtras"
                :key="extra.to"
                :to="extra.to"
                class="flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-sm font-medium text-[#0D0E10] hover:bg-[#F5F6F8]"
              >
                <component
                  :is="extra.icon"
                  :size="17"
                  :stroke-width="1.75"
                  class="text-[#525866]"
                />
                <span>{{ extra.label }}</span>
              </RouterLink>
              <button
                type="button"
                class="flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-left text-sm font-medium text-[#0D0E10] hover:bg-[#F5F6F8] cursor-pointer"
                @click="
                  toggleMobileMenu(false);
                  openCreditModal()
                "
              >
                <Calculator :size="17" :stroke-width="1.75" class="text-[#525866]" />
                <span>Kalkulator Cicilan Cepat</span>
              </button>
            </div>
          </div>
        </div>

        <div class="mt-8 rounded-[18px] bg-[#F5F6F8] p-5">
          <p class="text-sm font-semibold text-[#0D0E10]">{{ siteConfig.dealerName }}</p>
          <p class="mt-1.5 text-xs leading-relaxed text-[#525866]">
            {{ siteConfig.contact.address }}
          </p>
          <a
            :href="buildGeneralInquiryUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-pill-dark mt-4 w-full text-center text-xs"
          >
            <Phone :size="15" :stroke-width="1.75" />
            <span>WhatsApp {{ siteConfig.contact.phoneDisplay }}</span>
          </a>
        </div>
      </aside>
    </div>
  </Transition>
</template>
