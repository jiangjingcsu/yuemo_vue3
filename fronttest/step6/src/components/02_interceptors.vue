<template>
  <div class="demo-container">
    <h2>🔄 HTTP请求 - 02 请求/响应拦截器</h2>

    <div class="demo-section">
      <h3>1. 什么是拦截器？</h3>
      <p>
        拦截器可以在请求发出前或响应到达前进行统一处理。
        类似于 Java Spring 的 <code>HandlerInterceptor</code> 或 <code>Filter</code>。
      </p>

      <div class="flow-diagram">
        <div class="flow-step">请求发出</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step guard">请求拦截器</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">服务器</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step guard">响应拦截器</div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">业务代码</div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 请求拦截器</h3>
      <p>在请求发出前统一处理，最常用的场景是添加 Token：</p>

      <div class="code-block">
        <pre><code>axios.interceptors.request.use(
  (config) => {
    // 在请求头中添加 Token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    // 显示 Loading
    NProgress.start()
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)</code></pre>
      </div>

      <div class="java-compare">
        <span class="java-label">Java 对比 - Spring Filter</span>
        <pre><code>@Component
public class AuthFilter implements Filter {

    @Override
    public void doFilter(ServletRequest req,
                         ServletResponse res,
                         FilterChain chain) {
        HttpServletRequest request = (HttpServletRequest) req;
        String token = request.getHeader("Authorization");
        if (token == null) {
            // 拦截请求
            res.sendRedirect("/login");
            return;
        }
        // 放行
        chain.doFilter(req, res);
    }
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 响应拦截器</h3>
      <p>在响应到达业务代码前统一处理：</p>

      <div class="code-block">
        <pre><code>axios.interceptors.response.use(
  (response) => {
    // 2xx 范围内的状态码都会触发该函数
    NProgress.done()
    return response.data  // 只返回 data 部分
  },
  (error) => {
    NProgress.done()
    if (error.response.status === 401) {
      // Token 过期，跳转登录
      router.push('/login')
    } else if (error.response.status === 403) {
      // 无权限
      ElMessage.error('无权限访问')
    } else if (error.response.status === 500) {
      // 服务器错误
      ElMessage.error('服务器异常')
    }
    return Promise.reject(error)
  }
)</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 拦截器演示</h3>

      <div class="demo-box">
        <div class="demo-title">模拟请求拦截器</div>
        <div class="interceptor-config">
          <label class="toggle-label">
            <input type="checkbox" v-model="addToken" />
            <span>添加 Token 到请求头</span>
          </label>
          <label class="toggle-label">
            <input type="checkbox" v-model="addTimestamp" />
            <span>添加时间戳参数</span>
          </label>
        </div>
        <button @click="sendWithInterceptor" class="action-btn">发送请求</button>
        <div v-if="interceptorLog" class="log-area">
          <div v-for="(log, i) in interceptorLog" :key="i" :class="['log-line', log.type]">
            {{ log.message }}
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 拦截器常见用途</h3>

      <div class="use-cases">
        <div class="use-case">
          <div class="case-icon">🔑</div>
          <div class="case-title">Token 注入</div>
          <div class="case-desc">自动在请求头添加 Authorization</div>
        </div>
        <div class="use-case">
          <div class="case-icon">⏳</div>
          <div class="case-title">Loading 控制</div>
          <div class="case-desc">请求开始显示，结束隐藏</div>
        </div>
        <div class="use-case">
          <div class="case-icon">🚫</div>
          <div class="case-title">权限校验</div>
          <div class="case-desc">401 跳转登录，403 提示无权限</div>
        </div>
        <div class="use-case">
          <div class="case-icon">📊</div>
          <div class="case-title">日志记录</div>
          <div class="case-desc">记录请求/响应信息用于调试</div>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/01_axios_basics">← 01 Axios基础</router-link>
      <router-link to="/03_api_module">03 API封装 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const addToken = ref(true)
const addTimestamp = ref(false)
const interceptorLog = ref([])

async function sendWithInterceptor() {
  interceptorLog.value = []
  const logs = interceptorLog.value

  logs.push({ type: 'info', message: '📤 请求拦截器开始处理...' })

  const config = { params: {} }

  if (addToken.value) {
    config.headers = { Authorization: 'Bearer mock-token-12345' }
    logs.push({ type: 'success', message: '  ✅ 已添加 Token: Bearer mock-token-12345' })
  }

  if (addTimestamp.value) {
    config.params._t = Date.now()
    logs.push({ type: 'success', message: `  ✅ 已添加时间戳: _t=${config.params._t}` })
  }

  logs.push({ type: 'info', message: '📤 请求已发出 → GET /api/users/1' })

  try {
    const { data } = await axios.get('/api/users/1', config)
    logs.push({ type: 'info', message: '📥 响应拦截器开始处理...' })
    logs.push({ type: 'success', message: '  ✅ 状态码: 200 OK' })
    logs.push({ type: 'success', message: `  ✅ 响应数据: ${data.name} (${data.email})` })
  } catch (err) {
    logs.push({ type: 'error', message: `  ❌ 请求失败: ${err.message}` })
  }
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.flow-diagram { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 15px; flex-wrap: wrap; }
.flow-step { padding: 8px 15px; background: white; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); font-size: 13px; }
.flow-step.guard { background: #fff3e0; border: 2px solid #ff9800; font-weight: bold; }
.flow-arrow { color: #999; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.java-compare { background: #fff3e0; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.java-label { display: block; background: #ff9800; color: white; padding: 5px 15px; font-size: 12px; font-weight: bold; }
.java-compare pre { margin: 0; padding: 15px; overflow-x: auto; }
.java-compare code { color: #333; font-family: 'Consolas', monospace; font-size: 13px; }
.demo-box { border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; margin-top: 15px; }
.demo-title { font-weight: bold; color: #42b983; margin-bottom: 15px; }
.interceptor-config { display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px; }
.toggle-label { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.toggle-label input { width: 18px; height: 18px; accent-color: #42b983; }
.action-btn { padding: 10px 24px; background: #42b983; color: white; border: none; border-radius: 6px; cursor: pointer; }
.log-area { background: #1e1e1e; border-radius: 8px; padding: 15px; margin-top: 15px; max-height: 250px; overflow-y: auto; }
.log-line { font-family: 'Consolas', monospace; font-size: 13px; padding: 3px 0; }
.log-line.info { color: #64b5f6; }
.log-line.success { color: #81c784; }
.log-line.error { color: #e57373; }
.use-cases { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; margin-top: 15px; }
.use-case { padding: 15px; background: #f8f9fa; border-radius: 8px; text-align: center; }
.case-icon { font-size: 2rem; margin-bottom: 8px; }
.case-title { font-weight: bold; margin-bottom: 5px; }
.case-desc { color: #666; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
