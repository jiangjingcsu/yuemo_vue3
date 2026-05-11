<template>
  <div class="demo-container">
    <h2>🪝 组合式 API - 06 自定义 Hook (Composables)</h2>

    <div class="demo-section">
      <h3>1. 什么是 Hook（钩子函数）？</h3>
      <p>
        Hook 是 Vue 3 组合式 API 的核心概念，本质上是<strong>可复用的响应式逻辑单元</strong>。
        类似于 JavaScript 的函数，但包含响应式状态和生命周期逻辑。
      </p>
      <div class="concept-box">
        <div class="concept-item">
          <div class="concept-icon">🪝</div>
          <div class="concept-title">Hook / Composable</div>
          <div class="concept-desc">封装了"有状态逻辑"的函数</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. Hook 与普通函数的区别</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>普通函数</th>
            <th>Hook (Composable)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>状态</td>
            <td>无状态</td>
            <td>可以包含 ref/reactive</td>
          </tr>
          <tr>
            <td>响应式</td>
            <td>❌</td>
            <td>✅ 自动追踪依赖</td>
          </tr>
          <tr>
            <td>生命周期</td>
            <td>❌</td>
            <td>✅ 可以使用生命周期钩子</td>
          </tr>
          <tr>
            <td>复用性</td>
            <td>通过参数传递</td>
            <td>跨组件、跨项目复用</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>3. 示例：鼠标位置 Hook</h3>
      <p>下面的"当前位置"使用了 useMousePosition Hook</p>

      <div class="demo-item vertical">
        <span class="label">鼠标位置：</span>
        <div
          class="mouse-display"
          v-on:mouseenter="handleMouseEnter"
          @mouseleave="handleMouseLeave"
        >
          <div class="mouse-coord">
            <span class="coord-label">X:</span>
            <span class="coord-value">{{ mouseX }}</span>
          </div>
          <div class="mouse-coord">
            <span class="coord-label">Y:</span>
            <span class="coord-value">{{ mouseY }}</span>
          </div>
          <div class="mouse-coord">
            <span class="coord-label">状态:</span>
            <span class="coord-value">{{ isMouseInside ? '在容器内' : '在容器外' }}</span>
          </div>
        </div>
        <span class="hint">在灰色区域移动鼠标查看效果</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 示例：计数器 Hook</h3>

      <div class="demo-item vertical">
        <span class="label">计数器 A：</span>
        <div class="counter-display">
          <button @click="decrementA">-</button>
          <span class="count-value">{{ countA }}</span>
          <button @click="incrementA">+</button>
          <button @click="resetA" class="reset-btn">重置</button>
        </div>
      </div>

      <div class="demo-item vertical">
        <span class="label">计数器 B（独立实例）：</span>
        <div class="counter-display">
          <button @click="decrementB">-</button>
          <span class="count-value">{{ countB }}</span>
          <button @click="incrementB">+</button>
          <button @click="resetB" class="reset-btn">重置</button>
        </div>
      </div>

      <div class="result-box">
        <p>✅ 两个计数器互不影响，证明 Hook 返回的是独立状态</p>
        <p>✅ 每个 Hook 调用都创建了独立的响应式状态</p>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 示例：本地存储 Hook</h3>

      <div class="demo-item vertical">
        <span class="label">用户名（自动保存到 localStorage）：</span>
        <input v-model="username" class="demo-input" placeholder="输入用户名" />
        <span class="hint">刷新页面后，输入的用户名会自动恢复</span>
      </div>

      <div class="demo-item vertical">
        <span class="label">主题设置：</span>
        <div class="theme-switch">
          <button
            @click="theme = 'light'"
            :class="{ active: theme === 'light' }"
            class="theme-btn"
          >浅色</button>
          <button
            @click="theme = 'dark'"
            :class="{ active: theme === 'dark' }"
            class="theme-btn"
          >深色</button>
        </div>
        <span class="hint">选择主题，刷新页面后保持不变</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>6. 示例：异步数据 Hook</h3>

      <div class="demo-item vertical">
        <span class="label">异步数据加载：</span>
        <button @click="fetchData" :disabled="loading" class="demo-btn">
          {{ loading ? '加载中...' : '获取数据' }}
        </button>
        <div class="result-box">
          <div v-if="loading">⏳ 加载中...</div>
          <div v-else-if="error">❌ 错误: {{ error }}</div>
          <div v-else-if="data">
            ✅ 数据加载成功！
            <div class="data-preview">{{ JSON.stringify(data) }}</div>
          </div>
          <div v-else>点击按钮获取数据</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>7. Hook 的最佳实践</h3>

      <div class="tips">
        <div class="tip-item">
          <div class="tip-icon">📦</div>
          <div class="tip-content">
            <h4>命名规范</h4>
            <p>Hook 名称以 <code>use</code> 开头，如 <code>useMousePosition</code>、<code>useCounter</code></p>
          </div>
        </div>

        <div class="tip-item">
          <div class="tip-icon">🔄</div>
          <div class="tip-content">
            <h4>单一职责</h4>
            <p>每个 Hook 只负责一个功能，便于测试和复用</p>
          </div>
        </div>

        <div class="tip-item">
          <div class="tip-icon">📝</div>
          <div class="tip-content">
            <h4>参数化配置</h4>
            <p>Hook 可以接受参数，增强灵活性，如 <code>useLocalStorage(key, defaultValue)</code></p>
          </div>
        </div>

        <div class="tip-item">
          <div class="tip-icon">🧹</div>
          <div class="tip-content">
            <h4>清理副作用</h4>
            <p>在 onUnmounted 中清理定时器、事件监听等</p>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>8. Hook 使用位置</h3>
      <p>Hook 必须在 <code>setup()</code> 或 <code>&lt;script setup&gt;</code> 中同步调用</p>

      <div class="code-examples">
        <div class="code-item">
          <div class="code-title">✅ 正确：setup 中调用</div>
          <pre><code>{{ correctUsage }}</code></pre>
        </div>
        <div class="code-item error">
          <div class="code-title">❌ 错误：条件语句中调用</div>
          <pre><code>{{ wrongUsage }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  自定义 Hook (Composables) 详解
  ===========================================

  自定义 Hook 是一段封装了响应式逻辑的代码，可以被多个组件复用。
  它解决了 Vue 2 中 Mixin 的问题（命名冲突、来源不清）。

  Java 类比：
  - Hook 类似于 Spring 的 @Service 类
  - 封装了可复用的业务逻辑
  - 但 Hook 更轻量，类似于工具类

  Hook 命名规范：以 use 开头，如 useMousePosition
*/

// ===========================================
// 1. 导入需要的函数
// ===========================================
import { ref, onMounted, onUnmounted, watch } from 'vue'

// ===========================================
// 2. Hook: useMousePosition - 鼠标位置
// ===========================================
const mouseX = ref(0)
const mouseY = ref(0)
const isMouseInside = ref(false)

const updateMousePosition = (e) => {
  mouseX.value = e.clientX
  mouseY.value = e.clientY
}

const handleMouseEnter = () => {
  isMouseInside.value = true
}

const handleMouseLeave = () => {
  isMouseInside.value = false
}

onMounted(() => {
  window.addEventListener('mousemove', updateMousePosition)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', updateMousePosition)
})

// ===========================================
// 3. Hook: useCounter - 计数器
// ===========================================

// 计数器 A
const countA = ref(0)
const incrementA = () => countA.value++
const decrementA = () => countA.value--
const resetA = () => countA.value = 0

// 计数器 B（独立实例）
const countB = ref(0)
const incrementB = () => countB.value++
const decrementB = () => countB.value--
const resetB = () => countB.value = 0

// ===========================================
// 4. Hook: useLocalStorage - 本地存储
// ===========================================

// 用户名
const username = ref(localStorage.getItem('username') || '')

// 监听变化，自动保存
watch(username, (newValue) => {
  localStorage.setItem('username', newValue)
}, { immediate: true })

// 主题
const theme = ref(localStorage.getItem('theme') || 'light')

// 监听变化，自动保存
watch(theme, (newValue) => {
  localStorage.setItem('theme', newValue)
}, { immediate: true })

// ===========================================
// 5. Hook: useFetch - 异步数据
// ===========================================

const loading = ref(false)
const data = ref(null)
const error = ref(null)

const fetchData = async () => {
  loading.value = true
  error.value = null
  data.value = null

  try {
    // 模拟 API 请求
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 模拟返回数据
    data.value = {
      id: 1,
      name: '张三',
      email: 'zhangsan@example.com',
      timestamp: new Date().toISOString()
    }
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

// ===========================================
// 6. 代码示例
// ===========================================

const correctUsage = `// ✅ 在 setup 顶部调用
setup() {
  const { x, y } = useMousePosition()
  const { count, increment } = useCounter()

  return { x, y, count, increment }
}`

const wrongUsage = `// ❌ 不要在条件语句中调用
setup() {
  if (needMouse) {
    const { x, y } = useMousePosition() // 错误！
  }

  // 应该始终调用
  const { x, y } = useMousePosition() // 正确
}`
</script>

<style scoped>
.demo-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 1rem;
}

h2 {
  color: #42b883;
  border-bottom: 2px solid #42b883;
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
}

h3 {
  color: #35495e;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

.demo-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.demo-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 0.75rem;
  flex-wrap: wrap;
}

.demo-item.vertical {
  flex-direction: column;
}

.label {
  color: #666;
  font-weight: bold;
}

.result-box {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 0.75rem;
  width: 100%;
  line-height: 1.8;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

button {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.demo-btn {
  padding: 0.6rem 1.2rem;
}

.reset-btn {
  background: #6c757d;
  font-size: 0.85rem;
  padding: 0.4rem 0.8rem;
}

.demo-input {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  width: 100%;
  max-width: 300px;
}

.demo-input:focus {
  border-color: #42b883;
}

.concept-box {
  display: flex;
  justify-content: center;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 12px;
  margin-top: 1rem;
}

.concept-item {
  text-align: center;
}

.concept-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.concept-title {
  font-size: 1.2rem;
  font-weight: bold;
  color: #35495e;
  margin-bottom: 0.5rem;
}

.concept-desc {
  color: #666;
}

.mouse-display {
  display: flex;
  gap: 2rem;
  padding: 1rem;
  background: #e9ecef;
  border-radius: 8px;
  margin-top: 0.5rem;
}

.mouse-coord {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.coord-label {
  color: #666;
}

.coord-value {
  font-family: monospace;
  font-size: 1.2rem;
  font-weight: bold;
  color: #42b883;
  min-width: 60px;
}

.counter-display {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.count-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #42b883;
  min-width: 60px;
  text-align: center;
}

.counter-display button {
  width: 40px;
  height: 40px;
  font-size: 1.2rem;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-switch {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.theme-btn {
  padding: 0.5rem 1.5rem;
  background: #e9ecef;
  color: #333;
}

.theme-btn.active {
  background: #42b883;
  color: white;
}

.data-preview {
  background: #f8f9fa;
  padding: 0.5rem;
  border-radius: 4px;
  margin-top: 0.5rem;
  font-family: monospace;
  font-size: 0.85rem;
  word-break: break-all;
}

.tips {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}

.tip-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.tip-icon {
  font-size: 1.5rem;
}

.tip-content h4 {
  margin-bottom: 0.25rem;
  color: #35495e;
}

.tip-content p {
  font-size: 0.9rem;
  color: #666;
}

.code-examples {
  display: grid;
  gap: 1rem;
  margin-top: 1rem;
}

.code-item {
  background: #f8f9fa;
  border-radius: 8px;
  overflow: hidden;
}

.code-item.error {
  background: #fff5f5;
  border-left: 4px solid #dc3545;
}

.code-title {
  padding: 0.5rem 1rem;
  background: #e9ecef;
  font-weight: bold;
  font-size: 0.9rem;
}

.code-item.error .code-title {
  background: #f8d7da;
}

pre {
  padding: 1rem;
  margin: 0;
  font-family: 'Consolas', monospace;
  font-size: 0.85rem;
  overflow-x: auto;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.compare-table th,
.compare-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.compare-table th {
  background: #42b883;
  color: white;
}
</style>