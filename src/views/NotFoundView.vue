<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="container-showroom flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-20 text-center">
    <p class="font-display text-6xl font-semibold text-[#0D0E10] tabular-nums">404</p>
    <h1 class="type-headline mt-3 text-[#0D0E10]">Halaman Tidak Ditemukan</h1>
    <p class="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#525866]">
      Tautan yang Anda buka mungkin telah berpindah atau tidak tersedia. Silakan kembali ke beranda
      atau jelajahi lini model JAECOO kami.
    </p>
    <div class="mt-7 flex flex-wrap justify-center gap-3">
      <RouterLink to="/" class="btn-pill-dark">Kembali ke Beranda</RouterLink>
      <RouterLink to="/models" class="btn-pill-light">Lihat Lini Model</RouterLink>
    </div>
  </section>
</template>
