<script setup lang="ts">
import { motion } from "motion-v";
import { computed, ref, watch } from "vue";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import { cardLift, cardSpring, staggerItem } from "@/lib/motion";

const props = defineProps<{
  images: readonly string[];
  title: string;
  badge?: string;
  imageAlt?: string;
  detailHref?: string;
  onViewDetails?: () => void;
}>();

const activeIndex = ref(0);

watch(
  () => props.images.length,
  (length) => {
    if (activeIndex.value >= length) activeIndex.value = 0;
  },
);

const imageAltFor = (index: number) => {
  const base = props.imageAlt || props.title;
  return props.images.length > 1
    ? `${base} (${index + 1}/${props.images.length})`
    : base;
};

const hasMultipleImages = computed(() => props.images.length > 1);
</script>

<template>
  <motion.article
    class="flex w-full max-w-[320px] flex-col rounded-[28px] bg-white p-4 shadow-sm shadow-ink/10"
    :variants="staggerItem"
    :while-hover="cardLift"
    :transition="cardSpring"
  >
    <section
      class="media-zoom relative aspect-square overflow-hidden rounded-[20px] bg-neutral"
      aria-roledescription="carousel"
      :aria-label="`${title} images`"
    >
      <div
        class="flex size-full transition-transform duration-500 ease-snappy"
        :style="{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }"
      >
        <AsyncImage
          v-for="(image, index) in images"
          :key="`${image}-${index}`"
          :src="image"
          :alt="imageAltFor(index)"
          class="size-full shrink-0 object-cover"
        />
      </div>

      <!-- <span
        v-if="badge"
        class="absolute left-3 top-3 z-10 rounded-full bg-cream/85 px-3 py-1 text-xs font-semibold tracking-tight text-ink shadow-sm backdrop-blur-sm"
      >
        {{ badge }}
      </span> -->

      <div
        v-if="hasMultipleImages"
        class="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5"
      >
        <button
          v-for="(image, index) in images"
          :key="`dot-${image}-${index}`"
          type="button"
          class="size-2 rounded-full ring-1 ring-ink/15 transition-colors duration-200 ease-snappy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          :class="
            index === activeIndex
              ? 'bg-cream hover:bg-cream'
              : 'bg-ink/35 hover:bg-cream/70'
          "
          :aria-label="`Show image ${index + 1} of ${images.length}`"
          :aria-current="index === activeIndex ? 'true' : undefined"
          @click="activeIndex = index"
        />
      </div>
    </section>

    <div class="mt-4">
      <h3 class="text-xl font-medium leading-snug tracking-tight text-primary">
        {{ title }}
      </h3>
    </div>

    <div class="mt-4">
      <Button
        v-if="onViewDetails"
        type="button"
        class="w-full"
        @click="onViewDetails"
      >
        View Details
      </Button>
      <Button v-else as="router-link" :to="detailHref" class="w-full">
        View Details
      </Button>
    </div>
  </motion.article>
</template>
