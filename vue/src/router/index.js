import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import PricingView from '@/views/PricingView.vue'
import TokensView from '@/views/TokensView.vue'
import BlogView from '@/views/BlogView.vue'
import ContactView from '@/views/ContactView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/',
      name: 'prising',
      component: PricingView,
    },
    {
      path: '/',
      name: 'token',
      component: TokensView,
    },
    {
      path: '/',
      name: 'blog',
      component: BlogView,
    },
    {
      path: '/',
      name: 'contact',
      component: ContactView,
    },
  ],
})

export default router
