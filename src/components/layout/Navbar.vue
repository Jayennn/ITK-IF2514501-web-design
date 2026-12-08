<script setup lang="ts">
import { ChevronDown } from "@lucide/vue";
import { AnimatePresence, motion } from "motion-v";
import { onBeforeUnmount, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import Button from "@/components/ui/Button.vue";
import {
  menuItemVariants,
  menuLinkHover,
  menuListVariants,
  menuMorphTransition,
  menuPanelTransition,
  menuPanelVariants,
} from "@/lib/motion";

const LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/products" },
  { label: "Aktivitas", href: "/activities" },
  { label: "Kamus Bamboe", href: "/bambo-dictionary" },
];

const open = ref(false);
const route = useRoute();
const toggleRef = ref<InstanceType<typeof Button> | null>(null);

const isActive = (href: string) =>
  route.path === href || (href !== "/" && route.path.startsWith(`${href}/`));

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    open.value = false;
    toggleRef.value?.element?.focus();
  }
};

// At `lg` both the toggle and the overlay are hidden, so a menu left open across a
// resize could never be closed and would keep the page scroll-locked. Close it.
const desktopQuery = window.matchMedia("(min-width: 64rem)");
const handleDesktopChange = (event: MediaQueryListEvent) => {
  if (event.matches) open.value = false;
};

desktopQuery.addEventListener("change", handleDesktopChange);

watch(open, (isOpen) => {
  if (isOpen) {
    document.addEventListener("keydown", handleEscape);
  } else {
    document.removeEventListener("keydown", handleEscape);
  }

  // The overlay covers the viewport; lock the page behind it and restore on close.
  document.body.style.overflow = isOpen ? "hidden" : "";
});

watch(
  () => route.fullPath,
  () => {
    open.value = false;
  },
);

onBeforeUnmount(() => {
  document.removeEventListener("keydown", handleEscape);
  desktopQuery.removeEventListener("change", handleDesktopChange);
  document.body.style.overflow = "";
});
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 bg-white py-2 shadow transition-colors duration-300"
  >
    <div class="container flex h-18 items-center justify-between">
      <RouterLink
        to="/"
        aria-label="Bamboe Wanadesa — Beranda"
        class="flex h-14 w-36 items-center gap-2"
        @click="open = false"
      >
        <img
          src="/images/logo-icon.webp"
          alt=""
          width="52"
          height="54"
          class="h-14 w-14 object-contain"
        />
        <p
          class="font-logo text-base leading-[1.2] tracking-[-0.32px] text-primary"
        >
          Bamboe<br />Wanadesa
        </p>
      </RouterLink>
      <nav
        aria-label="Navigasi utama"
        class="hidden items-center gap-8 lg:flex"
      >
        <RouterLink
          v-for="link in LINKS"
          :key="link.href"
          :to="link.href"
          :aria-current="isActive(link.href) ? 'page' : undefined"
          class="font-normal leading-5 tracking-[-0.28px] text-primary transition-colors duration-200 hover:text-ink"
          @click="open = false"
        >
          {{ link.label }}
        </RouterLink>
      </nav>
      <div class="flex items-center gap-2.5">
        <!-- <div class="hidden w-26 items-center gap-1 min-[480px]:flex">
          <img
            src="/images/flag-id.webp"
            alt="Indonesia"
            width="16"
            height="11"
            class="h-3 w-4 rounded-xs object-cover"
          >
          <p
            class="text-sm font-normal leading-5 tracking-[-0.28px] text-primary"
          >
            Indonesia
          </p>
          <ChevronDown :size="24" :stroke-width="1.5" />
        </div> -->
        <Button
          as="a"
          href="#contact"
          class="hidden text-sm min-[380px]:inline-flex"
          @click="open = false"
        >
          Hubungi Kami
        </Button>
        <Button
          ref="toggleRef"
          type="button"
          size="icon"
          :aria-label="open ? 'Tutup menu' : 'Buka menu'"
          :aria-expanded="open"
          aria-controls="mobile-navigation"
          class="lg:hidden"
          @click="open = !open"
        >
          <!-- Two bars, both parked at the button's centre line: closed they sit
               ±4px apart, open they meet at y:0 and rotate into a symmetric X. -->
          <span class="relative block size-6" aria-hidden="true">
            <motion.span
              class="absolute left-0 top-[11px] h-[2px] w-6 rounded-full bg-current"
              :animate="open ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }"
              :transition="menuMorphTransition"
            />
            <motion.span
              class="absolute left-0 top-[11px] h-[2px] w-6 rounded-full bg-current"
              :animate="open ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }"
              :transition="menuMorphTransition"
            />
          </span>
        </Button>
      </div>
    </div>
  </header>

  <!-- Teleported out of <header> so no transform/filter/stacking context up the tree
       can trap or clip the fixed overlay. z-40 keeps it under the z-50 header, so the
       hamburger/X stays visible and clickable above it. -->
  <Teleport to="body">
    <AnimatePresence>
      <motion.nav
        v-if="open"
        id="mobile-navigation"
        aria-label="Navigasi seluler"
        class="fixed inset-0 z-40 h-dvh w-full overflow-y-auto overscroll-contain bg-primary lg:hidden"
        :variants="menuPanelVariants"
        initial="hidden"
        animate="visible"
        exit="hidden"
        :transition="menuPanelTransition"
      >
        <motion.div
          class="container flex min-h-full flex-col gap-6 pt-32 pb-12"
          :variants="menuListVariants"
        >
          <motion.div
            v-for="link in LINKS"
            :key="link.href"
            class="group"
            :variants="menuItemVariants"
            :while-hover="menuLinkHover"
          >
            <RouterLink
              :to="link.href"
              :aria-current="isActive(link.href) ? 'page' : undefined"
              class="block text-3xl font-semibold leading-tight tracking-tight text-white transition-colors duration-200 group-hover:text-cream sm:text-4xl"
              @click="open = false"
            >
              {{ link.label }}
            </RouterLink>
          </motion.div>
          <motion.div
            class="group"
            :variants="menuItemVariants"
            :while-hover="menuLinkHover"
          >
            <a
              href="#contact"
              class="block text-3xl font-semibold leading-tight tracking-tight text-white transition-colors duration-200 group-hover:text-cream sm:text-4xl"
              @click="open = false"
            >
              Hubungi Kami
            </a>
          </motion.div>
        </motion.div>
      </motion.nav>
    </AnimatePresence>
  </Teleport>
</template>
