import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router"
import countries from '@/assets/data/data.json'

const routes: RouteRecordRaw[] = [
    {
        path: "/",
        name: "Home",
        component: () => import("@/pages/Home.vue"),
    },
    {
        path: "/country/:code",
        name: "CountryDetail",
        component: () => import("@/pages/Detail.vue"),
        beforeEnter: (to) => {
            const exists = countries.some(
                country => country.alpha3Code === to.params.code
            )

            if (!exists) {
                return { name: 'NotFound' }
            }
        }
    },
    {
        path: "/:pathMatch(.*)*",
        name: "NotFound",
        component: () => import("@/pages/Page404.vue"),
    },
]

export default createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})