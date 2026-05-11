<template>
  <div class="demo-container">
    <h2>🔄 组合式 API - 05 生命周期钩子</h2>

    <div class="demo-section">
      <h3>1. 什么是生命周期？</h3>
      <p>
        Vue 组件从创建到销毁的过程称为"生命周期"。
        在不同阶段 Vue 提供了钩子函数，让开发者可以在特定时机执行代码。
      </p>
    </div>

    <div class="demo-section">
      <h3>2. Vue 3 生命周期图</h3>

      <div class="lifecycle-diagram">
        <div class="phase">
          <div class="phase-name">创建阶段 🔨</div>
          <div class="hooks">
            <div class="hook-item" :class="{ active: logs.includes('setup') }">
              <span class="hook-name">setup()</span>
              <span class="hook-desc">组件初始化</span>
            </div>
            <div class="hook-item" :class="{ active: logs.includes('onBeforeCreate') }">
              <span class="hook-name">onBeforeCreate()</span>
              <span class="hook-desc">创建前</span>
            </div>
            <div class="hook-item" :class="{ active: logs.includes('created') }">
              <span class="hook-name">created()</span>
              <span class="hook-desc">创建后</span>
            </div>
          </div>
        </div>

        <div class="phase">
          <div class="phase-name">挂载阶段 📦</div>
          <div class="hooks">
            <div class="hook-item" :class="{ active: logs.includes('onBeforeMount') }">
              <span class="hook-name">onBeforeMount()</span>
              <span class="hook-desc">挂载前</span>
            </div>
            <div class="hook-item" :class="{ active: logs.includes('onMounted') }">
              <span class="hook-name">onMounted()</span>
              <span class="hook-desc">挂载后 ✓</span>
            </div>
          </div>
        </div>

        <div class="phase">
          <div class="phase-name">更新阶段 🔄</div>
          <div class="hooks">
            <div class="hook-item" :class="{ active: logs.includes('onBeforeUpdate') }">
              <span class="hook-name">onBeforeUpdate()</span>
              <span class="hook-desc">更新前</span>
            </div>
            <div class="hook-item" :class="{ active: logs.includes('onUpdated') }">
              <span class="hook-name">onUpdated()</span>
              <span class="hook-desc">更新后</span>
            </div>
          </div>
        </div>

        <div class="phase">
          <div class="phase-name">卸载阶段 🗑️</div>
          <div class="hooks">
            <div class="hook-item" :class="{ active: logs.includes('onBeforeUnmount') }">
              <span class="hook-name">onBeforeUnmount()</span>
              <span class="hook-desc">卸载前</span>
            </div>
            <div class="hook-item" :class="{ active: logs.includes('onUnmounted') }">
              <span class="hook-name">onUnmounted()</span>
              <span class="hook-desc">卸载后</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 生命周期日志</h3>

      <div v-if="isMounted" class="log-area">
        <div
          v-for="(log, index) in logs"
          :key="index"
          class="log-item"
          :class="getLogClass(log)"
        >
          <span class="log-index">{{ index + 1 }}</span>
          <span class="log-name">{{ log }}</span>
        </div>
        <div v-if="logs.length === 0" class="no-logs">
          生命周期日志将在此显示
        </div>
      </div>
      <div v-else class="log-area">
        <div class="no-logs">组件已卸载，点击"重新挂载"恢复</div>
      </div>

      <div v-if="isMounted" class="demo-item" style="margin-top: 0.75rem;">
        <span class="label">当前数据：</span>
        <span class="message-display">{{ message }}</span>
      </div>

      <button @click="triggerUpdate" class="demo-btn" :disabled="!isMounted">修改数据触发更新</button>
      <button @click="unmountComponent" class="demo-btn danger">
        {{ isMounted ? '卸载组件' : '重新挂载' }}
      </button>
      <button @click="clearLogs" class="demo-btn" :disabled="!isMounted">清空日志</button>
    </div>

    <div class="demo-section">
      <h3>4. 常用钩子详解</h3>

      <div class="hook-detail">
        <div class="hook-header">
          <code>onMounted()</code>
          <span class="hook-phase">挂载阶段</span>
        </div>
        <div class="hook-body">
          <p><strong>调用时机：</strong>组件挂载到 DOM 后调用</p>
          <p><strong>适用场景：</strong></p>
          <ul>
            <li>获取 DOM 元素</li>
            <li>发起网络请求</li>
            <li>添加事件监听</li>
          </ul>
        </div>
      </div>

      <div class="hook-detail">
        <div class="hook-header">
          <code>onUpdated()</code>
          <span class="hook-phase">更新阶段</span>
        </div>
        <div class="hook-body">
          <p><strong>调用时机：</strong>组件数据变化，DOM 更新后调用</p>
          <p><strong>适用场景：</strong></p>
          <ul>
            <li>获取更新后的 DOM</li>
            <li>同步更新第三方库</li>
          </ul>
        </div>
      </div>

      <div class="hook-detail">
        <div class="hook-header">
          <code>onUnmounted()</code>
          <span class="hook-phase">卸载阶段</span>
        </div>
        <div class="hook-body">
          <p><strong>调用时机：</strong>组件卸载后调用</p>
          <p><strong>适用场景：</strong></p>
          <ul>
            <li>清除定时器</li>
            <li>移除事件监听</li>
            <li>取消网络请求</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. DOM 操作示例</h3>
      <p>在 onMounted 中获取 DOM 元素（与 Vue 2 的 mounted 类似）</p>
      <p class="hint">setup 阶段 ref 为 null，只有 onMounted 之后才能访问真实 DOM</p>

      <div class="demo-item vertical">
        <span class="label">获取 DOM：</span>
        <div ref="boxRef" class="dom-box">
          我是一个盒子
        </div>
        <div class="result-box">
          <div>
            <span class="result-label">元素内容：</span>
            <span v-if="domReady" class="result-value">{{ boxContent }}</span>
            <span v-else class="value-placeholder">等待挂载...</span>
          </div>
          <div>
            <span class="result-label">元素宽度：</span>
            <span v-if="domReady" class="result-value">{{ boxWidth }}px</span>
            <span v-else class="value-placeholder">等待挂载...</span>
          </div>
          <div>
            <span class="result-label">背景色：</span>
            <span v-if="domReady" class="result-value">{{ boxBgColor }}</span>
            <span v-else class="value-placeholder">等待挂载...</span>
          </div>
        </div>
        <button @click="updateBoxStyle" class="demo-btn">修改样式</button>
      </div>
    </div>

    <div class="demo-section">
      <h3>6. 对比 Vue 2 钩子</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>Vue 2</th>
            <th>Vue 3 Composition API</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>beforeCreate</td>
            <td>setup()</td>
          </tr>
          <tr>
            <td>created</td>
            <td>setup()</td>
          </tr>
          <tr>
            <td>beforeMount</td>
            <td>onBeforeMount()</td>
          </tr>
          <tr>
            <td>mounted</td>
            <td>onMounted()</td>
          </tr>
          <tr>
            <td>beforeUpdate</td>
            <td>onBeforeUpdate()</td>
          </tr>
          <tr>
            <td>updated</td>
            <td>onUpdated()</td>
          </tr>
          <tr>
            <td>beforeDestroy</td>
            <td>onBeforeUnmount()</td>
          </tr>
          <tr>
            <td>destroyed</td>
            <td>onUnmounted()</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>7. 实际应用：定时器</h3>

      <div class="demo-item vertical">
        <span class="label">计时器：</span>
        <div class="timer-display">{{ timerCount }}</div>
        <span class="hint">组件卸载时自动清除定时器</span>
      </div>

      <button @click="toggleTimer" class="demo-btn">
        {{ isTimerRunning ? '暂停' : '开始' }}
      </button>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  生命周期钩子 详解
  ===========================================

  Vue 3 的生命周期钩子与 Vue 2 类似，但名称有所变化。
  使用组合式 API 时，钩子函数需要从 vue 中导入。

  Java 类比：
  生命周期钩子类似于 Spring 的 @PostConstruct、@PreDestroy
  - onMounted ≈ @PostConstruct（组件创建后）
  - onUnmounted ≈ @PreDestroy（组件销毁前）
*/

// ===========================================
// 1. 导入生命周期钩子
// ===========================================
import {
  onMounted,
  onBeforeMount,
  onUpdated,
  onBeforeUpdate,
  onUnmounted,
  onBeforeUnmount,
  ref,
  nextTick
} from 'vue'

// ===========================================
// 2. 定义响应式数据
// ===========================================

const logs = ref([])
const message = ref('Hello')
const isMounted = ref(true)
const timerCount = ref(0)
const isTimerRunning = ref(false)
let timerInterval = null

// DOM 引用
const boxRef = ref(null)
const boxContent = ref('')
const boxWidth = ref(0)
const boxBgColor = ref('')

// ===========================================
// 3. 注册生命周期钩子
// ===========================================

// 组件创建前（setup 阶段）
onBeforeMount(() => {
  console.log('[生命周期] onBeforeMount - 挂载前')
  addLog('onBeforeMount')
})

const domReady = ref(false)

// 组件挂载后
onMounted(() => {
  console.log('[生命周期] onMounted - 挂载后')
  addLog('onMounted')

  setTimeout(() => {
    if (boxRef.value) {
      boxContent.value = boxRef.value.textContent
      boxWidth.value = boxRef.value.offsetWidth
      boxBgColor.value = window.getComputedStyle(boxRef.value).backgroundColor
      domReady.value = true
    }
  }, 800)

  startTimer()
})

// 数据更新前
onBeforeUpdate(() => {
  console.log('[生命周期] onBeforeUpdate - 更新前')
  addLog('onBeforeUpdate')
})

// 数据更新后
onUpdated(() => {
  console.log('[生命周期] onUpdated - 更新后')
  addLog('onUpdated')

  // 更新后重新获取 DOM 信息
  if (boxRef.value) {
    boxContent.value = boxRef.value.textContent
    boxWidth.value = boxRef.value.offsetWidth
  }
})

// 组件卸载前
onBeforeUnmount(() => {
  console.log('[生命周期] onBeforeUnmount - 卸载前')
  addLog('onBeforeUnmount')

  // 清理定时器
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})

// 组件卸载后
onUnmounted(() => {
  console.log('[生命周期] onUnmounted - 卸载后')
  addLog('onUnmounted')
})

// ===========================================
// 4. 辅助方法
// ===========================================

const MAX_LOGS = 5

const addLog = (logName) => {
  logs.value.push(logName)
  if (logs.value.length > MAX_LOGS) {
    logs.value = logs.value.slice(-MAX_LOGS)
  }
}

const clearLogs = () => {
  logs.value = []
}

const getLogClass = (log) => {
  if (log.includes('Mounted')) return 'log-success'
  if (log.includes('Update')) return 'log-warning'
  if (log.includes('Unmount')) return 'log-danger'
  return ''
}

const triggerUpdate = () => {
  message.value = message.value === 'Hello' ? 'World' : 'Hello'
}

const unmountComponent = () => {
  isMounted.value = !isMounted.value
}

const updateBoxStyle = () => {
  if (boxRef.value) {
    const colors = ['#e3f2fd', '#f3e5f5', '#e8f5e9', '#fff3e0']
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    boxRef.value.style.backgroundColor = randomColor
    boxBgColor.value = randomColor
  }
}

const startTimer = () => {
  if (!timerInterval) {
    timerInterval = setInterval(() => {
      timerCount.value++
    }, 1000)
    isTimerRunning.value = true
  }
}

const stopTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
    isTimerRunning.value = false
  }
}

const toggleTimer = () => {
  if (isTimerRunning.value) {
    stopTimer()
  } else {
    startTimer()
  }
}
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
  padding: 0.75rem;
  border-radius: 6px;
  margin-top: 0.5rem;
  width: 100%;
  font-size: 0.9rem;
  line-height: 1.6;
}

button {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 0.5rem;
  margin-right: 0.5rem;
}

.demo-btn {
  padding: 0.6rem 1.2rem;
}

.demo-btn.danger {
  background: linear-gradient(135deg, #f56565 0%, #e53e3e 100%);
}

.demo-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

/* 生命周期图 */
.lifecycle-diagram {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.phase {
  flex: 1;
  min-width: 180px;
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1rem;
}

.phase-name {
  font-weight: bold;
  color: #35495e;
  margin-bottom: 0.75rem;
  text-align: center;
}

.hooks {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.hook-item {
  padding: 0.5rem;
  background: white;
  border-radius: 6px;
  border-left: 3px solid #ddd;
  transition: all 0.3s ease;
}

.hook-item.active {
  border-left-color: #42b883;
  background: #e8f5e9;
}

.hook-name {
  display: block;
  font-family: monospace;
  font-size: 0.85rem;
  color: #35495e;
}

.hook-desc {
  display: block;
  font-size: 0.75rem;
  color: #888;
  margin-top: 0.25rem;
}

/* 日志区域 */
.log-area {
  background: #2d2d2d;
  border-radius: 8px;
  padding: 1rem;
  min-height: 200px;
  max-height: 300px;
  overflow-y: auto;
  margin-bottom: 1rem;
}

.log-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  margin-bottom: 0.5rem;
  background: #3d3d3d;
  border-radius: 4px;
  color: #f8f8f2;
}

.log-item.log-success {
  border-left: 3px solid #42b883;
}

.log-item.log-warning {
  border-left: 3px solid #ffc107;
}

.log-item.log-danger {
  border-left: 3px solid #dc3545;
}

.log-index {
  background: #42b883;
  color: white;
  padding: 0.1rem 0.4rem;
  border-radius: 3px;
  font-size: 0.75rem;
  min-width: 20px;
  text-align: center;
}

.log-name {
  font-family: monospace;
}

.message-display {
  font-family: monospace;
  font-weight: bold;
  color: #42b883;
  background: #e8f5e9;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.value-placeholder {
  color: #aaa;
  font-style: italic;
}

.result-label {
  color: #666;
}

.result-value {
  font-family: monospace;
  color: #42b883;
  font-weight: bold;
}

.no-logs {
  color: #888;
  text-align: center;
  padding: 2rem;
}

/* 钩子详情 */
.hook-detail {
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 1rem;
  overflow: hidden;
}

.hook-header {
  background: #42b883;
  color: white;
  padding: 0.75rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hook-header code {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.hook-phase {
  font-size: 0.85rem;
}

.hook-body {
  padding: 1rem;
}

.hook-body p {
  margin-bottom: 0.5rem;
}

.hook-body ul {
  margin-left: 1.5rem;
  margin-top: 0.5rem;
}

/* DOM 盒子 */
.dom-box {
  width: 200px;
  height: 100px;
  background: #e3f2fd;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #1976d2;
  transition: background-color 0.3s ease;
}

/* 定时器 */
.timer-display {
  font-size: 3rem;
  font-weight: bold;
  color: #42b883;
  font-family: monospace;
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