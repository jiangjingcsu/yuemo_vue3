<template>
  <div class="demo-container">
    <h2>💚 TypeScript - 04 Vue 组件中使用 TS</h2>

    <div class="demo-section">
      <h3>1. script setup + TS</h3>
      <p>在 <code>&lt;script setup lang="ts"&gt;</code> 中使用 TypeScript：</p>

      <div class="code-block">
        <pre><code>&lt;script setup lang="ts"&gt;
import { ref, computed } from 'vue'

// ref 自动推断类型
const count = ref(0)           // Ref&lt;number&gt;
const name = ref('张三')       // Ref&lt;string&gt;

// 显式指定泛型
const userId = ref&lt;number | null&gt;(null)

// computed 自动推断
const doubleCount = computed(() => count.value * 2)  // ComputedRef&lt;number&gt;
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. defineProps 类型声明</h3>

      <div class="code-block">
        <pre><code>// 方式1：运行时声明（和 JS 一样）
const props = defineProps({
  title: String,
  count: { type: Number, default: 0 }
})

// 方式2：基于类型的声明（推荐 ✅）
interface Props {
  title: string
  count?: number        // 可选
  items: string[]
}

const props = defineProps&lt;Props&gt;()

// 带默认值
const props = withDefaults(defineProps&lt;Props&gt;(), {
  count: 0,
  items: () => []
})</code></pre>
      </div>

      <div class="java-compare">
        <span class="java-label">Java 对比</span>
        <pre><code>@Data
public class UserComponent {

    @NotNull
    private String title;

    @DefaultValue("0")
    private Integer count;

    @NotNull
    private List&lt;String&gt; items;
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. defineEmits 类型声明</h3>

      <div class="code-block">
        <pre><code>// 方式1：运行时声明
const emit = defineEmits(['change', 'update'])

// 方式2：基于类型的声明（推荐 ✅）
const emit = defineEmits&lt;{
  (e: 'change', id: number): void
  (e: 'update', name: string, age: number): void
}&gt;()

// 更简洁的写法（Vue 3.3+）
const emit = defineEmits&lt;{
  change: [id: number]
  update: [name: string, age: number]
}&gt;()

// 使用
emit('change', 1)          // ✅
emit('change', '1')        // ❌ 类型错误！
emit('update', '张三', 18) // ✅</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. ref 模板引用类型</h3>

      <div class="code-block">
        <pre><code>&lt;template&gt;
  &lt;input ref="inputRef" /&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'

// 指定模板引用的类型
const inputRef = ref&lt;HTMLInputElement | null&gt;(null)

onMounted(() => {
  inputRef.value?.focus()  // ✅ 有类型提示
})
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. Pinia Store + TS</h3>

      <div class="code-block">
        <pre><code>// stores/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'editor'
}

export const useUserStore = defineStore('user', () => {
  const user = ref&lt;User | null&gt;(null)
  const isLoggedIn = computed(() => user.value !== null)

  function login(userData: User) {
    user.value = userData
  }

  function logout() {
    user.value = null
  }

  return { user, isLoggedIn, login, logout }
})</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/03_ts_generics">← 03 泛型</router-link>
      <router-link to="/05_ts_patterns">05 实战模式 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.java-compare { background: #fff3e0; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.java-label { display: block; background: #ff9800; color: white; padding: 5px 15px; font-size: 12px; font-weight: bold; }
.java-compare pre { margin: 0; padding: 15px; overflow-x: auto; }
.java-compare code { color: #333; font-family: 'Consolas', monospace; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
