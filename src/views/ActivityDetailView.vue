<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import ActivityDetail from "@/components/section/activities/ActivityDetail.vue";
import { getActivity } from "@/lib/activities";
import { usePageMeta } from "@/lib/seo";

const props = defineProps<{ slug: string }>();

const router = useRouter();
const activity = computed(() => getActivity(props.slug));

usePageMeta(
  () =>
    activity.value
      ? `${activity.value.title} | Bamboe Wanadesa`
      : "Kegiatan tidak ditemukan | Bamboe Wanadesa",
  () => activity.value?.description,
);

if (!activity.value) {
  router.replace({
    name: "not-found",
    params: { pathMatch: ["activities", props.slug] },
  });
}
</script>

<template>
  <main v-if="activity" class="container py-32 md:py-48">
    <ActivityDetail :activity="activity" />
  </main>
</template>
