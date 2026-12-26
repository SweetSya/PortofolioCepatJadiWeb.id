<script setup>
import { MessageCircle } from 'lucide-vue-next'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
</script>

<template>
  <a
    :href="buildGeneralInquiryUrl()"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Konsultasi WhatsApp Suzuki Ketapang"
    class="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0B56CC] px-4 py-3 text-xs font-semibold text-white shadow-[0_14px_30px_rgba(11,86,204,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00358E]"
  >
    <MessageCircle :size="18" :stroke-width="2" />
    <span class="hidden sm:inline">WhatsApp Sales</span>
  </a>
</template>
