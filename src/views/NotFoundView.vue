<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
</script>

<template>
  <section class="flex min-h-[75vh] items-center justify-center bg-[#F2F4F7] px-5 pt-28 pb-20 text-center">
    <div class="max-w-md">
      <p class="font-display text-6xl font-bold text-[#0B56CC] tabular-nums">404</p>
      <h1 class="type-headline mt-3 text-[#14171C]">Halaman tidak ditemukan</h1>
      <p class="mt-3 text-sm leading-relaxed text-[#4F5663]">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan. Silakan lihat katalog model
        atau daftar harga OTR Suzuki Ketapang.
      </p>
      <div class="mt-7 flex flex-wrap justify-center gap-3">
        <RouterLink to="/" class="btn-suzuki-blue">
          <ArrowLeft :size="15" :stroke-width="2" />
          <span>Kembali ke Beranda</span>
        </RouterLink>
        <RouterLink to="/models" class="btn-suzuki-outline">Lihat Models</RouterLink>
        <RouterLink to="/pricelist" class="btn-suzuki-outline">Pricelist OTR</RouterLink>
      </div>
    </div>
  </section>
</template>
