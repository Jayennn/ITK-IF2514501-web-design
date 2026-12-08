<script setup lang="ts">
import { motion } from "motion-v";
import { staggerContainer, staggerItem } from "@/lib/motion";
import type { Product } from "@/lib/products";

defineProps<{
  specifications: Product["specifications"];
}>();
</script>

<template>
  <motion.div
    class="flex flex-col gap-4"
    :variants="staggerContainer"
    initial="hidden"
    animate="visible"
  >
    <motion.div
      v-for="specification in specifications"
      :key="specification.label"
      class="flex flex-col gap-1 border-b border-primary/15 pb-3 transition-colors duration-200 hover:border-primary/40 sm:flex-row sm:items-baseline sm:justify-between"
      :variants="staggerItem"
    >
      <h2
        class="text-xl font-medium leading-[1.2] tracking-[-0.8px] text-primary"
      >
        {{ specification.label }}
      </h2>
      <p class="text-lg tracking-tight text-gray-500 sm:text-right">
        {{ specification.value }}
      </p>
    </motion.div>
  </motion.div>
</template>
