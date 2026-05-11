<template>
  <div class="demo-container">
    <h2>🌐 HTTP请求 - 01 Axios 基础</h2>

    <div class="demo-section">
      <h3>1. 什么是 Axios？</h3>
      <p>
        <code>Axios</code> 是最流行的 HTTP 请求库。
        类似于 Java 的 <code>RestTemplate</code> 或 <code>WebClient</code>。
      </p>

      <div class="compare-box">
        <div class="compare-item">
          <div class="compare-title">Java (RestTemplate)</div>
          <pre><code>RestTemplate rt = new RestTemplate();

// GET
User user = rt.getForObject(
  "/api/users/1", User.class);

// POST
User result = rt.postForObject(
  "/api/users", user, User.class);</code></pre>
        </div>
        <div class="compare-item">
          <div class="compare-title">JavaScript (Axios)</div>
          <pre><code>import axios from 'axios'

// GET
const { data } = await axios.get(
  '/api/users/1')

// POST
const { data } = await axios.post(
  '/api/users', user)</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. GET 请求</h3>

      <div class="demo-box">
        <div class="demo-title">获取用户列表</div>
        <button @click="fetchUsers" :disabled="loading" class="action-btn">
          {{ loading ? '加载中...' : 'GET /users' }}
        </button>
        <div v-if="loading" class="loading">⏳ 请求中...</div>
        <div v-if="users.length" class="result-list">
          <div v-for="user in users" :key="user.id" class="result-item">
            <span class="id">#{{ user.id }}</span>
            <span class="name">{{ user.name }}</span>
            <span class="email">{{ user.email }}</span>
          </div>
        </div>
      </div>

      <div class="demo-box">
        <div class="demo-title">带参数的 GET 请求</div>
        <div class="param-row">
          <input v-model.number="userId" type="number" min="1" max="10" placeholder="用户ID (1-10)" class="param-input" />
          <button @click="fetchUserById" :disabled="loading2" class="action-btn">
            GET /users/:id
          </button>
        </div>
        <div v-if="singleUser" class="result-card">
          <div class="card-row"><span class="label">ID:</span> {{ singleUser.id }}</div>
          <div class="card-row"><span class="label">姓名:</span> {{ singleUser.name }}</div>
          <div class="card-row"><span class="label">邮箱:</span> {{ singleUser.email }}</div>
          <div class="card-row"><span class="label">电话:</span> {{ singleUser.phone }}</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. POST 请求</h3>

      <div class="demo-box">
        <div class="demo-title">创建新用户</div>
        <div class="form-group">
          <input v-model="newUser.name" placeholder="姓名" class="form-input" />
          <input v-model="newUser.email" placeholder="邮箱" class="form-input" />
          <button @click="createUser" class="action-btn">POST /users</button>
        </div>
        <div v-if="createdUser" class="result-card success">
          <div>✅ 创建成功！</div>
          <div class="card-row"><span class="label">ID:</span> {{ createdUser.id }}</div>
          <div class="card-row"><span class="label">姓名:</span> {{ createdUser.name }}</div>
          <div class="card-row"><span class="label">邮箱:</span> {{ createdUser.email }}</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. PUT / DELETE 请求</h3>

      <div class="code-block">
        <pre><code>// PUT - 全量更新
await axios.put('/api/users/1', { name: '新名字', email: 'new@test.com' })

// PATCH - 部分更新
await axios.patch('/api/users/1', { name: '新名字' })

// DELETE - 删除
await axios.delete('/api/users/1')

// Java 对比
// @PutMapping  → axios.put()
// @PatchMapping → axios.patch()
// @DeleteMapping → axios.delete()</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. HTTP 方法对照表</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>HTTP 方法</th>
            <th>Axios</th>
            <th>Java 注解</th>
            <th>用途</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>GET</td><td>axios.get()</td><td>@GetMapping</td><td>查询</td></tr>
          <tr><td>POST</td><td>axios.post()</td><td>@PostMapping</td><td>创建</td></tr>
          <tr><td>PUT</td><td>axios.put()</td><td>@PutMapping</td><td>全量更新</td></tr>
          <tr><td>PATCH</td><td>axios.patch()</td><td>@PatchMapping</td><td>部分更新</td></tr>
          <tr><td>DELETE</td><td>axios.delete()</td><td>@DeleteMapping</td><td>删除</td></tr>
        </tbody>
      </table>
    </div>

    <div class="navigation-bar">
      <span></span>
      <router-link to="/02_interceptors">02 拦截器 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const loading = ref(false)
const loading2 = ref(false)
const users = ref([])
const userId = ref(1)
const singleUser = ref(null)
const newUser = ref({ name: '', email: '' })
const createdUser = ref(null)

async function fetchUsers() {
  loading.value = true
  users.value = []
  try {
    const { data } = await axios.get('/api/users?_limit=5')
    users.value = data
  } catch (err) {
    console.error('请求失败:', err)
  } finally {
    loading.value = false
  }
}

async function fetchUserById() {
  if (!userId.value) return
  loading2.value = true
  singleUser.value = null
  try {
    const { data } = await axios.get(`/api/users/${userId.value}`)
    singleUser.value = data
  } catch (err) {
    console.error('请求失败:', err)
  } finally {
    loading2.value = false
  }
}

async function createUser() {
  if (!newUser.value.name || !newUser.value.email) return
  try {
    const { data } = await axios.post('/api/users', newUser.value)
    createdUser.value = data
    newUser.value = { name: '', email: '' }
  } catch (err) {
    console.error('创建失败:', err)
  }
}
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
.demo-box { border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-top: 15px; }
.demo-title { font-weight: bold; color: #42b983; margin-bottom: 15px; }
.action-btn { padding: 10px 24px; background: #42b983; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 14px; }
.action-btn:disabled { background: #ccc; cursor: not-allowed; }
.loading { color: #666; margin-top: 10px; }
.result-list { margin-top: 15px; }
.result-item { display: flex; gap: 15px; padding: 8px; border-bottom: 1px solid #f0f0f0; align-items: center; }
.id { color: #999; font-size: 12px; min-width: 30px; }
.name { font-weight: bold; min-width: 150px; }
.email { color: #666; font-size: 13px; }
.param-row { display: flex; gap: 10px; margin-bottom: 15px; }
.param-input { padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px; width: 150px; }
.param-input:focus { outline: none; border-color: #42b983; }
.result-card { background: #f0f9f4; padding: 15px; border-radius: 8px; margin-top: 15px; }
.result-card.success { background: #e8f5e9; }
.card-row { padding: 5px 0; }
.label { color: #666; min-width: 50px; display: inline-block; }
.form-group { display: flex; gap: 10px; margin-bottom: 15px; flex-wrap: wrap; }
.form-input { padding: 10px; border: 2px solid #e0e0e0; border-radius: 6px; flex: 1; min-width: 150px; }
.form-input:focus { outline: none; border-color: #42b983; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.compare-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
.compare-table th, .compare-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; }
.compare-table th { background: #2c3e50; color: white; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
