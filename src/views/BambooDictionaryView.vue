<script setup lang="ts">
import { motion } from "motion-v";
import BambooEntryCard from "@/components/section/bambo-dictionary/BambooEntryCard.vue";
import PageIntro from "@/components/ui/PageIntro.vue";
import { BAMBOO_ENTRIES } from "@/lib/bambo-dictionary";
import { staggerContainer } from "@/lib/motion";
import { usePageMeta } from "@/lib/seo";

usePageMeta("Kamus Bamboe | Bamboe Wanadesa");
</script>

<template>
  <main class="container py-32 md:py-48">
    <div class="flex flex-col gap-16">
      <PageIntro eyebrow="Kamus Bamboe" title="Kamus Bamboe Wanadesa" />
      <motion.div
        class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        :variants="staggerContainer"
        initial="hidden"
        animate="visible"
      >
        <BambooEntryCard
          v-for="entry in BAMBOO_ENTRIES"
          :key="entry.slug"
          :entry="entry"
        />
      </motion.div>
    </div>
  </main>
</template>
