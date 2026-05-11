/*
  =========================================
  vite.config.js - Vite 配置文件
  =========================================

  作用：
  - 配置 Vite 构建工具的行为
  - 设置开发服务器选项
  - 配置插件和优化选项

  Java 类比：
  类似于 Spring Boot 的 application.yml
  或者 Webpack 的 webpack.config.js
*/

// =========================================
// 1. 从 vite 导入 defineConfig 函数
// =========================================
// defineConfig 是一个工具函数，提供更好的类型提示
// 它接受一个配置对象并返回

import { defineConfig } from 'vite'

// =========================================
// 2. 导入 Vue 插件
// =========================================
// @vitejs/plugin-vue 允许 Vite 处理 .vue 文件
// 没有这个插件，Vite 无法识别 .vue 文件

import vue from '@vitejs/plugin-vue'

// =========================================
// 3. 定义配置
// =========================================
// defineConfig 包装配置对象
// Vite 会读取这个文件来了解如何构建项目

export default defineConfig({
  // plugins 数组定义要使用的插件
  plugins: [
    // vue() 启用 Vue 3 插件
    vue()
  ],

  // server 配置开发服务器选项
  server: {
    // host: 开发服务器监听的 IP 地址
    // '0.0.0.0' 表示允许从任何 IP 访问
    // 这样其他设备（如手机）也可以访问
    host: '0.0.0.0',

    // port: 开发服务器监听的端口号
    // 访问地址：http://localhost:5173
    port: 5173,

    // open: 是否在启动后自动打开浏览器
    // false 表示不自动打开
    open: false
  }
})

/*
  其他常用配置选项：

  resolve: {
    // 配置路径别名
    alias: {
      '@': '/src'
    }
  }

  build: {
    // 指定输出目录
    outDir: 'dist',

    // 指定静态资源目录
    assetsDir: 'assets',

    // 是否生成 sourcemap
    sourcemap: false
  }

  css: {
    // CSS 预处理器配置
    preprocessorOptions: {
      less: {
        // Less 配置
      }
    }
  }
*/
