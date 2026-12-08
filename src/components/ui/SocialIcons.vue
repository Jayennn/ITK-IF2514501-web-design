<script setup lang="ts">
import { SOCIAL_PATHS } from "@/lib/social-paths";
</script>

<template>
  <div class="flex items-start gap-4">
    <svg
      v-for="{ name, d } in SOCIAL_PATHS"
      :key="name"
      role="img"
      :aria-label="name"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      class="size-6"
    >
      <title>{{ name }}</title>
      <path v-for="path in d" :key="path.slice(0, 24)" :d="path" fill="white" />
    </svg>
  </div>
</template>
