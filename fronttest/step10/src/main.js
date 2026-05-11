import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

import EnvConfig from './components/01_env_config.vue'
import CodeSplit from './components/02_code_split.vue'
import BuildOptimize from './components/03_build_optimize.vue'
import ProxyCors from './components/04_proxy_cors.vue'
import Deploy from './components/05_deploy.vue'

const routes = [
  { path: '/', redirect: '/01_env_config' },
  { path: '/01_env_config', component: EnvConfig },
  { path: '/02_code_split', component: CodeSplit },
  { path: '/03_build_optimize', component: BuildOptimize },
  { path: '/04_proxy_cors', component: ProxyCors },
  { path: '/05_deploy', component: Deploy }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

const pinia = createPinia()
const app = createApp(App)

app.use(router)
app.use(pinia)
app.use(ElementPlus)

app.mount('#app')
