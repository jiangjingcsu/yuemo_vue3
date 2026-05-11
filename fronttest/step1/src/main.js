/*
  =========================================
  main.js - Vue 3 应用入口文件
  =========================================

  作用：
  - 导入 Vue 核心库
  - 创建 Vue 应用实例
  - 将根组件挂载到 HTML 元素上

  Java 类比：
  类似于 Spring Boot 的 main 方法：
  public static void main(String[] args) {
      SpringApplication.run(Application.class, args);
  }
*/

// =========================================
// 1. 导入 Vue 核心库
// =========================================
// createApp 是 Vue 3 的应用创建函数
// 这是 ES6 的模块导入语法，类似于 Java 的 import

import { createApp } from 'vue'

// =========================================
// 2. 导入根组件
// =========================================
// App.vue 是我们的根组件
// 类似于 Spring MVC 中的 @Controller

import App from './App.vue'

// =========================================
// 3. 创建应用实例
// =========================================
// createApp 函数创建一个 Vue 应用实例
// app 代表整个 Vue 应用的控制权

const app = createApp(App)

// =========================================
// 4. 挂载应用
// =========================================
// .mount('#app') 将 Vue 应用挂载到 HTML 中的某个元素
// HTML 中需要有 <div id="app"></div>
// 挂载后，Vue 会控制这个元素及其子元素

app.mount('#app')

/*
  完整的流程：
  1. 浏览器加载 index.html
  2. 浏览器加载 main.js
  3. main.js 创建 Vue 应用
  4. Vue 应用接管 #app 元素
  5. 根据 App.vue 的 template 渲染页面
*/
