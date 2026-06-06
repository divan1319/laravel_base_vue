import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/", name: "Home", component: () => import("@/pages/Home.vue")
        },
        {
            path: "/404", name: "NotFound", component: () => import("@/pages/404.vue")
        },
        {
            path: '/:pathMatch(.*)*',
            component: () => import('@/pages/404.vue'),
        },
    ]
})

export default router;