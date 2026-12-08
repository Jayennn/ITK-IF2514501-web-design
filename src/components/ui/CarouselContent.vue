<script setup lang="ts">
import { type ComponentPublicInstance, computed, useAttrs } from "vue";
import { cn } from "@/lib/utils";
import { useCarousel } from "./carousel-context";

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();
const { carouselRef, orientation } = useCarousel();

const innerClass = computed(() =>
  cn(
    "flex",
    orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
    attrs.class as string,
  ),
);

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});

const setCarouselRef = (el: Element | ComponentPublicInstance | null) => {
  carouselRef.value = (el as HTMLElement | null) ?? undefined;
};
</script>

<template>
  <div
    :ref="setCarouselRef"
    class="overflow-hidden"
    data-slot="carousel-content"
  >
    <div :class="innerClass" v-bind="restAttrs"><slot /></div>
  </div>
</template>
