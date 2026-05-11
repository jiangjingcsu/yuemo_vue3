<template>
  <div class="app-container">
    <!--
      ==========================================
      App.vue - Vue 3 学习项目入口组件
      ==========================================

      本组件作为学习项目的导航和展示容器

      组件结构：
      - header: 标题和简介
      - nav: 知识点导航 Tab
      - main: 动态组件展示区域
      - footer: 学习进度提示
    -->
    <header class="app-header">
      <h1>🎓 Vue 3 第一阶段 - 模板语法学习</h1>
      <p class="subtitle">每个文件对应一个知识点，可独立运行</p>
    </header>

    <!--
      ==========================================
      知识点导航
      ==========================================
      使用 v-for 渲染 Tab 列表
      使用 v-bind:class 绑定动态样式
      使用 @click 绑定点击事件
    -->
    <nav class="nav-tabs">
      <button
        v-for="(tab, index) in tabs"
        :key="index"
        :class="['tab-btn', { active: currentTab === index }]"
        @click="switchTab(index)"
      >
        <span class="tab-icon">{{ tab.icon }}</span>
        <span class="tab-title">{{ tab.title }}</span>
      </button>
    </nav>

    <!--
      ==========================================
      动态组件展示
      ==========================================
      使用 component 动态组件 + :is 绑定
      使用 transition 添加切换动画
    -->
    <main class="content">
      <transition name="fade" mode="out-in">
        <!--
          component 是 Vue 内置的动态组件
          :is 接收组件名或组件对象，决定渲染哪个组件
        -->
        <component :is="currentComponent" />
      </transition>
    </main>

    <footer class="app-footer">
      <p>📚 学习内容：插值 | 属性绑定 | 双向绑定 | 条件渲染 | 列表渲染 | 事件处理</p>
    </footer>
  </div>
</template>

<script setup>
// ==========================================
// 从 vue 中导入需要的功能
// - ref: 创建响应式变量
// - computed: 创建计算属性
// ==========================================
import { ref, computed } from 'vue'

// ==========================================
// 导入所有学习组件
// 每个组件都是一个独立的知识点示例
// ==========================================
import Interpolation from './components/01_interpolation.vue'
import VBind from './components/02_v_bind.vue'
import VModel from './components/03_v_model.vue'
import VIfShow from './components/04_v_if_show.vue'
import VFor from './components/05_v_for.vue'
import EventHandle from './components/06_event_handle.vue'

// ==========================================
// 当前激活的 Tab 索引
// ==========================================
const currentTab = ref(0)

// ==========================================
// Tab 配置数据
// ==========================================
const tabs = [
  { icon: '📝', title: '01 插值', component: 'Interpolation' },
  { icon: '🔗', title: '02 v-bind', component: 'VBind' },
  { icon: '🔄', title: '03 v-model', component: 'VModel' },
  { icon: '🔀', title: '04 v-if/show', component: 'VIfShow' },
  { icon: '📋', title: '05 v-for', component: 'VFor' },
  { icon: '🖱️', title: '06 事件处理', component: 'EventHandle' }
]

// ==========================================
// 组件映射表
// 用于根据 tab 配置动态加载对应组件
// ==========================================
const componentMap = {
  Interpolation,  // 对应 01_interpolation.vue
  VBind,         // 对应 02_v_bind.vue
  VModel,        // 对应 03_v_model.vue
  VIfShow,       // 对应 04_v_if_show.vue
  VFor,          // 对应 05_v_for.vue
  EventHandle    // 对应 06_event_handle.vue
}

// ==========================================
// 计算属性：当前显示的组件
// ==========================================
const currentComponent = computed(() => {
  // 根据 currentTab 获取当前 tab 配置
  const tab = tabs[currentTab.value]
  // 从组件映射表中获取对应的组件对象
  return componentMap[tab.component]
})

// ==========================================
// 切换 Tab 的方法
// ==========================================
const switchTab = (index) => {
  currentTab.value = index
}
</script>

<style>
/*
  全局样式
  注意：这里使用 <style> 而不是 <style scoped>
  以便样式能影响全局（body 等）
*/

/* ==========================================
   重置默认样式
   ========================================== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ==========================================
   页面背景样式
   ========================================== */
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  min-height: 100vh;
  color: #333;
}

/* ==========================================
   应用容器样式
   ========================================== */
.app-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

/* ==========================================
   头部样式
   ========================================== */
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
  font-size: 1rem;
}

/* ==========================================
   导航 Tab 样式
   ========================================== */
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

/* ==========================================
   内容区域样式
   ========================================== */
.content {
  background: rgba(255, 255, 255, 0.98);
  border-radius: 16px;
  padding: 1.5rem;
  min-height: 500px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

/* ==========================================
   底部样式
   ========================================== */
.app-footer {
  text-align: center;
  margin-top: 1.5rem;
  color: #8892b0;
  font-size: 0.85rem;
}

/* ==========================================
   过渡动画
   ========================================== */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>