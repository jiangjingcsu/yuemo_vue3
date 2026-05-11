<template>
  <div class="demo-container">
    <h2>📐 TypeScript - 02 接口与类型别名</h2>

    <div class="demo-section">
      <h3>1. Interface（接口）</h3>
      <p>定义对象的形状，类似于 Java 的 <code>Interface</code> 或 <code>DTO</code>：</p>

      <div class="compare-box">
        <div class="compare-item">
          <div class="compare-title">Java Interface</div>
          <pre><code>public interface User {
    Long getId();
    String getName();
    String getEmail();
    String getRole();
}

// 实现类
public class UserDTO implements User {
    private Long id;
    private String name;
    private String email;
    private String role;
    // getter/setter...
}</code></pre>
        </div>
        <div class="compare-item">
          <div class="compare-title">TypeScript Interface</div>
          <pre><code>interface User {
  id: number
  name: string
  email: string
  role: string
}

// 直接使用
const user: User = {
  id: 1,
  name: '张三',
  email: 'zhangsan@test.com',
  role: 'admin'
}</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 可选属性与只读</h3>

      <div class="code-block">
        <pre><code>interface User {
  id: number
  name: string
  email?: string           // 可选属性（类似 @Nullable）
  readonly createdAt: string  // 只读属性（类似 final）
}

// email 可以不传
const user: User = {
  id: 1,
  name: '张三',
  createdAt: '2024-01-01'
}

// readonly 属性不能修改
user.createdAt = '2024-02-01'  // ❌ 报错！</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. type 类型别名</h3>

      <div class="code-block">
        <pre><code>// type 和 interface 类似，但更灵活

// 基本用法（和 interface 一样）
type User = {
  id: number
  name: string
}

// type 独有能力：联合类型
type Status = 'active' | 'inactive' | 'pending'
let currentStatus: Status = 'active'  // ✅
currentStatus = 'deleted'             // ❌ 报错！

// type 独有能力：交叉类型
type Employee = User & {
  department: string
  salary: number
}

// Java 对比
// type Status = 'active' | 'inactive'
// ≈ enum Status { ACTIVE, INACTIVE }</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. interface vs type 选择</h3>

      <table class="compare-table">
        <thead>
          <tr>
            <th>特性</th>
            <th>interface</th>
            <th>type</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>定义对象</td><td>✅ 推荐</td><td>✅</td></tr>
          <tr><td>extends 继承</td><td>✅</td><td>用 & 交叉</td></tr>
          <tr><td>联合类型</td><td>❌</td><td>✅</td></tr>
          <tr><td>基本类型别名</td><td>❌</td><td>✅</td></tr>
          <tr><td>声明合并</td><td>✅</td><td>❌</td></tr>
          <tr><td>推荐场景</td><td>对象/类</td><td>联合/工具类型</td></tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>5. API 响应类型定义</h3>

      <div class="code-block">
        <pre><code>// 通用 API 响应类型（类似 Java 的 Result&lt;T&gt;）
interface ApiResponse&lt;T&gt; {
  code: number
  message: string
  data: T
}

// 具体业务类型
interface User {
  id: number
  name: string
  email: string
}

interface Post {
  id: number
  title: string
  content: string
  author: User
}

// 使用
type UserResponse = ApiResponse&lt;User&gt;
type PostListResponse = ApiResponse&lt;Post[]&gt;

// Java 对比
// public class ApiResponse&lt;T&gt; {
//     private int code;
//     private String message;
//     private T data;
// }</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/01_ts_basics">← 01 TS基础</router-link>
      <router-link to="/03_ts_generics">03 泛型 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.compare-box { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px; }
.compare-item { background: #f8f9fa; border-radius: 8px; padding: 15px; }
.compare-title { font-weight: bold; color: #42b983; margin-bottom: 10px; }
.compare-item pre { background: #1e1e1e; color: #0f0; padding: 10px; border-radius: 6px; overflow-x: auto; margin: 0; }
.compare-item code { font-family: 'Consolas', monospace; font-size: 12px; line-height: 1.5; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.compare-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
.compare-table th, .compare-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; }
.compare-table th { background: #2c3e50; color: white; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
