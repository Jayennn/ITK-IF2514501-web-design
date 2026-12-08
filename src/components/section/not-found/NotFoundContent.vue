<script setup lang="ts">
import Button from "@/components/ui/Button.vue";
import Eyebrow from "@/components/ui/Eyebrow.vue";
import Header from "@/components/ui/Header.vue";
</script>

<template>
  <div class="flex flex-col items-center gap-6 text-center">
    <Eyebrow>404</Eyebrow>
    <Header as="h1">Halaman tidak ditemukan</Header>
    <p class="max-w-md text-base leading-6 text-body">
      Halaman yang Anda cari tidak tersedia. Silakan kembali ke beranda atau
      lihat produk kami.
    </p>
    <div class="flex flex-wrap items-center justify-center gap-3">
      <Button as="router-link" to="/">Kembali ke Beranda</Button>
      <Button as="router-link" to="/products" variant="white"
        >Lihat Produk</Button
      >
    </div>
  </div>
</template>
