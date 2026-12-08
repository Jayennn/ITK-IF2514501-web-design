<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "@/lib/utils";
import { useCarousel } from "./carousel-context";

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();
const { orientation } = useCarousel();

const rootClass = computed(() =>
  cn(
    "min-w-0 shrink-0 grow-0 basis-full",
    orientation === "horizontal" ? "pl-4" : "pt-4",
    attrs.class as string,
  ),
);

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <!-- biome-ignore lint/a11y/useSemanticElements: A carousel slide is a generic group, not a form fieldset. -->
  <div
    role="group"
    aria-roledescription="slide"
    data-slot="carousel-item"
    :class="rootClass"
    v-bind="restAttrs"
  >
    <slot />
  </div>
</template>
