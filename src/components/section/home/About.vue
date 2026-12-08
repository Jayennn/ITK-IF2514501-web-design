<script setup lang="ts">
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
</script>

<template>
  <section
    id="about"
    class="container scroll-mt-24 grid grid-cols-1 items-center gap-8 py-12 md:gap-10 md:py-20 lg:grid-cols-2"
  >
    <div class="relative h-80 overflow-hidden rounded-[10px] sm:h-105 md:h-150">
      <AsyncImage
        src="/images/about-gate.webp"
        alt="Gerbang Bamboe Wanadesa"
        class="absolute inset-0 size-full object-cover"
      />
    </div>
    <div class="flex flex-col items-start justify-center gap-2.5">
      <div class="flex flex-col items-start gap-0.5 text-center">
        <Eyebrow>Tentang</Eyebrow>
        <Header>Bamboe Wanadesa</Header>
      </div>
      <div class="flex w-full flex-col items-start gap-6">
        <div class="text-justify text-base font-normal leading-6 text-body">
          <p class="mb-4">
            Bamboe Wanadesa, ikon wisata Balikpapan yang menyuguhkan perpaduan
            asri antara rindangnya hutan bambu dan tenangnya Waduk Manggar.
            Lahir dari inisiatif dan semangat gotong royong warga Kampung Pati
            sejak tahun 2020, destinasi ini menawarkan berbagai aktivitas
            menarik mulai dari berperahu, berkemah, hingga spot foto
            instagramable dengan fasilitas yang lengkap.
          </p>
          <p>
            Popularitas Bamboe Wanadesa semakin meningkat setelah mendapat
            kunjungan kehormatan dari Presiden RI, Bapak Joko Widodo, pada
            Februari 2023, menjadikannya tempat yang wajib dikunjungi untuk
            merasakan ketenangan alam khas Balikpapan.
          </p>
        </div>
        <Button as="a" href="#facilities">Baca Selengkapnya</Button>
      </div>
    </div>
  </section>
</template>
