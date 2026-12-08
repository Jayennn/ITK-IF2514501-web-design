<script setup lang="ts">
import { motion } from "motion-v";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import { enterTransition } from "@/lib/motion";
</script>

<template>
  <section
    class="relative flex h-[500px] items-center justify-center px-6 sm:h-[600px] lg:h-[650px]"
  >
    <div aria-hidden="true" class="absolute inset-0">
      <AsyncImage
        src="/images/hero.webp"
        alt=""
        eager
        class="absolute inset-0 size-full object-cover object-bottom"
      />
      <div class="absolute inset-0 bg-black/20" />
    </div>
    <motion.h1
      class="relative text-center text-5xl font-semibold leading-[1.2] tracking-tighter text-white sm:text-6xl lg:text-7xl"
      :initial="{ opacity: 0, y: 18 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="enterTransition"
    >
      Ekowisata<br>Bamboe Wanadesa
    </motion.h1>
  </section>
</template>
