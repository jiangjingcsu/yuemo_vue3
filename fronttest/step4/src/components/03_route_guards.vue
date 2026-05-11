<template>
  <div class="demo-container">
    <h2>🛡️ 路由与状态管理 - 03 路由守卫</h2>

    <div class="demo-section">
      <h3>1. 什么是路由守卫？</h3>
      <p>
        路由守卫是导航过程中的"拦截器"，可以在路由跳转前后执行逻辑。
        类似于 Java Spring 的 <code>HandlerInterceptor</code> 或 <code>Filter</code>。
      </p>

      <div class="flow-diagram">
        <div class="flow-step">导航触发</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step guard">全局前置守卫</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step guard">路由独享守卫</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">组件渲染</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step guard">全局后置守卫</div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 全局前置守卫 (beforeEach)</h3>
      <p>最常用的守卫，适合做权限控制：</p>

      <div class="code-block">
        <pre><code>router.beforeEach((to, from, next) => {
  // to:   即将进入的路由
  // from: 当前离开的路由
  // next: 放行函数

  const isLoggedIn = localStorage.getItem('token')

  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')    // 重定向到登录页
  } else {
    next()            // 放行
  }
})</code></pre>
      </div>

      <div class="java-compare">
        <span class="java-label">Java 对比 - Spring Interceptor</span>
        <pre><code>@Component
public class AuthInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request,
                             HttpServletResponse response,
                             Object handler) {
        String token = request.getHeader("Authorization");
        if (token == null) {
            response.sendRedirect("/login");
            return false;  // 不放行
        }
        return true;       // 放行
    }
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 登录拦截演示</h3>

      <div class="demo-box">
        <div class="demo-title">模拟登录状态</div>
        <div class="auth-status">
          <span :class="['status-badge', isLoggedIn ? 'logged-in' : 'logged-out']">
            {{ isLoggedIn ? '✅ 已登录' : '❌ 未登录' }}
          </span>
          <button @click="toggleLogin" class="auth-btn">
            {{ isLoggedIn ? '退出登录' : '模拟登录' }}
          </button>
        </div>

        <div class="protected-pages">
          <button
            v-for="page in pages"
            :key="page.path"
            @click="tryAccess(page)"
            :class="['page-btn', { protected: page.requiresAuth }]"
          >
            {{ page.requiresAuth ? '🔒' : '🌐' }} {{ page.name }}
          </button>
        </div>

        <div class="access-log">
          <div v-for="(log, index) in accessLogs" :key="index" :class="['log-item', log.allowed ? 'success' : 'denied']">
            {{ log.allowed ? '✅' : '🚫' }} {{ log.message }}
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 路由元信息 (meta)</h3>
      <p>使用 <code>meta</code> 字段给路由附加自定义数据：</p>

      <div class="code-block">
        <pre><code>const routes = [
  {
    path: '/dashboard',
    component: Dashboard,
    meta: { requiresAuth: true, title: '控制台' }  // 自定义元信息
  },
  {
    path: '/login',
    component: Login,
    meta: { requiresAuth: false, title: '登录' }
  }
]

// 在守卫中访问
router.beforeEach((to) => {
  if (to.meta.requiresAuth) {
    // 需要登录才能访问
  }
  document.title = to.meta.title || '默认标题'
})</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 守卫类型总结</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>守卫类型</th>
            <th>定义位置</th>
            <th>Java 对比</th>
            <th>用途</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>beforeEach</td>
            <td>router 上</td>
            <td>Filter</td>
            <td>全局权限控制</td>
          </tr>
          <tr>
            <td>beforeEnter</td>
            <td>路由配置上</td>
            <td>Interceptor</td>
            <td>单个路由权限</td>
          </tr>
          <tr>
            <td>beforeRouteEnter</td>
            <td>组件内</td>
            <td>@PostConstruct</td>
            <td>进入组件前</td>
          </tr>
          <tr>
            <td>beforeRouteLeave</td>
            <td>组件内</td>
            <td>@PreDestroy</td>
            <td>离开组件前（防误操作）</td>
          </tr>
          <tr>
            <td>afterEach</td>
            <td>router 上</td>
            <td>@After</td>
            <td>日志、标题更新</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="navigation-bar">
      <router-link to="/02_dynamic_routes">← 02 动态路由</router-link>
      <router-link to="/04_pinia_basics">04 Pinia基础 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isLoggedIn = ref(false)
const accessLogs = ref([])

const pages = [
  { path: '/home', name: '首页', requiresAuth: false },
  { path: '/about', name: '关于', requiresAuth: false },
  { path: '/dashboard', name: '控制台', requiresAuth: true },
  { path: '/settings', name: '设置', requiresAuth: true },
  { path: '/admin', name: '管理后台', requiresAuth: true }
]

function toggleLogin() {
  isLoggedIn.value = !isLoggedIn.value
  accessLogs.value.unshift({
    allowed: true,
    message: isLoggedIn.value ? '登录成功' : '已退出登录'
  })
  if (accessLogs.value.length > 8) accessLogs.value.pop()
}

function tryAccess(page) {
  const allowed = !page.requiresAuth || isLoggedIn.value
  accessLogs.value.unshift({
    allowed,
    message: allowed
      ? `访问 ${page.name}（${page.requiresAuth ? '需登录-已认证' : '公开页面'}）`
      : `访问 ${page.name} 被拦截！需要登录`
  })
  if (accessLogs.value.length > 8) accessLogs.value.pop()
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

.flow-diagram {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 15px;
  flex-wrap: wrap;
}

.flow-step {
  padding: 8px 15px;
  background: white;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  font-size: 13px;
}

.flow-step.guard {
  background: #fff3e0;
  border: 2px solid #ff9800;
  font-weight: bold;
}

.flow-arrow {
  color: #999;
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

.auth-status {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.status-badge {
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: bold;
}

.status-badge.logged-in {
  background: #e8f5e9;
  color: #2e7d32;
}

.status-badge.logged-out {
  background: #ffebee;
  color: #c62828;
}

.auth-btn {
  padding: 8px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.protected-pages {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 15px;
}

.page-btn {
  padding: 8px 16px;
  background: #f0f0f0;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.page-btn.protected {
  border-color: #ff9800;
  background: #fff8e1;
}

.page-btn:hover {
  border-color: #42b983;
}

.access-log {
  max-height: 200px;
  overflow-y: auto;
}

.log-item {
  padding: 8px 12px;
  margin-bottom: 5px;
  border-radius: 4px;
  font-size: 13px;
}

.log-item.success {
  background: #e8f5e9;
  color: #2e7d32;
}

.log-item.denied {
  background: #ffebee;
  color: #c62828;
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
