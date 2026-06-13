import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../pages/Home.vue') },
  { path: '/restaurants', name: 'Restaurants', component: () => import('../pages/Restaurants.vue') },
  { path: '/street-food', name: 'StreetFood', component: () => import('../pages/StreetFood.vue') },
  { path: '/cafes', name: 'Cafes', component: () => import('../pages/Cafes.vue') },
  { path: '/about', name: 'About', component: () => import('../pages/About.vue') },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
