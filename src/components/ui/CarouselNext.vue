<script setup lang="ts">
import { ChevronRightIcon } from "@lucide/vue";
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
const { orientation, scrollNext, canScrollNext } = useCarousel();

const rootClass = computed(() =>
  cn(
    "absolute touch-manipulation rounded-full",
    orientation === "horizontal"
      ? "inset-y-0 -right-12 my-auto"
      : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
    attrs.class as string,
  ),
);
</script>

<template>
  <Button
    data-slot="carousel-next"
    :variant="variant"
    :size="size"
    :class="rootClass"
    :disabled="!canScrollNext"
    @click="scrollNext"
  >
    <ChevronRightIcon />
    <span class="sr-only">Next slide</span>
  </Button>
</template>
