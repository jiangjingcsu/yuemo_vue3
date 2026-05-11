import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'

import RouterBasics from './components/01_router_basics.vue'
import DynamicRoutes from './components/02_dynamic_routes.vue'
import RouteGuards from './components/03_route_guards.vue'
import PiniaBasics from './components/04_pinia_basics.vue'
import PiniaActions from './components/05_pinia_actions.vue'

const routes = [
  { path: '/', redirect: '/01_router_basics' },
  { path: '/01_router_basics', component: RouterBasics },
  { path: '/02_dynamic_routes', component: DynamicRoutes },
  { path: '/03_route_guards', component: RouteGuards },
  { path: '/04_pinia_basics', component: PiniaBasics },
  { path: '/05_pinia_actions', component: PiniaActions }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const pinia = createPinia()

const app = createApp(App)
app.use(router)
app.use(pinia)
app.mount('#app')
