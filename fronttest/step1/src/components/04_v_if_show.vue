<template>
  <div class="demo-container">
    <h2>🔀 模板语法 - 04 条件渲染 (v-if / v-show)</h2>

    <!--
      ==========================================
      什么是条件渲染？
      ==========================================
      条件渲染根据数据的真假值来决定是否渲染元素

      Vue 提供了两个指令：
      1. v-if：真正的条件渲染，条件为 false 时元素不存在于 DOM
      2. v-show：简单的 CSS 显示/隐藏，元素始终存在于 DOM

      Java 类比：
      v-if 类似于 if-else 语句块
      v-show 类似于设置组件的 setVisible(true/false)
    -->
    <div class="demo-section">
      <h3>1. v-if vs v-show 区别</h3>

      <div class="对比表">
        <div class="对比项">
          <div class="对比标题">v-if</div>
          <ul>
            <li>真正的条件渲染</li>
            <li>条件为 false 时，元素从 DOM 中完全移除</li>
            <li>切换时有更高的初始渲染开销</li>
            <li>支持 v-else-if 和 v-else</li>
          </ul>
        </div>
        <div class="对比项">
          <div class="对比标题">v-show</div>
          <ul>
            <li>简单的 CSS 显示/隐藏</li>
            <li>条件为 false 时，元素仍存在于 DOM，只是 display: none</li>
            <li>切换时有更高的渲染开销（每次都要渲染）</li>
            <li>不支持 v-else</li>
          </ul>
        </div>
      </div>
    </div>

    <!--
      ==========================================
      2. v-if 基本用法
      ==========================================
      v-if 后面的表达式为 true 时，元素被渲染
      表达式可以是任何 JavaScript 表达式

      Java 类比：
      <div v-if="isShow"> 等价于
      if (isShow) { %> <div>内容</div> <% } %>
    -->
    <div class="demo-section">
      <h3>2. v-if 基本用法</h3>

      <div class="demo-item">
        <button @click="toggleShow" class="demo-btn">
          {{ isShow ? '隐藏' : '显示' }}内容
        </button>
      </div>

      <div class="demo-item">
        <span class="label">v-if 结果：</span>
        <span v-if="isShow" class="result success">✅ 现在可见</span>
        <span v-else class="result danger">❌ 现在隐藏</span>
      </div>

      <!-- 检查 DOM 结构，v-if 为 false 时整个元素不存在 -->
      <div class="code-tip">
        💡 提示：用浏览器开发者工具检查，v-if 为 false 时元素不在 DOM 中
      </div>
    </div>

    <!--
      ==========================================
      3. v-show 用法
      ==========================================
      v-show 只是简单地切换元素的 display 属性
      元素始终存在于 DOM，只是视觉上隐藏/显示

      Java Swing 类比：
      component.setVisible(true/false)
    -->
    <div class="demo-section">
      <h3>3. v-show 用法</h3>

      <div class="demo-item">
        <button @click="toggleVisible" class="demo-btn">
          {{ isVisible ? '隐藏' : '显示' }}内容
        </button>
      </div>

      <div class="demo-item">
        <span class="label">v-show 结果：</span>
        <span v-show="isVisible" class="result success">✅ 现在可见</span>
      </div>

      <!-- 检查 DOM 结构，v-show 为 false 时元素仍在 DOM 中 -->
      <div class="code-tip">
        💡 提示：用浏览器开发者工具检查，v-show 为 false 时元素在 DOM 中但 display:none
      </div>
    </div>

    <!--
      ==========================================
      4. v-if / v-else-if / v-else 链式调用
      ==========================================
      类似于 Java 的 if-else if-else 链

      Java 代码：
      if (score >= 90) {
        grade = "A";
      } else if (score >= 80) {
        grade = "B";
      } else if (score >= 70) {
        grade = "C";
      } else {
        grade = "D";
      }

      注意：v-else 必须紧跟在 v-if 或 v-else-if 之后
    -->
    <div class="demo-section">
      <h3>4. v-if / v-else-if / v-else 链</h3>

      <div class="demo-item vertical">
        <label>输入分数 (0-100)：</label>
        <input type="number" v-model="score" min="0" max="100" class="demo-input" />
      </div>

      <div class="demo-item">
        <span class="label">等级判定：</span>
        <span v-if="score >= 90" class="grade grade-a">A (优秀)</span>
        <span v-else-if="score >= 80" class="grade grade-b">B (良好)</span>
        <span v-else-if="score >= 70" class="grade grade-c">C (中等)</span>
        <span v-else-if="score >= 60" class="grade grade-d">D (及格)</span>
        <span v-else class="grade grade-f">F (不及格)</span>
      </div>
    </div>

    <!--
      ==========================================
      5. v-if 与 template 标签
      ==========================================
      template 是一个"不可见"的包装元素，不会渲染到 DOM 中
      可以用 template 包裹多个元素，通过 v-if 控制整组元素

      类似于 JSP 的 <c:if> 或 Thymeleaf 的 th:if
    -->
    <div class="demo-section">
      <h3>5. v-if 与 template 标签</h3>
      <p>使用 <code>&lt;template&gt;</code> 包裹多元素，统一控制显示/隐藏</p>

      <div class="demo-item">
        <button @click="toggleUserPanel" class="demo-btn">
          {{ hasUser ? '登出' : '登录' }}
        </button>
      </div>

      <!-- 使用 template 包裹多个相关元素 -->
      <template v-if="hasUser">
        <div class="user-panel">
          <div class="user-info">
            <span class="user-avatar">👤</span>
            <span class="user-name">{{ user.name }}</span>
          </div>
          <div class="user-detail">邮箱：{{ user.email }}</div>
          <div class="user-detail">等级：{{ user.level }}</div>
          <button @click="logout" class="demo-btn-small">退出登录</button>
        </div>
      </template>
      <template v-else>
        <div class="login-prompt">
          <p>请登录以查看更多信息</p>
          <button @click="login" class="demo-btn-small">登录</button>
        </div>
      </template>
    </div>

    <!--
      ==========================================
      6. v-if 高级用法：登录状态综合示例
      ==========================================
      根据用户登录状态显示不同内容
    -->
    <div class="demo-section">
      <h3>6. 综合示例：登录状态判断</h3>

      <div class="status-bar">
        <span>当前状态：</span>
        <span :class="['status-badge', isLoggedIn ? 'logged-in' : 'logged-out']">
          {{ isLoggedIn ? '已登录' : '未登录' }}
        </span>
      </div>

      <!-- 根据登录状态显示不同内容 -->
      <div class="content-area">
        <!-- 已登录状态 -->
        <div v-if="isLoggedIn" class="welcome-section">
          <h4>👋 欢迎回来，{{ currentUser.name }}！</h4>
          <p>这是您的专属内容区域。</p>

          <!-- 管理员特有内容 -->
          <div v-if="currentUser.role === 'admin'" class="admin-section">
            <h5>🔐 管理员面板</h5>
            <ul>
              <li>用户管理</li>
              <li>系统设置</li>
              <li>数据统计</li>
            </ul>
          </div>
        </div>

        <!-- 未登录状态 -->
        <div v-else class="login-section">
          <h4>🔑 请先登录</h4>
          <p>登录后可享受更多功能。</p>
          <button @click="quickLogin" class="demo-btn">快速登录（演示）</button>
        </div>
      </div>
    </div>

    <!--
      ==========================================
      7. v-show 和 v-if 的性能对比
      ==========================================
      - v-if：有条件地渲染，切换时销毁/创建组件，有生命周期钩子
      - v-show：始终渲染，切换时只是修改 CSS，性能更稳定

      选择建议：
      - 频繁切换：用 v-show
      - 条件很少改变：用 v-if
      - 需要配合子组件使用动画：通常用 v-show
    -->
    <div class="demo-section">
      <h3>7. 性能对比演示</h3>
      <p>点击按钮多次切换，观察控制台输出的生命周期日志</p>

      <div class="demo-item">
        <button @click="switchComponent('if')" class="demo-btn">切换 v-if</button>
        <button @click="switchComponent('show')" class="demo-btn">切换 v-show</button>
        <button @click="resetCounter" class="demo-btn-small">重置计数器</button>
      </div>

      <div class="comparison-display">
        <div class="comp-panel">
          <h5>v-if</h5>
          <div v-if="showIfComponent" class="animated-box">
            <p>渲染次数：{{ ifRenderCount }}</p>
            <p class="note">每次切换都会触发 mounted/unmounted</p>
          </div>
          <p v-else class="hidden-text">组件已销毁</p>
        </div>

        <div class="comp-panel">
          <h5>v-show</h5>
          <div v-show="showShowComponent" class="animated-box">
            <p>渲染次数：{{ showRenderCount }}</p>
            <p class="note">只挂载一次，切换只改变 display</p>
          </div>
          <p v-show="!showShowComponent" class="hidden-text">组件已隐藏（DOM仍存在）</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// ==========================================
// 基础显示/隐藏控制
// ==========================================

// 控制 v-if 示例
const isShow = ref(true)
const toggleShow = () => {
  isShow.value = !isShow.value
}

// 控制 v-show 示例
const isVisible = ref(true)
const toggleVisible = () => {
  isVisible.value = !isVisible.value
}

// ==========================================
// 分数与等级
// ==========================================
const score = ref(85)

// ==========================================
// 用户相关
// ==========================================

// 是否有用户
const hasUser = ref(false)

// 用户数据对象
const user = ref({
  name: '张三',
  email: 'zhangsan@example.com',
  level: 'VIP 3'
})

// 登录方法
const login = () => {
  hasUser.value = true
}

// 登出方法
const logout = () => {
  hasUser.value = false
}

// 切换用户面板
const toggleUserPanel = () => {
  hasUser.value = !hasUser.value
}

// ==========================================
// 综合示例：登录状态
// ==========================================

// 是否已登录
const isLoggedIn = ref(false)

// 当前用户信息
const currentUser = ref({
  name: '李四',
  role: 'user'  // 可选值: 'user', 'admin'
})

// 快速登录（演示用）
const quickLogin = () => {
  isLoggedIn.value = true
  currentUser.value = {
    name: '李四',
    role: 'admin'
  }
}

// ==========================================
// 性能对比演示
// ==========================================

// v-if 组件的显示状态
const showIfComponent = ref(true)
const ifRenderCount = ref(0)

// v-show 组件的显示状态
const showShowComponent = ref(true)
const showRenderCount = ref(0)

// 切换组件
const switchComponent = (type) => {
  if (type === 'if') {
    showIfComponent.value = !showIfComponent.value
    if (showIfComponent.value) {
      ifRenderCount.value++
      console.log('[v-if] 组件已挂载 (mounted)')
    } else {
      console.log('[v-if] 组件已卸载 (unmounted)')
    }
  } else {
    showShowComponent.value = !showShowComponent.value
    if (showShowComponent.value) {
      showRenderCount.value++
    }
  }
}

// 重置计数器
const resetCounter = () => {
  showIfComponent.value = true
  showShowComponent.value = true
  ifRenderCount.value = 0
  showRenderCount.value = 0
  console.log('[重置] 计数器已重置')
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

/* 对比表格样式 */
.对比表 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.对比项 {
  padding: 1rem;
  border-radius: 8px;
  background: #f8f9fa;
}

.对比标题 {
  font-weight: bold;
  color: #42b883;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.对比项 ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.对比项 li {
  padding: 0.25rem 0;
  color: #666;
  font-size: 0.9rem;
}

/* 结果显示样式 */
.result {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: bold;
}

.result.success {
  background: #d4edda;
  color: #155724;
}

.result.danger {
  background: #f8d7da;
  color: #721c24;
}

/* 等级样式 */
.grade {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: bold;
  font-size: 1.1rem;
}

.grade-a { background: #d4edda; color: #155724; }
.grade-b { background: #cce5ff; color: #004085; }
.grade-c { background: #fff3cd; color: #856404; }
.grade-d { background: #ffeaa7; color: #806520; }
.grade-f { background: #f8d7da; color: #721c24; }

/* 用户面板样式 */
.user-panel,
.login-prompt {
  padding: 1.5rem;
  background: #e8f5e9;
  border-radius: 8px;
  margin-top: 1rem;
}

.login-prompt {
  background: #fff3cd;
  text-align: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.user-avatar {
  font-size: 2rem;
}

.user-name {
  font-weight: bold;
  font-size: 1.2rem;
}

.user-detail {
  color: #666;
  margin-bottom: 0.25rem;
}

.code-tip {
  background: #e7f3ff;
  border-left: 4px solid #2196f3;
  padding: 0.75rem;
  margin-top: 0.5rem;
  border-radius: 4px;
  font-size: 0.9rem;
  color: #1976d2;
}

/* 状态栏样式 */
.status-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-weight: bold;
  font-size: 0.9rem;
}

.status-badge.logged-in {
  background: #d4edda;
  color: #155724;
}

.status-badge.logged-out {
  background: #f8d7da;
  color: #721c24;
}

.content-area {
  min-height: 150px;
}

.welcome-section,
.login-section {
  padding: 1.5rem;
  border-radius: 8px;
}

.welcome-section {
  background: #e3f2fd;
}

.login-section {
  background: #fff3cd;
  text-align: center;
}

.admin-section {
  margin-top: 1rem;
  padding: 1rem;
  background: #f8d7da;
  border-radius: 8px;
}

.admin-section h5 {
  margin-bottom: 0.5rem;
  color: #721c24;
}

.admin-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.admin-section li {
  padding: 0.25rem 0;
  color: #721c24;
}

/* 性能对比样式 */
.comparison-display {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.comp-panel {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.comp-panel h5 {
  margin-bottom: 0.75rem;
  color: #35495e;
}

.animated-box {
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 6px;
  text-align: center;
}

.animated-box .note {
  font-size: 0.8rem;
  color: #666;
  margin-top: 0.5rem;
}

.hidden-text {
  color: #999;
  font-style: italic;
  text-align: center;
  padding: 1rem;
}

/* 按钮样式 */
.demo-btn {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: transform 0.2s;
}

.demo-btn:hover {
  transform: translateY(-2px);
}

.demo-btn-small {
  padding: 0.4rem 0.8rem;
  font-size: 0.85rem;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.demo-input {
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  width: 100%;
  max-width: 200px;
}

.demo-input:focus {
  border-color: #42b883;
}
</style>