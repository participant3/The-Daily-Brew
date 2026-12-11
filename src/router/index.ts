import { createRouter, createWebHistory } from "vue-router";

import OrderHistory from "../components/organisms/order-history.vue";
import ReviewCarousel from "../components/organisms/review-carousel.vue";
import HomePage from "../pages/home-page.vue";
import MenuPage from "../pages/menu-page.vue";
import OurStore from "../pages/our-store.vue";
import Profile from "../pages/profile_page.vue";

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/",
      component: HomePage,
      children: [
        { path: "", name: "home", component: ReviewCarousel },
        { path: "reviews", name: "reviews", component: ReviewCarousel },
      ],
    },
    {
      path: "/menu",
      name: "menu",
      component: MenuPage,
    },
    {
      path: "/store",
      name: "our-store",
      component: OurStore,
    },
    {
      path: "/profile",
      component: Profile,
      children: [
        { path: "order-history", name: "order-history", component: OrderHistory },
      ],
    },
    {
      path: "/menu/profile",
      redirect: { name: "order-history" },
    },
  ],
});

export default router;
