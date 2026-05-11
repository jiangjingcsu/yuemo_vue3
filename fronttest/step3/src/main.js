import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

import Props from './components/01_props.vue'
import Emit from './components/02_emit.vue'
import Slot from './components/03_slot.vue'
import ProvideInject from './components/04_provide_inject.vue'
import ComponentBasics from './components/05_component_basics.vue'

const routes = [
  { path: '/', redirect: '/01_props' },
  { path: '/01_props', component: Props },
  { path: '/02_emit', component: Emit },
  { path: '/03_slot', component: Slot },
  { path: '/04_provide_inject', component: ProvideInject },
  { path: '/05_component_basics', component: ComponentBasics }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
