<template>
  <div class="demo-container">
    <h2>🎁 组件化开发 - 03 Slots（插槽）</h2>

    <div class="demo-section">
      <h3>1. 什么是插槽？</h3>
      <p>
        <code>插槽 (Slot)</code> 是父组件向子组件传递 UI 内容的方式。
        类似于 Java 中的 <code>Template Method</code> 模式或 JSP 的 <code>&lt;jsp:include&gt;</code>。
      </p>

      <div class="flow-diagram">
        <div class="flow-item parent">
          <div class="flow-title">父组件</div>
          <div class="flow-code">&lt;Child&gt;<br/>&nbsp;&nbsp;内容<br/>&lt;/Child&gt;</div>
        </div>
        <div class="flow-item child">
          <div class="flow-title">子组件</div>
          <div class="flow-code">&lt;slot /&gt;</div>
          <div class="flow-arrow">↓</div>
          <div class="flow-result">渲染传入内容</div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 三种插槽类型</h3>

      <div class="slot-types">
        <div class="slot-type-card">
          <div class="slot-type-title">默认插槽</div>
          <div class="slot-type-desc">最基本的形式，父组件传递任意内容</div>
          <div class="code-block">
            <pre><code>// 子组件
&lt;slot&gt;&lt;/slot&gt;

// 父组件
&lt;Child&gt;内容&lt;/Child&gt;</code></pre>
          </div>
        </div>

        <div class="slot-type-card">
          <div class="slot-type-title">具名插槽</div>
          <div class="slot-type-desc">多个插槽时，通过 name 区分</div>
          <div class="code-block">
            <pre><code>// 子组件
&lt;slot name="header"&gt;&lt;/slot&gt;
&lt;slot name="footer"&gt;&lt;/slot&gt;

// 父组件
&lt;Child&gt;
  &lt;template #header&gt;标题&lt;/template&gt;
  &lt;template #footer&gt;底部&lt;/template&gt;
&lt;/Child&gt;</code></pre>
          </div>
        </div>

        <div class="slot-type-card">
          <div class="slot-type-title">作用域插槽</div>
          <div class="slot-type-desc">子组件向插槽传递数据</div>
          <div class="code-block">
            <pre><code>// 子组件
&lt;slot :user="user"&gt;&lt;/slot&gt;

// 父组件
&lt;Child v-slot="{ user }"&gt;
  {{ user.name }}
&lt;/Child&gt;</code></pre>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 实际演示</h3>

      <div class="demo-box">
        <div class="demo-title">默认插槽</div>
        <CardComponent>
          <p>这是通过默认插槽传入的内容</p>
          <p>可以包含<strong>任意HTML</strong>结构</p>
        </CardComponent>
      </div>

      <div class="demo-box">
        <div class="demo-title">具名插槽 - 布局卡片</div>
        <LayoutCard>
          <template #header>
            <h4 style="margin: 0; color: #42b983;">卡片标题</h4>
          </template>
          <template #body>
            <p>这是卡片主体内容区域</p>
            <p>不同插槽控制不同位置</p>
          </template>
          <template #footer>
            <button class="action-btn">查看更多</button>
          </template>
        </LayoutCard>
      </div>

      <div class="demo-box">
        <div class="demo-title">作用域插槽 - 数据列表</div>
        <DataList v-slot="{ item, index }">
          <div class="data-item">
            <span class="index">#{{ index + 1 }}</span>
            <span class="name">{{ item.name }}</span>
            <span class="score">评分: {{ item.score }}</span>
          </div>
        </DataList>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 插槽的备用内容</h3>
      <p>子组件的 <code>&lt;slot&gt;</code> 标签内可以放置备用内容，当父组件没有提供时显示：</p>

      <div class="code-block">
        <pre><code>// 子组件定义备用内容
&lt;slot&gt;这是备用内容&lt;/slot&gt;

// 父组件不传内容时，显示备用内容
&lt;Child&gt;&lt;/Child&gt;  // 显示：这是备用内容

// 父组件传内容时，覆盖备用内容
&lt;Child&gt;新内容&lt;/Child&gt;  // 显示：新内容</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">备用内容演示</div>
        <FallbackSlotComponent />
        <p class="info-text">上面没有传内容，显示的是备用内容</p>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 插槽 vs Props 对比</h3>

      <div class="comparison-table">
        <div class="compare-header">
          <span>特性</span>
          <span>Props</span>
          <span>Slots</span>
        </div>
        <div class="compare-row">
          <span class="feature">传递内容</span>
          <span>数据/值</span>
          <span>模板/UI片段</span>
        </div>
        <div class="compare-row">
          <span class="feature">灵活性</span>
          <span>受子组件控制</span>
          <span>父组件自定义</span>
        </div>
        <div class="compare-row">
          <span class="feature">Java 对比</span>
          <span>方法参数</span>
          <span>Template/回调</span>
        </div>
        <div class="compare-row">
          <span class="feature">使用场景</span>
          <span>配置、数据</span>
          <span>布局、样式</span>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/02_emit">← 02 Emit</router-link>
      <router-link to="/04_provide_inject">04 Provide/Inject →</router-link>
    </div>
  </div>
</template>

<script setup>
import CardComponent from './children/CardComponent.vue'
import LayoutCard from './children/LayoutCard.vue'
import DataList from './children/DataList.vue'
import FallbackSlotComponent from './children/FallbackSlotComponent.vue'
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

.demo-box {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.demo-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 15px;
}

.flow-diagram {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.flow-item {
  text-align: center;
  padding: 15px;
  border-radius: 8px;
  min-width: 150px;
}

.flow-item.parent {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.flow-item.child {
  background: #fff3e0;
  border: 2px solid #ff9800;
}

.flow-title {
  font-weight: bold;
  margin-bottom: 10px;
}

.flow-code {
  background: #1e1e1e;
  color: #0f0;
  padding: 5px 10px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 12px;
  text-align: left;
}

.flow-arrow {
  font-size: 24px;
  margin: 10px 0;
  color: #666;
}

.flow-result {
  background: #e8f5e9;
  padding: 5px 10px;
  border-radius: 4px;
  color: #2e7d32;
}

.slot-types {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.slot-type-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 15px;
}

.slot-type-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 5px;
}

.slot-type-desc {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.code-block {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
}

.code-block pre {
  margin: 0;
  padding: 15px;
  overflow-x: auto;
}

.code-block code {
  color: #0f0;
  font-family: 'Consolas', monospace;
  font-size: 12px;
  line-height: 1.5;
}

.action-btn {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.data-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 5px;
}

.index {
  color: #999;
  font-size: 12px;
}

.name {
  flex: 1;
  font-weight: bold;
}

.score {
  color: #ff9800;
}

.info-text {
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}

.comparison-table {
  background: #f8f9fa;
  border-radius: 8px;
  overflow: hidden;
}

.compare-header,
.compare-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding: 12px 15px;
}

.compare-header {
  background: #2c3e50;
  color: white;
  font-weight: bold;
}

.compare-row {
  border-bottom: 1px solid #e0e0e0;
}

.compare-row:last-child {
  border-bottom: none;
}

.compare-row .feature {
  font-weight: bold;
  color: #2c3e50;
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
