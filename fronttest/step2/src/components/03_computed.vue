<template>
  <div class="demo-container">
    <h2>🧮 组合式 API - 03 计算属性 (computed)</h2>

    <div class="demo-section">
      <h3>1. 什么是计算属性？</h3>
      <p>
        <code>computed()</code> 用于定义"派生"数据，即根据已有数据计算得出的新数据。
        类似于 Java 中的 getter 方法，或数据库中的视图。
      </p>

      <div class="concept-box">
        <div class="concept-item">
          <div class="concept-title">数据 (Source)</div>
          <div class="concept-value">{{ firstName }} + {{ lastName }}</div>
        </div>
        <div class="concept-arrow">→</div>
        <div class="concept-item">
          <div class="concept-title">计算属性 (Computed)</div>
          <div class="concept-value">{{ fullName }}</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 基本用法</h3>

      <div class="demo-item vertical">
        <span class="label">姓名组合：</span>
        <div class="input-group">
          <input v-model="firstName" placeholder="名" class="demo-input" />
          <input v-model="lastName" placeholder="姓" class="demo-input" />
        </div>
        <div class="result-box">
          <span class="result-label">完整姓名：</span>
          <span class="result-value">{{ fullName }}</span>
        </div>
      </div>

      <div class="demo-item vertical">
        <span class="label">商品价格：</span>
        <div class="price-row">
          <label>原价：<input type="number" v-model="price" class="demo-input small" /></label>
          <label>数量：<input type="number" v-model="quantity" class="demo-input small" /></label>
          <label>折扣：<input type="number" v-model="discount" class="demo-input small" />%</label>
        </div>
        <div class="result-box">
          <div>总价（原价）：<span>¥{{ originalTotal }}</span></div>
          <div>折后价：<span class="highlight">¥{{ discountedTotal }}</span></div>
          <div>节省：<span class="save">¥{{ saved }}</span></div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 计算属性 vs 方法</h3>
      <p>计算属性和方法都能实现相同效果，但有重要区别：</p>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>计算属性</th>
            <th>方法</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>调用方式</td>
            <td>像属性一样使用 <code>{{ '{{' }} fullName }}</code></td>
            <td>像函数一样调用 <code>{{ '{{' }} getFullName() }}</code></td>
          </tr>
          <tr>
            <td>缓存</td>
            <td>✅ 有缓存，依赖不变不重新计算</td>
            <td>❌ 每次调用都重新执行</td>
          </tr>
          <tr>
            <td>性能</td>
            <td>依赖未变时，更高效</td>
            <td>每次都执行，较慢</td>
          </tr>
          <tr>
            <td>使用场景</td>
            <td>派生数据（格式化、组合、统计）</td>
            <td>执行动作（点击事件、异步操作）</td>
          </tr>
        </tbody>
      </table>

      <div class="demo-item vertical">
        <span class="label">演示缓存效果：</span>
        <div class="result-box">
          <div>计算属性结果：{{ cachedFullName }}</div>
          <div>方法调用结果：{{ getFullNameMethod() }}</div>
          <div>无关数据（用于触发渲染）：{{ unrelatedData }}</div>
        </div>
        <p class="cache-demo">
          计算属性执行次数：{{ countDisplay.computed }} 次 | 方法执行次数：{{ countDisplay.method }} 次
        </p>
        <p class="cache-tip">点击"触发重新渲染"后，方法每次都执行，但计算属性有缓存不会重新执行！</p>
        <button @click="triggerReRender" class="demo-btn">触发重新渲染（修改无关数据）</button>
        <button @click="changeDep" class="demo-btn">修改依赖数据（计算属性会重新执行）</button>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 读写计算属性</h3>
      <p>计算属性默认是只读的，但可以定义 getter 和 setter</p>

      <div class="demo-item vertical">
        <span class="label">双向计算属性：</span>
        <div class="result-box">
          <div>
            <strong>fullName：</strong>{{ fullNameWithSetter }}
          </div>
          <div>
            <strong>firstName：</strong>{{ firstNameForSetter }}
          </div>
          <div>
            <strong>lastName：</strong>{{ lastNameForSetter }}
          </div>
        </div>
        <input v-model="fullNameWithSetter" placeholder="尝试输入完整姓名" class="demo-input full-width" />
        <span class="hint">修改 fullName 会自动拆分到 firstName 和 lastName</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 实际应用场景</h3>

      <div class="demo-item vertical">
        <span class="label">购物车：</span>
        <div class="cart">
          <div v-for="(item, index) in cart" :key="index" class="cart-item">
            <span>{{ item.name }} x {{ item.quantity }}</span>
            <span>¥{{ item.price * item.quantity }}</span>
          </div>
        </div>
        <div class="cart-summary">
          <div>商品总数：{{ totalQuantity }} 件</div>
          <div>商品种类：{{ totalTypes }} 种</div>
          <div class="cart-total">总价：¥{{ totalPrice }}</div>
        </div>
      </div>

      <div class="demo-item vertical">
        <span class="label">待办事项：</span>
        <div class="todo-stats">
          <div>总任务：{{ todos.length }}</div>
          <div>已完成：{{ completedCount }}</div>
          <div>未完成：{{ incompleteCount }}</div>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
          </div>
          <div>完成率：{{ progressPercent }}%</div>
        </div>
        <button @click="addRandomTodo" class="demo-btn">添加随机任务</button>
        <button @click="toggleRandomTodo" class="demo-btn">切换随机任务状态</button>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  计算属性 (computed) 详解
  ===========================================

  计算属性是基于"响应式数据"计算得出的新数据。
  当依赖的响应式数据变化时，计算属性会自动重新计算。

  Java 类比：
  - 计算属性 ≈ getter 方法
  - fullName = firstName + lastName 类似于：
    public String getFullName() {
        return this.firstName + this.lastName;
    }
*/

// ===========================================
// 1. 导入 computed
// ===========================================
import { ref, computed } from 'vue'

// ===========================================
// 2. 基本计算属性
// ===========================================

const firstName = ref('张')
const lastName = ref('三')

// computed 接收一个函数，返回计算后的值
// Vue 会自动追踪函数中使用的响应式数据
const fullName = computed(() => {
  console.log('计算属性执行了！')
  return firstName.value + lastName.value
})

// ===========================================
// 3. 带逻辑的计算属性
// ===========================================

const price = ref(100)
const quantity = ref(2)
const discount = ref(20)

const originalTotal = computed(() => {
  return price.value * quantity.value
})

const discountedTotal = computed(() => {
  return originalTotal.value * (1 - discount.value / 100)
})

const saved = computed(() => {
  return originalTotal.value - discountedTotal.value
})

// ===========================================
// 4. 演示缓存效果
// ===========================================
// 核心区别：
// - computed：依赖不变时，直接返回缓存值，不重新执行函数
// - method：每次渲染都会重新执行
//
// 注意：计数器必须用普通变量（let），不能用 ref
// 因为 ref 变化会触发重新渲染 → 方法再次执行 → 计数再变 → 无限循环！

let _computedRunCount = 0
let _methodRunCount = 0

// 用 ref 存储快照，只在按钮点击时更新，避免循环
const countDisplay = ref({ computed: 0, method: 0 })

// 用于触发重新渲染的无关数据（和 fullName 无关）
const unrelatedData = ref(0)

// 计算属性：只有 firstName/lastName 变了才会重新执行
const cachedFullName = computed(() => {
  _computedRunCount++
  return firstName.value + lastName.value
})

// 方法：每次模板渲染都会执行
const getFullNameMethod = () => {
  _methodRunCount++
  return firstName.value + lastName.value
}

// 更新显示的快照
const updateDisplay = () => {
  countDisplay.value = { computed: _computedRunCount, method: _methodRunCount }
}

// 触发重新渲染（修改无关数据，computed 不会重新执行）
const triggerReRender = () => {
  unrelatedData.value++
  // 等 Vue 渲染完成后，再更新快照
  setTimeout(() => updateDisplay(), 0)
}

// 修改依赖数据（computed 会重新执行）
const changeDep = () => {
  firstName.value = firstName.value === '张' ? '王' : '张'
  setTimeout(() => updateDisplay(), 0)
}

// 初始化显示
updateDisplay()

// ===========================================
// 5. 可写的计算属性
// ===========================================

const firstNameForSetter = ref('李')
const lastNameForSetter = ref('四')

// 定义 getter 和 setter
const fullNameWithSetter = computed({
  // getter：获取值时调用
  get() {
    return firstNameForSetter.value + ' ' + lastNameForSetter.value
  },
  // setter：设置值时调用
  set(newValue) {
    const parts = newValue.split(' ')
    if (parts.length === 2) {
      firstNameForSetter.value = parts[0]
      lastNameForSetter.value = parts[1]
    }
  }
})

// ===========================================
// 6. 实际应用：购物车
// ===========================================

const cart = ref([
  { name: 'iPhone 15', price: 6999, quantity: 1 },
  { name: 'AirPods Pro', price: 1899, quantity: 2 },
  { name: 'iPad Air', price: 4399, quantity: 1 }
])

const totalQuantity = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.quantity, 0)
})

const totalTypes = computed(() => {
  return cart.value.length
})

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

// ===========================================
// 7. 实际应用：待办事项
// ===========================================

const todos = ref([
  { text: '学习 Vue 3', done: true },
  { text: '完成项目', done: false },
  { text: '写文档', done: false }
])

const completedCount = computed(() => {
  return todos.value.filter(t => t.done).length
})

const incompleteCount = computed(() => {
  return todos.value.filter(t => !t.done).length
})

const progressPercent = computed(() => {
  if (todos.value.length === 0) return 0
  return Math.round((completedCount.value / todos.value.length) * 100)
})

const addRandomTodo = () => {
  const texts = ['吃饭', '睡觉', '运动', '读书', '看电影']
  const randomText = texts[Math.floor(Math.random() * texts.length)]
  todos.value.push({ text: randomText, done: false })
}

const toggleRandomTodo = () => {
  if (todos.value.length > 0) {
    const index = Math.floor(Math.random() * todos.value.length)
    todos.value[index].done = !todos.value[index].done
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
  min-width: 100px;
}

.result-box {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 0.75rem;
  width: 100%;
}

.result-label {
  color: #666;
  margin-right: 0.5rem;
}

.result-value {
  color: #42b883;
  font-weight: bold;
  font-size: 1.2rem;
}

.highlight {
  color: #e83e8c;
  font-weight: bold;
  font-size: 1.2rem;
}

.save {
  color: #28a745;
  font-weight: bold;
}

.input-group {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.price-row {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.price-row label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.demo-input {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
}

.demo-input.small {
  padding: 0.4rem 0.8rem;
  width: 100px;
}

.demo-input.full-width {
  width: 100%;
  margin-top: 0.5rem;
}

.demo-input:focus {
  border-color: #42b883;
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

.cache-demo {
  font-family: monospace;
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 0.75rem;
  border-radius: 6px;
  margin-top: 0.5rem;
}

.cache-tip {
  color: #666;
  font-size: 0.85rem;
  margin-top: 0.5rem;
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

.concept-box {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 12px;
  margin-top: 1rem;
}

.concept-item {
  text-align: center;
}

.concept-title {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.concept-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #35495e;
}

.concept-arrow {
  font-size: 2rem;
  color: #42b883;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.cart {
  width: 100%;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
}

.cart-summary {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #42b883;
}

.cart-total {
  font-size: 1.2rem;
  font-weight: bold;
  color: #42b883;
  margin-top: 0.5rem;
}

.todo-stats {
  width: 100%;
  line-height: 1.8;
}

.progress-bar {
  height: 20px;
  background: #e9ecef;
  border-radius: 10px;
  overflow: hidden;
  margin: 0.5rem 0;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}
</style>