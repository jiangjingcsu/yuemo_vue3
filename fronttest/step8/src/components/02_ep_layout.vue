<template>
  <div class="demo-container">
    <h2>📐 Element Plus - 02 布局组件</h2>
    <div class="demo-section">
      <h3>1. 栅格布局</h3>
      <p>24列栅格系统，类似 Bootstrap 的栅格：</p>
      <el-row :gutter="20">
        <el-col :span="8"><div class="grid-item">span=8</div></el-col>
        <el-col :span="8"><div class="grid-item">span=8</div></el-col>
        <el-col :span="8"><div class="grid-item">span=8</div></el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top:10px">
        <el-col :span="6"><div class="grid-item">span=6</div></el-col>
        <el-col :span="6"><div class="grid-item">span=6</div></el-col>
        <el-col :span="6"><div class="grid-item">span=6</div></el-col>
        <el-col :span="6"><div class="grid-item">span=6</div></el-col>
      </el-row>
    </div>
    <div class="demo-section">
      <h3>2. 容器布局</h3>
      <div class="code-block">
        <pre><code>&lt;el-container&gt;   // 外层容器
  &lt;el-header&gt;    // 顶栏
  &lt;el-container&gt;
    &lt;el-aside&gt;  // 侧边栏
    &lt;el-main&gt;   // 主要区域
  &lt;/el-container&gt;
  &lt;el-footer&gt;    // 底栏
&lt;/el-container&gt;

// 类似 Java 后台管理系统的经典布局：
// 顶部导航 + 左侧菜单 + 右侧内容</code></pre>
      </div>
    </div>
    <div class="demo-section">
      <h3>3. 卡片</h3>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-card shadow="hover">
            <template #header><span>用户管理</span></template>
            管理系统用户、角色、权限
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="hover">
            <template #header><span>内容管理</span></template>
            管理文章、分类、标签
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="hover">
            <template #header><span>系统设置</span></template>
            管理系统参数、日志
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div class="navigation-bar">
      <router-link to="/01_ep_basics">← 01 基础</router-link>
      <router-link to="/03_ep_form">03 表单 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.grid-item { background: #ecf5ff; color: #409eff; padding: 20px; text-align: center; border-radius: 4px; font-weight: bold; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
