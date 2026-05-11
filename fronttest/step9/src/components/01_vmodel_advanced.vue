<template>
  <div class="demo-container">
    <h2>🔗 表单与验证 - 01 v-model 进阶</h2>
    <div class="demo-section">
      <h3>1. v-model 本质</h3>
      <p>v-model 是 <code>:value + @input</code> 的语法糖：</p>
      <div class="code-block">
        <pre><code>// 这两种写法完全等价
&lt;input v-model="text" /&gt;
&lt;input :value="text" @input="text = $event.target.value" /&gt;

// Java 对比：类似 JavaBeans 的属性绑定
// getter → :value（读取值）
// setter → @input（写入值）</code></pre>
      </div>
    </div>
    <div class="demo-section">
      <h3>2. v-model 修饰符</h3>
      <div class="form-demo">
        <div class="form-row">
          <label>默认：</label>
          <el-input v-model="text1" placeholder="输入 123abc" />
          <span class="result">{{ text1 }}</span>
        </div>
        <div class="form-row">
          <label>.lazy：</label>
          <el-input v-model.lazy="text2" placeholder="失焦后才更新" />
          <span class="result">{{ text2 }}</span>
        </div>
        <div class="form-row">
          <label>.number：</label>
          <el-input v-model.number="text3" placeholder="自动转为数字" type="number" />
          <span class="result">{{ text3 }} (类型: {{ typeof text3 }})</span>
        </div>
        <div class="form-row">
          <label>.trim：</label>
          <el-input v-model.trim="text4" placeholder="自动去除首尾空格" />
          <span class="result">"{{ text4 }}"</span>
        </div>
      </div>
    </div>
    <div class="demo-section">
      <h3>3. 组件上的 v-model（自定义）</h3>
      <div class="code-block">
        <pre><code>// 自定义组件支持 v-model
// 子组件 CustomInput.vue
&lt;script setup&gt;
const model = defineModel()  // Vue 3.4+ 写法
&lt;/script&gt;

&lt;template&gt;
  &lt;input :value="model" @input="model = $event.target.value" /&gt;
&lt;/template&gt;

// 父组件使用
&lt;CustomInput v-model="username" /&gt;

// 多个 v-model
&lt;UserForm v-model:name="name" v-model:email="email" /&gt;</code></pre>
      </div>
    </div>
    <div class="navigation-bar"><span></span><router-link to="/02_form_patterns">02 表单模式 →</router-link></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const text1 = ref('')
const text2 = ref('')
const text3 = ref('')
const text4 = ref('')
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; }
.form-demo { display: flex; flex-direction: column; gap: 15px; }
.form-row { display: flex; align-items: center; gap: 10px; }
.form-row label { min-width: 80px; color: #666; font-weight: bold; }
.form-row .el-input { width: 250px; }
.result { background: #f0f9f4; padding: 4px 10px; border-radius: 4px; font-family: monospace; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
