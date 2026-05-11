<template>
  <div class="deploy">
    <h2>🚀 部署策略</h2>
    <p class="desc">类似 Java 的 JAR/WAR 部署到 Tomcat，前端部署是将构建产物（dist/）放到 Web 服务器上</p>

    <el-divider />

    <section class="section">
      <h3>📋 部署流程总览</h3>
      <div class="flow-chart">
        <div class="flow-step">
          <div class="step-icon">💻</div>
          <div class="step-label">开发</div>
          <div class="step-desc">编写代码</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">📦</div>
          <div class="step-label">构建</div>
          <div class="step-desc">npm run build</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">🧪</div>
          <div class="step-label">测试</div>
          <div class="step-desc">preview 验证</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">🚀</div>
          <div class="step-label">部署</div>
          <div class="step-desc">上传到服务器</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">🌐</div>
          <div class="step-label">上线</div>
          <div class="step-desc">用户访问</div>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>🏗️ 部署方案对比</h3>
      <el-table :data="deployList" stripe border style="width: 100%;">
        <el-table-column prop="name" label="方案" width="140" />
        <el-table-column prop="desc" label="说明" />
        <el-table-column prop="cost" label="成本" width="100" />
        <el-table-column prop="difficulty" label="难度" width="100" />
        <el-table-column prop="scene" label="适用场景" width="140" />
      </el-table>
    </section>

    <el-divider />

    <section class="section">
      <h3>🐧 方案一：Nginx 部署（最常用）</h3>
      <p class="tip">类似 Java 部署到 Tomcat，Nginx 是前端最常用的 Web 服务器</p>

      <el-collapse v-model="nginxCollapse">
        <el-collapse-item title="1. 构建项目" name="build">
          <div class="code-block">
            <pre><code># 在项目根目录执行构建
npm run build

# 构建完成后生成 dist/ 目录
# dist/
# ├── index.html
# └── assets/
#     ├── js/
#     ├── css/
#     └── png/</code></pre>
          </div>
        </el-collapse-item>

        <el-collapse-item title="2. Nginx 配置" name="config">
          <div class="code-block">
            <pre><code># /etc/nginx/conf.d/vue-app.conf
server {
    listen       80;
    server_name  your-domain.com;

    # 前端静态文件目录
    root /usr/share/nginx/html;
    index index.html;

    # SPA 路由支持（关键！）
    # 所有未匹配的路径都返回 index.html
    # 由前端 Vue Router 处理路由
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理到后端
    location /api/ {
        proxy_pass http://backend:8080/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # 静态资源缓存（带 hash 的文件长期缓存）
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/css application/javascript application/json;
    gzip_min_length 1024;
}</code></pre>
          </div>
        </el-collapse-item>

        <el-collapse-item title="3. 部署命令" name="deploy">
          <div class="code-block">
            <pre><code># 方式1：scp 上传
scp -r dist/* user@server:/usr/share/nginx/html/

# 方式2：rsync 同步（推荐，增量更新）
rsync -avz --delete dist/ user@server:/usr/share/nginx/html/

# 重启 Nginx
ssh user@server "sudo nginx -s reload"</code></pre>
          </div>
        </el-collapse-item>
      </el-collapse>

      <el-alert
        title="关键：try_files $uri $uri/ /index.html"
        type="error"
        :closable="false"
        style="margin-top: 1rem;"
      >
        <p>SPA 应用必须配置这一行！否则刷新页面会 404</p>
        <p>原因：浏览器直接访问 /about 时，服务器找不到 /about 文件</p>
        <p>解决：所有路径都返回 index.html，由前端 Router 处理</p>
      </el-alert>
    </section>

    <el-divider />

    <section class="section">
      <h3>🐳 方案二：Docker 部署</h3>
      <p class="tip">类似 Java 应用的 Dockerfile，前端也可以容器化部署</p>
      <div class="code-block">
        <pre><code># Dockerfile（多阶段构建）
# 阶段1：构建
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 阶段2：运行（只保留 Nginx + 构建产物）
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]</code></pre>
      </div>
      <div class="code-block">
        <pre><code># 构建并运行
docker build -t vue-app .
docker run -d -p 80:80 vue-app</code></pre>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>⚡ 方案三：CI/CD 自动化部署</h3>
      <p class="tip">类似 Java 的 Jenkins Pipeline，前端也用 CI/CD 实现自动构建部署</p>

      <el-tabs v-model="ciTab" type="border-card">
        <el-tab-pane label="GitHub Actions" name="github">
          <div class="code-block">
            <pre><code># .github/workflows/deploy.yml
name: Deploy Vue App

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to Server
        uses: easingthemes/ssh-deploy@main
        with:
          SSH_PRIVATE_KEY: ${{ secrets.SSH_KEY }}
          REMOTE_HOST: ${{ secrets.HOST }}
          SOURCE: "dist/"
          TARGET: "/usr/share/nginx/html/"</code></pre>
          </div>
        </el-tab-pane>

        <el-tab-pane label="GitLab CI" name="gitlab">
          <div class="code-block">
            <pre><code># .gitlab-ci.yml
stages:
  - build
  - deploy

build:
  stage: build
  image: node:18-alpine
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/

deploy:
  stage: deploy
  image: alpine:latest
  script:
    - apk add --no-cache rsync openssh
    - rsync -avz --delete dist/ user@server:/usr/share/nginx/html/
  only:
    - main</code></pre>
          </div>
        </el-tab-pane>
      </el-tabs>
    </section>

    <el-divider />

    <section class="section">
      <h3>⚠️ 部署常见问题</h3>
      <el-collapse v-model="faqCollapse">
        <el-collapse-item title="刷新页面 404" name="faq1">
          <p><strong>原因：</strong>SPA 路由由前端处理，服务器不认识 /about 等路径</p>
          <p><strong>解决：</strong>Nginx 配置 <code>try_files $uri $uri/ /index.html;</code></p>
        </el-collapse-item>
        <el-collapse-item title="静态资源 404" name="faq2">
          <p><strong>原因：</strong>构建时的 publicPath 与部署路径不一致</p>
          <p><strong>解决：</strong>vite.config.js 中设置 <code>base: '/your-path/'</code></p>
        </el-collapse-item>
        <el-collapse-item title="API 请求 404" name="faq3">
          <p><strong>原因：</strong>生产环境没有 Vite 代理</p>
          <p><strong>解决：</strong>Nginx 配置 <code>proxy_pass</code> 或后端配置 CORS</p>
        </el-collapse-item>
        <el-collapse-item title="缓存导致更新不生效" name="faq4">
          <p><strong>原因：</strong>浏览器缓存了旧的 index.html</p>
          <p><strong>解决：</strong>index.html 设置不缓存，带 hash 的资源长期缓存</p>
        </el-collapse-item>
      </el-collapse>
    </section>

    <el-divider />

    <section class="section">
      <h3>💡 Java 架构师对照理解</h3>
      <el-table :data="comparisonList" stripe border style="width: 100%;">
        <el-table-column prop="java" label="Java 部署" width="280" />
        <el-table-column prop="vue" label="Vue 部署" width="280" />
        <el-table-column prop="note" label="说明" />
      </el-table>
    </section>

    <el-divider />

    <section class="section">
      <h3>📝 完整部署检查清单</h3>
      <div class="checklist">
        <el-checkbox v-model="checks.build" disabled>构建成功（npm run build 无报错）</el-checkbox>
        <el-checkbox v-model="checks.env" disabled>环境变量正确（.env.production 已配置）</el-checkbox>
        <el-checkbox v-model="checks.base" disabled>base 路径正确（vite.config.js 的 base）</el-checkbox>
        <el-checkbox v-model="checks.proxy" disabled>API 代理已配置（Nginx/CORS）</el-checkbox>
        <el-checkbox v-model="checks.router" disabled>路由 history 模式（try_files 配置）</el-checkbox>
        <el-checkbox v-model="checks.cache" disabled>缓存策略正确（html 不缓存，assets 长缓存）</el-checkbox>
        <el-checkbox v-model="checks.gzip" disabled>Gzip 压缩已开启</el-checkbox>
        <el-checkbox v-model="checks.https" disabled>HTTPS 已配置（生产环境必须）</el-checkbox>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const nginxCollapse = ref(['build'])
const ciTab = ref('github')
const faqCollapse = ref([])

const deployList = reactive([
  {
    name: 'Nginx 部署',
    desc: '构建后上传到 Nginx 服务器，最经典的方式',
    cost: '低',
    difficulty: '简单',
    scene: '中小项目'
  },
  {
    name: 'Docker 部署',
    desc: '容器化部署，环境一致性好',
    cost: '中',
    difficulty: '中等',
    scene: '团队协作'
  },
  {
    name: 'CI/CD 自动化',
    desc: 'Git push 后自动构建部署',
    cost: '中',
    difficulty: '中等',
    scene: '持续交付'
  },
  {
    name: '云平台部署',
    desc: 'Vercel / Netlify / 阿里云 OSS',
    cost: '低~高',
    difficulty: '最简单',
    scene: '快速上线'
  }
])

const comparisonList = reactive([
  { java: 'JAR 打包', vue: 'npm run build', note: '构建产物' },
  { java: 'Tomcat 部署', vue: 'Nginx 部署', note: 'Web 服务器' },
  { java: 'Docker 镜像', vue: 'Docker 镜像', note: '容器化' },
  { java: 'Jenkins Pipeline', vue: 'GitHub Actions', note: 'CI/CD' },
  { java: 'application.yml', vue: '.env.production', note: '环境配置' },
  { java: 'Nginx 反向代理', vue: 'Nginx 反向代理', note: 'API 代理' }
])

const checks = reactive({
  build: true,
  env: true,
  base: true,
  proxy: true,
  router: true,
  cache: true,
  gzip: true,
  https: false
})
</script>

<style scoped>
.deploy { padding: 0.5rem; }
.desc { color: #666; margin: 0.5rem 0 1rem; line-height: 1.6; }
.section { margin-bottom: 1rem; }
.section h3 { color: #303133; margin-bottom: 0.5rem; }
.tip { color: #909399; font-size: 0.9rem; margin: 0.5rem 0; }
.code-block {
  background: #1e1e1e; color: #d4d4d4; border-radius: 8px;
  padding: 1rem; margin: 0.5rem 0; overflow-x: auto; font-size: 0.85rem; line-height: 1.6;
}
.flow-chart {
  display: flex; align-items: center; gap: 0.5rem;
  overflow-x: auto; padding: 1rem 0;
}
.flow-step {
  text-align: center; padding: 1rem; background: #f5f7fa;
  border-radius: 10px; min-width: 100px; border: 2px solid #e4e7ed;
}
.step-icon { font-size: 1.5rem; }
.step-label { font-weight: bold; margin: 0.25rem 0; font-size: 0.9rem; }
.step-desc { font-size: 0.75rem; color: #909399; }
.flow-arrow { color: #409eff; font-size: 1.2rem; font-weight: bold; }
.checklist {
  display: flex; flex-direction: column; gap: 0.5rem;
  padding: 1rem; background: #f5f7fa; border-radius: 8px;
}
</style>
