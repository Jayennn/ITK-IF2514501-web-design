<script setup lang="ts">
import { motion } from "motion-v";
import { enterTransition } from "@/lib/motion";
import Eyebrow from "./Eyebrow.vue";
import Header from "./Header.vue";

defineProps<{
  eyebrow: string;
  title: string;
}>();
</script>

<template>
  <motion.header
    class="flex flex-col items-center justify-center gap-0.5 text-center"
    :initial="{ opacity: 0, y: 14 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="enterTransition"
  >
    <Eyebrow>{{ eyebrow }}</Eyebrow>
    <Header as="h1">{{ title }}</Header>
  </motion.header>
</template>
