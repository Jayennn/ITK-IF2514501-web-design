<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import BambooCharacteristics from "@/components/section/bambo-dictionary/BambooCharacteristics.vue";
import BambooProfile from "@/components/section/bambo-dictionary/BambooProfile.vue";
import { getBambooEntry } from "@/lib/bambo-dictionary";
import { usePageMeta } from "@/lib/seo";

const props = defineProps<{ slug: string }>();

const router = useRouter();
const entry = computed(() => getBambooEntry(props.slug));

usePageMeta(
  () =>
    entry.value
      ? `${entry.value.commonName} | Bamboe Wanadesa`
      : "Bambu tidak ditemukan | Bamboe Wanadesa",
  () => entry.value?.description,
);

if (!entry.value) {
  router.replace({
    name: "not-found",
    params: { pathMatch: ["bambo-dictionary", props.slug] },
  });
}
</script>

<template>
  <main v-if="entry" class="pt-32 md:pt-48">
    <BambooProfile :entry="entry" />
    <BambooCharacteristics :characteristics="entry.characteristics" />
  </main>
</template>
