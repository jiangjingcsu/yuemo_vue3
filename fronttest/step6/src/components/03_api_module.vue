<template>
  <div class="demo-container">
    <h2>📦 HTTP请求 - 03 API 模块化封装</h2>

    <div class="demo-section">
      <h3>1. 为什么要封装 API？</h3>
      <p>
        将 API 请求按模块封装，就像 Java 中按 Service 层组织代码一样。
        好处：统一管理、易于维护、避免重复代码。
      </p>

      <div class="compare-box">
        <div class="compare-item bad">
          <div class="compare-title">❌ 不封装（散落在各组件中）</div>
          <pre><code>// UserList.vue
const users = await axios.get('/api/users')

// UserDetail.vue
const user = await axios.get(`/api/users/${id}`)

// UserForm.vue
await axios.post('/api/users', data)

// 问题：URL 散落各处，修改困难</code></pre>
        </div>
        <div class="compare-item good">
          <div class="compare-title">✅ 封装后（统一管理）</div>
          <pre><code>// api/user.js
export const getUserList = () =>
  axios.get('/api/users')
export const getUserById = (id) =>
  axios.get(`/api/users/${id}`)
export const createUser = (data) =>
  axios.post('/api/users', data)

// 组件中使用
import { getUserList } from '@/api/user'
const users = await getUserList()</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 推荐目录结构</h3>

      <div class="code-block">
        <pre><code>src/
├── api/                    # API 层（类似 Java Service 层）
│   ├── request.js          # Axios 实例 + 拦截器
│   ├── user.js             # 用户相关 API
│   ├── post.js             # 文章相关 API
│   └── index.js            # 统一导出
├── stores/                 # Pinia Store（调用 API）
├── views/                  # 页面组件（调用 Store）
└── components/             # 通用组件

// Java 对比
// api/      = service/    （业务接口层）
// stores/   = controller/ （调用 service）
// views/    = 页面模板     （展示数据）</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. request.js 封装</h3>

      <div class="code-block">
        <pre><code>// api/request.js
import axios from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: '/api',       // 基础 URL
  timeout: 10000,        // 超时时间
  headers: { 'Content-Type': 'application/json' }
})

// 请求拦截器
service.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// 响应拦截器
service.interceptors.response.use(
  response => response.data,
  error => {
    ElMessage.error(error.response?.data?.message || '请求失败')
    return Promise.reject(error)
  }
)

export default service</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. API 模块演示</h3>

      <div class="demo-box">
        <div class="demo-title">用户 API 模块</div>
        <div class="api-list">
          <div v-for="api in userApis" :key="api.name" class="api-item">
            <span :class="['method-badge', api.method]">{{ api.method }}</span>
            <span class="api-path">{{ api.path }}</span>
            <span class="api-desc">{{ api.desc }}</span>
            <button @click="callApi(api)" class="try-btn">试一试</button>
          </div>
        </div>
      </div>

      <div v-if="apiResult" class="demo-box">
        <div class="demo-title">返回结果</div>
        <pre class="result-pre"><code>{{ apiResult }}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. Java 分层对比</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>Java 分层</th>
            <th>Vue 分层</th>
            <th>职责</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Controller</td><td>views/</td><td>接收请求、返回视图</td></tr>
          <tr><td>Service</td><td>api/ + stores/</td><td>业务逻辑</td></tr>
          <tr><td>Mapper/DAO</td><td>api/request.js</td><td>数据访问</td></tr>
          <tr><td>Entity/DTO</td><td>types/</td><td>数据模型</td></tr>
        </tbody>
      </table>
    </div>

    <div class="navigation-bar">
      <router-link to="/02_interceptors">← 02 拦截器</router-link>
      <router-link to="/04_error_handling">04 错误处理 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const apiResult = ref('')

const userApis = [
  { name: 'getUserList', method: 'GET', path: '/api/users?_limit=3', desc: '获取用户列表' },
  { name: 'getUserById', method: 'GET', path: '/api/users/1', desc: '获取单个用户' },
  { name: 'getPosts', method: 'GET', path: '/api/posts?_limit=3', desc: '获取文章列表' },
  { name: 'getComments', method: 'GET', path: '/api/posts/1/comments', desc: '获取文章评论' }
]

async function callApi(api) {
  try {
    const { data } = await axios.get(api.path)
    apiResult.value = JSON.stringify(data, null, 2)
  } catch (err) {
    apiResult.value = `错误: ${err.message}`
  }
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.compare-box { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px; }
.compare-item { background: #f8f9fa; border-radius: 8px; padding: 15px; border: 2px solid transparent; }
.compare-item.bad { border-color: #ff5252; }
.compare-item.good { border-color: #42b983; }
.compare-title { font-weight: bold; margin-bottom: 10px; }
.compare-item pre { background: #1e1e1e; color: #0f0; padding: 10px; border-radius: 6px; overflow-x: auto; margin: 0; }
.compare-item code { font-family: 'Consolas', monospace; font-size: 12px; line-height: 1.5; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.demo-box { border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-top: 15px; }
.demo-title { font-weight: bold; color: #42b983; margin-bottom: 15px; }
.api-list { display: flex; flex-direction: column; gap: 10px; }
.api-item { display: flex; align-items: center; gap: 12px; padding: 10px; background: #f8f9fa; border-radius: 8px; }
.method-badge { padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: bold; color: white; min-width: 55px; text-align: center; }
.method-badge.GET { background: #42b983; }
.method-badge.POST { background: #2196f3; }
.method-badge.PUT { background: #ff9800; }
.method-badge.DELETE { background: #ff5252; }
.api-path { font-family: monospace; font-size: 13px; color: #333; min-width: 220px; }
.api-desc { color: #666; font-size: 13px; flex: 1; }
.try-btn { padding: 6px 16px; background: #42b983; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px; }
.try-btn:hover { background: #3aa876; }
.result-pre { background: #1e1e1e; border-radius: 8px; padding: 15px; overflow-x: auto; max-height: 300px; overflow-y: auto; }
.result-pre code { color: #0f0; font-family: 'Consolas', monospace; font-size: 12px; }
.compare-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
.compare-table th, .compare-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; }
.compare-table th { background: #2c3e50; color: white; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
