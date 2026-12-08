<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  }>(),
  { as: "h2" },
);

const attrs = useAttrs();

const rootClass = computed(() =>
  cn(
    "text-4xl font-medium leading-[1.2] tracking-[-1.44px] text-primary sm:text-4xl",
    attrs.class as string,
  ),
);

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <component :is="props.as" :class="rootClass" v-bind="restAttrs"
    ><slot /></component
  >
</template>
