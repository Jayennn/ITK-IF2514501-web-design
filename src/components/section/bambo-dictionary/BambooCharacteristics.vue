<script setup lang="ts">
import { motion } from "motion-v";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
import {
  cardLift,
  cardSpring,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";

defineProps<{
  characteristics: string[];
}>();
</script>

<template>
  <section
    class="container flex flex-col items-start justify-center gap-6 py-12 md:py-20"
  >
    <div class="flex flex-col items-start gap-0.5">
      <Eyebrow>Karakteristik</Eyebrow>
      <Header>Tentang Bambu</Header>
    </div>
    <motion.div
      class="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-x-4"
      :variants="staggerContainer"
      initial="hidden"
      animate="visible"
    >
      <motion.div
        v-for="characteristic in characteristics"
        :key="characteristic"
        class="rounded-md bg-primary p-6 shadow"
        :variants="staggerItem"
        :while-hover="cardLift"
        :transition="cardSpring"
      >
        <p class="text-lg leading-6.5 tracking-tight text-white">
          {{ characteristic }}
        </p>
      </motion.div>
    </motion.div>
  </section>
</template>
