<script setup lang="ts">
import NotFoundContent from "@/components/section/not-found/NotFoundContent.vue";
import { usePageMeta } from "@/lib/seo";

usePageMeta("Halaman tidak ditemukan | Bamboe Wanadesa");
</script>

<template>
  <main
    class="container flex flex-col items-center gap-6 py-48 text-center md:py-64"
  >
    <NotFoundContent />
  </main>
</template>
