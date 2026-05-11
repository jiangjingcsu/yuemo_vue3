<template>
  <div class="app-container">
    <header class="app-header">
      <h1>🎓 Vue 3 第二阶段 - Composition API</h1>
      <p class="subtitle">组件选项 | setup | ref/reactive | computed | watch | 生命周期 | Hook</p>
    </header>

    <nav class="nav-tabs">
      <button
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-btn', { active: currentTab === index }]"
        @click="currentTab = index"
      >
        <span class="tab-icon">{{ tab.icon }}</span>
        <span class="tab-title">{{ tab.title }}</span>
      </button>
    </nav>

    <main class="content">
      <transition name="fade" mode="out-in">
        <component :is="currentComponent" />
      </transition>
    </main>

    <footer class="app-footer">
      <p>📚 学习内容：setup | ref/reactive | computed | watch | 生命周期 | 自定义 Hook</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Setup from './components/01_setup.vue'
import RefReactive from './components/02_ref_reactive.vue'
import Computed from './components/03_computed.vue'
import Watch from './components/04_watch.vue'
import Lifecycle from './components/05_lifecycle.vue'
import Composables from './components/06_composables.vue'

const currentTab = ref(0)

const tabs = [
  { icon: '⚙️', title: '01 setup', component: 'Setup' },
  { icon: '🔄', title: '02 ref/reactive', component: 'RefReactive' },
  { icon: '🧮', title: '03 computed', component: 'Computed' },
  { icon: '👁️', title: '04 watch', component: 'Watch' },
  { icon: '🔄', title: '05 生命周期', component: 'Lifecycle' },
  { icon: '🪝', title: '06 Hook', component: 'Composables' }
]

const componentMap = {
  Setup,
  RefReactive,
  Computed,
  Watch,
  Lifecycle,
  Composables
}

const currentComponent = computed(() => {
  return componentMap[tabs[currentTab.value].component]
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  min-height: 100vh;
  color: #333;
}

.app-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

.app-header {
  text-align: center;
  margin-bottom: 2rem;
}

.app-header h1 {
  font-size: 2rem;
  color: #fff;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 10px rgba(66, 184, 131, 0.3);
}

.subtitle {
  color: #8892b0;
  font-size: 0.95rem;
}

.nav-tabs {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.tab-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid transparent;
  border-radius: 10px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.tab-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.tab-btn.active {
  background: rgba(66, 184, 131, 0.2);
  border-color: #42b883;
  box-shadow: 0 0 20px rgba(66, 184, 131, 0.3);
}

.tab-icon {
  font-size: 1.25rem;
}

.tab-title {
  font-weight: 500;
}

.content {
  background: rgba(255, 255, 255, 0.98);
  border-radius: 16px;
  padding: 1.5rem;
  min-height: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.app-footer {
  text-align: center;
  margin-top: 1.5rem;
  color: #8892b0;
  font-size: 0.85rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>