<template>
  <div class="demo-container">
    <h2>🛤️ 路由与状态管理 - 01 路由基础</h2>

    <div class="demo-section">
      <h3>1. 什么是 Vue Router？</h3>
      <p>
        <code>Vue Router</code> 是 Vue.js 的官方路由管理器，实现单页应用（SPA）的页面导航。
        类似于 Java Spring 的 <code>@RequestMapping</code>，但运行在浏览器端。
      </p>

      <div class="compare-box">
        <div class="compare-item">
          <div class="compare-title">传统多页应用（MPA）</div>
          <div class="compare-desc">
            点击链接 → 请求服务器 → 返回新 HTML → 整页刷新<br/>
            类似：每个页面都是独立的 JSP/Thymeleaf
          </div>
        </div>
        <div class="compare-item active">
          <div class="compare-title">单页应用（SPA）</div>
          <div class="compare-desc">
            点击链接 → JS 切换组件 → 无刷新更新<br/>
            类似：一个页面，通过 @RequestMapping 映射不同方法
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 路由配置</h3>
      <p>路由在 <code>main.js</code> 中配置：</p>

      <div class="code-block">
        <pre><code>import { createRouter, createWebHistory } from 'vue-router'

// 路由表 = URL 和 组件 的映射关系
const routes = [
  { path: '/',          component: Home },      // 首页
  { path: '/about',     component: About },     // 关于页
  { path: '/user/:id',  component: User }       // 动态路由
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),  // HTML5 模式（无 # 号）
  routes                         // 路由表
})

// 挂载到 Vue 应用
app.use(router)</code></pre>
      </div>

      <div class="java-compare">
        <span class="java-label">Java 对比</span>
        <pre><code>@Controller
public class PageController {

    @GetMapping("/")          → { path: '/', component: Home }
    public String home() { return "home"; }

    @GetMapping("/about")     → { path: '/about', component: About }
    public String about() { return "about"; }

    @GetMapping("/user/{id}") → { path: '/user/:id', component: User }
    public String user(@PathVariable int id) { return "user"; }
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 导航方式</h3>

      <div class="demo-item">
        <span class="label">声明式导航：</span>
        <code>&lt;router-link to="/about"&gt;关于&lt;/router-link&gt;</code>
      </div>

      <div class="demo-item">
        <span class="label">编程式导航：</span>
        <code>router.push('/about')</code>
      </div>

      <div class="demo-box">
        <div class="demo-title">实际演示</div>
        <div class="nav-demo">
          <button @click="goTo('01_router_basics')" class="nav-btn">路由基础</button>
          <button @click="goTo('02_dynamic_routes')" class="nav-btn">动态路由</button>
          <button @click="goTo('04_pinia_basics')" class="nav-btn">Pinia基础</button>
        </div>
        <div class="current-route">
          当前路由：<code>{{ $route.path }}</code>
        </div>
        <button @click="goBack" class="back-btn">← 返回上一页</button>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. router-link vs a 标签</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>&lt;a&gt; 标签</th>
            <th>&lt;router-link&gt;</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>页面刷新</td>
            <td>整页刷新 ❌</td>
            <td>无刷新切换 ✅</td>
          </tr>
          <tr>
            <td>请求服务器</td>
            <td>是 ❌</td>
            <td>否 ✅</td>
          </tr>
          <tr>
            <td>体验</td>
            <td>慢，白屏</td>
            <td>快，流畅</td>
          </tr>
          <tr>
            <td>激活状态</td>
            <td>需手动处理</td>
            <td>自动添加 .router-link-active ✅</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>5. History 模式 vs Hash 模式</h3>

      <div class="mode-compare">
        <div class="mode-item">
          <div class="mode-title">Hash 模式</div>
          <div class="mode-url">http://example.com/<strong>#</strong>/about</div>
          <div class="mode-desc">URL 带 # 号，不需要服务器配置</div>
        </div>
        <div class="mode-item active">
          <div class="mode-title">History 模式（推荐）</div>
          <div class="mode-url">http://example.com/about</div>
          <div class="mode-desc">URL 干净，需要服务器配置回退</div>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <span></span>
      <router-link to="/02_dynamic_routes">02 动态路由 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

function goTo(path) {
  router.push('/' + path)
}

function goBack() {
  router.back()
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

.compare-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 15px;
}

.compare-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
}

.compare-item.active {
  border-color: #42b983;
  background: #f0f9f4;
}

.compare-title {
  font-weight: bold;
  margin-bottom: 8px;
}

.compare-desc {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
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
  line-height: 1.5;
}

.demo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 10px;
}

.label {
  color: #666;
  font-weight: bold;
  min-width: 100px;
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

.nav-demo {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.nav-btn {
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-btn:hover {
  background: #3aa876;
}

.current-route {
  background: #1e1e1e;
  color: #0f0;
  padding: 10px;
  border-radius: 4px;
  font-family: monospace;
  margin-bottom: 10px;
}

.back-btn {
  padding: 10px 20px;
  background: #666;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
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

.mode-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-top: 15px;
}

.mode-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  text-align: center;
}

.mode-item.active {
  border-color: #42b983;
  background: #f0f9f4;
}

.mode-title {
  font-weight: bold;
  margin-bottom: 8px;
}

.mode-url {
  background: #1e1e1e;
  color: #0f0;
  padding: 8px;
  border-radius: 4px;
  font-family: monospace;
  margin-bottom: 8px;
  font-size: 13px;
}

.mode-desc {
  color: #666;
  font-size: 13px;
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
