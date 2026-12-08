<script setup lang="ts">
import { Check, Copy } from "@lucide/vue";
import { AnimatePresence, motion } from "motion-v";
import { onBeforeUnmount, ref } from "vue";
import { RouterLink } from "vue-router";
import SocialIcons from "@/components/ui/SocialIcons.vue";
import { swapTransition, swapVariants } from "@/lib/motion";

const QUICK_LINKS = [
  { label: "Tentang Kami", href: "/#about" },
  { label: "Produk", href: "/products" },
  { label: "Aktivitas", href: "/activities" },
  { label: "Paket Reservasi", href: "#contact" },
];
const PRODUCT_LINKS = [
  { label: "Kerajinan Bambu", href: "/products" },
  { label: "Vila", href: "/#facilities" },
  { label: "Camping Ground", href: "/#facilities" },
];

const PHONE = "+62 812 345 678";
const COPIED_MESSAGE_DURATION = 2000;

const copied = ref(false);
let resetTimer: number | undefined;

async function copyPhone() {
  try {
    await navigator.clipboard.writeText(PHONE);
    copied.value = true;
  } catch {
    copied.value = false;
  }

  window.clearTimeout(resetTimer);
  resetTimer = window.setTimeout(() => {
    copied.value = false;
  }, COPIED_MESSAGE_DURATION);
}

onBeforeUnmount(() => window.clearTimeout(resetTimer));
</script>

<template>
  <footer id="contact" class="scroll-mt-24 bg-primary">
    <div
      class="mx-auto flex max-w-[1040px] flex-col justify-between gap-10 rounded-t-[10px] px-6 py-12 md:flex-row md:py-[72px]"
    >
      <div class="flex flex-col justify-between gap-8 text-neutral">
        <p class="text-[32px] font-medium leading-[1.4] tracking-[-0.64px]">
          Ekowisata<br>Bamboe Wanadesa
        </p>
        <div class="flex flex-col items-start gap-3">
          <p
            class="text-sm font-semibold uppercase leading-[1.4] tracking-[0.84px]"
          >
            Kontak
          </p>
          <div
            class="flex flex-col items-start justify-center gap-1 text-sm font-normal leading-5 tracking-[-0.24px]"
          >
            <p>Alamat: Jln Giri Rejo, Karang Joang, Balikpapan Utara</p>
            <p class="flex items-center gap-2">
              <span>Telepon: +62 812 345 678 (Lukman)</span>
              <button
                type="button"
                class="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 transition-[color,background-color,scale] duration-200 ease-snappy hover:bg-white/20 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral motion-reduce:active:scale-100"
                :aria-label="
                  copied ? 'Nomor telepon tersalin' : 'Salin nomor telepon'
                "
                @click="copyPhone"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    v-if="copied"
                    key="done"
                    class="flex"
                    :variants="swapVariants"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    :transition="swapTransition"
                  >
                    <Check class="size-4" aria-hidden="true" />
                  </motion.span>
                  <motion.span
                    v-else
                    key="copy"
                    class="flex"
                    :variants="swapVariants"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    :transition="swapTransition"
                  >
                    <Copy class="size-4" aria-hidden="true" />
                  </motion.span>
                </AnimatePresence>
              </button>
            </p>
            <p>Setiap Hari dari jam 8:00-17:00 WITA</p>
          </div>
          <span class="sr-only" role="status">{{
            copied ? "Nomor telepon tersalin ke papan klip" : ""
          }}</span>
        </div>
        <div
          class="flex flex-col items-start gap-6 min-[500px]:flex-row min-[500px]:gap-10"
        >
          <div class="flex flex-col items-start gap-3">
            <p
              class="text-sm font-medium uppercase leading-[1.4] tracking-[0.84px]"
            >
              Navigasi Cepat
            </p>
            <div
              class="flex flex-col items-start justify-center gap-1 text-sm font-normal leading-5 tracking-[-0.24px]"
            >
              <RouterLink
                v-for="link in QUICK_LINKS"
                :key="link.label"
                :to="link.href"
                class="underline underline-offset-2 transition-colors duration-200 hover:text-white"
              >
                {{ link.label }}
              </RouterLink>
            </div>
          </div>
          <div class="flex flex-col items-start gap-3">
            <p
              class="text-sm font-medium uppercase leading-[1.4] tracking-[0.84px]"
            >
              Produk Bamboe Wanadesa
            </p>
            <div
              class="flex flex-col items-start justify-center gap-1 text-sm font-normal leading-5 tracking-[-0.24px]"
            >
              <RouterLink
                v-for="link in PRODUCT_LINKS"
                :key="link.label"
                :to="link.href"
                class="underline underline-offset-2 transition-colors duration-200 hover:text-white"
              >
                {{ link.label }}
              </RouterLink>
            </div>
          </div>
        </div>
        <p class="text-center text-xs font-normal leading-5 tracking-[-0.24px]">
          © 2026 Bamboe Wanadesa. All Rights Reserved. Powered by ITK.
        </p>
      </div>
      <div class="flex flex-col items-start gap-6">
        <div
          class="relative h-[334px] w-full overflow-hidden rounded-2xl md:w-[458px]"
        >
          <img
            src="/images/map.webp"
            alt="Peta lokasi Bamboe Wanadesa"
            class="absolute inset-0 size-full object-cover"
          >
        </div>
        <SocialIcons />
      </div>
    </div>
  </footer>
</template>
