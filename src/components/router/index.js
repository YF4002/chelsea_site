import { createRouter, createWebHistory } from 'vue-router'
import Home from '../../components/Home.vue'
import About from '../../components/About.vue'
import Squad from '../../components/Squad.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/About', name: 'About', component: About },
  { path: '/Squad', name: 'Squad', component: Squad },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
