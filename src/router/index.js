import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Suzuki Ketapang — Dealer Resmi Mobil Suzuki Kalimantan Barat' },
  },
  {
    path: '/models',
    name: 'models',
    component: () => import('@/views/ModelsView.vue'),
    meta: { title: 'Katalog Models Suzuki — Suzuki Ketapang' },
  },
  {
    path: '/models/:slug',
    name: 'model-detail',
    component: () => import('@/views/ModelDetailView.vue'),
    meta: { title: 'Detail Model Suzuki — Suzuki Ketapang' },
  },
  {
    path: '/pricelist',
    name: 'pricelist',
    component: () => import('@/views/PricelistView.vue'),
    meta: { title: 'Daftar Harga OTR Suzuki Ketapang 2026' },
  },
  {
    path: '/promo',
    name: 'promo',
    component: () => import('@/views/PromoView.vue'),
    meta: { title: 'Promo & DP Ringan — Suzuki Ketapang' },
  },
  {
    path: '/promo/:slug',
    name: 'promo-detail',
    component: () => import('@/views/PromoDetailView.vue'),
    meta: { title: 'Detail Promo — Suzuki Ketapang' },
  },
  {
    path: '/test-drive',
    name: 'test-drive',
    component: () => import('@/views/TestDriveView.vue'),
    meta: { title: 'Book Test Drive — Suzuki Ketapang' },
  },
  {
    path: '/credit-simulation',
    name: 'credit-simulation',
    component: () => import('@/views/CreditSimulationView.vue'),
    meta: { title: 'Simulasi Kredit DP Ringan — Suzuki Ketapang' },
  },
  {
    path: '/after-sales',
    name: 'after-sales',
    component: () => import('@/views/AfterSalesView.vue'),
    meta: { title: 'Layanan 3S & Garansi SHVS 8 Tahun — Suzuki Ketapang' },
  },
  {
    path: '/news',
    name: 'news',
    component: () => import('@/views/NewsView.vue'),
    meta: { title: 'Berita & Panduan — Suzuki Ketapang' },
  },
  {
    path: '/news/:slug',
    name: 'news-detail',
    component: () => import('@/views/NewsDetailView.vue'),
    meta: { title: 'Artikel — Suzuki Ketapang' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { title: 'Tentang Kami — Suzuki Ketapang' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: 'Kontak & Lokasi Showroom — Suzuki Ketapang' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Halaman Tidak Ditemukan — Suzuki Ketapang' },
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
