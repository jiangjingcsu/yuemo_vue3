<template>
  <div class="demo-container">
    <h2>📦 Element Plus - 01 基础组件</h2>
    <div class="demo-section">
      <h3>1. 什么是 Element Plus？</h3>
      <p>Element Plus 是 Vue 3 最流行的 UI 组件库，类似 Java 后台开发中的 Bootstrap / Layui。</p>
      <div class="code-block">
        <pre><code>// 安装
npm install element-plus

// main.js 中全局引入
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
app.use(ElementPlus)

// 按需引入（推荐，减小体积）
npm install -D unplugin-vue-components unplugin-auto-import</code></pre>
      </div>
    </div>
    <div class="demo-section">
      <h3>2. 按钮组件</h3>
      <div class="component-demo">
        <el-button>默认按钮</el-button>
        <el-button type="primary">主要按钮</el-button>
        <el-button type="success">成功按钮</el-button>
        <el-button type="warning">警告按钮</el-button>
        <el-button type="danger">危险按钮</el-button>
      </div>
      <div class="component-demo">
        <el-button plain>朴素按钮</el-button>
        <el-button type="primary" plain>主要按钮</el-button>
        <el-button round>圆角按钮</el-button>
        <el-button type="primary" circle>+</el-button>
        <el-button size="small">小按钮</el-button>
      </div>
    </div>
    <div class="demo-section">
      <h3>3. 文字与链接</h3>
      <div class="component-demo">
        <el-text>默认文字</el-text>
        <el-text type="primary">主要文字</el-text>
        <el-text type="success">成功文字</el-text>
        <el-text type="danger">危险文字</el-text>
        <el-text tag="b">加粗文字</el-text>
      </div>
    </div>
    <div class="demo-section">
      <h3>4. 标签</h3>
      <div class="component-demo">
        <el-tag>默认标签</el-tag>
        <el-tag type="success">成功</el-tag>
        <el-tag type="warning">警告</el-tag>
        <el-tag type="danger">危险</el-tag>
        <el-tag type="info">信息</el-tag>
        <el-tag closable>可关闭</el-tag>
      </div>
    </div>
    <div class="demo-section">
      <h3>5. 图标</h3>
      <div class="component-demo">
        <el-button type="primary" :icon="Edit">编辑</el-button>
        <el-button type="danger" :icon="Delete">删除</el-button>
        <el-button :icon="Search">搜索</el-button>
        <el-button :icon="Plus">新增</el-button>
      </div>
    </div>
    <div class="navigation-bar">
      <span></span>
      <router-link to="/02_ep_layout">02 布局 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { Edit, Delete, Search, Plus } from '@element-plus/icons-vue'
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.component-demo { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; align-items: center; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
