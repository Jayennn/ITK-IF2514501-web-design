<script setup lang="ts">
import { MotionConfig } from "motion-v";
import Footer from "@/components/layout/Footer.vue";
import Navbar from "@/components/layout/Navbar.vue";
</script>

<template>
  <!-- `reduced-motion="user"` makes every motion-v animation follow the OS setting. -->
  <MotionConfig reduced-motion="user">
    <Navbar />
    <RouterView />
    <Footer />
  </MotionConfig>
</template>
