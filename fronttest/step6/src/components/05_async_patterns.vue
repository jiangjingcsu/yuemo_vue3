<template>
  <div class="demo-container">
    <h2>⚡ HTTP请求 - 05 异步模式</h2>

    <div class="demo-section">
      <h3>1. async/await 基础</h3>
      <p>Vue 3 中处理异步操作的标准方式，类似于 Java 的 <code>CompletableFuture</code></p>

      <div class="compare-box">
        <div class="compare-item">
          <div class="compare-title">Java CompletableFuture</div>
          <pre><code>CompletableFuture&lt;User&gt; future =
  userService.getUserAsync(1);

future.thenAccept(user -> {
    System.out.println(user.getName());
}).exceptionally(err -> {
    System.out.println("错误: " + err);
    return null;
});</code></pre>
        </div>
        <div class="compare-item">
          <div class="compare-title">JavaScript async/await</div>
          <pre><code>try {
  const user = await getUser(1)
  console.log(user.name)
} catch (err) {
  console.log('错误:', err)
}</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. Loading 状态管理</h3>

      <div class="demo-box">
        <div class="demo-title">请求状态管理演示</div>
        <button @click="fetchWithLoading" :disabled="isLoading" class="action-btn">
          {{ isLoading ? '⏳ 加载中...' : '🔄 发起请求' }}
        </button>
        <div class="state-display">
          <div class="state-row">
            <span class="state-label">loading:</span>
            <span :class="['state-value', isLoading ? 'active' : '']">{{ isLoading }}</span>
          </div>
          <div class="state-row">
            <span class="state-label">error:</span>
            <span :class="['state-value', hasError ? 'error' : '']">{{ hasError || 'null' }}</span>
          </div>
          <div class="state-row">
            <span class="state-label">data:</span>
            <span class="state-value">{{ loadingData ? loadingData.name : 'null' }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 并发请求</h3>
      <p>多个请求同时发出，全部完成后再处理：</p>

      <div class="code-block">
        <pre><code>// Promise.all - 全部成功才成功
const [users, posts] = await Promise.all([
  axios.get('/api/users'),
  axios.get('/api/posts')
])

// Promise.allSettled - 不管成功失败都返回
const results = await Promise.allSettled([
  axios.get('/api/users'),
  axios.get('/api/posts'),
  axios.get('/api/comments')
])
// results[0].status === 'fulfilled' | 'rejected'</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">并发请求演示</div>
        <button @click="fetchConcurrent" :disabled="concurrentLoading" class="action-btn">
          {{ concurrentLoading ? '⏳ 请求中...' : '🚀 并发请求' }}
        </button>
        <div class="concurrent-results">
          <div v-for="(result, i) in concurrentResults" :key="i" class="concurrent-item">
            <span class="req-name">{{ result.name }}</span>
            <span :class="['req-status', result.status]">{{ result.status }}</span>
            <span class="req-data">{{ result.data }}</span>
          </div>
        </div>
        <div v-if="concurrentTime" class="time-info">
          ⏱️ 总耗时：{{ concurrentTime }}ms（并发请求比串行快！）
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 请求取消</h3>
      <p>用户离开页面或重复请求时，取消未完成的请求：</p>

      <div class="code-block">
        <pre><code>const controller = new AbortController()

axios.get('/api/users', {
  signal: controller.signal  // 绑定取消信号
})

// 取消请求
controller.abort()</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">请求取消演示</div>
        <button @click="startCancellableRequest" class="action-btn">发起请求</button>
        <button @click="cancelRequest" :disabled="!hasPendingRequest" class="cancel-btn">取消请求</button>
        <div v-if="cancelLog" class="cancel-log">{{ cancelLog }}</div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 防抖与节流</h3>

      <div class="demo-box">
        <div class="demo-title">搜索防抖演示</div>
        <input v-model="searchText" placeholder="输入搜索关键词（防抖500ms）" class="search-input" />
        <div class="debounce-info">
          <span>输入次数：{{ inputCount }}</span>
          <span>实际请求：{{ requestCount }}</span>
        </div>
        <div v-if="searchResults.length" class="search-results">
          <div v-for="r in searchResults" :key="r.id" class="search-item">{{ r.title }}</div>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/04_error_handling">← 04 错误处理</router-link>
      <span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import axios from 'axios'

const isLoading = ref(false)
const hasError = ref(null)
const loadingData = ref(null)

async function fetchWithLoading() {
  isLoading.value = true
  hasError.value = null
  loadingData.value = null
  try {
    const { data } = await axios.get('/api/users/1')
    loadingData.value = data
  } catch (err) {
    hasError.value = err.message
  } finally {
    isLoading.value = false
  }
}

const concurrentLoading = ref(false)
const concurrentResults = ref([])
const concurrentTime = ref(null)

async function fetchConcurrent() {
  concurrentLoading.value = true
  concurrentResults.value = [
    { name: 'GET /users', status: 'pending', data: '' },
    { name: 'GET /posts', status: 'pending', data: '' },
    { name: 'GET /todos', status: 'pending', data: '' }
  ]
  const start = Date.now()

  const results = await Promise.allSettled([
    axios.get('/api/users?_limit=3').then(r => ({ name: 'GET /users', count: r.data.length })),
    axios.get('/api/posts?_limit=3').then(r => ({ name: 'GET /posts', count: r.data.length })),
    axios.get('/api/todos?_limit=3').then(r => ({ name: 'GET /todos', count: r.data.length }))
  ])

  results.forEach((result, i) => {
    if (result.status === 'fulfilled') {
      concurrentResults.value[i].status = 'fulfilled'
      concurrentResults.value[i].data = `${result.value.count} 条数据`
    } else {
      concurrentResults.value[i].status = 'rejected'
      concurrentResults.value[i].data = result.reason.message
    }
  })

  concurrentTime.value = Date.now() - start
  concurrentLoading.value = false
}

let abortController = null
const hasPendingRequest = ref(false)
const cancelLog = ref('')

function startCancellableRequest() {
  abortController = new AbortController()
  hasPendingRequest.value = true
  cancelLog.value = '⏳ 请求已发出...'

  axios.get('/api/users', { signal: abortController.signal })
    .then(() => {
      cancelLog.value = '✅ 请求完成'
      hasPendingRequest.value = false
    })
    .catch(err => {
      if (axios.isCancel(err) || err.code === 'ERR_CANCELED') {
        cancelLog.value = '🚫 请求已取消'
      } else {
        cancelLog.value = `❌ 请求失败: ${err.message}`
      }
      hasPendingRequest.value = false
    })
}

function cancelRequest() {
  if (abortController) {
    abortController.abort()
    abortController = null
  }
}

const searchText = ref('')
const inputCount = ref(0)
const requestCount = ref(0)
const searchResults = ref([])
let debounceTimer = null

watch(searchText, (newVal) => {
  inputCount.value++
  clearTimeout(debounceTimer)
  if (!newVal.trim()) { searchResults.value = []; return }
  debounceTimer = setTimeout(async () => {
    requestCount.value++
    try {
      const { data } = await axios.get(`/api/posts?_limit=5&q=${newVal}`)
      searchResults.value = data
    } catch { searchResults.value = [] }
  }, 500)
})
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.compare-box { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px; }
.compare-item { background: #f8f9fa; border-radius: 8px; padding: 15px; }
.compare-title { font-weight: bold; color: #42b983; margin-bottom: 10px; }
.compare-item pre { background: #1e1e1e; color: #0f0; padding: 10px; border-radius: 6px; overflow-x: auto; margin: 0; }
.compare-item code { font-family: 'Consolas', monospace; font-size: 12px; line-height: 1.5; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.demo-box { border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-top: 15px; }
.demo-title { font-weight: bold; color: #42b983; margin-bottom: 15px; }
.action-btn { padding: 10px 24px; background: #42b983; color: white; border: none; border-radius: 6px; cursor: pointer; }
.action-btn:disabled { background: #ccc; cursor: not-allowed; }
.cancel-btn { padding: 10px 24px; background: #ff5252; color: white; border: none; border-radius: 6px; cursor: pointer; margin-left: 10px; }
.cancel-btn:disabled { background: #ccc; }
.state-display { margin-top: 15px; background: #f8f9fa; border-radius: 8px; padding: 15px; }
.state-row { display: flex; gap: 10px; padding: 5px 0; font-family: monospace; }
.state-label { color: #666; min-width: 70px; }
.state-value { font-weight: bold; }
.state-value.active { color: #ff9800; }
.state-value.error { color: #ff5252; }
.concurrent-results { margin-top: 15px; }
.concurrent-item { display: flex; align-items: center; gap: 15px; padding: 8px; border-bottom: 1px solid #f0f0f0; }
.req-name { font-family: monospace; min-width: 100px; }
.req-status { padding: 2px 8px; border-radius: 4px; font-size: 12px; color: white; min-width: 80px; text-align: center; }
.req-status.fulfilled { background: #4caf50; }
.req-status.rejected { background: #ff5252; }
.req-status.pending { background: #ff9800; }
.req-data { color: #666; font-size: 13px; }
.time-info { margin-top: 10px; color: #42b983; font-weight: bold; }
.cancel-log { margin-top: 15px; padding: 10px; background: #f8f9fa; border-radius: 6px; font-family: monospace; }
.search-input { width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 6px; font-size: 14px; }
.search-input:focus { outline: none; border-color: #42b983; }
.debounce-info { display: flex; gap: 20px; margin-top: 10px; color: #666; font-size: 13px; }
.search-results { margin-top: 10px; }
.search-item { padding: 8px; background: #f8f9fa; border-radius: 4px; margin-bottom: 5px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
