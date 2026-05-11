<template>
  <div class="demo-container">
    <h2>🖱️ 模板语法 - 06 事件处理 (v-on)</h2>

    <!--
      ==========================================
      什么是 v-on？
      ==========================================
      v-on 是 Vue 的事件处理指令，用于监听 DOM 事件并触发 JavaScript 代码

      语法：
      - 完整语法：v-on:事件名="处理函数"
      - 简写语法：@事件名="处理函数"（推荐）

      Java 类比：
      类似于 Swing 的 ActionListener：
      button.addActionListener(e -> handleClick());
      或 JavaFX 的 onAction 属性

      类比图示：
      ┌──────────────────────────────────────┐
      │           用户操作                    │
      │              ↓                       │
      │    ┌─────────────────────┐            │
      │    │    @click="fn"     │            │
      │    │    事件监听器       │            │
      │    └─────────────────────┘            │
      │              ↓                       │
      │    ┌─────────────────────┐            │
      │    │   handleClick()    │            │
      │    │   处理函数执行      │            │
      │    └─────────────────────┘            │
      └──────────────────────────────────────┘
    -->
    <div class="demo-section">
      <h3>1. v-on 基本语法</h3>
      <p>
        <code>v-on:事件名="函数"</code> 或简写为
        <code>@事件名="函数"</code>
      </p>

      <div class="demo-item">
        <span class="label">完整语法：</span>
        <button v-on:click="handleClick">v-on:click</button>
      </div>

      <div class="demo-item">
        <span class="label">简写语法：</span>
        <button @click="handleClick">@click</button>
      </div>

      <div class="demo-item">
        <span class="label">点击次数：</span>
        <span class="result">{{ clickCount }}</span>
      </div>
    </div>

    <!--
      ==========================================
      2. 内联事件处理器
      ==========================================
      可以直接在模板中编写简单的 JavaScript 表达式
      适用于简单的一行代码场景

      Java 类比：
      类似于匿名内部类或 Lambda 表达式：
      button.addActionListener(e -> count++);
    -->
    <div class="demo-section">
      <h3>2. 内联事件处理器</h3>
      <p>可以直接在模板中写简单的表达式</p>

      <div class="demo-item">
        <span class="label">计数器：</span>
        <button @click="count++">+1</button>
        <span class="result">{{ count }}</span>
        <button @click="count--">-1</button>
      </div>

      <div class="demo-item">
        <span class="label">切换状态：</span>
        <button @click="isActive = !isActive">
          {{ isActive ? '激活' : '未激活' }}
        </button>
        <span :class="['status', isActive ? 'active' : '']">
          {{ isActive ? '● 激活' : '○ 未激活' }}
        </span>
      </div>
    </div>

    <!--
      ==========================================
      3. 方法事件处理器
      ==========================================
      将事件处理逻辑封装到方法中，保持模板整洁

      在 JavaScript 中：
      function handleClick() { ... }

      或使用箭头函数：
      const handleClick = () => { ... }

      推荐使用箭头函数定义方法（更简洁）
    -->
    <div class="demo-section">
      <h3>3. 方法事件处理器</h3>
      <p>将逻辑封装到 methods 中的方法</p>

      <div class="demo-item">
        <span class="label">欢迎按钮：</span>
        <button @click="greet" class="demo-btn">打招呼</button>
      </div>

      <div class="demo-item">
        <span class="label">表单提交：</span>
        <button @click="submitForm" class="demo-btn">提交</button>
      </div>
    </div>

    <!--
      ==========================================
      4. 事件对象 $event
      ==========================================
      在事件处理函数中，可以通过 $event 访问原生 DOM 事件对象
      用于获取鼠标位置、键盘按键等信息

      Java 类比：
      类似于 AWT/Swing 中的 MouseEvent 或 ActionEvent：
      button.addActionListener(e -> {
          Object source = e.getSource();
          // 处理事件
      });
    -->
    <div class="demo-section">
      <h3>4. 事件对象 $event</h3>
      <p>使用 <code>$event</code> 访问原生事件对象</p>

      <div class="demo-item vertical">
        <span class="label">点击获取坐标：</span>
        <div
          @click="handleClickPosition"
          class="click-area"
        >
          点击这里
        </div>
        <span class="hint">点击次数：{{ clickPositions.length }}</span>
        <div v-if="lastClickPosition" class="position-info">
          最后点击位置：X={{ lastClickPosition.x }}, Y={{ lastClickPosition.y }}
        </div>
      </div>

      <div class="demo-item vertical">
        <span class="label">键盘按键：</span>
        <input
          type="text"
          @keydown="handleKeydown"
          placeholder="按下任意键查看键码"
          class="demo-input"
        />
        <span class="hint">最近按键：{{ lastKey }} (keyCode: {{ lastKeyCode }})</span>
      </div>
    </div>

    <!--
      ==========================================
      5. 事件修饰符
      ==========================================
      Vue 提供了多种事件修饰符，简化常见的事件处理逻辑：

      - .stop      - 调用 event.stopPropagation()，阻止冒泡
      - .prevent   - 调用 event.preventDefault()，阻止默认行为
      - .capture   - 使用事件捕获模式
      - .self      - 只有事件从自身元素触发时才处理
      - .once      - 事件只触发一次
      - .passive   - 不阻止默认行为（提升移动端滚动性能）

      链式调用：@click.stop.prevent="handler"

      Java 类比：
      .stop 类似于 event.stopPropagation()
      .prevent 类似于 event.preventDefault()
    -->
    <div class="demo-section">
      <h3>5. 事件修饰符</h3>

      <!-- .stop - 阻止冒泡 -->
      <div class="demo-item vertical">
        <span class="label">.stop（阻止冒泡）：</span>
        <div class="outer-box" @click="handleOuter">
          外层（点击我）
          <div class="inner-box" @click.stop="handleInner">
            内层（点击我只会触发我）
          </div>
        </div>
      </div>

      <!-- .prevent - 阻止默认行为 -->
      <div class="demo-item vertical">
        <span class="label">.prevent（阻止默认行为）：</span>
        <form @submit.prevent="handleSubmit" class="demo-form">
          <input type="text" placeholder="输入内容后点击提交" class="demo-input" />
          <button type="submit" class="demo-btn">提交（不刷新页面）</button>
        </form>
      </div>

      <!-- .once - 只触发一次 -->
      <div class="demo-item vertical">
        <span class="label">.once（只触发一次）：</span>
        <button @click.once="handleOnce" class="demo-btn">
          只能点击一次（刷新页面后恢复）
        </button>
        <span class="hint">点击次数：{{ onceClickCount }}</span>
      </div>
    </div>

    <!--
      ==========================================
      6. 按键修饰符
      ==========================================
      监听特定键盘按键的事件

      内置按键修饰符：
      - .enter, .tab, .delete, .esc, .space, .up, .down, .left, .right
      - .ctrl, .alt, .shift, .meta（meta 是 Command/Win 键）

      也可以使用 keyCode：@keydown.13="handler"（不推荐）

      Java 类比：
      类似于 JavaFX 的 KeyCode 或 AWT 的 KeyEvent.VK_ENTER
    -->
    <div class="demo-section">
      <h3>6. 按键修饰符</h3>

      <div class="demo-item vertical">
        <span class="label">Enter 键提交：</span>
        <input
          type="text"
          @keydown.enter="handleEnter"
          placeholder="输入内容后按 Enter 键"
          class="demo-input"
        />
        <span class="hint">提示：按下 Enter 键触发</span>
      </div>

      <div class="demo-item vertical">
        <span class="label">组合键：</span>
        <input
          type="text"
          @keydown.ctrl.enter="handleCtrlEnter"
          placeholder="同时按下 Ctrl + Enter"
          class="demo-input"
        />
        <span class="hint">提示：同时按下 Ctrl + Enter 触发</span>
      </div>

      <div class="demo-item vertical">
        <span class="label">ESC 键关闭：</span>
        <input
          type="text"
          v-model="searchText"
          @keydown.esc="clearSearch"
          placeholder="输入内容后按 ESC 键清空"
          class="demo-input"
        />
        <span class="hint">当前内容：{{ searchText }}</span>
      </div>
    </div>

    <!--
      ==========================================
      7. 鼠标按钮修饰符
      ==========================================
      - .left     - 左键点击
      - .right    - 右键点击
      - .middle   - 中键点击

      Java 类比：
      MouseEvent.BUTTON1, BUTTON2, BUTTON3
    -->
    <div class="demo-section">
      <h3>7. 鼠标按钮修饰符</h3>

      <div class="demo-item vertical">
        <span class="label">右键点击：</span>
        <div
          @contextmenu.prevent="handleRightClick"
          class="right-click-area"
        >
          右键点击我（浏览器右键菜单已被阻止）
        </div>
        <span class="hint">右键点击次数：{{ rightClickCount }}</span>
      </div>
    </div>

    <!--
      ==========================================
      8. 常见应用场景
      ==========================================
      结合前面的知识，实现一些常见的事件处理场景
    -->
    <div class="demo-section">
      <h3>8. 综合示例：TODO 列表</h3>

      <div class="todo-app">
        <div class="todo-input-row">
          <input
            v-model="newTodo"
            @keydown.enter="addTodo"
            type="text"
            placeholder="输入新任务..."
            class="demo-input todo-input"
          />
          <button @click="addTodo" class="demo-btn">添加</button>
        </div>

        <ul class="todo-list">
          <li v-for="(todo, index) in todos" :key="index" class="todo-item">
            <span
              @click="toggleTodo(index)"
              :class="['todo-text', todo.done ? 'done' : '']"
            >
              {{ todo.done ? '✓' : '○' }} {{ todo.text }}
            </span>
            <button @click="removeTodo(index)" class="delete-btn">删除</button>
          </li>
        </ul>

        <div class="todo-footer">
          <span>共 {{ todos.length }} 项 | 已完成 {{ completedCount }} 项</span>
          <button @click="clearCompleted" class="action-btn">清除已完成</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// ==========================================
// 基础事件处理
// ==========================================

// 点击次数
const clickCount = ref(0)
const handleClick = () => {
  clickCount.value++
}

// 内联处理用到的数据
const count = ref(0)
const isActive = ref(false)

// ==========================================
// 方法事件处理器
// ==========================================

// 打招呼方法
const greet = () => {
  alert('你好！欢迎学习 Vue 3！')
}

// 表单提交方法
const submitForm = () => {
  alert('表单已提交！')
}

// ==========================================
// 事件对象 $event
// ==========================================

// 点击位置记录
const clickPositions = ref([])
const lastClickPosition = ref(null)

const handleClickPosition = (event) => {
  // event 是原生 DOM 事件对象
  lastClickPosition.value = {
    x: event.clientX,
    y: event.clientY
  }
  clickPositions.value.push(lastClickPosition.value)
}

// 键盘按键记录
const lastKey = ref('')
const lastKeyCode = ref(0)

const handleKeydown = (event) => {
  lastKey.value = event.key
  lastKeyCode.value = event.keyCode
}

// ==========================================
// 事件修饰符演示
// ==========================================

// 阻止冒泡
const handleOuter = () => {
  alert('外层被点击')
}

const handleInner = () => {
  alert('只有内层被触发！')
}

// 阻止默认行为
const handleSubmit = () => {
  alert('表单已提交！（页面没有刷新）')
}

// 只触发一次
const onceClickCount = ref(0)
const handleOnce = () => {
  onceClickCount.value++
}

// ==========================================
// 按键修饰符
// ==========================================

// Enter 键提交
const handleEnter = () => {
  alert('按下了 Enter 键！')
}

// Ctrl + Enter 组合键
const handleCtrlEnter = () => {
  alert('按下了 Ctrl + Enter 组合键！')
}

// ESC 清空搜索
const searchText = ref('')
const clearSearch = () => {
  searchText.value = ''
}

// ==========================================
// 鼠标按钮修饰符
// ==========================================
const rightClickCount = ref(0)

const handleRightClick = (event) => {
  event.preventDefault() // 阻止默认右键菜单
  rightClickCount.value++
}

// ==========================================
// 综合示例：TODO 列表
// ==========================================

// 新任务输入
const newTodo = ref('')

// 任务列表
const todos = ref([
  { text: '学习 Vue 3 基础', done: true },
  { text: '完成第一阶段练习', done: false },
  { text: '创建自己的项目', done: false }
])

// 已完成数量
const completedCount = ref(0)

// 添加任务
const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({
      text: newTodo.value.trim(),
      done: false
    })
    newTodo.value = ''
  }
}

// 切换任务完成状态
const toggleTodo = (index) => {
  todos.value[index].done = !todos.value[index].done
  updateCompletedCount()
}

// 删除任务
const removeTodo = (index) => {
  todos.value.splice(index, 1)
  updateCompletedCount()
}

// 清除已完成任务
const clearCompleted = () => {
  todos.value = todos.value.filter(todo => !todo.done)
  updateCompletedCount()
}

// 更新已完成计数
const updateCompletedCount = () => {
  completedCount.value = todos.value.filter(todo => todo.done).length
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

.demo-item.vertical {
  flex-direction: column;
  align-items: flex-start;
}

.label {
  color: #666;
  font-size: 0.9rem;
  min-width: 120px;
}

.result {
  color: #42b883;
  font-weight: bold;
  font-size: 1.2rem;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Consolas', monospace;
  font-size: 0.9em;
  color: #e83e8c;
}

/* 按钮样式 */
button {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover {
  background: #5a6268;
}

.demo-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.demo-btn:hover {
  background: linear-gradient(135deg, #5a6fd6 0%, #6a4190 100%);
}

.action-btn {
  background: #28a745;
}

.action-btn:hover {
  background: #218838;
}

.delete-btn {
  background: #dc3545;
  padding: 0.3rem 0.6rem;
  font-size: 0.8rem;
}

.delete-btn:hover {
  background: #c82333;
}

/* 输入框样式 */
.demo-input {
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
}

.demo-input:focus {
  border-color: #42b883;
}

/* 点击区域 */
.click-area {
  width: 200px;
  height: 100px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

.position-info {
  background: #e3f2fd;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  margin-top: 0.5rem;
  font-family: monospace;
}

/* 冒泡演示 */
.outer-box {
  padding: 2rem;
  background: #e3f2fd;
  border-radius: 8px;
  cursor: pointer;
  width: 100%;
}

.inner-box {
  padding: 1rem;
  background: #bbdefb;
  border-radius: 6px;
  margin-top: 1rem;
  cursor: pointer;
  text-align: center;
}

/* 表单 */
.demo-form {
  display: flex;
  gap: 0.5rem;
  width: 100%;
}

/* 状态标签 */
.status {
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.9rem;
}

.status.active {
  background: #d4edda;
  color: #155724;
}

/* 右键区域 */
.right-click-area {
  width: 100%;
  padding: 2rem;
  background: #fff3cd;
  border-radius: 8px;
  text-align: center;
  cursor: context-menu;
}

/* TODO 应用样式 */
.todo-app {
  width: 100%;
}

.todo-input-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.todo-input {
  flex: 1;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 6px;
  margin-bottom: 0.5rem;
}

.todo-text {
  cursor: pointer;
  flex: 1;
}

.todo-text.done {
  text-decoration: line-through;
  color: #888;
}

.todo-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  font-size: 0.9rem;
  color: #666;
}
</style>