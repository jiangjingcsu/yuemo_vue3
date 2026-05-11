<template>
  <div class="demo-container">
    <h2>🔗 模板语法 - 02 属性绑定 (v-bind)</h2>

    <!--
      ==========================================
      什么是 v-bind？
      ==========================================
      v-bind 是 Vue 的指令之一，用于动态绑定 HTML 属性
      语法糖：简写为冒号 :

      Java 类比：
      - 普通 HTML 属性类似于：<input type="text" disabled>
      - 动态绑定属性类似于：<input :type="inputType" :disabled="isDisabled">

      类似 Thymeleaf 的 th:href、th:class 等属性
    -->
    <div class="demo-section">
      <h3>1. 基本语法</h3>
      <p><code>v-bind:属性名="表达式"</code> 或简写为 <code>:属性名="表达式"</code></p>

      <!-- 完整语法 -->
      <div class="demo-item">
        <span class="label">完整语法：</span>
        <span v-bind:class="className">v-bind:class</span>
      </div>

      <!-- 简写语法（常用） -->
      <div class="demo-item">
        <span class="label">简写语法：</span>
        <span :class="className">:class</span>
      </div>
    </div>

    <!--
      ==========================================
      2. 绑定 href 属性
      ==========================================
      动态绑定 <a> 标签的 href 属性
      类似于 Thymeleaf 的 th:href="${url}"
    -->
    <div class="demo-section">
      <h3>2. 绑定 href 属性</h3>
      <p>动态绑定链接地址</p>

      <div class="demo-item">
        <span class="label">绑定链接：</span>
        <a :href="vueUrl" target="_blank">{{ vueUrl }}</a>
      </div>

      <div class="demo-item">
        <span class="label">条件链接：</span>
        <a :href="isLoggedIn ? dashboardUrl : loginUrl">
          {{ isLoggedIn ? '进入后台' : '登录' }}
        </a>
      </div>
    </div>

    <!--
      ==========================================
      3. 绑定 class 属性
      ==========================================
      动态绑定 CSS 类名，支持多种写法：

      1. 字符串：:class="className"
      2. 对象：:class="{ active: isActive, 'text-danger': hasError }"
      3. 数组：:class="[classA, classB]"

      Java Swing 类比：类似 setCellRenderer() 动态改变样式
    -->
    <div class="demo-section">
      <h3>3. 绑定 class 属性</h3>

      <!-- 3.1 字符串写法 -->
      <div class="demo-item">
        <span class="label">字符串绑定：</span>
        <span :class="staticClass">静态样式</span>
      </div>

      <!-- 3.2 对象写法（常用）- 根据条件动态添加类 -->
      <div class="demo-item">
        <span class="label">对象绑定：</span>
        <span :class="{ active: isActive, 'text-danger': hasError, 'text-large': isLarge }">
          根据条件动态样式
        </span>
        <button @click="toggleActive" class="demo-btn-small">切换 active</button>
        <button @click="toggleError" class="demo-btn-small">切换 error</button>
      </div>

      <!-- 3.3 数组写法 - 组合多个类名 -->
      <div class="demo-item">
        <span class="label">数组绑定：</span>
        <span :class="[baseClass, extraClass, isHighlight ? highlightClass : '']">
          组合多个类名
        </span>
      </div>

      <!-- 3.4 混合写法 -->
      <div class="demo-item">
        <span class="label">混合绑定：</span>
        <span class="base-class" :class="{ 'dynamic-class': isDynamic }">
          静态 + 动态类
        </span>
      </div>
    </div>

    <!--
      ==========================================
      4. 绑定 style 属性
      ==========================================
      动态绑定内联 CSS 样式，支持对象和数组写法

      类似于 JSP 内联样式：style="color: <%= color %>"
      或 Thymeleaf 的 th:style="'color:' + ${color}"
    -->
    <div class="demo-section">
      <h3>4. 绑定 style 属性</h3>

      <!-- 4.1 对象写法（常用） -->
      <div class="demo-item">
        <span class="label">对象写法：</span>
        <span :style="styleObject">内联样式对象</span>
      </div>

      <!-- 4.2 多个样式属性 -->
      <div class="demo-item">
        <span class="label">多属性：</span>
        <span :style="{ color: textColor, fontSize: fontSize + 'px', backgroundColor: bgColor }">
          多重内联样式
        </span>
      </div>

      <!-- 4.3 数组写法 - 应用多个样式对象 -->
      <div class="demo-item">
        <span class="label">数组写法：</span>
        <span :style="[baseStyle, overrideStyle]">合并样式</span>
      </div>
    </div>

    <!--
      ==========================================
      5. 绑定 disabled 属性
      ==========================================
      动态绑定布尔属性，常用于表单控件
      当值为 true 时添加 disabled 属性，false 时移除
    -->
    <div class="demo-section">
      <h3>5. 绑定 disabled 属性</h3>

      <div class="demo-item">
        <span class="label">输入框状态：</span>
        <input
          type="text"
          :disabled="isInputDisabled"
          :placeholder="isInputDisabled ? '输入框已禁用' : '请输入'"
          class="demo-input"
        />
        <button @click="toggleInputDisabled" class="demo-btn-small">
          {{ isInputDisabled ? '启用' : '禁用' }}输入框
        </button>
      </div>

      <div class="demo-item">
        <span class="label">按钮状态：</span>
        <button :disabled="!canSubmit" class="demo-btn" @click="handleSubmit">
          {{ canSubmit ? '提交' : '请填写表单' }}
        </button>
      </div>
    </div>

    <!--
      ==========================================
      6. 绑定自定义属性 (data-*)
      ==========================================
      可以使用 v-bind 绑定任意 HTML 属性，包括自定义 data 属性
      类似于 Thymeleaf 的 th:data-id 等
    -->
    <div class="demo-section">
      <h3>6. 绑定自定义属性</h3>

      <div class="demo-item">
        <span class="label">data 属性：</span>
        <span :data-id="itemId" :data-name="itemName">
          查看控制台获取 data 属性
        </span>
        <button @click="showDataInfo" class="demo-btn-small">查看 data 信息</button>
      </div>
    </div>
  </div>
</template>

<script setup>
// ==========================================
// 从 vue 中导入 ref 函数
// ref 用于创建基本类型的响应式数据
// ==========================================
import { ref } from 'vue'
//如果要定义复杂的类需要使用 import { reactive } from 'vue'

// ==========================================
// URL 相关的响应式数据
// ==========================================
const vueUrl = ref('https://vuejs.org')
const loginUrl = ref('/login')
const dashboardUrl = ref('/dashboard')
const isLoggedIn = ref(false)

// ==========================================
// class 绑定相关的响应式数据
// ==========================================

// 字符串样式
const staticClass = ref('static-style')

// 对象样式 - 用于演示 { className: boolean } 写法
const isActive = ref(true)      // 控制 active 类
const hasError = ref(false)     // 控制 text-danger 类
const isLarge = ref(false)      // 控制 text-large 类

// 数组样式相关
const baseClass = ref('base')
const extraClass = ref('extra')
const isHighlight = ref(true)
const highlightClass = ref('highlight')

// 混合样式
const isDynamic = ref(false)

// ==========================================
// style 绑定相关的响应式数据
// ==========================================

// 对象形式的内联样式
const styleObject = ref({
  color: '#42b883',
  fontSize: '18px',
  fontWeight: 'bold'
})

// 分开的样式属性
const textColor = ref('#e83e8c')
const fontSize = ref(20)
const bgColor = ref('#f8f9fa')

// 数组样式
const baseStyle = ref({
  padding: '10px',
  borderRadius: '8px'
})
const overrideStyle = ref({
  color: '#fff',
  backgroundColor: '#42b883'
})

// ==========================================
// disabled 相关的响应式数据
// ==========================================
const isInputDisabled = ref(false)
const canSubmit = ref(false)

// ==========================================
// 自定义属性相关
// ==========================================
const itemId = ref('item-001')
const itemName = ref('测试商品')

// ==========================================
// 方法定义
// ==========================================

// 切换 isActive 状态
const toggleActive = () => {
  isActive.value = !isActive.value
}

// 切换 hasError 状态
const toggleError = () => {
  hasError.value = !hasError.value
}

// 切换输入框禁用状态
const toggleInputDisabled = () => {
  isInputDisabled.value = !isInputDisabled.value
}

// 模拟提交（只是演示 canSubmit 变化）
const handleSubmit = () => {
  if (canSubmit.value) {
    alert('提交成功！')
    canSubmit.value = false
  }
}

// 显示 data 属性信息
const showDataInfo = () => {
  alert(`itemId: ${itemId.value}\nitemName: ${itemName.value}`)
}
</script>

<style scoped>
/* 样式部分 */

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
  flex-wrap: wrap;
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

/* 演示用的 CSS 类 */
.static-style {
  color: #666;
  padding: 0.5rem 1rem;
  background: #ddd;
  border-radius: 4px;
}

.active {
  color: white;
  background: #42b883;
  padding: 0.5rem 1rem;
  border-radius: 4px;
}

.text-danger {
  color: #dc3545 !important;
}

.text-large {
  font-size: 1.2em;
}

.base {
  padding: 0.5rem 1rem;
  border-radius: 4px;
}

.extra {
  background: #e9ecef;
  border: 1px solid #ddd;
}

.highlight {
  background: #fff3cd;
  border: 1px solid #ffc107;
}

.base-class {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  background: #e9ecef;
}

.dynamic-class {
  color: #42b883;
  font-weight: bold;
  font-size: 1.1em;
}

.demo-btn-small {
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.demo-btn-small:hover {
  background: #5a6268;
}

.demo-btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.demo-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.demo-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.demo-input {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  transition: border-color 0.2s;
}

.demo-input:focus {
  border-color: #42b883;
}

.demo-input:disabled {
  background: #e9ecef;
  cursor: not-allowed;
}

a {
  color: #42b883;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>