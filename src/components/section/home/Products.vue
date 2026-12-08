<script setup lang="ts">
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import Carousel from "@/components/ui/Carousel.vue";
import CarouselContent from "@/components/ui/CarouselContent.vue";
import CarouselItem from "@/components/ui/CarouselItem.vue";
import CarouselNext from "@/components/ui/CarouselNext.vue";
import CarouselPrevious from "@/components/ui/CarouselPrevious.vue";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
import { PRODUCTS } from "@/lib/products";

// The catalogue teaser mirrors the first three entries of the shared product list.
const TEASER_PRODUCTS = PRODUCTS.slice(0, 3);
</script>

<template>
  <section
    class="container flex flex-col items-center justify-end gap-6 py-12 md:py-20"
  >
    <div
      class="flex w-full flex-col justify-between gap-6 md:flex-row md:items-start"
    >
      <div class="flex flex-col items-start gap-0.5">
        <Eyebrow>Kerajinan Bambu lokal</Eyebrow>
        <Header>Bamboe Wanadesa untuk Hunian Anda</Header>
      </div>
      <p
        class="max-w-125 text-justify text-base font-normal leading-6 text-body"
      >
        Temukan berbagai produk kerajinan bambu dari tangan-tangan ahli para
        warga mulai dari perlengkapan rumah tangga hingga hiasan yang cocok
        dibawa sebagai oleh-oleh ataupun hadiah untuk teman, kerabat hingga
        orang yang spesial untuk anda.
      </p>
    </div>
    <Carousel
      aria-label="Produk kerajinan Bamboe Wanadesa"
      :opts="{ align: 'start' }"
      class="w-full"
    >
      <CarouselContent class="-ml-2 md:-ml-4">
        <CarouselItem
          v-for="product in TEASER_PRODUCTS"
          :key="product.slug"
          class="pl-2 md:pl-4 sm:basis-1/2 lg:basis-1/3"
        >
          <RouterLink
            :to="`/products/${product.slug}`"
            class="media-zoom relative block aspect-square overflow-hidden rounded-[10px]"
          >
            <AsyncImage
              :src="product.image"
              :alt="product.imageAlt"
              class="absolute inset-0 size-full object-cover"
            />
          </RouterLink>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious variant="primary" class="left-2 md:hidden" />
      <CarouselNext variant="primary" class="right-2 md:hidden" />
    </Carousel>
    <Button as="router-link" to="/products">Lihat Lebih Banyak</Button>
  </section>
</template>
