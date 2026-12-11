import { createRouter, createWebHistory } from "vue-router";

import OrderHistory from "../components/organisms/order-history.vue";
import ReviewCarousel from "../components/organisms/review-carousel.vue";
import Profile from "../pages/profile_page.vue";

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/",
      component: () => import("../pages/home-page.vue"),
      children: [
        { path: "", name: "home", component: ReviewCarousel },
        { path: "reviews", name: "reviews", component: ReviewCarousel },
      ],
    },
    {
      path: "/menu",
      name: "menu",
      component: () => import("../pages/menu-page.vue"),
    },
    {
      path: "/store",
      name: "our-store",
      component: () => import("../pages/our-store.vue"),
    },
    {
      path: "/profile",
      component: Profile,
      children: [
        { path: "order-history", 
          name: "order-history", 
          component: () => import("../components/organisms/order-history.vue") },
      ],
    },
    {
      path: "/menu/profile",
      redirect: { name: "order-history" },
    },
  ],
});

export default router;
