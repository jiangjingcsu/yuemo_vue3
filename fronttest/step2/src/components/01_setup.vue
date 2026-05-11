<template>
  <div class="demo-container">
    <h2>⚙️ 组合式 API - 01 setup() 函数</h2>

    <div class="demo-section">
      <h3>1. 什么是 setup()？</h3>
      <p>
        <code>setup()</code> 是 Vue 3 新增的组合式 API 入口函数，
        在组件实例创建之前执行，是 Composition API 的核心。
      </p>
    </div>

    <div class="demo-section">
      <h3>2. setup() 与 Options API 对比</h3>

      <div class="comparison">
        <div class="comp-col">
          <h4>Options API（Vue 2 风格）</h4>
          <pre><code>{{ optionsAPICode }}</code></pre>
        </div>
        <div class="comp-col">
          <h4>Composition API（setup）</h4>
          <pre><code>{{ compositionCode }}</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. setup() 的执行时机</h3>
      <p>setup() 在以下生命周期钩子之前执行：</p>
      <div class="timeline">
        <div class="timeline-item">
          <span class="phase">1. beforeCreate</span>
          <span class="arrow">→</span>
        </div>
        <div class="timeline-item highlight">
          <span class="phase">2. setup() ⚡</span>
          <span class="arrow">→</span>
        </div>
        <div class="timeline-item">
          <span class="phase">3. created</span>
          <span class="arrow">→</span>
        </div>
        <div class="timeline-item">
          <span class="phase">4. beforeMount</span>
          <span class="arrow">→</span>
        </div>
        <div class="timeline-item">
          <span class="phase">5. mounted</span>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. setup() 的返回值</h3>
      <p>setup() 返回的对象中的属性和方法，可以在模板中直接使用：</p>

      <div class="demo-item">
        <span class="label">计数器：</span>
        <span class="result">{{ count }}</span>
        <button @click="increment">+1</button>
      </div>

      <div class="demo-item">
        <span class="label">欢迎语：</span>
        <span class="result">{{ greeting }}</span>
        <button @click="updateName">换名字</button>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. setup() 接收 props</h3>
      <p>setup() 接收的第一个参数是 props 对象（从父组件传入）</p>

      <div class="demo-item">
        <span class="label">从父组件接收：</span>
        <span class="result">{{ receivedData }}</span>
      </div>
    </div>

    <div class="demo-section">
      <h3>6. setup() 接收 context</h3>
      <p>setup() 接收的第二个参数是 context 对象，包含：</p>
      <ul class="info-list">
        <li><code>attrs</code> - 组件属性（非 props）</li>
        <li><code>slots</code> - 插槽内容</li>
        <li><code>emit</code> - 触发事件（子→父通信）</li>
        <li><code>expose</code> - 暴露属性给父组件</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  initialCount: {
    type: Number,
    default: 0
  },
  receivedData: {
    type: String,
    default: '无（未从父组件传入）'
  }
})

const count = ref(props.initialCount)
const userName = ref('张三')

const increment = () => {
  count.value++
}

const updateName = () => {
  userName.value = userName.value === '张三' ? '李四' : '张三'
}

const greeting = computed(() => {
  return `你好，${userName.value}！当前计数：${count.value}`
})

const optionsAPICode = `export default {
  data() {
    return {
      count: 0,
      message: 'Hello'
    }
  },
  methods: {
    increment() {
      this.count++
    }
  }
}`

const compositionCode = `export default {
  setup() {
    const count = ref(0)
    const message = ref('Hello')

    const increment = () => {
      count.value++
    }

    return { count, message, increment }
  }
}`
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
}

.label {
  color: #666;
  min-width: 120px;
}

.result {
  color: #42b883;
  font-weight: bold;
  flex: 1;
}

button {
  padding: 0.5rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  color: #e83e8c;
}

.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.comp-col {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
}

.comp-col h4 {
  margin-bottom: 0.75rem;
  color: #35495e;
}

.comp-col pre {
  background: #2d2d2d;
  color: #f8f8f2;
  padding: 1rem;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.85rem;
}

.timeline {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.timeline-item {
  padding: 0.5rem 1rem;
  background: #f8f9fa;
  border-radius: 6px;
}

.timeline-item.highlight {
  background: #42b883;
  color: white;
}

.phase {
  font-weight: bold;
}

.arrow {
  color: #888;
  margin-left: 0.5rem;
}

.info-list {
  list-style: none;
  padding: 0;
  margin-top: 0.75rem;
}

.info-list li {
  padding: 0.5rem;
  background: #f8f9fa;
  margin-bottom: 0.5rem;
  border-radius: 6px;
}
</style>
