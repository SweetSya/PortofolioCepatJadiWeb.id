import { createRouter, createWebHistory } from 'vue-router'
import { siteConfig } from '@/config/site.config'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: `${siteConfig.dealerName} — SUV & EV Resmi`,
    },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { title: `Profile — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/models',
    name: 'models',
    component: () => import('@/views/ModelsView.vue'),
    meta: { title: `Lini Model — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/models/:slug',
    name: 'model-detail',
    component: () => import('@/views/ModelDetailView.vue'),
    meta: { title: `Detail Model — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/promo',
    name: 'promo',
    component: () => import('@/views/PromoView.vue'),
    meta: { title: `Promo & Penawaran — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/promo/:slug',
    name: 'promo-detail',
    component: () => import('@/views/PromoDetailView.vue'),
    meta: { title: `Detail Promo — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/test-drive',
    name: 'test-drive',
    component: () => import('@/views/TestDriveView.vue'),
    meta: { title: `Book Test Drive — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/credit-calculator',
    name: 'credit-calculator',
    component: () => import('@/views/CreditCalculatorView.vue'),
    meta: { title: `Simulasi Cicilan — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/gallery',
    name: 'gallery',
    component: () => import('@/views/GalleryView.vue'),
    meta: { title: `Gallery — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/newsroom',
    name: 'newsroom',
    component: () => import('@/views/NewsroomView.vue'),
    meta: { title: `Newsroom — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/newsroom/:slug',
    name: 'news-detail',
    component: () => import('@/views/NewsDetailView.vue'),
    meta: { title: `Artikel — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: `Hubungi Kami — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/dealers',
    name: 'dealers',
    component: () => import('@/views/DealersView.vue'),
    meta: { title: `Jaringan Dealer — ${siteConfig.shortDealerName}` },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: `Halaman Tidak Ditemukan — ${siteConfig.shortDealerName}` },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
