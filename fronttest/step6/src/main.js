import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

import AxiosBasics from './components/01_axios_basics.vue'
import Interceptors from './components/02_interceptors.vue'
import ApiModule from './components/03_api_module.vue'
import ErrorHandling from './components/04_error_handling.vue'
import AsyncPatterns from './components/05_async_patterns.vue'

const routes = [
  { path: '/', redirect: '/01_axios_basics' },
  { path: '/01_axios_basics', component: AxiosBasics },
  { path: '/02_interceptors', component: Interceptors },
  { path: '/03_api_module', component: ApiModule },
  { path: '/04_error_handling', component: ErrorHandling },
  { path: '/05_async_patterns', component: AsyncPatterns }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
