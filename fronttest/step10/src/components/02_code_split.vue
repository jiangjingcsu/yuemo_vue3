<template>
  <div class="code-split">
    <h2>✂️ 代码分割与懒加载</h2>
    <p class="desc">类似 Java 中的按需加载类（ClassLoader），前端通过代码分割减少首屏加载体积，提升用户体验</p>

    <el-divider />

    <section class="section">
      <h3>🤔 为什么需要代码分割？</h3>
      <div class="problem-box">
        <div class="problem-item bad">
          <h4>❌ 不分割（传统方式）</h4>
          <p>所有代码打包成一个 JS 文件（可能 2MB+）</p>
          <p>用户打开首页就要下载全部代码</p>
          <p>首屏加载慢，白屏时间长</p>
        </div>
        <div class="problem-item good">
          <h4>✅ 分割后（懒加载）</h4>
          <p>首页只加载核心代码（约 200KB）</p>
          <p>其他页面按需加载</p>
          <p>首屏秒开，体验流畅</p>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>📦 路由懒加载（最常用）</h3>
      <p class="tip">类似 Java 中 @Lazy 注解延迟初始化 Bean，路由懒加载只在访问时才下载对应页面代码</p>
      <div class="code-block">
        <pre><code>// ❌ 同步导入：所有页面代码都打包进主文件
import Home from './views/Home.vue'
import About from './views/About.vue'
import User from './views/User.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/user', component: User }
]

// ✅ 懒加载：按需加载，访问时才下载
const routes = [
  { path: '/', component: () => import('./views/Home.vue') },
  { path: '/about', component: () => import('./views/About.vue') },
  { path: '/user', component: () => import('./views/User.vue') }
]

// ✅ 带命名 chunk（推荐，方便调试）
const routes = [
  {
    path: '/about',
    component: () => import(/* webpackChunkName: "about" */ './views/About.vue')
  }
]</code></pre>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>🎮 懒加载演示</h3>
      <p class="tip">点击按钮模拟加载不同模块，观察加载状态</p>
      <div class="demo-box">
        <div class="btn-group">
          <el-button type="primary" @click="loadModule('chart')" :loading="loading.chart">
            📊 加载图表模块
          </el-button>
          <el-button type="success" @click="loadModule('editor')" :loading="loading.editor">
            📝 加载编辑器模块
          </el-button>
          <el-button type="warning" @click="loadModule('table')" :loading="loading.table">
            📋 加载表格模块
          </el-button>
        </div>

        <div class="load-result" v-if="loadedModules.length > 0">
          <h4>已加载模块：</h4>
          <el-timeline>
            <el-timeline-item
              v-for="(mod, index) in loadedModules"
              :key="index"
              :timestamp="mod.time"
              placement="top"
              :type="mod.type"
            >
              <el-card shadow="hover">
                <p><strong>{{ mod.name }}</strong> - {{ mod.size }}</p>
                <p class="mod-desc">{{ mod.desc }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>🔄 异步组件（defineAsyncComponent）</h3>
      <p class="tip">类似 Java 的 CompletableFuture 异步加载，组件可以异步加载并显示加载状态</p>
      <div class="code-block">
        <pre><code>import { defineAsyncComponent } from 'vue'

// 基础用法
const AsyncComp = defineAsyncComponent(() =>
  import('./components/HeavyComponent.vue')
)

// 完整配置（带加载状态、错误处理、超时）
const AsyncComp = defineAsyncComponent({
  loader: () => import('./components/HeavyComponent.vue'),
  loadingComponent: LoadingSpinner,    // 加载中显示的组件
  errorComponent: ErrorDisplay,        // 加载失败显示的组件
  delay: 200,                          // 延迟显示 loading（避免闪烁）
  timeout: 3000                        // 超时时间
})</code></pre>
      </div>

      <div class="demo-box">
        <h4>异步组件加载演示</h4>
        <el-button type="primary" @click="showAsync = true" v-if="!showAsync">
          加载异步组件
        </el-button>
        <div v-if="showAsync" class="async-demo">
          <el-skeleton :loading="asyncLoading" animated :rows="3">
            <template #default>
              <div class="async-loaded">
                <el-result icon="success" title="异步组件加载成功！" sub-title="这个组件是延迟加载的">
                  <template #extra>
                    <el-button type="primary" @click="showAsync = false; asyncLoading = true">卸载组件</el-button>
                  </template>
                </el-result>
              </div>
            </template>
          </el-skeleton>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>📦 Vite 手动分包配置</h3>
      <p class="tip">类似 Maven 的模块拆分，将第三方库单独打包，利用浏览器缓存</p>
      <div class="code-block">
        <pre><code>// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        // 手动分包策略
        manualChunks: {
          // vue 全家桶单独打包（不经常变动，浏览器可缓存）
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          // UI 组件库单独打包
          'element-plus': ['element-plus'],
          // 工具库单独打包
          'axios-vendor': ['axios']
        }
      }
    }
  }
})</code></pre>
      </div>

      <div class="chunk-visual">
        <h4>分包后的文件结构：</h4>
        <div class="chunk-items">
          <div class="chunk-item core">
            <span class="chunk-name">app.js</span>
            <span class="chunk-size">~50KB</span>
            <span class="chunk-desc">你的业务代码</span>
          </div>
          <div class="chunk-item vue">
            <span class="chunk-name">vue-vendor.js</span>
            <span class="chunk-size">~150KB</span>
            <span class="chunk-desc">Vue 核心</span>
          </div>
          <div class="chunk-item ep">
            <span class="chunk-name">element-plus.js</span>
            <span class="chunk-size">~600KB</span>
            <span class="chunk-desc">UI 组件库</span>
          </div>
          <div class="chunk-item axios">
            <span class="chunk-name">axios-vendor.js</span>
            <span class="chunk-size">~30KB</span>
            <span class="chunk-desc">HTTP 客户端</span>
          </div>
        </div>
        <p class="tip">第三方库不常变动，浏览器缓存后只需更新业务代码的 chunk</p>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>💡 Java 架构师对照理解</h3>
      <el-table :data="comparisonList" stripe border style="width: 100%;">
        <el-table-column prop="java" label="Java 概念" width="280" />
        <el-table-column prop="vue" label="Vue/Vite 对应" width="280" />
        <el-table-column prop="note" label="说明" />
      </el-table>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const loading = reactive({
  chart: false,
  editor: false,
  table: false
})

const loadedModules = ref([])

const moduleInfo = {
  chart: {
    name: '📊 图表模块 (ECharts)',
    size: '~800KB (gzip: ~250KB)',
    desc: '包含 ECharts 核心库和图表组件，只在需要图表的页面加载',
    type: 'primary'
  },
  editor: {
    name: '📝 富文本编辑器 (WangEditor)',
    size: '~500KB (gzip: ~160KB)',
    desc: '包含编辑器核心和插件，只在编辑页面加载',
    type: 'success'
  },
  table: {
    name: '📋 高级表格 (vxe-table)',
    size: '~400KB (gzip: ~120KB)',
    desc: '包含虚拟滚动和导出功能，只在复杂表格页面加载',
    type: 'warning'
  }
}

async function loadModule(name) {
  if (loading[name]) return
  loading[name] = true

  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))

  const info = moduleInfo[name]
  loadedModules.value.push({
    ...info,
    time: new Date().toLocaleTimeString()
  })

  loading[name] = false
}

const showAsync = ref(false)
const asyncLoading = ref(true)

function handleAsyncLoad() {
  setTimeout(() => {
    asyncLoading.value = false
  }, 1500)
}

import { watch } from 'vue'
watch(showAsync, (val) => {
  if (val) {
    asyncLoading.value = true
    handleAsyncLoad()
  }
})

const comparisonList = reactive([
  { java: 'ClassLoader 按需加载类', vue: 'import() 动态导入', note: '用到时才加载' },
  { java: '@Lazy 延迟初始化 Bean', vue: '路由懒加载', note: '访问时才创建' },
  { java: 'CompletableFuture', vue: 'defineAsyncComponent', note: '异步加载组件' },
  { java: 'Maven 模块拆分', vue: 'manualChunks 分包', note: '独立打包部署' },
  { java: 'JAR 包版本管理', vue: '浏览器缓存策略', note: '不变的部分利用缓存' },
  { java: 'OSGi 热部署', vue: 'HMR 热更新', note: '开发时局部更新' }
])
</script>

<style scoped>
.code-split { padding: 0.5rem; }
.desc { color: #666; margin: 0.5rem 0 1rem; line-height: 1.6; }
.section { margin-bottom: 1rem; }
.section h3 { color: #303133; margin-bottom: 0.5rem; }
.tip { color: #909399; font-size: 0.9rem; margin: 0.5rem 0; }
.code-block {
  background: #1e1e1e; color: #d4d4d4; border-radius: 8px;
  padding: 1rem; margin: 0.5rem 0; overflow-x: auto; font-size: 0.85rem; line-height: 1.6;
}
.problem-box { display: flex; gap: 1rem; margin-top: 0.5rem; }
.problem-item {
  flex: 1; padding: 1rem; border-radius: 8px; line-height: 1.8;
}
.problem-item.bad { background: #fef0f0; border: 1px solid #fbc4c4; }
.problem-item.good { background: #f0f9eb; border: 1px solid #c2e7b0; }
.problem-item h4 { margin-bottom: 0.5rem; }
.demo-box {
  background: #f5f7fa; border-radius: 8px; padding: 1rem; margin-top: 0.5rem;
}
.demo-box h4 { margin-bottom: 0.75rem; color: #303133; }
.btn-group { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.load-result { margin-top: 1rem; }
.mod-desc { color: #909399; font-size: 0.85rem; margin-top: 0.25rem; }
.async-demo { margin-top: 1rem; }
.chunk-visual { margin-top: 0.5rem; }
.chunk-visual h4 { margin-bottom: 0.75rem; color: #303133; }
.chunk-items { display: flex; flex-direction: column; gap: 0.5rem; }
.chunk-item {
  display: flex; align-items: center; gap: 1rem;
  padding: 0.75rem 1rem; border-radius: 8px; color: #fff;
}
.chunk-item.core { background: #409eff; }
.chunk-item.vue { background: #42b883; }
.chunk-item.ep { background: #409eff; }
.chunk-item.axios { background: #e6a23c; }
.chunk-name { font-weight: bold; min-width: 160px; }
.chunk-size { min-width: 140px; }
</style>
