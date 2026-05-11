<template>
  <div class="demo-container">
    <h2>🔤 TypeScript - 01 基础类型</h2>

    <div class="demo-section">
      <h3>1. 为什么需要 TypeScript？</h3>
      <p>
        TypeScript = JavaScript + 类型系统。对于 Java 开发者来说，TypeScript 让 JavaScript 有了类似 Java 的类型检查。
      </p>

      <div class="compare-box">
        <div class="compare-item bad">
          <div class="compare-title">JavaScript（无类型）</div>
          <pre><code>function add(a, b) {
  return a + b
}

add(1, 2)      // 3 ✅
add('1', '2')  // '12' 💥 静默错误！
add({}, null)  // '[object Object]null' 💥</code></pre>
        </div>
        <div class="compare-item good">
          <div class="compare-title">TypeScript（有类型）</div>
          <pre><code>function add(a: number, b: number): number {
  return a + b
}

add(1, 2)       // 3 ✅
add('1', '2')   // ❌ 编译报错！
add({}, null)   // ❌ 编译报错！</code></pre>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. 基础类型</h3>

      <table class="type-table">
        <thead>
          <tr>
            <th>TS 类型</th>
            <th>Java 对应</th>
            <th>示例</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><code>number</code></td><td>int / double</td><td><code>let age: number = 18</code></td></tr>
          <tr><td><code>string</code></td><td>String</td><td><code>let name: string = '张三'</code></td></tr>
          <tr><td><code>boolean</code></td><td>boolean</td><td><code>let active: boolean = true</code></td></tr>
          <tr><td><code>number[]</code></td><td>int[] / List&lt;Integer&gt;</td><td><code>let ids: number[] = [1, 2]</code></td></tr>
          <tr><td><code>string[]</code></td><td>List&lt;String&gt;</td><td><code>let names: string[] = []</code></td></tr>
          <tr><td><code>any</code></td><td>Object</td><td><code>let data: any = ...</code></td></tr>
          <tr><td><code>void</code></td><td>void</td><td><code>function log(): void</code></td></tr>
          <tr><td><code>null / undefined</code></td><td>null</td><td><code>let x: null = null</code></td></tr>
          <tr><td><code>enum</code></td><td>enum</td><td><code>enum Color { Red, Green }</code></td></tr>
        </tbody>
      </table>
    </div>

    <div class="demo-section">
      <h3>3. 类型推断</h3>
      <p>TypeScript 可以自动推断类型，不需要处处标注：</p>

      <div class="code-block">
        <pre><code>// 显式标注
let name: string = '张三'

// 类型推断（推荐，TS 自动推断）
let name = '张三'        // TS 推断为 string
let age = 18             // TS 推断为 number
let active = true        // TS 推断为 boolean

// 函数返回值推断
function add(a: number, b: number) {
  return a + b           // TS 自动推断返回 number
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. 联合类型</h3>

      <div class="code-block">
        <pre><code>// 变量可以是多种类型
let id: number | string = 123
id = 'ABC-123'           // ✅ 也合法

// 函数参数
function formatInput(input: string | number): string {
  if (typeof input === 'string') {
    return input.trim()
  }
  return input.toFixed(2)
}

// Java 对比：类似 Object 参数 + instanceof 判断</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 枚举</h3>

      <div class="code-block">
        <pre><code>// 数字枚举（类似 Java enum）
enum Direction {
  Up,        // 0
  Down,      // 1
  Left,      // 2
  Right      // 3
}

// 字符串枚举（更推荐）
enum Status {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Pending = 'PENDING'
}

let status: Status = Status.Active</code></pre>
      </div>
    </div>

    <div class="navigation-bar">
      <span></span>
      <router-link to="/02_ts_interfaces">02 接口 →</router-link>
    </div>
  </div>
</template>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #42b983; border-bottom: 2px solid #42b983; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.compare-box { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px; }
.compare-item { background: #f8f9fa; border-radius: 8px; padding: 15px; border: 2px solid transparent; }
.compare-item.bad { border-color: #ff5252; }
.compare-item.good { border-color: #42b983; }
.compare-title { font-weight: bold; margin-bottom: 10px; }
.compare-item pre { background: #1e1e1e; color: #0f0; padding: 10px; border-radius: 6px; overflow-x: auto; margin: 0; }
.compare-item code { font-family: 'Consolas', monospace; font-size: 12px; line-height: 1.5; }
.type-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
.type-table th, .type-table td { padding: 10px; text-align: left; border-bottom: 1px solid #eee; }
.type-table th { background: #2c3e50; color: white; }
.type-table code { background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-size: 12px; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; line-height: 1.5; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #42b983; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; transition: all 0.2s; }
.navigation-bar a:hover { background: #42b983; color: white; }
</style>
