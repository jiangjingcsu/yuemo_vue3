<template>
  <div class="demo-container">
    <h2>🛡️ HTTP请求 - 04 错误处理</h2>

    <div class="demo-section">
      <h3>1. HTTP 错误分类</h3>

      <div class="error-categories">
        <div class="error-cat client">
          <div class="cat-title">4xx 客户端错误</div>
          <div class="cat-item">400 - 请求参数错误</div>
          <div class="cat-item">401 - 未登录/Token过期</div>
          <div class="cat-item">403 - 无权限</div>
          <div class="cat-item">404 - 资源不存在</div>
        </div>
        <div class="error-cat server">
          <div class="cat-title">5xx 服务端错误</div>
          <div class="cat-item">500 - 服务器内部错误</div>
          <div class="cat-item">502 - 网关错误</div>
          <div class="cat-item">503 - 服务不可用</div>
        </div>
        <div class="error-cat network">
          <div class="cat-title">网络错误</div>
          <div class="cat-item">ERR_NETWORK - 网络断开</div>
          <div class="cat-item">ECONNABORTED - 请求超时</div>
          <div class="cat-item">CORS - 跨域被拦截</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 统一错误处理</h3>

      <div class="code-block">
        <pre><code>// 响应拦截器中统一处理错误
service.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // 服务器返回了错误状态码
      switch (error.response.status) {
        case 401:
          ElMessage.error('登录已过期，请重新登录')
          router.push('/login')
          break
        case 403:
          ElMessage.error('无权限访问')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器异常')
          break
        default:
          ElMessage.error(error.response.data.message || '请求失败')
      }
    } else if (error.request) {
      // 请求已发出但无响应
      ElMessage.error('网络异常，请检查网络连接')
    } else {
      // 请求配置出错
      ElMessage.error('请求配置错误')
    }
    return Promise.reject(error)
  }
)</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 错误处理演示</h3>

      <div class="demo-box">
        <div class="demo-title">模拟不同类型的错误</div>
        <div class="error-buttons">
          <button @click="simulateError(404)" class="err-btn e404">404 资源不存在</button>
          <button @click="simulateError(401)" class="err-btn e401">401 未登录</button>
          <button @click="simulateError(500)" class="err-btn e500">500 服务器错误</button>
          <button @click="simulateNetworkError" class="err-btn enet">网络错误</button>
          <button @click="simulateSuccess" class="err-btn eok">✅ 正常请求</button>
        </div>
        <div v-if="errorLog" :class="['error-log', errorLog.type]">
          <div class="log-status">{{ errorLog.status }}</div>
          <div class="log-message">{{ errorLog.message }}</div>
          <div class="log-action">{{ errorLog.action }}</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 组件级错误处理</h3>
      <p>除了全局拦截器，组件内也可以单独处理错误：</p>

      <div class="code-block">
        <pre><code>// 方式1：try/catch
async function loadData() {
  try {
    const data = await getUserList()
    users.value = data
  } catch (error) {
    // 组件内单独处理（全局拦截器也会执行）
    errorMessage.value = '加载用户列表失败'
  } finally {
    loading.value = false
  }
}

// 方式2：.catch()
getUserList()
  .then(data => { users.value = data })
  .catch(error => { errorMessage.value = error.message })</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/03_api_module">← 03 API封装</router-link>
      <router-link to="/05_async_patterns">05 异步模式 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const errorLog = ref(null)

async function simulateError(status) {
  errorLog.value = null
  try {
    await axios.get(`/api/nonexistent-path-for-${status}`)
  } catch (err) {
    const handlers = {
      404: { type: 'warning', status: '404 Not Found', message: '请求的资源不存在', action: '💡 处理：提示用户，返回列表页' },
      401: { type: 'error', status: '401 Unauthorized', message: '登录已过期', action: '💡 处理：清除Token，跳转登录页' },
      500: { type: 'error', status: '500 Internal Server Error', message: '服务器内部错误', action: '💡 处理：提示用户稍后重试' }
    }
    errorLog.value = handlers[status] || { type: 'error', status: `${status} Error`, message: '未知错误', action: '' }
  }
}

function simulateNetworkError() {
  errorLog.value = {
    type: 'error',
    status: 'Network Error',
    message: '无法连接到服务器',
    action: '💡 处理：检查网络连接，显示重试按钮'
  }
}

async function simulateSuccess() {
  errorLog.value = null
  try {
    const { data } = await axios.get('/api/users/1')
    errorLog.value = {
      type: 'success',
      status: '200 OK',
      message: `请求成功：${data.name}`,
      action: '💡 正常处理数据'
    }
  } catch (err) {
    errorLog.value = { type: 'error', status: 'Error', message: err.message, action: '' }
  }
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.error-categories { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 15px; }
.error-cat { padding: 15px; border-radius: 8px; }
.error-cat.client { background: #fff3e0; border: 2px solid #ff9800; }
.error-cat.server { background: #ffebee; border: 2px solid #ff5252; }
.error-cat.network { background: #e3f2fd; border: 2px solid #2196f3; }
.cat-title { font-weight: bold; margin-bottom: 10px; }
.cat-item { padding: 4px 0; font-size: 13px; color: #555; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.demo-box { border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-top: 15px; }
.demo-title { font-weight: bold; color: #42b983; margin-bottom: 15px; }
.error-buttons { display: flex; gap: 10px; flex-wrap: wrap; }
.err-btn { padding: 10px 18px; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; }
.e404 { background: #ff9800; }
.e401 { background: #9c27b0; }
.e500 { background: #ff5252; }
.enet { background: #2196f3; }
.eok { background: #42b983; }
.error-log { padding: 20px; border-radius: 8px; margin-top: 15px; }
.error-log.success { background: #e8f5e9; border: 2px solid #4caf50; }
.error-log.warning { background: #fff3e0; border: 2px solid #ff9800; }
.error-log.error { background: #ffebee; border: 2px solid #ff5252; }
.log-status { font-weight: bold; font-size: 16px; margin-bottom: 8px; }
.log-message { margin-bottom: 8px; }
.log-action { color: #666; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
