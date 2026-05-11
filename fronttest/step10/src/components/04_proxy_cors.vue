<template>
  <div class="proxy-cors">
    <h2>🔗 代理配置与跨域</h2>
    <p class="desc">类似 Java 中 Nginx 反向代理解决跨域，前端开发时通过 Vite Proxy 代理 API 请求，避免浏览器的同源策略限制</p>

    <el-divider />

    <section class="section">
      <h3>🤔 什么是跨域？</h3>
      <p class="tip">浏览器的同源策略（Same-Origin Policy）限制了不同源之间的请求，类似 Java 的安全沙箱</p>
      <div class="origin-box">
        <div class="origin-item same">
          <h4>✅ 同源（允许请求）</h4>
          <p>前端: http://localhost:5173</p>
          <p>后端: http://localhost:5173/api</p>
          <p class="origin-note">协议 + 域名 + 端口 完全一致</p>
        </div>
        <div class="origin-item diff">
          <h4>❌ 跨域（浏览器拦截）</h4>
          <p>前端: http://localhost:5173</p>
          <p>后端: http://localhost:8080</p>
          <p class="origin-note">端口不同 → 浏览器阻止请求</p>
        </div>
      </div>

      <el-alert
        title="跨域是浏览器行为，不是服务器行为"
        type="warning"
        :closable="false"
        style="margin-top: 1rem;"
      >
        <p>Postman / curl 不受跨域限制，因为它们不是浏览器</p>
        <p>类似 Java 的 SecurityManager 限制，只在 JVM 内生效</p>
      </el-alert>
    </section>

    <el-divider />

    <section class="section">
      <h3>🛠️ 解决方案对比</h3>
      <el-table :data="solutionList" stripe border style="width: 100%;">
        <el-table-column prop="name" label="方案" width="160" />
        <el-table-column prop="where" label="在哪里解决" width="140" />
        <el-table-column prop="desc" label="说明" />
        <el-table-column prop="scene" label="适用场景" width="160" />
      </el-table>
    </section>

    <el-divider />

    <section class="section">
      <h3>⚙️ Vite 代理配置（开发环境）</h3>
      <p class="tip">类似 Nginx 的 proxy_pass，将前端请求转发到后端服务器</p>
      <div class="code-block">
        <pre><code>// vite.config.js
export default defineConfig({
  server: {
    proxy: {
      // 规则：以 /api 开头的请求转发到后端
      '/api': {
        target: 'http://localhost:8080',  // 后端地址
        changeOrigin: true,               // 修改请求头中的 Origin
        rewrite: (path) => path.replace(/^\/api/, ''),
        // rewrite 说明：
        //   前端请求: /api/user/list
        //   转发到:   http://localhost:8080/user/list
        //   去掉了 /api 前缀

        configure: (proxy) => {
          // 代理请求事件（可选，用于调试）
          proxy.on('proxyReq', (proxyReq) => {
            console.log(`[Proxy] ${proxyReq.method} ${proxyReq.path}`)
          })
          proxy.on('error', (err) => {
            console.error('[Proxy Error]', err.message)
          })
        }
      },

      // 可以配置多个代理规则
      '/ws': {
        target: 'ws://localhost:8081',    // WebSocket 代理
        ws: true                           // 启用 WebSocket
      }
    }
  }
})</code></pre>
      </div>

      <div class="demo-box">
        <h4>请求流程演示</h4>
        <div class="flow-steps">
          <div class="flow-step-item">
            <span class="step-num">1</span>
            <span>浏览器发送: <code>GET http://localhost:5173/api/user/list</code></span>
          </div>
          <div class="flow-step-item">
            <span class="step-num">2</span>
            <span>Vite Dev Server 匹配 /api 前缀</span>
          </div>
          <div class="flow-step-item">
            <span class="step-num">3</span>
            <span>rewrite 去掉 /api → <code>/user/list</code></span>
          </div>
          <div class="flow-step-item">
            <span class="step-num">4</span>
            <span>转发到: <code>http://localhost:8080/user/list</code></span>
          </div>
          <div class="flow-step-item">
            <span class="step-num">5</span>
            <span>后端响应 → Vite → 浏览器（同源，不跨域）</span>
          </div>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>🌐 后端 CORS 配置（生产环境）</h3>
      <p class="tip">生产环境没有 Vite 代理，需要后端配置 CORS 响应头，类似 Java Filter</p>

      <el-tabs v-model="corsTab" type="border-card">
        <el-tab-pane label="Spring Boot 配置" name="spring">
          <div class="code-block">
            <pre><code>// 方式1：全局 CORS 配置（推荐）
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("https://your-domain.com")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowedHeaders("*")
            .allowCredentials(true)
            .maxAge(3600);
    }
}

// 方式2：CorsFilter
@Bean
public CorsFilter corsFilter() {
    CorsConfiguration config = new CorsConfiguration();
    config.addAllowedOrigin("https://your-domain.com");
    config.addAllowedMethod("*");
    config.addAllowedHeader("*");
    config.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source =
        new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/api/**", config);
    return new CorsFilter(source);
}</code></pre>
          </div>
        </el-tab-pane>

        <el-tab-pane label="Nginx 配置" name="nginx">
          <div class="code-block">
            <pre><code># Nginx 反向代理 + CORS
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }

    # API 代理到后端
    location /api/ {
        proxy_pass http://backend:8080/;

        # CORS 响应头（如果前后端同域则不需要）
        add_header Access-Control-Allow-Origin *;
        add_header Access-Control-Allow-Methods
          'GET, POST, PUT, DELETE, OPTIONS';
        add_header Access-Control-Allow-Headers '*';

        # OPTIONS 预检请求处理
        if ($request_method = OPTIONS) {
            return 204;
        }
    }
}</code></pre>
          </div>
        </el-tab-pane>
      </el-tabs>
    </section>

    <el-divider />

    <section class="section">
      <h3>🔍 Axios 请求封装</h3>
      <p class="tip">类似 Java 中封装 HttpClient 工具类，统一处理请求基础配置和错误</p>
      <div class="code-block">
        <pre><code>// src/utils/request.js
import axios from 'axios'

const request = axios.create({
  baseURL: '/api',           // 所有请求自动加 /api 前缀
  timeout: 10000,            // 超时时间 10s
  headers: { 'Content-Type': 'application/json' }
})

// 请求拦截器（类似 Java Filter 的 doFilter 前置处理）
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器（类似 Java Filter 的后置处理）
request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      // token 过期，跳转登录
    }
    return Promise.reject(error)
  }
)

export default request</code></pre>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>💡 Java 架构师对照理解</h3>
      <el-table :data="comparisonList" stripe border style="width: 100%;">
        <el-table-column prop="java" label="Java 概念" width="280" />
        <el-table-column prop="vue" label="Vue/Vite 对应" width="280" />
        <el-table-column prop="note" label="说明" />
      </el-table>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const corsTab = ref('spring')

const solutionList = reactive([
  {
    name: 'Vite Proxy',
    where: '前端开发服务器',
    desc: '开发时通过 Vite 代理转发请求，无需后端改动',
    scene: '开发环境'
  },
  {
    name: '后端 CORS',
    where: '后端服务器',
    desc: '后端设置 Access-Control-Allow-* 响应头',
    scene: '生产环境'
  },
  {
    name: 'Nginx 反向代理',
    where: 'Nginx 服务器',
    desc: '通过 Nginx 统一入口，前后端同域',
    scene: '生产环境（推荐）'
  },
  {
    name: 'WebSocket 代理',
    where: 'Vite / Nginx',
    desc: '配置 ws: true 支持实时通信代理',
    scene: '实时通信场景'
  }
])

const comparisonList = reactive([
  { java: 'Nginx 反向代理', vue: 'Vite server.proxy', note: '请求转发' },
  { java: 'Spring CorsFilter', vue: '后端 CORS 响应头', note: '跨域许可' },
  { java: 'HttpUtils 工具类', vue: 'Axios 封装', note: '请求工具' },
  { java: 'Filter 拦截器', vue: 'Axios Interceptor', note: '请求/响应拦截' },
  { java: 'SecurityManager', vue: '同源策略', note: '安全沙箱' },
  { java: 'HttpServletRequest', vue: 'Axios Request Config', note: '请求配置' }
])
</script>

<style scoped>
.proxy-cors { padding: 0.5rem; }
.desc { color: #666; margin: 0.5rem 0 1rem; line-height: 1.6; }
.section { margin-bottom: 1rem; }
.section h3 { color: #303133; margin-bottom: 0.5rem; }
.tip { color: #909399; font-size: 0.9rem; margin: 0.5rem 0; }
.code-block {
  background: #1e1e1e; color: #d4d4d4; border-radius: 8px;
  padding: 1rem; margin: 0.5rem 0; overflow-x: auto; font-size: 0.85rem; line-height: 1.6;
}
.origin-box { display: flex; gap: 1rem; margin-top: 0.5rem; }
.origin-item {
  flex: 1; padding: 1rem; border-radius: 8px; line-height: 1.8;
}
.origin-item.same { background: #f0f9eb; border: 1px solid #c2e7b0; }
.origin-item.diff { background: #fef0f0; border: 1px solid #fbc4c4; }
.origin-item h4 { margin-bottom: 0.5rem; }
.origin-note { font-size: 0.85rem; color: #909399; margin-top: 0.25rem; }
.demo-box {
  background: #f5f7fa; border-radius: 8px; padding: 1rem; margin-top: 0.5rem;
}
.demo-box h4 { margin-bottom: 0.75rem; color: #303133; }
.flow-steps { display: flex; flex-direction: column; gap: 0.5rem; }
.flow-step-item {
  display: flex; align-items: center; gap: 0.75rem;
  padding: 0.5rem; background: #fff; border-radius: 6px;
  border-left: 3px solid #409eff;
}
.step-num {
  display: flex; align-items: center; justify-content: center;
  width: 28px; height: 28px; border-radius: 50%;
  background: #409eff; color: #fff; font-weight: bold; font-size: 0.85rem;
}
.flow-step-item code {
  background: #ecf5ff; padding: 2px 6px; border-radius: 4px;
  font-size: 0.85rem; color: #409eff;
}
</style>
