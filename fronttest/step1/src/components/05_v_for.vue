<template>
  <div class="demo-container">
    <h2>📋 模板语法 - 05 列表渲染 (v-for)</h2>

    <!--
      ==========================================
      什么是 v-for？
      ==========================================
      v-for 是 Vue 的列表渲染指令，用于循环渲染数组/对象中的元素

      语法：
      - v-for="item in items"           遍历数组
      - v-for="(item, index) in items"   遍历数组（带索引）
      - v-for="value in object"          遍历对象
      - v-for="(value, key) in object"   遍历对象（带键名）
      - v-for="(value, key, index) in object"  遍历对象（带键名和索引）

      Java 类比：
      类似于 Java 的增强 for 循环：
      for (Item item : items) { }

      类似于 JSTL 的 <c:forEach> 标签
    -->
    <div class="demo-section">
      <h3>1. v-for 基本语法</h3>
      <p><code>v-for="元素 in 数组"</code> 或 <code>v-for="(元素, 索引) in 数组"</code></p>

      <div class="demo-item vertical">
        <span class="label">水果列表：</span>
        <ul class="fruit-list">
          <!--
            key 属性：
            - 必需属性，用于 Vue 的虚拟 DOM 复用算法
            - 推荐使用唯一 id 而不是数组索引
            - 类似 React 的 key prop 或 Java 的 hashCode
          -->
          <li v-for="(fruit, index) in fruits" :key="index">
            {{ index + 1 }}. {{ fruit }}
          </li>
        </ul>
      </div>
    </div>

    <!--
      ==========================================
      2. 遍历对象
      ==========================================
      v-for 也可以遍历对象，依次输出每个属性值

      Java 类比：
      for (Map.Entry<String, Object> entry : object.entrySet()) {
          String key = entry.getKey();
          Object value = entry.getValue();
      }
    -->
    <div class="demo-section">
      <h3>2. 遍历对象</h3>
      <p>v-for 遍历对象时，按 Object.keys() 的顺序遍历</p>

      <div class="demo-item vertical">
        <span class="label">用户信息：</span>
        <ul class="info-list">
          <!-- 遍历对象的三种方式 -->
          <li v-for="(value, key) in user" :key="key">
            <strong>{{ key }}：</strong>{{ value }}
          </li>
        </ul>
      </div>

      <div class="demo-item vertical">
        <span class="label">带索引遍历：</span>
        <ul class="info-list">
          <li v-for="(value, key, index) in user" :key="key">
            {{ index + 1 }}. {{ key }} = {{ value }}
          </li>
        </ul>
      </div>
    </div>

    <!--
      ==========================================
      3. 遍历数字范围
      ==========================================
      v-for 还可以遍历数字范围，从 1 到 n

      Java 类比：
      for (int i = 1; i <= n; i++) { }
    -->
    <div class="demo-section">
      <h3>3. 遍历数字范围</h3>
      <p>v-for="n in 10" 会生成 1 到 10 的数字序列</p>

      <div class="demo-item vertical">
        <span class="label">星级评分（1-5星）：</span>
        <div class="stars">
          <span
            v-for="star in 10"
            :key="star"
            :class="['star', star <= currentRating ? 'active' : '']"
            @click="setRating(star)"
          >
            ⭐
          </span>
        </div>
        <span class="hint">当前评分：{{ currentRating }} 星，点击切换</span>
      </div>
    </div>

    <!--
      ==========================================
      4. 对象数组遍历
      ==========================================
      实际开发中最常见的场景：遍历对象数组
      类似于 Java 的 List<Map<String, Object>> 或 List<Entity>
    -->
    <div class="demo-section">
      <h3>4. 遍历对象数组（表格形式）</h3>
      <p>常见的数据展示场景：商品列表、用户列表等</p>

      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>商品名称</th>
            <th>价格</th>
            <th>库存</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td>{{ product.id }}</td>
            <td>{{ product.name }}</td>
            <td>¥{{ product.price.toFixed(2) }}</td>
            <td>
              <span :class="['stock-badge', product.stock > 10 ? 'enough' : product.stock > 0 ? 'low' : 'out']">
                {{ product.stock > 0 ? product.stock : '缺货' }}
              </span>
            </td>
            <td>
              <button
                @click="buyProduct(product)"
                :disabled="product.stock === 0"
                class="action-btn"
              >
                购买
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!--
      ==========================================
      5. v-for 与 v-if 结合使用
      ==========================================
      注意：v-for 的优先级高于 v-if

      最佳实践：
      - 如果要过滤列表，建议使用计算属性处理后再遍历
      - 避免在模板中同时使用 v-for 和 v-if

      Java 类比：
      List<T> filtered = list.stream()
          .filter(t -> t.isValid())
          .collect(Collectors.toList());
    -->
    <div class="demo-section">
      <h3>5. 列表过滤（计算属性）</h3>
      <p>先过滤再遍历，性能更好（推荐做法）</p>

      <div class="demo-item">
        <span class="label">搜索商品：</span>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="输入商品名称搜索"
          class="demo-input"
        />
      </div>

      <div class="demo-item">
        <span class="label">只看有货：</span>
        <input type="checkbox" v-model="showOnlyInStock" />
      </div>

      <ul class="filtered-list">
        <li v-for="item in filteredItems" :key="item.id">
          <span class="item-name">{{ item.name }}</span>
          <span :class="['item-stock', item.stock > 0 ? 'in-stock' : 'out-stock']">
            {{ item.stock > 0 ? `库存: ${item.stock}` : '缺货' }}
          </span>
        </li>
      </ul>

      <p class="result-hint">找到 {{ filteredItems.length }} 个商品</p>
    </div>

    <!--
      ==========================================
      6. v-for 的 key 属性重要性
      ==========================================
      key 的作用：
      1. 帮助 Vue 识别哪些元素发生了变化
      2. 提高渲染性能
      3. 确保组件状态正确

      最佳实践：
      - 优先使用唯一 ID 作为 key
      - 避免使用数组索引作为 key（会导致渲染问题）
      - key 应该是稳定且唯一的
    -->
    <div class="demo-section">
      <h3>6. key 的重要性</h3>

      <div class="key-demo">
        <div class="key-comparison">
          <div class="key-item">
            <h4>❌ 不推荐：使用索引作为 key</h4>
            <p>当列表中间插入/删除元素时，索引会变化，导致错误的 DOM 更新</p>
            <div class="demo-box">
              <div v-for="(item, index) in demoList" :key="index" class="demo-item">
                {{ index }}: {{ item }}
              </div>
            </div>
          </div>

          <div class="key-item">
            <h4>✅ 推荐：使用唯一 ID 作为 key</h4>
            <p>每个元素有稳定的唯一标识，Vue 能准确追踪每个元素</p>
            <div class="demo-box">
              <div v-for="item in demoListWithId" :key="item.id" class="demo-item">
                {{ item.id }}: {{ item.name }}
              </div>
            </div>
          </div>
        </div>

        <button @click="addItem" class="demo-btn">在列表中间插入元素</button>
        <p class="hint">观察 DOM 变化，使用唯一 ID 时 Vue 能精确更新</p>
      </div>
    </div>

    <!--
      ==========================================
      7. 数组更新检测
      ==========================================
      Vue 3 中，响应式数组可以使用以下方法触发更新：
      - push() - 添加到末尾
      - pop() - 移除末尾
      - shift() - 移除开头
      - unshift() - 添加到开头
      - splice() - 插入/删除
      - sort() - 排序
      - reverse() - 反转

      注意：以下方式不会触发更新（需要创建新数组）：
      - 直接通过索引赋值：arr[0] = newValue
      - 直接修改数组长度：arr.length = 0

      正确做法：使用 splice() 或创建新数组
    -->
    <div class="demo-section">
      <h3>7. 数组操作方法</h3>
      <p>Vue 能检测到以下数组操作并自动更新视图</p>

      <div class="demo-item vertical">
        <span class="label">原始数组：</span>
        <div class="array-display">{{ numbers.join(' → ') }}</div>
      </div>

      <div class="button-group">
        <button @click="numbers.push(numbers.length + 1)" class="action-btn">push()</button>
        <button @click="numbers.pop()" class="action-btn">pop()</button>
        <button @click="numbers.shift()" class="action-btn">shift()</button>
        <button @click="numbers.unshift(0)" class="action-btn">unshift()</button>
        <button @click="numbers.reverse()" class="action-btn">reverse()</button>
        <button @click="sortNumbers" class="action-btn">sort()</button>
        <button @click="resetNumbers" class="action-btn">重置</button>
      </div>
    </div>

    <!--
      ==========================================
      8. 嵌套 v-for
      ==========================================
      可以嵌套使用 v-for，处理多维数组或树形结构

      Java 类比：
      for (List<T> outer : nestedList) {
          for (T inner : outer) {
              // 处理 inner
          }
      }
    -->
    <div class="demo-section">
      <h3>8. 嵌套 v-for（多维数组）</h3>
      <p>遍历二维数组，展示矩阵或表格数据</p>

      <div class="matrix-container">
        <div v-for="(row, rowIndex) in matrix" :key="rowIndex" class="matrix-row">
          <span
            v-for="(cell, colIndex) in row"
            :key="colIndex"
            class="matrix-cell"
          >
            {{ cell }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// ==========================================
// 基本数组
// ==========================================
const fruits = ref(['苹果', '香蕉', '橙子', '葡萄'])

// ==========================================
// 对象
// ==========================================
const user = ref({
  name: '张三',
  age: 30,
  email: 'zhangsan@example.com',
  city: '北京'
})

// ==========================================
// 星级评分
// ==========================================
const currentRating = ref(3)

const setRating = (star) => {
  currentRating.value = star
}

// ==========================================
// 商品列表
// ==========================================
const products = ref([
  { id: 1, name: 'iPhone 15', price: 6999, stock: 50 },
  { id: 2, name: 'MacBook Pro', price: 12999, stock: 5 },
  { id: 3, name: 'AirPods Pro', price: 1899, stock: 0 },
  { id: 4, name: 'iPad Air', price: 4399, stock: 20 }
])

// 购买商品
const buyProduct = (product) => {
  if (product.stock > 0) {
    product.stock--
    alert(`购买成功！剩余库存：${product.stock}`)
  }
}

// ==========================================
// 列表过滤
// ==========================================
const searchQuery = ref('')
const showOnlyInStock = ref(false)

const allItems = ref([
  { id: 1, name: 'Vue 入门', stock: 10 },
  { id: 2, name: 'React 进阶', stock: 0 },
  { id: 3, name: 'TypeScript 实战', stock: 5 },
  { id: 4, name: 'Node.js 权威指南', stock: 3 },
  { id: 5, name: 'Python 数据分析', stock: 0 }
])

// 计算属性：根据条件过滤列表
const filteredItems = computed(() => {
  return allItems.value.filter(item => {
    // 搜索过滤
    const matchSearch = item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    // 库存过滤
    const matchStock = showOnlyInStock.value ? item.stock > 0 : true
    return matchSearch && matchStock
  })
})

// ==========================================
// key 的重要性演示
// ==========================================

// 使用索引作为 key（不推荐）
const demoList = ref(['第一项', '第二项', '第三项'])

// 使用唯一 ID 作为 key（推荐）
const demoListWithId = ref([
  { id: 1, name: '第一项' },
  { id: 2, name: '第二项' },
  { id: 3, name: '第三项' }
])

// 在列表中间插入元素
const addItem = () => {
  // 使用索引（错误方式）
  demoList.value.splice(1, 0, '插入项')

  // 使用唯一 ID（正确方式）
  demoListWithId.value.splice(1, 0, { id: Date.now(), name: '插入项' })
}

// ==========================================
// 数组操作
// ==========================================
const numbers = ref([3, 1, 4, 1, 5, 9, 2, 6])

const sortNumbers = () => {
  numbers.value.sort((a, b) => a - b)
}

const resetNumbers = () => {
  numbers.value = [3, 1, 4, 1, 5, 9, 2, 6]
}

// ==========================================
// 多维数组（矩阵）
// ==========================================
const matrix = ref([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
])
</script>

<style scoped>
.demo-container {
  max-width: 800px;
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
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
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
  margin-bottom: 0.5rem;
}

.demo-item.vertical {
  flex-direction: column;
  align-items: flex-start;
}

.label {
  color: #666;
  font-size: 0.9rem;
  min-width: 100px;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Consolas', monospace;
  font-size: 0.9em;
  color: #e83e8c;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

.result-hint {
  color: #42b883;
  font-weight: bold;
  margin-top: 0.5rem;
}

/* 列表样式 */
.fruit-list,
.info-list,
.filtered-list {
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
}

.fruit-list li,
.info-list li,
.filtered-list li {
  padding: 0.5rem 1rem;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.fruit-list li:last-child,
.info-list li:last-child,
.filtered-list li:last-child {
  border-bottom: none;
}

/* 星级评分 */
.stars {
  display: flex;
  gap: 0.5rem;
}

.star {
  font-size: 2rem;
  cursor: pointer;
  opacity: 0.3;
  transition: opacity 0.2s, transform 0.2s;
}

.star.active {
  opacity: 1;
}

.star:hover {
  transform: scale(1.2);
}

/* 表格样式 */
.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.data-table th,
.data-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.data-table th {
  background: #42b883;
  color: white;
}

.data-table tr:hover {
  background: #f8f9fa;
}

.stock-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.85rem;
}

.stock-badge.enough {
  background: #d4edda;
  color: #155724;
}

.stock-badge.low {
  background: #fff3cd;
  color: #856404;
}

.stock-badge.out {
  background: #f8d7da;
  color: #721c24;
}

/* 按钮样式 */
.demo-btn,
.action-btn {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: transform 0.2s;
}

.action-btn {
  background: #6c757d;
}

.action-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.demo-btn:hover,
.action-btn:hover:not(:disabled) {
  transform: translateY(-2px);
}

.demo-input {
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  width: 100%;
  max-width: 250px;
}

.demo-input:focus {
  border-color: #42b883;
}

/* 数组显示 */
.array-display {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  font-family: 'Consolas', monospace;
  width: 100%;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

/* key 演示 */
.key-demo {
  margin-top: 1rem;
}

.key-comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.key-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.key-item h4 {
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
}

.key-item p {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 0.75rem;
}

.demo-box {
  background: #e9ecef;
  padding: 0.5rem;
  border-radius: 4px;
}

.demo-item {
  padding: 0.5rem;
  background: white;
  margin-bottom: 0.25rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

/* 矩阵样式 */
.matrix-container {
  display: inline-block;
  background: #2d2d2d;
  padding: 1rem;
  border-radius: 8px;
}

.matrix-row {
  display: flex;
}

.matrix-cell {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #42b883;
  color: white;
  margin: 2px;
  border-radius: 4px;
  font-weight: bold;
}

/* 过滤列表 */
.item-name {
  font-weight: bold;
}

.item-stock {
  font-size: 0.85rem;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.item-stock.in-stock {
  background: #d4edda;
  color: #155724;
}

.item-stock.out-stock {
  background: #f8d7da;
  color: #721c24;
}
</style>