<template>
  <div class="demo-container">
    <h2>📦 组件化开发 - 01 Props（父→子传值）</h2>

    <div class="demo-section">
      <h3>1. 什么是 Props？</h3>
      <p>
        <code>Props</code> 是父组件向子组件传递数据的方式。
        类似于 Java 中的方法参数传递或 Spring 的 @Value 注入。
      </p>

      <div class="flow-diagram">
        <div class="flow-item parent">
          <div class="flow-title">父组件</div>
          <div class="flow-code">message = "Hello"</div>
          <div class="flow-arrow">↓</div>
          <div class="flow-code">:message="message"</div>
        </div>
        <div class="flow-item child">
          <div class="flow-title">子组件</div>
          <div class="flow-code">props: ['message']</div>
          <div class="flow-result">{{ message }}</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 基本用法</h3>

      <div class="demo-item vertical">
        <span class="label">简单 Props：</span>
        <div class="props-demo">
          <SimpleChild
            title="这是标题"
            content="这是内容"
            :likes="100"
          />
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. Props 类型与默认值</h3>

      <div class="demo-item vertical">
        <span class="label">带类型的 Props：</span>
        <div class="props-demo">
          <TypedChild
            :name="userName"
            :age="userAge"
            :is-active="isActive"
            :tags="userTags"
          />
        </div>
        <div class="controls">
          <button @click="updateUser">更新用户信息</button>
          <button @click="toggleActive">切换激活状态</button>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. Props 验证</h3>
      <p>可以给 Props 添加类型检查、默认值、必填等验证</p>

      <div class="demo-item vertical">
        <span class="label">验证示例：</span>
        <div class="props-demo">
          <ValidatedChild :count="validCount" />
        </div>
        <div class="controls">
          <button @click="validCount++">+1</button>
          <span>当前值：{{ validCount }}（要求 0-100）</span>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. Props vs reactive</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>Props</th>
            <th>reactive/ref</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>数据来源</td>
            <td>父组件传入</td>
            <td>组件自身</td>
          </tr>
          <tr>
            <td>修改权限</td>
            <td>只读，不能修改</td>
            <td>可以修改</td>
          </tr>
          <tr>
            <td>用途</td>
            <td>接收配置、数据</td>
            <td>组件内部状态</td>
          </tr>
          <tr>
            <td>响应式</td>
            <td>✅ 父组件变化会自动同步</td>
            <td>✅ 自身变化自动更新视图</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>6. 注意事项</h3>

      <div class="tips">
        <div class="tip warning">
          <strong>❌ 不要在子组件中修改 Props</strong>
          <p>Props 是只读的，修改会导致数据不可控。如果需要修改，请使用 emit 通知父组件。</p>
        </div>
        <div class="tip info">
          <strong>✅ 建议：使用 const + 解构</strong>
          <p>在 script setup 中，可以使用 toRefs 保持响应式。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  Props - 父组件向子组件传值
  ===========================================

  Props 是 Vue 组件之间通信的第一种方式：父 → 子

  Java 类比：
  - Props 类似于方法的参数
  - 父组件调用子组件时传入 props
  - 子组件声明要接收的 props
*/

import { ref } from 'vue'
import SimpleChild from './children/SimpleChild.vue'
import TypedChild from './children/TypedChild.vue'
import ValidatedChild from './children/ValidatedChild.vue'

// ===========================================
// 父组件数据
// ===========================================

const userName = ref('张三')
const userAge = ref(30)
const isActive = ref(true)
const userTags = ref(['前端', 'Vue3', 'TypeScript'])
const validCount = ref(50)

// ===========================================
// 方法
// ===========================================

const updateUser = () => {
  userName.value = userName.value === '张三' ? '李四' : '张三'
  userAge.value = userAge.value === 30 ? 25 : 30
  userTags.value = userTags.value.length === 3
    ? ['后端', 'Java', 'Spring']
    : ['前端', 'Vue3', 'TypeScript']
}

const toggleActive = () => {
  isActive.value = !isActive.value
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

.props-demo {
  width: 100%;
  margin-top: 0.5rem;
}

.controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1rem;
}

button {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.flow-diagram {
  display: flex;
  gap: 2rem;
  justify-content: center;
  margin-top: 1rem;
}

.flow-item {
  padding: 1rem;
  border-radius: 8px;
  min-width: 150px;
  text-align: center;
}

.flow-item.parent {
  background: #e3f2fd;
  border: 2px solid #1976d2;
}

.flow-item.child {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.flow-title {
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.flow-code {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.85rem;
  margin-bottom: 0.25rem;
}

.flow-arrow {
  font-size: 1.5rem;
  color: #666;
  margin: 0.5rem 0;
}

.flow-result {
  color: #4caf50;
  font-weight: bold;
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

.tips {
  margin-top: 1rem;
}

.tip {
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 0.75rem;
}

.tip.warning {
  background: #fff3cd;
  border-left: 4px solid #ffc107;
}

.tip.info {
  background: #e3f2fd;
  border-left: 4px solid #2196f3;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}
</style>