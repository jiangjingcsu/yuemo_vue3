<template>
  <div class="demo-container">
    <h2>📖 模板语法 - 01 插值 (Interpolation)</h2>

    <div class="demo-section">
      <h3>1. 文本插值 (Mustache 语法)</h3>
      <p>使用 <code v-pre>{{ 变量名 }}</code> 语法插入文本</p>

      <div class="demo-item">
        <span class="label">显示 message：</span>
        <span class="result">{{ message }}</span>
      </div>

      <div class="demo-item">
        <span class="label">显示 count：</span>
        <span class="result">{{ count }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. JavaScript 表达式</h3>

      <div class="demo-item">
        <span class="label">数学运算：</span>
        <span class="result">{{ a }} + {{ b }} = {{ a + b }}</span>
      </div>

      <div class="demo-item">
        <span class="label">三元表达式：</span>
        <span class="result">{{ isLoggedIn ? '欢迎回来！' : '请登录' }}</span>
      </div>

      <div class="demo-item">
        <span class="label">字符串方法：</span>
        <span class="result">{{ username.toUpperCase() }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. v-once 指令</h3>
      <p><code>v-once</code> 的内容只会渲染一次，不会响应变化</p>

      <div class="demo-item">
        <span class="label">普通插值：</span>
        <span class="result">{{ onceMessage }}</span>
      </div>

      <div class="demo-item">
        <span class="label">v-once：</span>
        <span class="result" v-once>{{ onceMessage }}</span>
      </div>

      <button @click="changeMessages" class="demo-btn">
        点击改变消息
      </button>
    </div>

    <div class="demo-section">
      <h3>4. v-html 指令</h3>
      <p><code>v-html</code> 可以输出原始 HTML</p>

      <div class="demo-item">
        <span class="label">普通插值：</span>
        <span class="result">{{ rawHtml }}</span>
      </div>

      <div class="demo-item">
        <span class="label">v-html：</span>
        <span class="result" v-html="rawHtml"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello Vue 3!')
const count = ref(42)
const isLoggedIn = ref(false)
const username = ref('zhangsan')
const onceMessage = ref('这条消息只渲染一次')
const rawHtml = ref('<strong>粗体</strong> + <em>斜体</em>')

const a = ref(10)
const b = ref(20)

const changeMessages = () => {
  isLoggedIn.value = !isLoggedIn.value
  if(isLoggedIn.value){
    onceMessage.value = '消息已改变（v-once 不会变）'
  }else{
    onceMessage.value = '这条消息只渲染一次'  
  }
}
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

.label {
  color: #666;
  min-width: 100px;
}

.result {
  color: #42b883;
  font-weight: bold;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}

.demo-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 1rem;
}
</style>