import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/architecture', name: 'Architecture', component: () => import('../views/ArchitecturePage.vue') },
  { path: '/modules', name: 'Modules', component: () => import('../views/ModulesPage.vue') },
  { path: '/tech', name: 'TechStack', component: () => import('../views/TechStackPage.vue') },
  { path: '/roadmap', name: 'Roadmap', component: () => import('../views/RoadmapPage.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
