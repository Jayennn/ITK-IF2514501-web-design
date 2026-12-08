<script setup lang="ts">
import { computed, ref, useAttrs } from "vue";
import { RouterLink } from "vue-router";
import { cn } from "@/lib/utils";

import {
  type ButtonSize,
  type ButtonVariant,
  buttonVariants,
} from "./button-variants";

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ButtonSize;
    as?: "button" | "a" | "router-link";
  }>(),
  {
    variant: "primary",
    size: "md",
    as: "button",
  },
);

const attrs = useAttrs();

const element = ref<HTMLElement>();

const tag = computed(() => {
  switch (props.as) {
    case "a":
      return "a";
    case "router-link":
      return RouterLink;
    default:
      return "button";
  }
});

const rootClass = computed(() =>
  buttonVariants({
    variant: props.variant,
    size: props.size,
  }),
);

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});

defineExpose({ element });
</script>

<template>
  <component
    :is="tag"
    ref="element"
    data-slot="button"
    :type="props.as === 'button' ? (attrs.type ?? 'button') : undefined"
    :class="cn(rootClass, attrs.class)"
    v-bind="restAttrs"
  >
    <slot />
  </component>
</template>
