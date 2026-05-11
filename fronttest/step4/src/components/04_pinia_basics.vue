<template>
  <div class="demo-container">
    <h2>🗄️ 路由与状态管理 - 04 Pinia 状态管理基础</h2>

    <div class="demo-section">
      <h3>1. 什么是 Pinia？</h3>
      <p>
        <code>Pinia</code> 是 Vue 3 官方推荐的状态管理库（替代 Vuex）。
        类似于 Java Spring 的 <code>ApplicationContext</code> 或 <code>@Singleton Bean</code>，
        用于在多个组件间共享数据。
      </p>

      <div class="flow-diagram">
        <div class="flow-item component">组件A</div>
        <div class="flow-arrow">↕</div>
        <div class="flow-item store">Pinia Store</div>
        <div class="flow-arrow">↕</div>
        <div class="flow-item component">组件B</div>
      </div>
      <p class="flow-note">多个组件通过 Store 共享同一份数据</p>
    </div>

    <div class="demo-section">
      <h3>2. 定义 Store</h3>

      <div class="code-block">
        <div class="code-label">stores/counter.js</div>
        <pre><code>import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// defineStore('唯一ID', setup函数)
export const useCounterStore = defineStore('counter', () => {
  // State - 响应式数据（类似 Bean 的属性）
  const count = ref(0)

  // Getters - 计算属性（类似 Bean 的 getter）
  const doubleCount = computed(() => count.value * 2)

  // Actions - 方法（类似 Bean 的方法）
  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  return { count, doubleCount, increment, decrement }
})</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 使用 Store</h3>

      <div class="demo-box">
        <div class="demo-title">计数器 Store 演示</div>
        <div class="counter-display">
          <button @click="counter.decrement()" class="counter-btn">−</button>
          <div class="counter-value">
            <span class="count">{{ counter.count }}</span>
            <span class="double">×2 = {{ counter.doubleCount }}</span>
          </div>
          <button @click="counter.increment()" class="counter-btn">+</button>
        </div>
        <button @click="counter.$reset()" class="reset-btn">重置</button>
        <p class="hint">$reset() 是 Pinia 内置方法，重置到初始状态</p>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. Store 的三个核心概念</h3>

      <div class="concept-cards">
        <div class="concept-card state">
          <div class="concept-title">State（状态）</div>
          <div class="concept-desc">存储数据</div>
          <div class="concept-java">= Bean 属性 / @Value</div>
        </div>
        <div class="concept-card getters">
          <div class="concept-title">Getters（计算）</div>
          <div class="concept-desc">派生数据</div>
          <div class="concept-java">= getter 方法 / computed</div>
        </div>
        <div class="concept-card actions">
          <div class="concept-title">Actions（动作）</div>
          <div class="concept-desc">修改数据</div>
          <div class="concept-java">= service 方法</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 用户信息 Store 演示</h3>

      <div class="demo-box">
        <div class="demo-title">用户信息管理</div>
        <div class="user-panel">
          <div class="user-info-row">
            <span class="label">姓名：</span>
            <span class="value">{{ user.name }}</span>
          </div>
          <div class="user-info-row">
            <span class="label">邮箱：</span>
            <span class="value">{{ user.email }}</span>
          </div>
          <div class="user-info-row">
            <span class="label">角色：</span>
            <span class="value">{{ user.role }}</span>
          </div>
          <div class="user-info-row">
            <span class="label">登录状态：</span>
            <span :class="['status', user.isLoggedIn ? 'online' : 'offline']">
              {{ user.isLoggedIn ? '在线' : '离线' }}
            </span>
          </div>
          <div class="user-info-row">
            <span class="label">欢迎语：</span>
            <span class="value highlight">{{ user.greeting }}</span>
          </div>
        </div>
        <div class="user-actions">
          <button @click="user.toggleLogin" class="action-btn">
            {{ user.isLoggedIn ? '退出登录' : '登录' }}
          </button>
          <button @click="user.changeName('张三')" class="action-btn">改为张三</button>
          <button @click="user.changeName('李四')" class="action-btn">改为李四</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>6. Pinia vs Vuex</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>Pinia（推荐）</th>
            <th>Vuex（旧版）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>mutation</td>
            <td>不需要 ✅</td>
            <td>必须通过 mutation ❌</td>
          </tr>
          <tr>
            <td>TypeScript</td>
            <td>原生支持 ✅</td>
            <td>需要额外配置 ❌</td>
          </tr>
          <tr>
            <td>模块化</td>
            <td>天然模块化 ✅</td>
            <td>需要 modules 配置 ❌</td>
          </tr>
          <tr>
            <td>代码量</td>
            <td>少 ✅</td>
            <td>多 ❌</td>
          </tr>
          <tr>
            <td>DevTools</td>
            <td>支持 ✅</td>
            <td>支持 ✅</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="navigation-bar">
      <router-link to="/03_route_guards">← 03 路由守卫</router-link>
      <router-link to="/05_pinia_actions">05 Pinia进阶 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const useCounterStore = () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  const increment = () => count.value++
  const decrement = () => count.value--
  const $reset = () => { count.value = 0 }
  return { count, doubleCount, increment, decrement, $reset }
}

const useUserStore = () => {
  const name = ref('张三')
  const email = ref('zhangsan@example.com')
  const role = ref('管理员')
  const isLoggedIn = ref(false)

  const greeting = computed(() => {
    return isLoggedIn.value ? `欢迎回来，${name.value}！` : '请先登录'
  })

  function toggleLogin() {
    isLoggedIn.value = !isLoggedIn.value
  }

  function changeName(newName) {
    name.value = newName
    email.value = `${newName.toLowerCase()}@example.com`
  }

  return { name, email, role, isLoggedIn, greeting, toggleLogin, changeName }
}

const counter = useCounterStore()
const user = useUserStore()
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

.flow-diagram {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 15px;
}

.flow-item {
  padding: 15px 25px;
  border-radius: 8px;
  font-weight: bold;
}

.flow-item.component {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.flow-item.store {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.flow-arrow {
  font-size: 20px;
  color: #666;
}

.flow-note {
  text-align: center;
  color: #666;
  font-size: 13px;
  margin-top: 10px;
}

.code-block {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  margin: 15px 0;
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

.demo-box {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-top: 15px;
}

.demo-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 15px;
}

.counter-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.counter-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #42b983;
  color: white;
  border: none;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.counter-btn:hover {
  background: #3aa876;
  transform: scale(1.1);
}

.counter-value {
  text-align: center;
}

.count {
  font-size: 48px;
  font-weight: bold;
  color: #2c3e50;
  display: block;
}

.double {
  color: #666;
  font-size: 16px;
}

.reset-btn {
  display: block;
  margin: 15px auto 0;
  padding: 8px 20px;
  background: #666;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.hint {
  color: #666;
  font-size: 13px;
  margin-top: 10px;
  text-align: center;
}

.concept-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin-top: 15px;
}

.concept-card {
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.concept-card.state {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.concept-card.getters {
  background: #fff3e0;
  border: 2px solid #ff9800;
}

.concept-card.actions {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.concept-title {
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 8px;
}

.concept-desc {
  color: #666;
  margin-bottom: 5px;
}

.concept-java {
  font-size: 12px;
  color: #999;
  font-family: monospace;
}

.user-panel {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
}

.user-info-row {
  display: flex;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e0e0e0;
}

.user-info-row:last-child {
  border-bottom: none;
}

.label {
  color: #666;
  min-width: 80px;
}

.value {
  font-weight: bold;
}

.value.highlight {
  color: #42b983;
}

.status.online {
  color: #4caf50;
  font-weight: bold;
}

.status.offline {
  color: #999;
}

.user-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.action-btn:hover {
  background: #3aa876;
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.compare-table th,
.compare-table td {
  padding: 10px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.compare-table th {
  background: #2c3e50;
  color: white;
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
