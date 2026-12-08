<script setup lang="ts">
import { motion } from "motion-v";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import Carousel from "@/components/ui/Carousel.vue";
import CarouselContent from "@/components/ui/CarouselContent.vue";
import CarouselItem from "@/components/ui/CarouselItem.vue";
import CarouselNext from "@/components/ui/CarouselNext.vue";
import CarouselPrevious from "@/components/ui/CarouselPrevious.vue";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
import { formatDate } from "@/lib/format";
import { NEWS } from "@/lib/news";
</script>

<template>
  <section
    class="container flex flex-col items-start justify-center gap-6 py-12 md:py-20"
  >
    <div class="flex flex-col items-start gap-0.5">
      <Eyebrow>Berita</Eyebrow>
      <Header>Cerita Terbaru dari Bamboe Wanadesa</Header>
    </div>
    <Carousel
      aria-label="Cerita terbaru Bamboe Wanadesa"
      :opts="{ align: 'start' }"
      class="w-full"
    >
      <CarouselContent class="-ml-2 md:-ml-4">
        <CarouselItem
          v-for="item in NEWS"
          :key="item.slug"
          class="pl-2 md:pl-4 sm:basis-1/2 lg:basis-1/3"
        >
          <motion.article
            class="group media-zoom relative flex h-96 flex-col items-start justify-end gap-3.5 overflow-hidden rounded-[10px] px-4 py-3.5"
          >
            <AsyncImage
              :src="item.image"
              :alt="item.alt"
              class="absolute inset-0 size-full object-cover"
            />
            <div
              class="absolute inset-0 bg-black/48 transition-colors duration-300 group-hover:bg-black/40"
            />
            <div class="relative flex flex-col gap-3.5 text-white">
              <p
                class="text-xs font-medium uppercase tracking-[0.84px] text-cream"
              >
                {{ item.category }} · {{ formatDate(item.date) }}
              </p>
              <h3 class="text-2xl font-medium leading-[1.2] tracking-tighter">
                {{ item.title }}
              </h3>
              <p class="text-justify text-sm font-normal leading-5">
                {{ item.excerpt }}
              </p>
            </div>
          </motion.article>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious variant="primary" class="left-2 md:hidden" />
      <CarouselNext variant="primary" class="right-2 md:hidden" />
    </Carousel>
    <Button as="router-link" to="/activities" class="mx-auto"
      >Lihat Lebih Banyak</Button
    >
  </section>
</template>
