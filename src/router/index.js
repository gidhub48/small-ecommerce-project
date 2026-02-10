import Home from "@/view/Home.vue"
import Login from "@/view/Login.vue"
import Product from "@/view/Product.vue"
import Register from "@/view/Register.vue"
import { createRouter, createWebHistory } from "vue-router"

const router = createRouter({
  history: createWebHistory(),
  routes:  [
    { path: '/', component: Home },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/product', component: Product },
    { path: '/todo', component: () => import('@/components/Todo.vue') },
  ]
})

export default router