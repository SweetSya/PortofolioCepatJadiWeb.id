<script setup>
import { MessageCircle } from 'lucide-vue-next'
import { buildGeneralInquiryUrl } from '@/utils/whatsapp'
</script>

<template>
  <div class="fixed bottom-5 right-5 z-30">
    <a
      :href="buildGeneralInquiryUrl()"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-2 rounded-full bg-[#D70C19] px-5 py-3 text-xs font-semibold text-white shadow-[0_14px_32px_rgba(215,12,25,0.28)] hover:bg-[#B50914] transition-all"
      aria-label="Chat Live WhatsApp BYD Jakarta"
    >
      <MessageCircle :size="16" :stroke-width="1.75" />
      <span>Chat Live WA</span>
    </a>
  </div>
</template>
