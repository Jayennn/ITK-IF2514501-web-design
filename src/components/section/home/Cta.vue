<script setup lang="ts">
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
</script>

<template>
  <section>
    <div class="relative bg-primary">
      <div
        class="relative mx-auto flex max-w-[516px] flex-col items-center gap-[25px] px-6 pb-12 pt-12 md:pb-16 md:pt-[72px]"
      >
        <p
          class="text-center text-[28px] font-semibold leading-[1.4] tracking-[-1.44px] text-neutral sm:text-4xl"
        >
          Kunjungi Tempat Wisata Bamboe Wanadesa Sekarang
        </p>
        <Button as="a" href="#contact" variant="cream"
          >Reservasi Sekarang</Button
        >
      </div>
    </div>
    <div
      class="relative h-[220px] w-full overflow-hidden sm:h-[280px] lg:h-[333px]"
    >
      <AsyncImage
        src="/images/group-photo.webp"
        alt="Pengunjung Bamboe Wanadesa"
        class="absolute inset-0 size-full object-cover"
      />
      <div class="absolute inset-0 bg-black/20" />
    </div>
  </section>
</template>
