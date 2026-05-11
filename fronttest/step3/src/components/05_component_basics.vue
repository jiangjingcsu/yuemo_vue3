<template>
  <div class="demo-container">
    <h2>🧱 组件化开发 - 05 组件基础</h2>

    <div class="demo-section">
      <h3>1. 组件是什么？</h3>
      <p>
        <code>组件 (Component)</code> 是 Vue 应用的核心构建块。
        类似于 Java 中的 <code>类 (Class)</code> 或 <code>模块 (Module)</code>。
      </p>

      <div class="concept-compare">
        <div class="concept-item">
          <div class="concept-title">Java</div>
          <div class="concept-content">
            <code>class UserComponent {<br>
              &nbsp;&nbsp;private String name;<br>
              &nbsp;&nbsp;public void render() { }<br>
            }</code>
          </div>
        </div>
        <div class="concept-item">
          <div class="concept-title">Vue 3</div>
          <div class="concept-content">
            <code>const UserComponent = {<br>
              &nbsp;&nbsp;setup() {<br>
              &nbsp;&nbsp;&nbsp;&nbsp;const name = ref('')<br>
              &nbsp;&nbsp;&nbsp;&nbsp;return { name }<br>
              &nbsp;&nbsp;}<br>
            }</code>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 组件的构成</h3>

      <div class="component-structure">
        <div class="structure-part template">
          <div class="part-title">Template (模板)</div>
          <div class="part-desc">HTML 结构，定义视图</div>
        </div>
        <div class="structure-part script">
          <div class="part-title">Script (逻辑)</div>
          <div class="part-desc">JavaScript 代码，处理数据和方法</div>
        </div>
        <div class="structure-part style">
          <div class="part-title">Style (样式)</div>
          <div class="part-desc">CSS 样式，定义外观</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 定义组件的方式</h3>

      <div class="code-block">
        <div class="code-label">方式1: 普通组件对象</div>
        <pre><code>const MyComponent = {
  template: '&lt;div&gt;Hello&lt;/div&gt;',
  setup() {
    return { }
  }
}</code></pre>
      </div>

      <div class="code-block">
        <div class="code-label">方式2: 单文件组件 (.vue) - 推荐</div>
        <pre><code>&lt;template&gt;
  &lt;div&gt;Hello&lt;/div&gt;
&lt;/template&gt;

&lt;script setup&gt;
import { ref } from 'vue'
const message = ref('Hello')
&lt;/script&gt;

&lt;style scoped&gt;
div { color: red; }
&lt;/style&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 组件注册与使用</h3>

      <div class="code-block">
        <div class="code-label">全局注册</div>
        <pre><code>import { createApp } from 'vue'
import MyComponent from './MyComponent.vue'

const app = createApp({})
app.component('MyComponent', MyComponent)
app.mount('#app')

// 任意位置使用
&lt;MyComponent /&gt;</code></pre>
      </div>

      <div class="code-block">
        <div class="code-label">局部注册</div>
        <pre><code>&lt;script setup&gt;
import MyComponent from './MyComponent.vue'
&lt;/script&gt;

&lt;template&gt;
  &lt;MyComponent /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 实际演示</h3>

      <div class="demo-box">
        <div class="demo-title">计数器组件</div>
        <CounterComponent />
      </div>

      <div class="demo-box">
        <div class="demo-title">待办项组件</div>
        <TodoItemComponent
          v-for="todo in todos"
          :key="todo.id"
          :todo="todo"
          @toggle="toggleTodo"
        />
      </div>

      <div class="demo-box">
        <div class="demo-title">动态组件</div>
        <div class="dynamic-tabs">
          <button
            v-for="tab in tabs"
            :key="tab"
            :class="['tab-btn', { active: currentTab === tab }]"
            @click="currentTab = tab"
          >
            {{ tab }}
          </button>
        </div>
        <component :is="currentComponent" class="tab-content" />
      </div>
    </div>

    <div class="demo-section">
      <h3>6. 组件命名规范</h3>

      <div class="naming-table">
        <div class="naming-header">
          <span>规范</span>
          <span>示例</span>
          <span>说明</span>
        </div>
        <div class="naming-row">
          <span class="rule">PascalCase</span>
          <span class="example">MyComponent</span>
          <span>注册时推荐</span>
        </div>
        <div class="naming-row">
          <span class="rule">kebab-case</span>
          <span class="example">my-component</span>
          <span>模板中使用</span>
        </div>
        <div class="naming-row">
          <span class="rule">避免冲突</span>
          <span class="example">VButton, AppButton</span>
          <span>加前缀区分</span>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>7. 组件生命周期</h3>

      <div class="lifecycle-diagram">
        <div class="lifecycle-stage">
          <div class="stage-name">创建</div>
          <div class="stage-hooks">setup()</div>
        </div>
        <div class="lifecycle-arrow">→</div>
        <div class="lifecycle-stage">
          <div class="stage-name">挂载</div>
          <div class="stage-hooks">onMounted()</div>
        </div>
        <div class="lifecycle-arrow">→</div>
        <div class="lifecycle-stage">
          <div class="stage-name">更新</div>
          <div class="stage-hooks">onUpdated()</div>
        </div>
        <div class="lifecycle-arrow">→</div>
        <div class="lifecycle-stage">
          <div class="stage-name">卸载</div>
          <div class="stage-hooks">onUnmounted()</div>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/04_provide_inject">← 04 Provide/Inject</router-link>
      <router-link to="/">返回首页</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CounterComponent from './children/CounterComponent.vue'
import TodoItemComponent from './children/TodoItemComponent.vue'
import TabA from './children/TabA.vue'
import TabB from './children/TabB.vue'

const todos = ref([
  { id: 1, text: '学习 Vue 3 组件', done: true },
  { id: 2, text: '完成练习项目', done: false },
  { id: 3, text: '掌握组件通信', done: false }
])

function toggleTodo(id) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.done = !todo.done
  }
}

const tabs = ['TabA', 'TabB']
const currentTab = ref('TabA')
const currentComponent = computed(() => {
  return currentTab.value === 'TabA' ? TabA : TabB
})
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

.concept-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.concept-item {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 15px;
}

.concept-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 10px;
}

.concept-content {
  background: #1e1e1e;
  padding: 10px;
  border-radius: 4px;
}

.concept-content code {
  color: #0f0;
  font-family: 'Consolas', monospace;
  font-size: 12px;
}

.component-structure {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.structure-part {
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.structure-part.template {
  background: #e3f2fd;
}

.structure-part.script {
  background: #fff3e0;
}

.structure-part.style {
  background: #f3e5f5;
}

.part-title {
  font-weight: bold;
  margin-bottom: 5px;
}

.part-desc {
  font-size: 12px;
  color: #666;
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

.naming-table {
  background: #f8f9fa;
  border-radius: 8px;
  overflow: hidden;
}

.naming-header,
.naming-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding: 12px 15px;
}

.naming-header {
  background: #2c3e50;
  color: white;
  font-weight: bold;
}

.naming-row {
  border-bottom: 1px solid #e0e0e0;
}

.naming-row:last-child {
  border-bottom: none;
}

.rule {
  font-weight: bold;
  color: #2c3e50;
}

.example {
  font-family: monospace;
  background: #1e1e1e;
  color: #0f0;
  padding: 2px 6px;
  border-radius: 4px;
}

.lifecycle-diagram {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.lifecycle-stage {
  text-align: center;
  padding: 15px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stage-name {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 5px;
}

.stage-hooks {
  font-size: 12px;
  color: #666;
}

.lifecycle-arrow {
  color: #999;
  font-size: 20px;
}

.dynamic-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.tab-btn {
  padding: 10px 20px;
  border: 2px solid #e0e0e0;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-btn.active {
  border-color: #42b983;
  background: #42b983;
  color: white;
}

.tab-content {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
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
