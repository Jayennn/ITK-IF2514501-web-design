<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import ProductDetail from "@/components/section/products/ProductDetail.vue";
import { getProduct } from "@/lib/products";
import { usePageMeta } from "@/lib/seo";

const props = defineProps<{ slug: string }>();

const router = useRouter();
const product = computed(() => getProduct(props.slug));

usePageMeta(
  () =>
    product.value
      ? `${product.value.name} | Bamboe Wanadesa`
      : "Produk tidak ditemukan | Bamboe Wanadesa",
  () => product.value?.description,
);

if (!product.value) {
  router.replace({
    name: "not-found",
    params: { pathMatch: ["products", props.slug] },
  });
}
</script>

<template>
  <main v-if="product" class="container py-32 md:py-48">
    <ProductDetail :product="product" />
  </main>
</template>
