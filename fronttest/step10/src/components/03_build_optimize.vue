<template>
  <div class="build-optimize">
    <h2>📦 构建优化</h2>
    <p class="desc">类似 Java 中通过 ProGuard 压缩混淆、Maven Shade 优化打包，前端构建也需要一系列优化策略</p>

    <el-divider />

    <section class="section">
      <h3>🏗️ Vite 构建流程概览</h3>
      <p class="tip">Vite 使用 Rollup 作为生产构建工具，类似 Maven 的 package 阶段</p>
      <div class="flow-chart">
        <div class="flow-step">
          <div class="step-icon">📝</div>
          <div class="step-label">源代码</div>
          <div class="step-desc">.vue / .js / .ts / .css</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">🔄</div>
          <div class="step-label">编译转换</div>
          <div class="step-desc">Vue SFC → JS / SCSS → CSS</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">✂️</div>
          <div class="step-label">代码分割</div>
          <div class="step-desc">按路由/模块拆分 chunk</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">📦</div>
          <div class="step-label">压缩混淆</div>
          <div class="step-desc">Terser / CSS 压缩</div>
        </div>
        <div class="flow-arrow">→</div>
        <div class="flow-step">
          <div class="step-icon">🚀</div>
          <div class="step-label">输出 dist/</div>
          <div class="step-desc">可部署的静态文件</div>
        </div>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>⚡ 核心优化配置</h3>

      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="分包策略" name="chunks">
          <div class="code-block">
            <pre><code>// vite.config.js - manualChunks 分包
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        // 将 Vue 全家桶单独打包（变更频率低，利于缓存）
        'vue-vendor': ['vue', 'vue-router', 'pinia'],
        // UI 库单独打包（体积大，变更少）
        'element-plus': ['element-plus'],
        // 工具库单独打包
        'axios-vendor': ['axios']
      }
    }
  }
}</code></pre>
          </div>
          <el-alert title="分包原则" type="info" :closable="false" style="margin-top: 0.75rem;">
            <p>1. 变更频率低的库（vue/element-plus）单独打包 → 利用浏览器缓存</p>
            <p>2. 体积大的库单独打包 → 并行加载</p>
            <p>3. 业务代码独立打包 → 每次发版只更新业务 chunk</p>
          </el-alert>
        </el-tab-pane>

        <el-tab-pane label="压缩配置" name="minify">
          <div class="code-block">
            <pre><code>// vite.config.js - Terser 压缩配置
build: {
  minify: 'terser',  // 使用 terser 压缩（比 esbuild 更小）
  terserOptions: {
    compress: {
      // 生产环境移除 console.log
      drop_console: mode === 'production',
      // 始终移除 debugger
      drop_debugger: true,
      // 移除无用的代码
      dead_code: true
    }
  }
}</code></pre>
          </div>
          <el-alert title="类比 Java" type="info" :closable="false" style="margin-top: 0.75rem;">
            <p>drop_console ≈ 移除 log4j 的 debug 日志</p>
            <p>dead_code ≈ ProGuard 移除未使用的类</p>
            <p>minify ≈ ProGuard 混淆压缩</p>
          </el-alert>
        </el-tab-pane>

        <el-tab-pane label="文件命名" name="naming">
          <div class="code-block">
            <pre><code>// vite.config.js - 输出文件命名
build: {
  rollupOptions: {
    output: {
      // JS 文件按类型分目录
      chunkFileNames: 'assets/js/[name]-[hash].js',
      entryFileNames: 'assets/js/[name]-[hash].js',
      // 静态资源按类型分目录
      assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
    }
  }
}</code></pre>
          </div>
          <p class="tip">构建后的目录结构：</p>
          <div class="code-block">
            <pre><code>dist/
├── index.html
├── assets/
│   ├── js/
│   │   ├── index-a1b2c3.js          ← 入口文件
│   │   ├── vue-vendor-d4e5f6.js     ← Vue 全家桶
│   │   ├── element-plus-g7h8i9.js   ← Element Plus
│   │   └── about-j1k2l3.js          ← 懒加载页面
│   ├── css/
│   │   └── index-m4n5o6.css         ← 样式文件
│   └── png/
│       └── logo-p7q8r9.png          ← 图片资源</code></pre>
          </div>
        </el-tab-pane>

        <el-tab-pane label="SourceMap" name="sourcemap">
          <div class="code-block">
            <pre><code>// vite.config.js - SourceMap 配置
build: {
  // 开发/测试环境开启，生产环境关闭
  sourcemap: mode !== 'production',
  // 或者使用 hidden source map（生成但不暴露给浏览器）
  // sourcemap: 'hidden'
}</code></pre>
          </div>
          <el-alert title="SourceMap 是什么？" type="warning" :closable="false" style="margin-top: 0.75rem;">
            <p>类似 Java 的 -g 调试信息。压缩后的代码无法调试，SourceMap 记录了原始代码和压缩代码的映射关系</p>
            <p>⚠️ 生产环境不要暴露 SourceMap，否则等于泄露源码</p>
          </el-alert>
        </el-tab-pane>
      </el-tabs>
    </section>

    <el-divider />

    <section class="section">
      <h3>📊 构建产物分析</h3>
      <p class="tip">类似 Java 的 Maven Size Plugin 分析 JAR 包大小</p>
      <div class="demo-box">
        <h4>模拟构建产物（点击分析各模块占比）</h4>
        <div class="bar-chart">
          <div
            v-for="item in buildModules"
            :key="item.name"
            class="bar-item"
            @click="selectedModule = item"
          >
            <div class="bar-label">{{ item.name }}</div>
            <div class="bar-track">
              <div
                class="bar-fill"
                :style="{ width: item.percent + '%', background: item.color }"
              ></div>
            </div>
            <div class="bar-value">{{ item.size }} ({{ item.percent }}%)</div>
          </div>
        </div>

        <el-descriptions
          v-if="selectedModule"
          :title="selectedModule.name + ' 详情'"
          :column="2"
          border
          style="margin-top: 1rem;"
        >
          <el-descriptions-item label="原始大小">{{ selectedModule.rawSize }}</el-descriptions-item>
          <el-descriptions-item label="Gzip 后">{{ selectedModule.size }}</el-descriptions-item>
          <el-descriptions-item label="占比">{{ selectedModule.percent }}%</el-descriptions-item>
          <el-descriptions-item label="优化建议">{{ selectedModule.tip }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </section>

    <el-divider />

    <section class="section">
      <h3>🛠️ 常用构建优化手段</h3>
      <el-table :data="optimizeList" stripe border style="width: 100%;">
        <el-table-column prop="name" label="优化手段" width="180" />
        <el-table-column prop="desc" label="说明" />
        <el-table-column prop="effect" label="效果" width="150" />
        <el-table-column prop="java" label="Java 类比" width="200" />
      </el-table>
    </section>

    <el-divider />

    <section class="section">
      <h3>🔍 实际构建命令演示</h3>
      <div class="code-block">
        <pre><code># 开发模式启动（不构建，使用 esbuild 实时编译）
npm run dev

# 生产构建
npm run build

# 构建后本地预览（模拟生产环境）
npm run preview

# 分析构建产物（需要安装 rollup-plugin-visualizer）
# 安装：npm install -D rollup-plugin-visualizer
# vite.config.js 中添加：
# import { visualizer } from 'rollup-plugin-visualizer'
# plugins: [vue(), visualizer({ open: true })]

# 构建指定环境
npm run build:staging   # --mode staging
npm run build:prod      # --mode production</code></pre>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const activeTab = ref('chunks')
const selectedModule = ref(null)

const buildModules = reactive([
  {
    name: 'Element Plus',
    size: '185KB',
    rawSize: '620KB',
    percent: 42,
    color: '#409eff',
    tip: '按需导入可减少 60%+ 体积'
  },
  {
    name: 'Vue 全家桶',
    size: '95KB',
    rawSize: '340KB',
    percent: 22,
    color: '#42b883',
    tip: '已是最小体积，无需优化'
  },
  {
    name: 'Axios',
    size: '25KB',
    rawSize: '85KB',
    percent: 6,
    color: '#e6a23c',
    tip: '体积小，可保持现状'
  },
  {
    name: '业务代码',
    size: '65KB',
    rawSize: '210KB',
    percent: 15,
    color: '#f56c6c',
    tip: '路由懒加载可进一步拆分'
  },
  {
    name: 'CSS 样式',
    size: '45KB',
    rawSize: '180KB',
    percent: 10,
    color: '#909399',
    tip: 'PurgeCSS 可移除未使用样式'
  },
  {
    name: '其他资源',
    size: '28KB',
    rawSize: '95KB',
    percent: 5,
    color: '#c0c4cc',
    tip: '图片使用 WebP 格式可减小体积'
  }
])

const optimizeList = reactive([
  {
    name: '路由懒加载',
    desc: '使用 import() 动态导入，按需加载页面',
    effect: '首屏 -40~60%',
    java: 'ClassLoader 按需加载'
  },
  {
    name: '组件按需导入',
    desc: '只导入用到的 Element Plus 组件，而非全量导入',
    effect: '体积 -50~70%',
    java: 'Maven optional 依赖'
  },
  {
    name: 'Tree Shaking',
    desc: 'Vite 自动移除未使用的导出代码',
    effect: '体积 -10~30%',
    java: 'ProGuard 移除无用类'
  },
  {
    name: 'Gzip 压缩',
    desc: '服务器开启 Gzip/Brotli 压缩传输',
    effect: '传输 -60~80%',
    java: 'HTTP Gzip 压缩'
  },
  {
    name: '图片优化',
    desc: '使用 WebP 格式、懒加载、CDN 加速',
    effect: '图片 -30~50%',
    java: '图片压缩/CDN'
  },
  {
    name: 'CSS Purge',
    desc: '移除未使用的 CSS 样式',
    effect: 'CSS -40~60%',
    java: '移除无用资源'
  }
])
</script>

<style scoped>
.build-optimize { padding: 0.5rem; }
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
.demo-box {
  background: #f5f7fa; border-radius: 8px; padding: 1rem; margin-top: 0.5rem;
}
.demo-box h4 { margin-bottom: 0.75rem; color: #303133; }
.bar-chart { display: flex; flex-direction: column; gap: 0.5rem; }
.bar-item {
  display: flex; align-items: center; gap: 0.75rem; cursor: pointer;
  padding: 0.5rem; border-radius: 6px; transition: background 0.2s;
}
.bar-item:hover { background: #e8eaec; }
.bar-label { min-width: 100px; font-size: 0.9rem; font-weight: 500; }
.bar-track {
  flex: 1; height: 24px; background: #e4e7ed; border-radius: 12px; overflow: hidden;
}
.bar-fill {
  height: 100%; border-radius: 12px; transition: width 0.5s ease;
  display: flex; align-items: center; justify-content: flex-end;
  padding-right: 8px; color: #fff; font-size: 0.75rem; font-weight: bold;
}
.bar-value { min-width: 120px; font-size: 0.85rem; color: #606266; }
</style>
