import { createRouter, createWebHistory } from 'vue-router'
import { siteConfig } from '@/config/site.config'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: `${siteConfig.dealerName}` },
  },
  {
    path: '/product',
    name: 'product',
    component: () => import('@/views/ProductView.vue'),
    meta: { title: `Produk — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/product/:slug',
    name: 'product-detail',
    component: () => import('@/views/ProductDetailView.vue'),
    meta: { title: `Detail Produk — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/promosi',
    name: 'promosi',
    component: () => import('@/views/PromoView.vue'),
    meta: { title: `Promosi & Hot Deals — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/promosi/:slug',
    name: 'promo-detail',
    component: () => import('@/views/PromoDetailView.vue'),
    meta: { title: `Detail Promosi — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/jaringan-dealer',
    name: 'dealers',
    component: () => import('@/views/DealersView.vue'),
    meta: { title: `Jaringan Dealer — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/test-drive',
    name: 'test-drive',
    component: () => import('@/views/TestDriveView.vue'),
    meta: { title: `Book A Test Drive — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/konsultasi-pembelian',
    name: 'konsultasi',
    component: () => import('@/views/KonsultasiView.vue'),
    meta: { title: `Konsultasi Pembelian — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/booking-servis',
    name: 'booking-servis',
    component: () => import('@/views/BookingServiceView.vue'),
    meta: { title: `Booking Service — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/kalkulator-cicilan',
    name: 'kalkulator',
    component: () => import('@/views/CreditCalculatorView.vue'),
    meta: { title: `Kalkulator Cicilan — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/tentang-kami',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: `Tentang Kami — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/search',
    name: 'search',
    component: () => import('@/views/SearchView.vue'),
    meta: { title: `Pencarian — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: `Halaman Tidak Ditemukan — ${siteConfig.shortDealerName}` },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
