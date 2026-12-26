<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
</script>

<template>
  <section class="flex min-h-[75vh] items-center justify-center bg-white px-5 pt-28 pb-20 text-center">
    <div class="max-w-md">
      <p class="font-display text-6xl font-bold text-[#1C69D4] tabular-nums">404</p>
      <h1 class="type-headline mt-3 text-[#111317]">Halaman tidak ditemukan</h1>
      <p class="mt-3 text-sm leading-relaxed text-[#4B5563]">
        Halaman yang Anda tuju tidak tersedia atau telah dipindahkan. Silakan jelajahi katalog
        model atau daftar harga OTR BMW Jakarta.
      </p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <RouterLink to="/" class="btn-bmw-blue">
          <ArrowLeft :size="15" :stroke-width="2" />
          <span>Kembali ke Beranda</span>
        </RouterLink>
        <RouterLink to="/models" class="btn-bmw-outline">Lihat Models</RouterLink>
        <RouterLink to="/pricelist" class="btn-bmw-outline">Pricelist OTR</RouterLink>
      </div>
    </div>
  </section>
</template>
