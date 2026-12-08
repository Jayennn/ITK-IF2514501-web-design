import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/products",
      name: "products",
      component: () => import("@/views/ProductsView.vue"),
    },
    {
      path: "/products/:slug",
      name: "product-detail",
      component: () => import("@/views/ProductDetailView.vue"),
      props: true,
    },
    {
      path: "/activities",
      name: "activities",
      component: () => import("@/views/ActivitiesView.vue"),
    },
    {
      path: "/activities/:slug",
      name: "activity-detail",
      component: () => import("@/views/ActivityDetailView.vue"),
      props: true,
    },
    {
      path: "/bambo-dictionary",
      name: "bambo-dictionary",
      component: () => import("@/views/BambooDictionaryView.vue"),
    },
    {
      path: "/bambo-dictionary/:slug",
      name: "bambo-dictionary-detail",
      component: () => import("@/views/BambooDetailView.vue"),
      props: true,
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("@/views/NotFoundView.vue"),
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;

    // Mirror Next.js: jump straight to the anchor, honouring its scroll-mt-* offset.
    // Vue Router runs this after nextTick, so the destination view is already mounted.
    const target = to.hash ? document.querySelector(to.hash) : null;

    if (!target) return { top: 0 };

    const margin =
      Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - margin;

    return { left: 0, top: Math.max(0, Math.round(top)) };
  },
});

export default router;
