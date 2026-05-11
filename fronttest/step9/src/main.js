import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import VModelAdvanced from './components/01_vmodel_advanced.vue'
import FormPatterns from './components/02_form_patterns.vue'
import FormValidation from './components/03_form_validation.vue'
import AsyncValidation from './components/04_async_validation.vue'
import FormSubmit from './components/05_form_submit.vue'

const routes = [
  { path: '/', redirect: '/01_vmodel_advanced' },
  { path: '/01_vmodel_advanced', component: VModelAdvanced },
  { path: '/02_form_patterns', component: FormPatterns },
  { path: '/03_form_validation', component: FormValidation },
  { path: '/04_async_validation', component: AsyncValidation },
  { path: '/05_form_submit', component: FormSubmit }
]
const router = createRouter({ history: createWebHistory(), routes })
const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
