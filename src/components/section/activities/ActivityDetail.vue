<script setup lang="ts">
import { Check } from "@lucide/vue";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
import type { Activity } from "@/lib/activities";
import { formatDate } from "@/lib/format";

defineProps<{
  activity: Activity;
}>();
</script>

<template>
  <article class="mx-auto flex max-w-4xl flex-col gap-8">
    <div class="flex flex-col gap-2">
      <Eyebrow>
        {{ activity.category }}
        · {{ formatDate(activity.date) }}
      </Eyebrow>
      <Header as="h1">{{ activity.title }}</Header>
    </div>
    <AsyncImage
      :src="activity.image"
      :alt="activity.alt"
      width="1000"
      height="600"
      eager
      class="aspect-[5/3] w-full rounded-lg object-cover"
    />
    <div class="flex flex-col gap-6">
      <p class="max-w-3xl text-lg leading-7 text-body">
        {{ activity.description }}
      </p>
      <ul class="flex flex-col gap-2">
        <li
          v-for="highlight in activity.highlights"
          :key="highlight"
          class="flex items-start gap-2.5 text-base leading-6 text-body"
        >
          <Check
            :size="18"
            :stroke-width="2"
            class="mt-0.5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>{{ highlight }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>
