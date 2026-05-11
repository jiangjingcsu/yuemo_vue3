import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

import EpBasics from './components/01_ep_basics.vue'
import EpLayout from './components/02_ep_layout.vue'
import EpForm from './components/03_ep_form.vue'
import EpTable from './components/04_ep_table.vue'
import EpFeedback from './components/05_ep_feedback.vue'

const routes = [
  { path: '/', redirect: '/01_ep_basics' },
  { path: '/01_ep_basics', component: EpBasics },
  { path: '/02_ep_layout', component: EpLayout },
  { path: '/03_ep_form', component: EpForm },
  { path: '/04_ep_table', component: EpTable },
  { path: '/05_ep_feedback', component: EpFeedback }
]

const router = createRouter({ history: createWebHistory(), routes })

const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
