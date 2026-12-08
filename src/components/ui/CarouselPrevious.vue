<script setup lang="ts">
import { ChevronLeftIcon } from "@lucide/vue";
import { computed, useAttrs } from "vue";
import { cn } from "@/lib/utils";
import Button from "./Button.vue";
import type { ButtonSize, ButtonVariant } from "./button-variants";
import { useCarousel } from "./carousel-context";

defineOptions({ inheritAttrs: false });

withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
  }>(),
  { variant: "white", size: "icon" },
);

const attrs = useAttrs();
const { orientation, scrollPrev, canScrollPrev } = useCarousel();

const rootClass = computed(() =>
  cn(
    "absolute touch-manipulation rounded-full",
    orientation === "horizontal"
      ? "inset-y-0 -left-12 my-auto"
      : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
    attrs.class as string,
  ),
);
</script>

<template>
  <Button
    data-slot="carousel-previous"
    :variant="variant"
    :size="size"
    :class="rootClass"
    :disabled="!canScrollPrev"
    @click="scrollPrev"
  >
    <ChevronLeftIcon />
    <span class="sr-only">Previous slide</span>
  </Button>
</template>
