<template>
  <div class="demo-container">
    <h2>👁️ 组合式 API - 04 监听器 (watch)</h2>

    <div class="demo-section">
      <h3>1. 什么是 watch？</h3>
      <p>
        <code>watch()</code> 用于监听响应式数据的变化，当数据变化时执行回调函数。
        类似于 Java 的 PropertyChangeListener 或 Spring 的 @PostConstruct 生命周期。
      </p>
    </div>

    <div class="demo-section">
      <h3>2. watch 基本用法</h3>
      <p>监听简单类型数据</p>

      <div class="demo-item vertical">
        <span class="label">输入内容：</span>
        <input v-model="searchText" placeholder="输入内容，观察控制台" class="demo-input" />
        <span class="hint">打开浏览器控制台，查看 watch 日志</span>
      </div>

      <div class="demo-item">
        <span class="label">搜索历史：</span>
        <span class="result">{{ searchHistory.join(' → ') }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. watch 监听对象</h3>
      <p>监听 reactive 对象时，默认深度监听</p>

      <div class="demo-item vertical">
        <span class="label">用户信息：</span>
        <div class="user-inputs">
          <input v-model="user.name" placeholder="姓名" class="demo-input" />
          <input type="number" v-model="user.age" placeholder="年龄" class="demo-input" />
          <select v-model="user.city" class="demo-select">
            <option>北京</option>
            <option>上海</option>
            <option>深圳</option>
          </select>
        </div>
        <span class="hint">修改任意属性都会触发 watch</span>
      </div>

      <div class="demo-item">
        <span class="label">变化记录：</span>
        <span class="result">{{ userChangeLog.join(' | ') }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. watch vs watchEffect</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>watch</th>
            <th>watchEffect</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>手动指定</td>
            <td>✅ 需要指定监听目标</td>
            <td>❌ 自动收集依赖</td>
          </tr>
          <tr>
            <td>首次调用</td>
            <td>默认不执行（除非 immediate: true）</td>
            <td>立即执行（默认立即收集依赖）</td>
          </tr>
          <tr>
            <td>获取旧值</td>
            <td>✅ 可以获取</td>
            <td>❌ 只能获取新值</td>
          </tr>
          <tr>
            <td>适用场景</td>
            <td>需要旧值、精确控制监听目标</td>
            <td>简单的响应式数据监听</td>
          </tr>
        </tbody>
      </table>

      <div class="demo-item vertical">
        <span class="label">watchEffect 示例：</span>
        <p class="effect-desc">自动监听函数内使用的所有响应式数据</p>
        <div class="effect-display">
          <span>user.name: {{ user2.name }}</span>
          <span>user2 age: {{ user2.age }}</span>
        </div>
        <span class="hint">修改 name 或 age 都会触发 watchEffect</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 深度监听</h3>
      <p>使用 <code>deep: true</code> 监听对象内部属性变化</p>

      <div class="demo-item vertical">
        <span class="label">嵌套对象：</span>
        <div class="nested-inputs">
          <label>
            省份：
            <input v-model="address.province" class="demo-input small" />
          </label>
          <label>
            城市：
            <input v-model="address.city" class="demo-input small" />
          </label>
          <label>
            街道：
            <input v-model="address.street" class="demo-input small" />
          </label>
        </div>
        <span class="hint">deep: true 时，修改任意属性都会触发监听</span>
      </div>

      <div class="demo-item">
        <span class="label">地址变化：</span>
        <span class="result">{{ addressLog }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>6. 监听多个数据源</h3>
      <p>传入数组同时监听多个数据</p>

      <div class="demo-item vertical">
        <span class="label">计算器：</span>
        <div class="calculator">
          <input type="number" v-model="num1" class="demo-input" />
          <span>+</span>
          <input type="number" v-model="num2" class="demo-input" />
          <span>=</span>
          <span class="result">{{ num1 + num2 }}</span>
        </div>
        <span class="hint">num1 或 num2 变化时都会触发监听</span>
      </div>

      <div class="demo-item">
        <span class="label">计算历史：</span>
        <span class="result">{{ calcHistory.join(' | ') }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>7. 停止监听</h3>
      <p>使用 <code>watch()</code> 返回的函数停止监听</p>

      <div class="demo-item vertical">
        <span class="label">自动停止：</span>
        <p class="desc">组件卸载时，watch 会自动停止</p>
        <div class="result-box">
          <div>监听状态：{{ isWatching ? '🔴 监听中' : '⚫ 已停止' }}</div>
          <div>变化次数：{{ changeCount }}</div>
        </div>
        <button @click="toggleWatching" class="demo-btn">
          {{ isWatching ? '停止监听' : '重新开始' }}
        </button>
      </div>
    </div>

    <div class="demo-section">
      <h3>8. 实际应用：防抖搜索</h3>

      <div class="demo-item vertical">
        <span class="label">防抖搜索：</span>
        <input
          v-model="debouncedQuery"
          placeholder="输入搜索内容（300ms 防抖）"
          class="demo-input"
        />
        <span class="hint">等待 300ms 无新输入后才触发搜索</span>
        <div class="result-box">
          <div>搜索关键词：{{ searchQuery }}</div>
          <div>搜索状态：{{ isSearching ? '搜索中...' : '等待输入' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  监听器 (watch) 详解
  ===========================================

  watch 用于监听响应式数据的变化，并在变化时执行回调。

  Java 类比：
  - watch 类似于 PropertyChangeListener
  - watchEffect 类似于 Spring 的 @PostConstruct（自动执行）

  watch vs computed：
  - computed：用于派生数据（return 新值）
  - watch：用于执行副作用（发送请求、存储数据）
*/

// ===========================================
// 1. 导入 watch 和 watchEffect
// ===========================================
import { ref, reactive, watch, watchEffect, onUnmounted } from 'vue'

// ===========================================
// 2. watch 基本用法
// ===========================================

const searchText = ref('')
const searchHistory = ref([])

// 监听 searchText 变化
watch(searchText, (newValue, oldValue) => {
  console.log(`[watch] searchText 变化: "${oldValue}" → "${newValue}"`)
  if (newValue) {
    searchHistory.value.push(newValue)
    // 只保留最近 10 条记录
    if (searchHistory.value.length > 10) {
      searchHistory.value.shift()
    }
  }
})

// ===========================================
// 3. watch 监听对象
// ===========================================

const user = reactive({
  name: '张三',
  age: 30,
  city: '北京'
})

const userChangeLog = ref([])

// 分别监听每个属性，记录具体哪个属性变了
watch(() => user.name, (newVal, oldVal) => {
  userChangeLog.value.push(`name: "${oldVal}" → "${newVal}"`)
  if (userChangeLog.value.length > 8) userChangeLog.value.shift()
})

watch(() => user.age, (newVal, oldVal) => {
  userChangeLog.value.push(`age: ${oldVal} → ${newVal}`)
  if (userChangeLog.value.length > 8) userChangeLog.value.shift()
})

watch(() => user.city, (newVal, oldVal) => {
  userChangeLog.value.push(`city: "${oldVal}" → "${newVal}"`)
  if (userChangeLog.value.length > 8) userChangeLog.value.shift()
})

// ===========================================
// 4. watchEffect 自动收集依赖
// ===========================================

const user2 = reactive({
  name: '李四',
  age: 25
})

const effectLog = ref([])

// watchEffect 会自动收集函数内使用的所有响应式数据
watchEffect(() => {
  console.log('[watchEffect] user2.name:', user2.name)
  console.log('[watchEffect] user2.age:', user2.age)
  effectLog.value.push(`${user2.name} (${user2.age}岁)`)
  if (effectLog.value.length > 5) {
    effectLog.value.shift()
  }
})

// ===========================================
// 5. 深度监听
// ===========================================

const address = reactive({
  province: '北京',
  city: '北京市',
  street: '朝阳区'
})

const addressLog = ref([])

watch(address, (newAddr) => {
  console.log('[watch] address 深度变化:', newAddr)
  addressLog.value.push(JSON.stringify(newAddr))
  if (addressLog.value.length > 3) {
    addressLog.value.shift()
  }
}, { deep: true })

// ===========================================
// 6. 监听多个数据源
// ===========================================

const num1 = ref(0)
const num2 = ref(0)
const calcHistory = ref([])

watch([num1, num2], ([newNum1, newNum2]) => {
  console.log('[watch] 计算器:', newNum1, '+', newNum2, '=', newNum1 + newNum2)
  calcHistory.value.push(`${newNum1}+${newNum2}=${newNum1 + newNum2}`)
  if (calcHistory.value.length > 5) {
    calcHistory.value.shift()
  }
})

// ===========================================
// 7. 停止监听
// ===========================================

const isWatching = ref(true)
const changeCount = ref(0)

// 定义一个独立的监听器
const counter = ref(0)

const stopWatch = watch(counter, () => {
  changeCount.value++
  console.log('[watch] counter 变化:', counter.value)
})

// 切换监听状态
const toggleWatching = () => {
  if (isWatching.value) {
    stopWatch() // 停止监听
    isWatching.value = false
  } else {
    // 重新创建监听
    changeCount.value = 0
    isWatching.value = true
  }
}

// 组件卸载时自动停止
onUnmounted(() => {
  console.log('[watch] 组件卸载，监听器自动停止')
})

// ===========================================
// 8. 防抖搜索
// ===========================================

const debouncedQuery = ref('')
const searchQuery = ref('')
const isSearching = ref(false)

let searchTimeout = null

watch(debouncedQuery, (newValue) => {
  // 清除之前的定时器
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }

  // 设置新的定时器（300ms 防抖）
  searchTimeout = setTimeout(() => {
    searchQuery.value = newValue
    isSearching.value = true
    console.log('[防抖搜索] 执行搜索:', newValue)

    // 模拟搜索完成
    setTimeout(() => {
      isSearching.value = false
    }, 500)
  }, 3000)
})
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
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 0.75rem;
  flex-wrap: wrap;
}

.demo-item.vertical {
  flex-direction: column;
  align-items: flex-start;
}

.label {
  color: #666;
  font-weight: bold;
  min-width: 100px;
}

.result {
  color: #42b883;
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

.demo-input {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
}

.demo-input.small {
  padding: 0.4rem 0.8rem;
  width: 120px;
}

.demo-input:focus {
  border-color: #42b883;
}

.demo-select {
  padding: 0.4rem 0.8rem;
  border: 1px solid #ddd;
  border-radius: 6px;
}

button {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 0.5rem;
}

.demo-btn {
  padding: 0.6rem 1.2rem;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.user-inputs,
.nested-inputs {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.nested-inputs label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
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

.effect-display {
  display: flex;
  gap: 2rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  margin-top: 0.5rem;
  font-weight: bold;
}

.effect-desc {
  margin-top: 0.5rem;
  color: #666;
}

.calculator {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
}

.calculator input {
  width: 80px;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}
</style>