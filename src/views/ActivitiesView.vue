<script setup lang="ts">
import { motion } from "motion-v";
import ActivityCard from "@/components/section/activities/ActivityCard.vue";
import PageIntro from "@/components/ui/PageIntro.vue";
import { ACTIVITIES } from "@/lib/activities";
import { staggerContainer } from "@/lib/motion";
import { usePageMeta } from "@/lib/seo";

usePageMeta("Aktivitas | Bamboe Wanadesa");
</script>

<template>
  <main class="container py-32 md:py-48">
    <div class="flex flex-col gap-16">
      <PageIntro
        eyebrow="Galeri & Kegiatan"
        title="Galeri & Kegiatan Bamboe Wanadesa"
      />
      <motion.div
        class="grid grid-cols-1 gap-8 md:grid-cols-2"
        :variants="staggerContainer"
        initial="hidden"
        animate="visible"
      >
        <ActivityCard
          v-for="activity in ACTIVITIES"
          :key="activity.slug"
          :activity="activity"
        />
      </motion.div>
    </div>
  </main>
</template>
