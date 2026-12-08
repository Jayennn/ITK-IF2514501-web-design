<script setup lang="ts">
import { computed } from "vue";
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
import type { BambooEntry } from "@/lib/bambo-dictionary";

const props = defineProps<{
  entry: BambooEntry;
}>();

const stats = computed(() => [
  { label: "Tinggi", value: props.entry.maxHeight },
  { label: "Diameter", value: props.entry.culmDiameter },
  { label: "Asal", value: props.entry.origin },
]);
</script>

<template>
  <section
    class="container flex flex-col items-start justify-center pb-12 md:pb-20"
  >
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-5">
      <AsyncImage
        :src="entry.image"
        :alt="entry.imageAlt"
        width="500"
        height="500"
        eager
        class="w-full rounded-lg lg:col-span-2 lg:mx-auto"
      />
      <div class="flex flex-col justify-center gap-6 lg:col-span-3">
        <div class="flex flex-col gap-4">
          <div class="flex flex-col">
            <Eyebrow>{{ entry.scientificName }}</Eyebrow>
            <Header as="h1">{{ entry.commonName }}</Header>
          </div>
          <p class="text-justify leading-6.5 text-body">
            {{ entry.description }}
          </p>
          <p class="text-sm leading-6 text-body">
            <span class="font-medium text-primary">Habitat:</span>
            {{ entry.habitat }}
          </p>
        </div>

        <dl
          class="grid grid-cols-1 gap-4 border-y border-primary/15 py-4 sm:grid-cols-3"
        >
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="flex flex-col gap-0.5"
          >
            <dt
              class="text-xs font-medium uppercase tracking-[0.84px] text-primary/70"
            >
              {{ stat.label }}
            </dt>
            <dd class="text-lg font-medium tracking-tight text-primary">
              {{ stat.value }}
            </dd>
          </div>
        </dl>

        <!-- <div class="flex flex-col gap-3">
          <p
            class="text-sm font-medium uppercase tracking-[0.84px] text-primary"
          >
            Pemanfaatan
          </p>
          <ul class="flex flex-wrap gap-2">
            <li
              v-for="use in entry.uses"
              :key="use"
              class="rounded-full bg-cream px-3 py-1.5 text-sm font-medium text-ink"
            >
              {{ use }}
            </li>
          </ul>
        </div> -->
      </div>
    </div>
  </section>
</template>
