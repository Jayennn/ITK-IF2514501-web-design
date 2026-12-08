<script setup lang="ts">
import { motion } from "motion-v";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import { formatIdr } from "@/lib/format";
import { cardHover, cardSpring, staggerItem } from "@/lib/motion";

defineProps<{
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  price: number;
}>();
</script>

<template>
  <motion.article
    class="media-zoom relative flex min-h-56 items-center justify-between overflow-hidden rounded-xl bg-primary p-4"
    :variants="staggerItem"
    :while-hover="cardHover"
    :transition="cardSpring"
  >
    <div class="flex flex-col items-start justify-center gap-8 text-white">
      <div class="flex flex-col gap-1">
        <h3 class="text-3xl font-medium leading-[1.2] tracking-[-0.96px]">
          {{ name }}
        </h3>
        <!-- <p class="text-lg font-medium text-cream">{{ formatIdr(price) }}</p> -->
      </div>
      <Button
        as="router-link"
        variant="white"
        size="md"
        :to="`/products/${slug}`"
        class="w-full"
      >
        <span class="text-base font-medium leading-[1.85] tracking-[-0.64px]"
          >Lihat Detail</span
        >
      </Button>
    </div>
    <AsyncImage
      :src="image"
      :alt="imageAlt"
      width="200"
      height="200"
      class="translate-x-20 object-cover"
    />
  </motion.article>
</template>
