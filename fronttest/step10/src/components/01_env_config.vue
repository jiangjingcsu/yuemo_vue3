<template>
  <div class="env-config">
    <h2>⚙️ 环境变量与配置管理</h2>
    <p class="desc">类似 Java 中 application-dev.yml / application-prod.yml 的多环境配置，Vue 使用 .env 文件管理不同环境的变量</p>

    <el-divider />

    <section class="section">
      <h3>📋 当前环境变量一览</h3>
      <p class="tip">所有 VITE_ 开头的变量会自动暴露给客户端代码，类似 Spring 的 @Value 注入</p>
      <el-table :data="envList" stripe border style="width: 100%; margin-top: 1rem;">
        <el-table-column prop="key" label="变量名" width="260" />
        <el-table-column prop="value" label="当前值" />
        <el-table-column prop="source" label="来源文件" width="180" />
        <el-table-column prop="desc" label="说明" width="200" />
      </el-table>
    </section>

    <el-divider />

    <section class="section">
      <h3>📁 .env 文件结构说明</h3>
      <p class="tip">Vite 按优先级加载 .env 文件，类似 Spring Boot 的配置文件优先级</p>
      <div class="code-block">
        <pre><code>项目根目录/
├── .env                  ← 所有环境共享的变量（优先级最低）
├── .env.development      ← npm run dev 时加载（开发环境）
├── .env.staging          ← npm run build --mode staging 时加载（预发布）
└── .env.production       ← npm run build 时加载（生产环境，优先级最高）</code></pre>
      </div>

      <el-alert
        title="重要规则：只有 VITE_ 前缀的变量才会暴露给浏览器端代码"
        type="warning"
        :closable="false"
        style="margin-top: 1rem;"
      >
        <p>类似 Java 中只有 public 的属性才能被外部访问</p>
        <p>❌ API_KEY=xxx → 浏览器端访问不到</p>
        <p>✅ VITE_API_KEY=xxx → 可以通过 import.meta.env.VITE_API_KEY 访问</p>
      </el-alert>
    </section>

    <el-divider />

    <section class="section">
      <h3>🔧 运行时配置切换</h3>
      <p class="tip">通过 --mode 参数指定环境，类似 java -Dspring.profiles.active=prod</p>
      <div class="code-block">
        <pre><code># package.json 中的 scripts 配置
"scripts": {
  "dev": "vite",                          ← 默认 development 模式
  "build": "vite build",                  ← 默认 production 模式
  "build:staging": "vite build --mode staging",  ← 指定 staging 模式
  "build:prod": "vite build --mode production"   ← 显式指定 production
}</code></pre>
      </div>

      <div class="demo-box">
        <h4>实时切换模拟</h4>
        <el-radio-group v-model="selectedMode" @change="handleModeChange">
          <el-radio-button value="development">开发环境</el-radio-button>
          <el-radio-button value="staging">预发布环境</el-radio-button>
          <el-radio-button value="production">生产环境</el-radio-button>
        </el-radio-group>
        <div class="mode-result" v-if="modeConfig">
          <el-descriptions :title="modeConfig.label" :column="1" border>
            <el-descriptions-item label="VITE_APP_TITLE">{{ modeConfig.title }}</el-descriptions-item>
            <el-descriptions-item label="VITE_API_BASE_URL">{{ modeConfig.apiUrl }}</el-descriptions-item>
            <el-descriptions-item label="VITE_APP_ENV">{{ selectedMode }}</el-descriptions-item>
            <el-descriptions-item label="VITE_ENABLE_MOCK">{{ modeConfig.enableMock }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>💡 Java 架构师对照理解</h3>
      <el-table :data="comparisonList" stripe border style="width: 100%;">
        <el-table-column prop="java" label="Java / Spring" width="300" />
        <el-table-column prop="vue" label="Vue 3 / Vite" width="300" />
        <el-table-column prop="note" label="说明" />
      </el-table>
    </section>

    <el-divider />

    <section class="section">
      <h3>📝 代码中如何使用环境变量</h3>
      <div class="code-block">
        <pre><code>// ✅ 正确用法：通过 import.meta.env 访问
const apiUrl = import.meta.env.VITE_API_BASE_URL
const isDev = import.meta.env.DEV
const isProd = import.meta.env.PROD
const mode = import.meta.env.MODE

// ❌ 错误用法：process.env 在 Vite 中不可用
// const apiUrl = process.env.VITE_API_BASE_URL  // undefined!

// 🔒 安全提示：不要在 VITE_ 变量中存放密钥
// 因为这些变量会被打包进前端代码，任何人都能在浏览器中看到
// 敏感操作应通过后端 API 代理</code></pre>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const envList = reactive([
  {
    key: 'VITE_APP_TITLE',
    value: import.meta.env.VITE_APP_TITLE || '(未设置)',
    source: '.env / .env.development',
    desc: '应用标题'
  },
  {
    key: 'VITE_API_BASE_URL',
    value: import.meta.env.VITE_API_BASE_URL || '(未设置)',
    source: '.env / .env.development',
    desc: 'API 基础地址'
  },
  {
    key: 'VITE_APP_ENV',
    value: import.meta.env.VITE_APP_ENV || '(未设置)',
    source: '.env / .env.development',
    desc: '当前环境标识'
  },
  {
    key: 'VITE_ENABLE_MOCK',
    value: import.meta.env.VITE_ENABLE_MOCK || '(未设置)',
    source: '.env.development',
    desc: '是否启用 Mock 数据'
  },
  {
    key: 'import.meta.env.DEV',
    value: String(import.meta.env.DEV),
    source: 'Vite 内置',
    desc: '是否开发模式'
  },
  {
    key: 'import.meta.env.PROD',
    value: String(import.meta.env.PROD),
    source: 'Vite 内置',
    desc: '是否生产模式'
  },
  {
    key: 'import.meta.env.MODE',
    value: import.meta.env.MODE,
    source: 'Vite 内置',
    desc: '当前模式名称'
  },
  {
    key: 'import.meta.env.BASE_URL',
    value: import.meta.env.BASE_URL,
    source: 'Vite 内置',
    desc: '基础路径'
  }
])

const selectedMode = ref('development')

const modeConfigs = {
  development: {
    label: '🟢 开发环境 (development)',
    title: 'Vue3学习项目(开发环境)',
    apiUrl: 'http://localhost:8080',
    enableMock: 'true'
  },
  staging: {
    label: '🟡 预发布环境 (staging)',
    title: 'Vue3学习项目(预发布环境)',
    apiUrl: 'https://staging-api.example.com',
    enableMock: 'false'
  },
  production: {
    label: '🔴 生产环境 (production)',
    title: 'Vue3学习项目(生产环境)',
    apiUrl: 'https://api.example.com',
    enableMock: 'false'
  }
}

const modeConfig = ref(modeConfigs.development)

function handleModeChange(mode) {
  modeConfig.value = modeConfigs[mode]
}

const comparisonList = reactive([
  { java: 'application-dev.yml', vue: '.env.development', note: '开发环境配置' },
  { java: 'application-prod.yml', vue: '.env.production', note: '生产环境配置' },
  { java: '@Value("${api.url}")', vue: 'import.meta.env.VITE_API_URL', note: '读取配置值' },
  { java: 'spring.profiles.active', vue: '--mode 参数', note: '激活指定环境' },
  { java: 'Spring Environment', vue: 'import.meta.env', note: '环境变量对象' },
  { java: '@Profile("dev")', vue: 'if (import.meta.env.DEV)', note: '条件判断' }
])
</script>

<style scoped>
.env-config { padding: 0.5rem; }
.desc { color: #666; margin: 0.5rem 0 1rem; line-height: 1.6; }
.section { margin-bottom: 1rem; }
.section h3 { color: #303133; margin-bottom: 0.5rem; }
.tip { color: #909399; font-size: 0.9rem; margin-bottom: 0.5rem; }
.code-block {
  background: #1e1e1e; color: #d4d4d4; border-radius: 8px;
  padding: 1rem; margin: 0.5rem 0; overflow-x: auto; font-size: 0.85rem; line-height: 1.6;
}
.demo-box {
  background: #f5f7fa; border-radius: 8px; padding: 1rem; margin-top: 1rem;
}
.demo-box h4 { margin-bottom: 0.75rem; color: #303133; }
.mode-result { margin-top: 1rem; }
</style>
