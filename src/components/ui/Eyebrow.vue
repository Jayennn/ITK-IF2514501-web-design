<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();

const rootClass = computed(() =>
  cn(
    "text-sm font-medium uppercase tracking-[0.84px] text-primary",
    attrs.class as string,
  ),
);

const restAttrs = computed(() => {
  const { class: _class, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <p :class="rootClass" v-bind="restAttrs"><slot /></p>
</template>
