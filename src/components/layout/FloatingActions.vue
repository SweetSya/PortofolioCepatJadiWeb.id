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
      class="inline-flex items-center gap-2 rounded-full bg-[#0D0E10] px-5 py-3 text-xs font-semibold text-white shadow-floating hover:bg-[#23262B] transition-all"
      aria-label="Chat WhatsApp Sales"
    >
      <MessageCircle :size="16" :stroke-width="1.75" />
      <span>WhatsApp Sales</span>
    </a>
  </div>
</template>
