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
      class="inline-flex items-center gap-2 rounded-full bg-[#1C69D4] px-5 py-3 text-xs font-semibold text-white shadow-[0_14px_32px_rgba(28,105,212,0.32)] hover:bg-[#1452A8] transition-all"
      aria-label="Chat WhatsApp Business Consultant BMW Jakarta"
    >
      <MessageCircle :size="16" :stroke-width="1.75" />
      <span>WhatsApp Consultant</span>
    </a>
  </div>
</template>
