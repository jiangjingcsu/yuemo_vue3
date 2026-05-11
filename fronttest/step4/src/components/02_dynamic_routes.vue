<template>
  <div class="demo-container">
    <h2>🔀 路由与状态管理 - 02 动态路由与嵌套路由</h2>

    <div class="demo-section">
      <h3>1. 动态路由参数</h3>
      <p>使用 <code>:参数名</code> 定义动态路由段，类似 Spring 的 <code>@PathVariable</code></p>

      <div class="code-block">
        <pre><code>// 路由配置
{ path: '/user/:id', component: User }

// 组件中获取参数
const route = useRoute()
console.log(route.params.id)  // 获取动态参数</code></pre>
      </div>

      <div class="java-compare">
        <span class="java-label">Java 对比</span>
        <pre><code>@GetMapping("/user/{id}")
public User getUser(@PathVariable Long id) {
    return userService.findById(id);
}</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">动态路由演示</div>
        <div class="user-buttons">
          <button
            v-for="user in users"
            :key="user.id"
            @click="selectUser(user.id)"
            :class="['user-btn', { active: selectedUserId === user.id }]"
          >
            {{ user.name }}
          </button>
        </div>
        <div v-if="selectedUser" class="user-card">
          <div class="user-avatar">{{ selectedUser.name[0] }}</div>
          <div class="user-info">
            <div class="user-name">{{ selectedUser.name }}</div>
            <div class="user-email">{{ selectedUser.email }}</div>
            <div class="user-role">{{ selectedUser.role }}</div>
          </div>
        </div>
        <p class="hint">模拟路由参数：选中用户 ID = {{ selectedUserId }}</p>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 查询参数</h3>
      <p>URL 中 <code>?key=value</code> 形式的参数，类似 Java 的 <code>@RequestParam</code></p>

      <div class="code-block">
        <pre><code>// 跳转时携带查询参数
router.push({ path: '/search', query: { keyword: 'vue', page: 1 } })

// 组件中获取
console.log(route.query.keyword)  // 'vue'
console.log(route.query.page)     // 1</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">查询参数演示</div>
        <div class="search-row">
          <input v-model="searchKeyword" placeholder="输入搜索关键词" class="search-input" />
          <button @click="doSearch" class="search-btn">搜索</button>
        </div>
        <div v-if="searchResult" class="search-result">
          <p>搜索关键词：<strong>{{ searchResult.keyword }}</strong></p>
          <p>页码：<strong>{{ searchResult.page }}</strong></p>
          <p>模拟 URL：/search?keyword={{ searchResult.keyword }}&page={{ searchResult.page }}</p>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 嵌套路由</h3>
      <p>路由中嵌套子路由，类似 Spring 的 <code>@RequestMapping</code> 嵌套</p>

      <div class="code-block">
        <pre><code>const routes = [
  {
    path: '/user/:id',
    component: UserLayout,      // 父布局
    children: [                 // 子路由
      { path: '',       component: UserHome },    // /user/123
      { path: 'posts',  component: UserPosts },   // /user/123/posts
      { path: 'settings', component: UserSettings } // /user/123/settings
    ]
  }
]</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">嵌套路由演示</div>
        <div class="nested-layout">
          <div class="nested-sidebar">
            <div class="sidebar-title">用户中心</div>
            <button
              v-for="item in menuItems"
              :key="item.key"
              @click="currentSubPage = item.key"
              :class="['menu-btn', { active: currentSubPage === item.key }]"
            >
              {{ item.icon }} {{ item.label }}
            </button>
          </div>
          <div class="nested-content">
            <div v-if="currentSubPage === 'home'">
              <h4>🏠 用户首页</h4>
              <p>欢迎回来，{{ selectedUser?.name || '请选择用户' }}！</p>
            </div>
            <div v-if="currentSubPage === 'posts'">
              <h4>📝 我的文章</h4>
              <div v-for="post in mockPosts" :key="post.id" class="post-item">
                <strong>{{ post.title }}</strong>
                <span class="post-date">{{ post.date }}</span>
              </div>
            </div>
            <div v-if="currentSubPage === 'settings'">
              <h4>⚙️ 账号设置</h4>
              <p>修改密码、通知设置等</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. params vs query 对比</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>params（路径参数）</th>
            <th>query（查询参数）</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>URL 形式</td>
            <td>/user/123</td>
            <td>/search?keyword=vue</td>
          </tr>
          <tr>
            <td>Java 对比</td>
            <td>@PathVariable</td>
            <td>@RequestParam</td>
          </tr>
          <tr>
            <td>是否必须</td>
            <td>是（路由匹配需要）</td>
            <td>否（可选）</td>
          </tr>
          <tr>
            <td>适用场景</td>
            <td>资源标识（ID、Slug）</td>
            <td>筛选、分页、搜索</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="navigation-bar">
      <router-link to="/01_router_basics">← 01 路由基础</router-link>
      <router-link to="/03_route_guards">03 路由守卫 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const users = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', role: '管理员' },
  { id: 2, name: '李四', email: 'lisi@example.com', role: '编辑' },
  { id: 3, name: '王五', email: 'wangwu@example.com', role: '用户' }
]

const selectedUserId = ref(1)
const selectedUser = computed(() => users.find(u => u.id === selectedUserId.value))

function selectUser(id) {
  selectedUserId.value = id
}

const searchKeyword = ref('')
const searchResult = ref(null)

function doSearch() {
  if (searchKeyword.value.trim()) {
    searchResult.value = {
      keyword: searchKeyword.value,
      page: 1
    }
  }
}

const currentSubPage = ref('home')

const menuItems = [
  { key: 'home', icon: '🏠', label: '首页' },
  { key: 'posts', icon: '📝', label: '文章' },
  { key: 'settings', icon: '⚙️', label: '设置' }
]

const mockPosts = [
  { id: 1, title: 'Vue 3 学习笔记', date: '2024-01-15' },
  { id: 2, title: 'Composition API 实践', date: '2024-01-10' },
  { id: 3, title: 'Pinia 状态管理', date: '2024-01-05' }
]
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

.code-block {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  margin: 15px 0;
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

.java-compare {
  background: #fff3e0;
  border-radius: 8px;
  overflow: hidden;
  margin: 15px 0;
}

.java-label {
  display: block;
  background: #ff9800;
  color: white;
  padding: 5px 15px;
  font-size: 12px;
  font-weight: bold;
}

.java-compare pre {
  margin: 0;
  padding: 15px;
  overflow-x: auto;
}

.java-compare code {
  color: #333;
  font-family: 'Consolas', monospace;
  font-size: 13px;
}

.demo-box {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-top: 15px;
}

.demo-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 15px;
}

.user-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.user-btn {
  padding: 8px 20px;
  background: #f0f0f0;
  border: 2px solid #e0e0e0;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s;
}

.user-btn.active {
  background: #42b983;
  color: white;
  border-color: #42b983;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.user-avatar {
  width: 50px;
  height: 50px;
  background: #42b983;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
}

.user-name {
  font-weight: bold;
  font-size: 16px;
}

.user-email {
  color: #666;
  font-size: 14px;
}

.user-role {
  color: #42b983;
  font-size: 12px;
  margin-top: 4px;
}

.hint {
  color: #666;
  font-size: 13px;
  margin-top: 10px;
}

.search-row {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.search-input {
  flex: 1;
  padding: 10px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #42b983;
}

.search-btn {
  padding: 10px 24px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.search-result {
  background: #f0f9f4;
  padding: 15px;
  border-radius: 8px;
  line-height: 1.8;
}

.nested-layout {
  display: flex;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  min-height: 200px;
}

.nested-sidebar {
  width: 150px;
  background: #f8f9fa;
  padding: 15px;
  border-right: 1px solid #e0e0e0;
}

.sidebar-title {
  font-weight: bold;
  margin-bottom: 15px;
  color: #2c3e50;
}

.menu-btn {
  display: block;
  width: 100%;
  text-align: left;
  padding: 8px 10px;
  background: none;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 5px;
  color: #333;
}

.menu-btn.active {
  background: #42b983;
  color: white;
}

.nested-content {
  flex: 1;
  padding: 20px;
}

.post-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.post-date {
  color: #999;
  font-size: 13px;
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

.compare-table th,
.compare-table td {
  padding: 10px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.compare-table th {
  background: #2c3e50;
  color: white;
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
