<template>
  <div class="app-container">
    <header class="app-header">
      <h1>🎓 Vue 3 第九阶段 - 表单与验证</h1>
      <p class="subtitle">v-model进阶 | 表单模式 | 验证策略 | 异步验证 | 表单提交</p>
    </header>
    <nav class="nav-tabs">
      <router-link v-for="tab in tabs" :key="tab.path" :to="tab.path" :class="['tab-btn', { active: currentPath === tab.path }]">
        <span class="tab-icon">{{ tab.icon }}</span><span class="tab-title">{{ tab.title }}</span>
      </router-link>
    </nav>
    <main class="content"><router-view /></main>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const currentPath = computed(() => route.path)
const tabs = [
  { path: '/01_vmodel_advanced', icon: '🔗', title: '01 v-model进阶' },
  { path: '/02_form_patterns', icon: '📋', title: '02 表单模式' },
  { path: '/03_form_validation', icon: '✅', title: '03 验证策略' },
  { path: '/04_async_validation', icon: '⏳', title: '04 异步验证' },
  { path: '/05_form_submit', icon: '📤', title: '05 表单提交' }
]
</script>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Segoe UI', sans-serif; background: linear-gradient(135deg, #1a1a2e, #16213e); min-height: 100vh; color: #333; }
.app-container { max-width: 1000px; margin: 0 auto; padding: 2rem; }
.app-header { text-align: center; margin-bottom: 2rem; }
.app-header h1 { font-size: 2rem; color: #fff; margin-bottom: 0.5rem; }
.subtitle { color: #8892b0; }
.nav-tabs { display: flex; gap: 0.75rem; margin-bottom: 1.5rem; flex-wrap: wrap; justify-content: center; }
.tab-btn { display: flex; align-items: center; gap: 0.5rem; padding: 0.75rem 1.25rem; background: rgba(255,255,255,0.1); border: 2px solid transparent; border-radius: 10px; color: #fff; text-decoration: none; transition: all 0.3s; font-size: 0.9rem; }
.tab-btn:hover { background: rgba(255,255,255,0.2); }
.tab-btn.active { background: rgba(64,158,255,0.2); border-color: #409eff; }
.content { background: rgba(255,255,255,0.98); border-radius: 16px; padding: 1.5rem; min-height: 500px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); }
</style>
