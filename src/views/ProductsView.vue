<script setup lang="ts">
import ProductGrid from "@/components/section/products/ProductGrid.vue";
import PageIntro from "@/components/ui/PageIntro.vue";
import { PRODUCTS } from "@/lib/products";
import { usePageMeta } from "@/lib/seo";

usePageMeta("Produk | Bamboe Wanadesa");
</script>

<template>
  <section class="container py-32 md:py-48">
    <div class="flex flex-col gap-16">
      <PageIntro eyebrow="Kerajinan Lokal" title="Produk Bamboe Wanadesa" />
      <ProductGrid :products="PRODUCTS" />
    </div>
  </section>
</template>
