import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../pages/home-page.vue'
import MenuPage from '../pages/menu-page.vue'
import OurStore from '../pages/our-store.vue'

const router = createRouter({
    history: createWebHistory(),

    scrollBehavior(to, _from, savedPosition) {
        if (savedPosition) return savedPosition

        if (to.hash === '#reviews') {
            const headerHeight = document.querySelector('.nav-bar')?.getBoundingClientRect().height ?? 0
            return { el: to.hash, top: headerHeight }
        }

        return { top: 0 }
    },

    routes: [
        {
            path: '/',
            name: 'home',
            component: HomePage
        },
        {
            path: '/menu',
            name: 'menu',
            component: MenuPage
        },
        {
            path: '/store',
            name: 'store',
            component: OurStore
        }
    ]
})

export default router
