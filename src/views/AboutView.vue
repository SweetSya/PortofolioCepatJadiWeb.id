<script setup>
import { RouterLink } from 'vue-router'
import { Award, Users, ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/common/PageHero.vue'
import NumberedFacilityRows from '@/components/home/NumberedFacilityRows.vue'
import ConsultationForm from '@/components/forms/ConsultationForm.vue'
</script>

<template>
  <PageHero
    title="Tentang BYD Jakarta"
    description="Jaringan dealer resmi kendaraan listrik BYD di wilayah DKI Jakarta dan Jabodetabek dengan fasilitas 3S (Sales, Service, Spare Part) modern."
    :breadcrumbs="[{ label: 'About Us' }]"
  />

  <section class="section-space !pt-10">
    <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
      <div class="lg:col-span-6">
        <div class="aspect-[16/10] overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[#111317]">
          <img
            src="/images/facilities/byd-service.jpg"
            alt="Showroom dan Service Centre BYD Jakarta"
            class="h-full w-full object-cover"
          />
        </div>
      </div>

      <div class="lg:col-span-6">
        <h2 class="type-headline uppercase text-[#111317]">
          Memberikan Pelayanan Terbaik di Era Mobilitas Listrik.
        </h2>
        <p class="mt-4 text-sm leading-relaxed text-[#4B5563]">
          BYD Jakarta hadir dengan fasilitas lengkap untuk memberikan pengalaman kepemilikan yang
          menyeluruh—mulai dari konsultasi pemilihan kendaraan listrik &amp; DM-i, fasilitas
          pengisian daya di dealer, hingga perawatan berkala oleh mekanik terlatih.
        </p>

        <div class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="card-matte p-5">
            <Users :size="18" :stroke-width="1.75" class="text-[#D91E2A]" />
            <h3 class="mt-3 font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111317]">
              Tim Profesional Tersertifikasi
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
              Wiraniaga dan teknisi EV terlatih siap mendampingi setiap kebutuhan pelanggan BYD.
            </p>
          </div>
          <div class="card-matte p-5">
            <Award :size="18" :stroke-width="1.75" class="text-[#D91E2A]" />
            <h3 class="mt-3 font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111317]">
              Pengakuan &amp; Penghargaan
            </h3>
            <p class="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
              Diakui secara nasional dan independen atas standar kualitas layanan dealer BYD Jakarta.
            </p>
          </div>
        </div>

        <RouterLink to="/jaringan-dealer" class="btn-primary-red mt-7">
          <span>Lihat Jaringan Dealer</span>
          <ArrowRight :size="15" :stroke-width="1.75" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Facilities 01-05 -->
  <section class="section-space border-t border-[#E5E7EB] bg-[#F5F6F8]">
    <div class="container-byd mb-10">
      <h2 class="type-headline text-[#111317]">Fasilitas Dealer BYD Jakarta</h2>
      <p class="mt-2.5 max-w-[58ch] text-sm text-[#4B5563]">
        Setiap cabang dirancang untuk menghadirkan kenyamanan bagi pemilik kendaraan listrik BYD.
      </p>
    </div>
    <NumberedFacilityRows />
  </section>

  <!-- Send Us A Message -->
  <section class="section-space border-t border-[#E5E7EB] bg-[#F5F6F8]">
    <div class="container-byd grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      <div class="lg:col-span-5">
        <h2 class="type-headline uppercase text-[#111317]">Send Us A Message</h2>
        <p class="mt-3 text-sm leading-relaxed text-[#4B5563]">
          Sampaikan pertanyaan mengenai produk, kerja sama corporate fleet, atau masukan layanan
          untuk tim BYD Jakarta.
        </p>
      </div>
      <div class="lg:col-span-7">
        <ConsultationForm />
      </div>
    </div>
  </section>
</template>
