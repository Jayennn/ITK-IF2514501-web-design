<script setup lang="ts">
import { motion } from "motion-v";
import { staggerContainer } from "@/lib/motion";
import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard.vue";

defineProps<{
  products: Product[];
}>();
</script>

<template>
  <motion.div
    class="grid w-full grid-cols-1 gap-x-4 gap-y-2.5 pr-4 sm:grid-cols-2 lg:grid-cols-3"
    :variants="staggerContainer"
    initial="hidden"
    animate="visible"
  >
    <ProductCard
      v-for="product in products"
      :key="product.slug"
      :slug="product.slug"
      :name="product.name"
      :image="product.image"
      :image-alt="product.imageAlt"
      :price="product.price"
    />
  </motion.div>
</template>
