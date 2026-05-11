<template>
  <div class="simple-child">
    <h4>{{ title }}</h4>
    <p>{{ content }}</p>
    <span class="like-count">👍 {{ likes }}</span>
  </div>
</template>

<script setup>
/*
  ===========================================
  SimpleChild - 简单 Props 示例
  ===========================================

  通过 defineProps 定义这个组件接收哪些 Props
*/

// ===========================================
// 定义 Props
// ===========================================
defineProps({
  title: {
    type: String,
    default: '默认标题'
  },
  content: {
    type: String,
    default: '默认内容'
  },
  likes: {
    type: Number,
    default: 0
  }
})
</script>

<style scoped>
.simple-child {
  background: #e8f5e9;
  border: 2px solid #4caf50;
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
}

h4 {
  color: #2e7d32;
  margin-bottom: 0.5rem;
}

p {
  color: #555;
  margin-bottom: 0.75rem;
}

.like-count {
  display: inline-block;
  background: #4caf50;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.9rem;
}
</style>