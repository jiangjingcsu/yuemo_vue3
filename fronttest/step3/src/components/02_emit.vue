<template>
  <div class="demo-container">
    <h2>📤 组件化开发 - 02 Emit（子→父通信）</h2>

    <div class="demo-section">
      <h3>1. 什么是 Emit？</h3>
      <p>
        <code>Emit</code> 是子组件向父组件传递数据/事件的方式。
        类似于 Java 中的回调函数（Callback）或 Spring 的事件发布机制。
      </p>

      <div class="flow-diagram">
        <div class="flow-item child">
          <div class="flow-title">子组件</div>
          <div class="flow-code">emit('事件名', 数据)</div>
          <div class="flow-arrow">↑</div>
          <div class="flow-code">@事件名="handle"</div>
        </div>
        <div class="flow-item parent">
          <div class="flow-title">父组件</div>
          <div class="flow-code">@事件名="handleEvent"</div>
          <div class="flow-result">接收数据</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 基本用法</h3>
      <p>子组件通过 <code>emit</code> 触发事件，父组件监听并处理：</p>

      <div class="code-block">
        <div class="code-label">子组件 (Child.vue)</div>
        <pre><code>&lt;script setup&gt;
// 定义 emits 选项（可选，但推荐）
const emit = defineEmits(['change', 'update'])

// 触发事件
function handleClick() {
  emit('change', '数据内容')
}
&lt;/script&gt;</code></pre>
      </div>

      <div class="code-block">
        <div class="code-label">父组件 (Parent.vue)</div>
        <pre><code>&lt;ChildComponent @change="handleChange" /&gt;

// 或者使用 $event 获取传递的数据
&lt;ChildComponent @change="(data) =&gt; handleChange(data)" /&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 实际演示</h3>

      <div class="demo-box">
        <div class="demo-title">计数器示例</div>
        <div class="counter-box">
          <button @click="decrement" class="counter-btn">−</button>
          <span class="counter-value">{{ count }}</span>
          <button @click="increment" class="counter-btn">+</button>
        </div>
        <p class="info-text">子组件计数器值变化时，会通知父组件更新</p>
        <p class="event-log">📝 事件日志: {{ eventLog }}</p>
      </div>

      <div class="demo-box">
        <div class="demo-title">输入框示例</div>
        <InputComponent @submit="handleSubmit" />
      </div>

      <div class="demo-box">
        <div class="demo-title">选择器示例</div>
        <SelectorComponent @select="handleSelect" />
      </div>
    </div>

    <div class="demo-section">
      <h3>4. Emit 与 Props 的对比</h3>

      <div class="comparison-table">
        <div class="compare-header">
          <span>特性</span>
          <span>Props（父→子）</span>
          <span>Emit（子→父）</span>
        </div>
        <div class="compare-row">
          <span class="feature">数据方向</span>
          <span>向下传递</span>
          <span>向上传递</span>
        </div>
        <div class="compare-row">
          <span class="feature">触发方式</span>
          <span>直接使用</span>
          <span>emit() 方法</span>
        </div>
        <div class="compare-row">
          <span class="feature">Java 对比</span>
          <span>方法参数传递</span>
          <span>回调函数/Listener</span>
        </div>
        <div class="compare-row">
          <span class="feature">定义位置</span>
          <span>子组件 defineProps</span>
          <span>子组件 defineEmits</span>
        </div>
        <div class="compare-row">
          <span class="feature">使用位置</span>
          <span>父组件模板</span>
          <span>子组件逻辑中</span>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 带验证的 Emit</h3>
      <p>可以验证传递的参数类型：</p>

      <div class="code-block">
        <pre><code>const emit = defineEmits({
  // 验证函数：参数必须符合预期
  change: (value) =&gt; typeof value === 'string',
  // 多个参数
  update: (name, age) =&gt; typeof name === 'string' &amp;&amp; typeof age === 'number'
})

// 使用
emit('change', 'hello')  // ✓
emit('change', 123)     // ✗ 类型验证失败</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/01_props">← 01 Props</router-link>
      <router-link to="/03_slot">03 Slots →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import InputComponent from './children/InputComponent.vue'
import SelectorComponent from './children/SelectorComponent.vue'

// 父组件的计数器状态
const count = ref(0)
const eventLog = ref('无')

// 递增
function increment() {
  count.value++
  eventLog.value = `increment: ${count.value}`
}

// 递减
function decrement() {
  count.value--
  eventLog.value = `decrement: ${count.value}`
}

// 输入提交处理
function handleSubmit(text) {
  alert(`提交的内容: ${text}`)
}

// 选择处理
function handleSelect(option) {
  alert(`选择了: ${option.label} (值: ${option.value})`)
}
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

.counter-box {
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
  border: none;
  border-radius: 50%;
  background: #42b983;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.counter-btn:hover {
  background: #3aa876;
  transform: scale(1.1);
}

.counter-value {
  font-size: 48px;
  font-weight: bold;
  color: #2c3e50;
  min-width: 100px;
  text-align: center;
}

.info-text {
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}

.event-log {
  background: #1e1e1e;
  color: #0f0;
  padding: 10px;
  border-radius: 4px;
  font-family: monospace;
  margin-top: 10px;
}

.demo-box {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.demo-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 15px;
}

.flow-diagram {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.flow-item {
  text-align: center;
  padding: 15px;
  border-radius: 8px;
  min-width: 150px;
}

.flow-item.parent {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.flow-item.child {
  background: #fff3e0;
  border: 2px solid #ff9800;
}

.flow-title {
  font-weight: bold;
  margin-bottom: 10px;
}

.flow-code {
  background: #1e1e1e;
  color: #0f0;
  padding: 5px 10px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 12px;
}

.flow-arrow {
  font-size: 24px;
  margin: 10px 0;
  color: #666;
}

.flow-result {
  background: #e8f5e9;
  padding: 5px 10px;
  border-radius: 4px;
  color: #2e7d32;
}

.code-block {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 15px;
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

.comparison-table {
  background: #f8f9fa;
  border-radius: 8px;
  overflow: hidden;
}

.compare-header,
.compare-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding: 12px 15px;
}

.compare-header {
  background: #2c3e50;
  color: white;
  font-weight: bold;
}

.compare-row {
  border-bottom: 1px solid #e0e0e0;
}

.compare-row:last-child {
  border-bottom: none;
}

.compare-row .feature {
  font-weight: bold;
  color: #2c3e50;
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
