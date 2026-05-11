<template>
  <div class="demo-container">
    <h2>🔧 TypeScript - 03 泛型</h2>

    <div class="demo-section">
      <h3>1. 什么是泛型？</h3>
      <p>泛型让你写出类型安全且可复用的代码，和 Java 泛型完全一样的概念：</p>

      <div class="compare-box">
        <div class="compare-item">
          <div class="compare-title">Java 泛型</div>
          <pre><code>// 泛型类
public class Box&lt;T&gt; {
    private T value;
    public T getValue() { return value; }
    public void setValue(T value) { this.value = value; }
}

Box&lt;String&gt; strBox = new Box&lt;&gt;();
strBox.setValue("hello");
String val = strBox.getValue();  // 不用转型</code></pre>
        </div>
        <div class="compare-item">
          <div class="compare-title">TypeScript 泛型</div>
          <pre><code>// 泛型函数
function identity&lt;T&gt;(value: T): T {
  return value
}

const result = identity&lt;string&gt;('hello')
// result 类型自动推断为 string

// 也可以省略，TS 自动推断
const result2 = identity('hello')</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 常见泛型用法</h3>

      <div class="code-block">
        <pre><code>// 1. API 响应泛型（最常用）
interface ApiResponse&lt;T&gt; {
  code: number
  message: string
  data: T
}

type UserResponse = ApiResponse&lt;User&gt;
type PostListResponse = ApiResponse&lt;Post[]&gt;

// 2. 泛型约束（extends）
function getLength&lt;T extends { length: number }&gt;(item: T): number {
  return item.length
}

getLength('hello')     // ✅ string 有 length
getLength([1, 2, 3])   // ✅ array 有 length
getLength(123)         // ❌ number 没有 length

// 3. 多个泛型参数
function merge&lt;T, U&gt;(a: T, b: U): T & U {
  return { ...a, ...b }
}

// Java 对比
// public &lt;T, U&gt; Map&lt;T, U&gt; merge(T a, U b)</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 工具类型（内置泛型）</h3>

      <table class="type-table">
        <thead>
          <tr>
            <th>工具类型</th>
            <th>作用</th>
            <th>Java 类比</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>Partial&lt;T&gt;</code></td><td>所有属性变可选</td><td>类似 @Nullable 全部字段</td></tr>
          <tr><td><code>Required&lt;T&gt;</code></td><td>所有属性变必填</td><td>类似 @NotNull 全部字段</td></tr>
          <tr><td><code>Pick&lt;T, K&gt;</code></td><td>选取部分属性</td><td>类似 DTO 字段裁剪</td></tr>
          <tr><td><code>Omit&lt;T, K&gt;</code></td><td>排除部分属性</td><td>类似 @JsonIgnore</td></tr>
          <tr><td><code>Record&lt;K, V&gt;</code></td><td>键值对类型</td><td>类似 Map&lt;K, V&gt;</td></tr>
          <tr><td><code>Readonly&lt;T&gt;</code></td><td>所有属性只读</td><td>类似 final / immutable</td></tr>
        </tbody>
      </table>

      <div class="code-block">
        <pre><code>interface User {
  id: number
  name: string
  email: string
  role: string
}

// Partial - 创建用户时，所有字段可选
type CreateUserDTO = Partial&lt;User&gt;
// { id?: number; name?: string; email?: string; role?: string }

// Pick - 只需要 id 和 name
type UserBasic = Pick&lt;User, 'id' | 'name'&gt;
// { id: number; name: string }

// Omit - 排除 id（更新时不允许修改 id）
type UpdateUserDTO = Omit&lt;User, 'id'&gt;
// { name: string; email: string; role: string }

// Record - 角色权限映射
type RolePermissions = Record&lt;string, string[]&gt;
// { [key: string]: string[] }</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/02_ts_interfaces">← 02 接口</router-link>
      <router-link to="/04_vue_with_ts">04 Vue+TS →</router-link>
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
.type-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
.type-table th, .type-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; }
.type-table th { background: #2c3e50; color: white; }
.type-table code { background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-size: 12px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
