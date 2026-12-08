<script setup lang="ts">
import About from "@/components/section/home/About.vue";
import Cta from "@/components/section/home/Cta.vue";
import Facilities from "@/components/section/home/Facilities.vue";
import Hero from "@/components/section/home/Hero.vue";
import News from "@/components/section/home/News.vue";
import Products from "@/components/section/home/Products.vue";
import { usePageMeta } from "@/lib/seo";

usePageMeta("Ekowisata Bamboe Wanadesa");
</script>

<template>
  <div class="flex min-h-full flex-col bg-white">
    <main>
      <Hero />
      <About />
      <Facilities />
      <Products />
      <Cta />
      <News />
    </main>
  </div>
</template>
