<template>
  <div class="demo-container">
    <h2>🔄 组合式 API - 02 ref 与 reactive</h2>

    <div class="demo-section">
      <h3>1. 响应式系统概述</h3>
      <p>
        Vue 3 的响应式系统可以自动追踪数据的变化，并自动更新视图。
        这与 Java Swing 的 PropertyChangeListener 或 Spring 的数据绑定类似。
      </p>
    </div>

    <div class="demo-section">
      <h3>2. ref() - 简单类型</h3>
      <p><code>ref()</code> 用于创建简单类型的响应式数据</p>

      <div class="demo-item">
        <span class="label">字符串：</span>
        <input v-model="name" class="demo-input" />
        <span class="result">{{ name }}</span>
      </div>

      <div class="demo-item">
        <span class="label">数字：</span>
        <button @click="decrement">-</button>
        <span class="result">{{ count }}</span>
        <button @click="increment">+</button>
      </div>

      <div class="demo-item">
        <span class="label">布尔值：</span>
        <button @click="toggle">
          {{ isActive ? '关闭' : '开启' }}
        </button>
        <span class="result" :class="{ active: isActive }">
          {{ isActive ? '● 激活' : '○ 未激活' }}
        </span>
      </div>

      <div class="code-tip">
        <strong>注意：</strong>在 script 中访问 ref 值需要使用 <code>.value</code>，<br />
        在 template 中会自动解包，不需要写 <code>.value</code>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. reactive() - 复杂类型</h3>
      <p><code>reactive()</code> 用于创建对象/数组的响应式数据，访问不需要 .value</p>

      <div class="demo-item vertical">
        <span class="label">用户信息：</span>
        <div class="user-card">
          <div class="user-field">
            <span class="field-label">姓名：</span>
            <input v-model="user.name" class="demo-input small" />
          </div>
          <div class="user-field">
            <span class="field-label">年龄：</span>
            <input type="number" v-model="user.age" class="demo-input small" />
          </div>
          <div class="user-field">
            <span class="field-label">城市：</span>
            <select v-model="user.city" class="demo-select small">
              <option>北京</option>
              <option>上海</option>
              <option>深圳</option>
            </select>
          </div>
        </div>
        <span class="hint">直接修改 user.属性 即可，无需 .value</span>
      </div>

      <div class="demo-item vertical">
        <span class="label">数组操作：</span>
        <div class="tags">
          <span v-for="(tag, index) in user.tags" :key="index" class="tag">
            {{ tag }}
            <button @click="removeTag(index)" class="tag-remove">×</button>
          </span>
          <button @click="addTag" class="add-tag-btn">+ 添加标签</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. ref vs reactive 对比</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>ref()</th>
            <th>reactive()</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>适用类型</td>
            <td>简单类型（String, Number, Boolean）</td>
            <td>复杂类型（Object, Array）</td>
          </tr>
          <tr>
            <td>访问方式</td>
            <td>需要 .value</td>
            <td>直接访问</td>
          </tr>
          <tr>
            <td>重新赋值</td>
            <td>支持（user.value = newObj）</td>
            <td>不支持（只能用解构）</td>
          </tr>
          <tr>
            <td>模板使用</td>
            <td>自动解包</td>
            <td>直接使用</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>5. reactive 局限性</h3>
      <p>reactive 有以下限制：</p>

      <div class="demo-item vertical">
        <span class="label">问题1 - 替换整个对象：</span>
        <div class="code-block">
          <code>// 错误 ❌ - 会丢失响应式</code><br />
          <code>user = reactive({ name: '新名字' })</code><br /><br />
          <code>// 正确 ✅ - 使用 Object.assign</code><br />
          <code>Object.assign(user, { name: '新名字' })</code>
        </div>
      </div>

      <div class="demo-item vertical">
        <span class="label">问题2 - 解构丢失响应式：</span>
        <div class="code-block">
          <code>// 错误 ❌ - 解构后失去响应式</code><br />
          <code>const { name, age } = user</code><br /><br />
          <code>// 正确 ✅ - 使用 toRef/toRefs</code><br />
          <code>import { toRefs } from 'vue'</code><br />
          <code>const { name, age } = toRefs(user)</code>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>6. toRef() 与 toRefs()</h3>
      <p>将 reactive 对象的属性转换为 ref，保持响应式关联</p>

      <div class="demo-item">
        <span class="label">原始 user.name：</span>
        <span class="result">{{ user.name }}</span>
      </div>

      <div class="demo-item">
        <span class="label">解构后 nameRef：</span>
        <input v-model="nameRef" class="demo-input" />
        <span class="result">{{ nameRef }}</span>
      </div>

      <div class="demo-item">
        <span class="label">修改同步：</span>
        <button @click="syncUpdate">修改解构的 ref</button>
        <span class="result">user.name 也变为：{{ user.name }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>7. isRef() 判断是否为 ref</h3>
      <p>使用 <code>isRef()</code> 可以判断一个值是否是 ref 对象</p>

      <div class="demo-item">
        <span class="label">isRef(count)：</span>
        <span class="result">{{ isRefCount }}</span>
      </div>

      <div class="demo-item">
        <span class="label">isRef(user)：</span>
        <span class="result">{{ isRefUser }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  ref vs reactive 深入理解
  ===========================================

  Vue 3 的响应式系统：
  - ref: 用于简单类型，创建响应式引用
  - reactive: 用于复杂类型（对象/数组）

  Java 类比：
  - ref 类似于 AtomicReference 或 volatile 变量
  - reactive 类似于 Observable 对象
*/

// ===========================================
// 1. 导入 Vue 响应式函数
// ===========================================
import { ref, reactive, toRef, toRefs, isRef } from 'vue'

// ===========================================
// 2. ref() - 用于简单类型
// ===========================================

// 字符串
const name = ref('张三')

// 数字
const count = ref(0)

// 布尔值
const isActive = ref(false)

// 方法
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const toggle = () => {
  isActive.value = !isActive.value
}

// ===========================================
// 3. reactive() - 用于复杂类型
// ===========================================

// 对象
const user = reactive({
  name: '张三',
  age: 30,
  city: '北京',
  tags: ['前端', 'Vue3', 'JavaScript']
})

// 方法
const addTag = () => {
  const newTag = `标签${user.tags.length + 1}`
  user.tags.push(newTag)
}

const removeTag = (index) => {
  user.tags.splice(index, 1)
}

// ===========================================
// 4. toRef() - 创建单个 ref
// ===========================================

// 将 user.name 转换为 ref
const nameRef = toRef(user, 'name')

// 修改 ref 会同步到原始对象
const syncUpdate = () => {
  nameRef.value = '同步修改的名字'
}

// ===========================================
// 5. isRef() - 判断是否为 ref
// ===========================================

const isRefCount = isRef(count) ? '✅ 是 ref' : '❌ 不是 ref'
const isRefUser = isRef(user) ? '✅ 是 ref' : '❌ 不是 ref'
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
  min-width: 120px;
}

.result {
  color: #42b883;
  font-weight: bold;
}

.result.active {
  color: #42b883;
  background: #e8f5e9;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

button {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.demo-input {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
}

.demo-input.small {
  padding: 0.4rem 0.8rem;
}

.demo-input:focus {
  border-color: #42b883;
}

.demo-select {
  padding: 0.4rem 0.8rem;
  border: 1px solid #ddd;
  border-radius: 6px;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}

.user-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  width: 100%;
  border: 1px solid #eee;
}

.user-field {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.field-label {
  min-width: 60px;
  color: #666;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.5rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tag-remove {
  background: none;
  border: none;
  color: #1976d2;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-tag-btn {
  background: #f8f9fa;
  color: #666;
  border: 1px dashed #ccc;
  font-size: 0.85rem;
  padding: 0.25rem 0.75rem;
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

.code-block {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: 6px;
  font-family: 'Consolas', monospace;
  font-size: 0.85rem;
  line-height: 1.6;
  width: 100%;
}

.code-tip {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
  padding: 0.75rem;
  margin-top: 1rem;
  border-radius: 4px;
  font-size: 0.9rem;
}
</style>