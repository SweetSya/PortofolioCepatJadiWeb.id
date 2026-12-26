import { reactive, watch } from 'vue'

const modalState = reactive({
  creditOpen: false,
  creditModelSlug: '',
  mobileMenuOpen: false,
  lightboxOpen: false,
})

function syncBodyScrollLock() {
  if (typeof document === 'undefined') return
  const shouldLock =
    modalState.creditOpen || modalState.mobileMenuOpen || modalState.lightboxOpen
  document.documentElement.style.overflowY = shouldLock ? 'hidden' : ''
  document.body.style.overflowY = shouldLock ? 'hidden' : ''
}

watch(
  () => [modalState.creditOpen, modalState.mobileMenuOpen, modalState.lightboxOpen],
  syncBodyScrollLock,
  { immediate: true }
)

export function useModal() {
  function openCreditModal(modelSlug = '') {
    modalState.creditModelSlug = modelSlug
    modalState.creditOpen = true
  }

  function closeCreditModal() {
    modalState.creditOpen = false
  }

  function toggleMobileMenu(force) {
    modalState.mobileMenuOpen =
      typeof force === 'boolean' ? force : !modalState.mobileMenuOpen
  }

  function setLightboxOpen(isOpen) {
    modalState.lightboxOpen = Boolean(isOpen)
  }

  return {
    modalState,
    openCreditModal,
    closeCreditModal,
    toggleMobileMenu,
    setLightboxOpen,
  }
}
