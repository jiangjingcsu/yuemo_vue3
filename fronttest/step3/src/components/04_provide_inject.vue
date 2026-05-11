<template>
  <div class="demo-container">
    <h2>💉 组件化开发 - 04 Provide/Inject（依赖注入）</h2>

    <div class="demo-section">
      <h3>1. 什么是 Provide/Inject？</h3>
      <p>
        <code>Provide/Inject</code> 是跨层级组件通信的方式。
        类似于 Spring 的 <code>@Autowired</code> 依赖注入或 Java EE 的 <code>@Inject</code>。
      </p>

      <div class="flow-diagram">
        <div class="flow-item ancestor">
          <div class="flow-title">祖先组件</div>
          <div class="flow-code">provide('key', value)</div>
        </div>
        <div class="flow-arrow-center">→</div>
        <div class="flow-item descendant">
          <div class="flow-title">后代组件</div>
          <div class="flow-code">inject('key')</div>
        </div>
      </div>
      <p class="flow-note">
        无论是父子、祖孙还是更深层级，都可以无障碍通信
      </p>
    </div>

    <div class="demo-section">
      <h3>2. 基本用法</h3>

      <div class="code-block">
        <div class="code-label">祖先组件</div>
        <pre><code>import { provide, ref } from 'vue'

// 提供简单值
provide('message', 'Hello from ancestor!')

// 提供响应式值（推荐）
const count = ref(0)
provide('count', count)

// 提供对象
provide('config', {
  theme: 'dark',
  language: 'zh-CN'
})</code></pre>
      </div>

      <div class="code-block">
        <div class="code-label">后代组件</div>
        <pre><code>import { inject } from 'vue'

// 注入（类型推断）
const message = inject('message')

// 带默认值
const count = inject('count', 0)

// 注入为只读（推荐）
const config = inject('config', readonly(defaultConfig))</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 实际演示</h3>

      <div class="demo-box">
        <div class="demo-title">主题切换（跨3层传递）</div>
        <ThemeProvider>
          <Level1>
            <Level2>
              <Level3 />
            </Level2>
          </Level1>
        </ThemeProvider>
      </div>

      <div class="demo-box">
        <div class="demo-title">用户信息共享</div>
        <UserProvider>
          <UserDashboard />
        </UserProvider>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. Provide/Inject vs Props</h3>

      <div class="comparison-table">
        <div class="compare-header">
          <span>特性</span>
          <span>Props</span>
          <span>Provide/Inject</span>
        </div>
        <div class="compare-row">
          <span class="feature">传递层级</span>
          <span>父子（单层）</span>
          <span>任意层级</span>
        </div>
        <div class="compare-row">
          <span class="feature">代码量</span>
          <span>每层都要传递</span>
          <span>只在上层提供</span>
        </div>
        <div class="compare-row">
          <span class="feature">Java 对比</span>
          <span>方法参数层层传递</span>
          <span>@Autowired 全局注入</span>
        </div>
        <div class="compare-row">
          <span class="feature">适用场景</span>
          <span>父子通信</span>
          <span>全局配置、主题、用户</span>
        </div>
        <div class="compare-row">
          <span class="feature">追踪数据流</span>
          <span>清晰</span>
          <span>较难追踪</span>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 最佳实践</h3>

      <div class="tips-box">
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>使用 Symbol 作为 key</strong> - 避免命名冲突</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>提供响应式数据</strong> - 子组件自动同步更新</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>使用 readonly 保护</strong> - 防止子组件修改</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>组合式函数封装</strong> - 创建可复用的 provide</span>
        </div>
      </div>

      <div class="code-block">
        <div class="code-label">最佳实践 - 组合式函数</div>
        <pre><code>// useTheme.js
import { provide, inject, readonly } from 'vue'

const THEME_KEY = Symbol('theme')

export function provideTheme() {
  const theme = ref('light')
  
  const setTheme = (newTheme) => {
    theme.value = newTheme
  }
  
  provide(THEME_KEY, {
    theme: readonly(theme),
    setTheme
  })
}

export function useTheme() {
  const theme = inject(THEME_KEY)
  if (!theme) {
    throw new Error('useTheme() 必须在 ThemeProvider 内调用')
  }
  return theme
}</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/03_slot">← 03 Slots</router-link>
      <router-link to="/05_component_basics">05 组件基础 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { provide, inject, ref, readonly } from 'vue'
import ThemeProvider from './children/ThemeProvider.vue'
import Level1 from './children/Level1.vue'
import Level2 from './children/Level2.vue'
import Level3 from './children/Level3.vue'
import UserProvider from './children/UserProvider.vue'
import UserDashboard from './children/UserDashboard.vue'
</script>

<style scoped>
.demo-container {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.demo-container h2 {
  color: #42b983;
  border-bottom: 2px solid #42b983;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.demo-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.demo-section h3 {
  color: #2c3e50;
  margin-top: 0;
}

.demo-box {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.demo-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 15px;
}

.flow-diagram {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.flow-item {
  text-align: center;
  padding: 15px 30px;
  border-radius: 8px;
  min-width: 150px;
}

.flow-item.ancestor {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.flow-item.descendant {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.flow-title {
  font-weight: bold;
  margin-bottom: 10px;
}

.flow-code {
  background: #1e1e1e;
  color: #0f0;
  padding: 5px 10px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 12px;
}

.flow-arrow-center {
  font-size: 24px;
  color: #666;
}

.flow-note {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}

.code-block {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 15px;
}

.code-label {
  background: #333;
  color: #fff;
  padding: 8px 15px;
  font-size: 12px;
}

.code-block pre {
  margin: 0;
  padding: 15px;
  overflow-x: auto;
}

.code-block code {
  color: #0f0;
  font-family: 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.5;
}

.comparison-table {
  background: #f8f9fa;
  border-radius: 8px;
  overflow: hidden;
}

.compare-header,
.compare-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding: 12px 15px;
}

.compare-header {
  background: #2c3e50;
  color: white;
  font-weight: bold;
}

.compare-row {
  border-bottom: 1px solid #e0e0e0;
}

.compare-row:last-child {
  border-bottom: none;
}

.compare-row .feature {
  font-weight: bold;
  color: #2c3e50;
}

.tips-box {
  background: #fff3e0;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 0;
}

.tip-icon {
  color: #ff9800;
  font-weight: bold;
}

.navigation-bar {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 20px;
}

.navigation-bar a {
  color: #42b983;
  text-decoration: none;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 4px;
  transition: all 0.2s;
}

.navigation-bar a:hover {
  background: #42b983;
  color: white;
}
</style>
