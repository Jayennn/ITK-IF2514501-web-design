<script setup lang="ts">
import { motion } from "motion-v";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import type { Activity } from "@/lib/activities";
import { formatDate } from "@/lib/format";
import { cardHover, cardSpring, staggerItem } from "@/lib/motion";

defineProps<{
  activity: Activity;
}>();
</script>

<template>
  <motion.article
    class="flex flex-col gap-4"
    :variants="staggerItem"
    :while-hover="cardHover"
    :transition="cardSpring"
  >
    <div class="media-zoom overflow-hidden rounded-lg">
      <AsyncImage
        :src="activity.image"
        :alt="activity.alt"
        width="500"
        height="300"
        class="aspect-[5/3] w-full object-cover"
      />
    </div>
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-2">
        <p class="text-sm font-medium uppercase tracking-[0.84px] text-primary">
          {{ activity.category }}
        </p>
        <h2
          class="text-3xl font-medium tracking-tighter text-primary sm:text-4xl"
        >
          {{ activity.title }}
        </h2>
        <p class="text-sm leading-6 tracking-tight text-gray-500">
          {{ formatDate(activity.date) }}
        </p>
      </div>
      <div class="flex flex-col gap-4">
        <p class="text-lg leading-6.5 tracking-tight text-gray-500">
          {{ activity.excerpt }}
        </p>
        <RouterLink
          :to="`/activities/${activity.slug}`"
          class="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Lihat Selengkapnya
        </RouterLink>
      </div>
    </div>
  </motion.article>
</template>
