<script setup lang="ts">
import { motion } from "motion-v";
import { staggerContainer } from "@/lib/motion";
import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard.vue";

defineProps<{
  products: Product[];
}>();

const badgeFor = (product: Product) =>
  product.availability === "ready" ? "Ready stock" : "Pre-order";
</script>

<template>
  <motion.div
    class="grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3"
    :variants="staggerContainer"
    initial="hidden"
    animate="visible"
  >
    <ProductCard
      v-for="product in products"
      :key="product.slug"
      :images="[product.image]"
      :image-alt="product.imageAlt"
      :title="product.name"
      :badge="badgeFor(product)"
      :detail-href="`/products/${product.slug}`"
    />
  </motion.div>
</template>
