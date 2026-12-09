<script setup lang="ts">
import AsyncImage from "@/components/ui/AsyncImage.vue";
import Button from "@/components/ui/Button.vue";
import Header from "@/components/ui/Header.vue";
import { formatIdr } from "@/lib/format";
import type { Product } from "@/lib/products";
import ProductSpecifications from "./ProductSpecifications.vue";

defineProps<{
  product: Product;
}>();
</script>

<template>
  <div class="grid gap-8 lg:grid-cols-5">
    <AsyncImage
      :src="product.image"
      :alt="product.imageAlt"
      width="500"
      height="500"
      eager
      class="mx-auto rounded-lg lg:col-span-2"
    />
    <div class="flex flex-col gap-8 lg:col-span-3">
      <div class="flex flex-col gap-2">
        <p class="text-sm font-medium uppercase tracking-[0.84px] text-primary">
          {{ product.category }}
        </p>
        <Header as="h1">{{ product.name }}</Header>
        <!-- <div class="flex flex-wrap items-center gap-3">
          <p class="text-xl font-medium tracking-tight text-primary">
            {{ formatIdr(product.price) }}
          </p>
          <span
            class="rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.84px]"
            :class="
              product.availability === 'ready'
                ? 'bg-primary/10 text-primary'
                : 'bg-cream text-ink'
            "
          >
            {{
              product.availability === "ready"
                ? "Stok tersedia"
                : "Pre-order 7 hari"
            }}
          </span>
        </div> -->
        <p class="text-justify leading-6.5 text-body">
          {{ product.description }}
        </p>
        <p class="text-justify text-sm leading-6 text-body">
          {{ product.detail }}
        </p>
      </div>

      <!-- <ul class="flex flex-wrap gap-2">
        <li
          v-for="feature in product.features"
          :key="feature"
          class="rounded-full bg-neutral px-3 py-1.5 text-sm text-body"
        >
          {{ feature }}
        </li>
      </ul> -->

      <ProductSpecifications :specifications="product.specifications" />

      <Button as="a" href="https://wa.me/6281346661239" class="h-12">
        Hubungi Pengelola untuk Pemesanan
      </Button>
    </div>
  </div>
</template>
