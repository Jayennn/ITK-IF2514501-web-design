<script setup lang="ts">
import type { EmblaOptionsType, EmblaPluginType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-vue";
import { computed, provide, ref, useAttrs, watch } from "vue";
import { cn } from "@/lib/utils";
import { CAROUSEL_KEY, type CarouselApi } from "./carousel-context";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    opts?: EmblaOptionsType;
    plugins?: EmblaPluginType[];
    orientation?: "horizontal" | "vertical";
    setApi?: (api: CarouselApi) => void;
  }>(),
  { orientation: "horizontal" },
);

const attrs = useAttrs();

const [carouselRef, api] = useEmblaCarousel(
  { ...props.opts, axis: props.orientation === "horizontal" ? "x" : "y" },
  props.plugins,
);

const canScrollPrev = ref(false);
const canScrollNext = ref(false);

const onSelect = (emblaApi: CarouselApi) => {
  canScrollPrev.value = emblaApi.canScrollPrev();
  canScrollNext.value = emblaApi.canScrollNext();
};

const scrollPrev = () => api.value?.scrollPrev();
const scrollNext = () => api.value?.scrollNext();

const handleKeyDown = (event: KeyboardEvent) => {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  ) {
    return;
  }

  const target = event.target as HTMLElement | null;
  if (target?.closest("input, textarea, select, [contenteditable=true]"))
    return;

  const previousKey =
    props.orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
  const nextKey =
    props.orientation === "horizontal" ? "ArrowRight" : "ArrowDown";

  if (event.key === previousKey) {
    event.preventDefault();
    scrollPrev();
  } else if (event.key === nextKey) {
    event.preventDefault();
    scrollNext();
  }
};

watch(
  api,
  (emblaApi) => {
    if (!emblaApi) return;

    props.setApi?.(emblaApi);

    const frameId = requestAnimationFrame(() => onSelect(emblaApi));
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);

    return () => {
      cancelAnimationFrame(frameId);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  },
  { immediate: true },
);

provide(CAROUSEL_KEY, {
  carouselRef,
  api,
  opts: props.opts,
  plugins: props.plugins,
  orientation: props.orientation,
  scrollPrev,
  scrollNext,
  canScrollPrev: computed(() => canScrollPrev.value),
  canScrollNext: computed(() => canScrollNext.value),
});

const rootClass = computed(() =>
  cn(
    "relative focus-visible:outline-2 focus-visible:outline-primary",
    attrs.class as string,
  ),
);

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <section
    :class="rootClass"
    role="region"
    aria-roledescription="carousel"
    data-slot="carousel"
    v-bind="restAttrs"
    @keydown="handleKeyDown"
  >
    <slot />
  </section>
</template>
