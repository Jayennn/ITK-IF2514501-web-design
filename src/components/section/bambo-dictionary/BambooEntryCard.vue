<script setup lang="ts">
import { motion } from "motion-v";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import type { BambooEntry } from "@/lib/bambo-dictionary";
import { cardLift, cardSpring, staggerItem } from "@/lib/motion";

defineProps<{
  entry: BambooEntry;
}>();
</script>

<template>
  <motion.article
    class="group media-zoom relative aspect-square overflow-hidden rounded-lg shadow"
    :variants="staggerItem"
    :while-hover="cardLift"
    :transition="cardSpring"
  >
    <AsyncImage
      :src="entry.image"
      :alt="entry.imageAlt"
      class="absolute inset-0 size-full object-cover"
    />
    <div
      class="absolute inset-0 bg-ink/65 transition-colors duration-300 group-hover:bg-ink/55"
    />
    <div
      class="relative z-10 flex h-full flex-col items-start justify-end gap-4 p-6"
    >
      <p class="text-2xl font-medium text-white">
        {{ entry.commonName }} <br>
        <span class="italic">{{ entry.scientificName }}</span>
      </p>
      <Button
        as="router-link"
        variant="white"
        :to="`/bambo-dictionary/${entry.slug}`"
        class="w-full"
      >
        Baca Selengkapnya
      </Button>
    </div>
  </motion.article>
</template>
