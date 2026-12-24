import { createRouter, createWebHistory } from "vue-router";

import Profile from "../pages/profile_page.vue";

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("../pages/home-page.vue"),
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
        { path: "", redirect: { name: "order-history" } },
        {
          path: "order-history",
          name: "order-history",
          component: () => import("../components/organisms/order-history.vue"),
        },
      ],
    },
    {
      path: "/menu/profile",
      redirect: { 
        name: "order-history" 
      },
    },
  ],
});

export default router;
