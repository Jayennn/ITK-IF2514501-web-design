<script setup lang="ts">
import { computed, ref, useAttrs } from "vue";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    src: string;
    alt?: string;
    /** Skip lazy-loading for images visible on first paint. */
    eager?: boolean;
  }>(),
  { alt: "", eager: false },
);

const attrs = useAttrs();

// Renders a shimmer skeleton behind the photo until the browser decoded it.
const loading = ref(true);

const rootClass = computed(() => cn("img-shell", attrs.class as string));

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <img
    :src="props.src"
    :alt="props.alt"
    :loading="props.eager ? 'eager' : 'lazy'"
    decoding="async"
    :data-loading="loading ? 'true' : undefined"
    :class="rootClass"
    v-bind="restAttrs"
    @load="loading = false"
    @error="loading = false"
  >
</template>
