import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'BMW Jakarta — Official Sales, Pricelist OTR & Home Test Drive' },
  },
  {
    path: '/models',
    name: 'models',
    component: () => import('@/views/ModelsView.vue'),
    meta: { title: 'Katalog Models BMW — BMW Jakarta' },
  },
  {
    path: '/models/:slug',
    name: 'model-detail',
    component: () => import('@/views/ModelDetailView.vue'),
    meta: { title: 'Detail Model BMW — BMW Jakarta' },
  },
  {
    path: '/pricelist',
    name: 'pricelist',
    component: () => import('@/views/PricelistView.vue'),
    meta: { title: 'Daftar Harga OTR BMW Jakarta 2026' },
  },
  {
    path: '/promo',
    name: 'promo',
    component: () => import('@/views/PromoView.vue'),
    meta: { title: 'Promo & Penawaran Resmi — BMW Jakarta' },
  },
  {
    path: '/promo/:slug',
    name: 'promo-detail',
    component: () => import('@/views/PromoDetailView.vue'),
    meta: { title: 'Detail Promo — BMW Jakarta' },
  },
  {
    path: '/test-drive',
    name: 'test-drive',
    component: () => import('@/views/TestDriveView.vue'),
    meta: { title: 'Book Showroom & Home Test Drive — BMW Jakarta' },
  },
  {
    path: '/credit-simulation',
    name: 'credit-simulation',
    component: () => import('@/views/CreditSimulationView.vue'),
    meta: { title: 'Simulasi Kredit BMW Financial Services — BMW Jakarta' },
  },
  {
    path: '/after-sales',
    name: 'after-sales',
    component: () => import('@/views/AfterSalesView.vue'),
    meta: { title: 'BMW Service Inclusive & Garansi 5 Tahun — BMW Jakarta' },
  },
  {
    path: '/news',
    name: 'news',
    component: () => import('@/views/NewsView.vue'),
    meta: { title: 'Berita & Panduan — BMW Jakarta' },
  },
  {
    path: '/news/:slug',
    name: 'news-detail',
    component: () => import('@/views/NewsDetailView.vue'),
    meta: { title: 'Artikel — BMW Jakarta' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'Tentang Kami — BMW Jakarta' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: 'Kontak & Lokasi Showroom — BMW Jakarta' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Halaman Tidak Ditemukan — BMW Jakarta' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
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
