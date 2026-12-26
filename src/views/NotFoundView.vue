<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="container-byd flex min-h-[72vh] flex-col items-center justify-center pt-32 pb-20 text-center">
    <p class="font-display text-6xl font-bold text-[#D91E2A] tabular-nums">404</p>
    <h1 class="type-headline mt-3 uppercase text-[#111317]">Halaman Tidak Ditemukan</h1>
    <p class="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#4B5563]">
      Halaman yang Anda tuju tidak tersedia. Silakan kembali ke beranda atau jelajahi lini produk
      kendaraan listrik BYD Jakarta.
    </p>
    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <RouterLink to="/" class="btn-primary-red">Kembali ke Beranda</RouterLink>
      <RouterLink to="/product" class="btn-secondary-matte">Lihat Produk BYD</RouterLink>
    </div>
  </section>
</template>
