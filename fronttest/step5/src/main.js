import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import TodoList from './views/TodoList.vue'
import TodoStats from './views/TodoStats.vue'
import TodoAbout from './views/TodoAbout.vue'

const routes = [
  { path: '/', component: TodoList },
  { path: '/stats', component: TodoStats },
  { path: '/about', component: TodoAbout }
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
