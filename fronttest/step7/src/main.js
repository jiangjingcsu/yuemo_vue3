import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

import TsBasics from './components/01_ts_basics.vue'
import TsInterfaces from './components/02_ts_interfaces.vue'
import TsGenerics from './components/03_ts_generics.vue'
import VueWithTs from './components/04_vue_with_ts.vue'
import TsPatterns from './components/05_ts_patterns.vue'

const routes = [
  { path: '/', redirect: '/01_ts_basics' },
  { path: '/01_ts_basics', component: TsBasics },
  { path: '/02_ts_interfaces', component: TsInterfaces },
  { path: '/03_ts_generics', component: TsGenerics },
  { path: '/04_vue_with_ts', component: VueWithTs },
  { path: '/05_ts_patterns', component: TsPatterns }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
