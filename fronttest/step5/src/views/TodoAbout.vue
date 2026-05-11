<template>
  <div class="about-page">
    <h2>关于本项目</h2>

    <div class="about-section">
      <h3>🎯 项目说明</h3>
      <p>这是一个 Vue 3 学习实战项目，综合运用了前四个阶段学到的知识。</p>
    </div>

    <div class="about-section">
      <h3>📚 使用的技术</h3>
      <div class="tech-list">
        <div class="tech-item">
          <span class="tech-name">Vue 3</span>
          <span class="tech-desc">Composition API、ref、computed</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Vue Router</span>
          <span class="tech-desc">页面导航、路由配置</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">Pinia</span>
          <span class="tech-desc">状态管理、数据持久化</span>
        </div>
        <div class="tech-item">
          <span class="tech-name">localStorage</span>
          <span class="tech-desc">数据持久化存储</span>
        </div>
      </div>
    </div>

    <div class="about-section">
      <h3>🏗️ 项目结构</h3>
      <div class="structure">
        <pre><code>step5/
├── src/
│   ├── main.js          # 入口文件
│   ├── App.vue          # 根组件
│   ├── stores/
│   │   └── todo.js      # Pinia Store
│   ├── views/
│   │   ├── TodoList.vue  # 待办列表页
│   │   ├── TodoStats.vue # 统计页
│   │   └── TodoAbout.vue # 关于页
│   └── components/
│       └── TodoItem.vue  # 待办项组件
├── index.html
├── package.json
└── vite.config.js</code></pre>
      </div>
    </div>

    <div class="about-section">
      <h3>🎓 知识点对照</h3>
      <table class="knowledge-table">
        <thead>
          <tr>
            <th>阶段</th>
            <th>知识点</th>
            <th>本项目中的应用</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>阶段一</td>
            <td>模板语法</td>
            <td>v-model、v-for、v-if、@click</td>
          </tr>
          <tr>
            <td>阶段二</td>
            <td>Composition API</td>
            <td>ref、computed、watch</td>
          </tr>
          <tr>
            <td>阶段三</td>
            <td>组件化开发</td>
            <td>Props、Emit、组件拆分</td>
          </tr>
          <tr>
            <td>阶段四</td>
            <td>路由与状态管理</td>
            <td>Vue Router、Pinia Store</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  padding: 0;
}

.about-page h2 {
  color: #333;
  margin-bottom: 1.5rem;
}

.about-section {
  margin-bottom: 1.5rem;
}

.about-section h3 {
  color: #667eea;
  margin-bottom: 0.75rem;
}

.about-section p {
  color: #666;
  line-height: 1.6;
}

.tech-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tech-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px 15px;
  background: #f8f9fa;
  border-radius: 8px;
}

.tech-name {
  font-weight: bold;
  color: #667eea;
  min-width: 100px;
}

.tech-desc {
  color: #666;
}

.structure {
  background: #1e1e1e;
  border-radius: 8px;
  padding: 15px;
  overflow-x: auto;
}

.structure pre {
  margin: 0;
}

.structure code {
  color: #0f0;
  font-family: 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.6;
}

.knowledge-table {
  width: 100%;
  border-collapse: collapse;
}

.knowledge-table th,
.knowledge-table td {
  padding: 10px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.knowledge-table th {
  background: #667eea;
  color: white;
}
</style>
