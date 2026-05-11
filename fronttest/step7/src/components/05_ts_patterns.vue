<template>
  <div class="demo-container">
    <h2>🎯 TypeScript - 05 实战类型模式</h2>

    <div class="demo-section">
      <h3>1. API 请求类型完整示例</h3>

      <div class="code-block">
        <pre><code>// types/api.ts - 通用 API 类型
interface ApiResponse&lt;T = any&gt; {
  code: number
  message: string
  data: T
}

interface PageResult&lt;T&gt; {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// types/user.ts - 业务类型
interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'editor'
  createdAt: string
}

type CreateUserDTO = Omit&lt;User, 'id' | 'createdAt'&gt;
type UpdateUserDTO = Partial&lt;Omit&lt;User, 'id'&gt;&gt;
type UserListResponse = ApiResponse&lt;PageResult&lt;User&gt;&gt;

// api/user.ts - API 函数
import request from './request'

export function getUserList(params: {
  page: number
  pageSize: number
  keyword?: string
}): Promise&lt;UserListResponse&gt; {
  return request.get('/users', { params })
}

export function createUser(data: CreateUserDTO): Promise&lt;ApiResponse&lt;User&gt;&gt; {
  return request.post('/users', data)
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 组件 Props 类型最佳实践</h3>

      <div class="code-block">
        <pre><code>// 抽离 Props 类型到单独文件
// types/components.ts
export interface UserCardProps {
  user: User
  showEmail?: boolean
  size?: 'small' | 'medium' | 'large'
}

// components/UserCard.vue
&lt;script setup lang="ts"&gt;
import type { UserCardProps } from '@/types/components'

const props = withDefaults(defineProps&lt;UserCardProps&gt;(), {
  showEmail: true,
  size: 'medium'
})
&lt;/script&gt;</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 类型守卫</h3>

      <div class="code-block">
        <pre><code>// 类型守卫 = Java 的 instanceof
function isUser(value: User | string): value is User {
  return typeof value === 'object' && 'id' in value
}

const data: User | string = getData()

if (isUser(data)) {
  console.log(data.name)   // TS 知道 data 是 User
} else {
  console.log(data)        // TS 知道 data 是 string
}

// 常见类型守卫
typeof x === 'string'    // 基本类型判断
Array.isArray(x)         // 数组判断
'value' in obj           // 属性存在判断
instanceof Error         // 实例判断</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. TS 学习路线建议</h3>

      <div class="tips-box">
        <div class="tip-item">
          <span class="tip-num">1</span>
          <span><strong>先学基础类型</strong> - number/string/boolean/interface</span>
        </div>
        <div class="tip-item">
          <span class="tip-num">2</span>
          <span><strong>再学泛型</strong> - 从 ApiResponse&lt;T&gt; 开始</span>
        </div>
        <div class="tip-item">
          <span class="tip-num">3</span>
          <span><strong>Vue+TS 结合</strong> - defineProps/defineEmits 类型声明</span>
        </div>
        <div class="tip-item">
          <span class="tip-num">4</span>
          <span><strong>逐步加严</strong> - 先 any 顶上，再慢慢替换</span>
        </div>
        <div class="tip-item">
          <span class="tip-num">5</span>
          <span><strong>不要追求完美</strong> - 实用为主，类型可以后补</span>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/04_vue_with_ts">← 04 Vue+TS</router-link>
      <span></span>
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
.tips-box { background: #fff3e0; border-radius: 8px; padding: 15px; }
.tip-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; }
.tip-num { width: 28px; height: 28px; background: #ff9800; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px; flex-shrink: 0; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
