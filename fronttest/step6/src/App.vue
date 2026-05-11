<template>
  <div class="app-container">
    <header class="app-header">
      <h1>🎓 Vue 3 第六阶段 - HTTP请求与异步</h1>
      <p class="subtitle">Axios | 拦截器 | API封装 | 错误处理 | 异步模式</p>
    </header>
    <nav class="nav-tabs">
      <router-link
        v-for="tab in tabs"
        :key="tab.path"
        :to="tab.path"
        :class="['tab-btn', { active: currentPath === tab.path }]"
      >
        <span class="tab-icon">{{ tab.icon }}</span>
        <span class="tab-title">{{ tab.title }}</span>
      </router-link>
    </nav>
    <main class="content">
      <router-view />
    </main>
    <footer class="app-footer">
      <p>📚 本阶段使用 JSONPlaceholder 免费API进行演示</p>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentPath = computed(() => route.path)

const tabs = [
  { path: '/01_axios_basics', icon: '🌐', title: '01 Axios基础' },
  { path: '/02_interceptors', icon: '🔄', title: '02 拦截器' },
  { path: '/03_api_module', icon: '📦', title: '03 API封装' },
  { path: '/04_error_handling', icon: '🛡️', title: '04 错误处理' },
  { path: '/05_async_patterns', icon: '⚡', title: '05 异步模式' }
]
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  min-height: 100vh;
  color: #333;
}
.app-container { max-width: 1000px; margin: 0 auto; padding: 2rem; }
.app-header { text-align: center; margin-bottom: 2rem; }
.app-header h1 { font-size: 2rem; color: #fff; margin-bottom: 0.5rem; text-shadow: 0 2px 10px rgba(66,184,131,0.3); }
.subtitle { color: #8892b0; font-size: 1rem; }
.nav-tabs { display: flex; gap: 0.75rem; margin-bottom: 1.5rem; flex-wrap: wrap; justify-content: center; }
.tab-btn { display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.25rem; background: rgba(255,255,255,0.1); border: 2px solid transparent; border-radius: 10px; color: #fff; text-decoration: none; transition: all 0.3s ease; font-size: 0.9rem; }
.tab-btn:hover { background: rgba(255,255,255,0.2); transform: translateY(-2px); }
.tab-btn.active { background: rgba(66,184,131,0.2); border-color: #42b983; box-shadow: 0 0 20px rgba(66,184,131,0.3); }
.tab-icon { font-size: 1.25rem; }
.tab-title { font-weight: 500; }
.content { background: rgba(255,255,255,0.98); border-radius: 16px; padding: 1.5rem; min-height: 500px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); }
.app-footer { text-align: center; margin-top: 1.5rem; color: #8892b0; font-size: 0.85rem; }
</style>
