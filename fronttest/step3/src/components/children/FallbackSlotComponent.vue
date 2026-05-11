<template>
  <div class="fallback-slot">
    <slot>这是备用内容 - 当父组件没有传入内容时显示</slot>
  </div>
</template>

<style scoped>
.fallback-slot {
  padding: 20px;
  background: #f0f9f4;
  border: 2px dashed #42b983;
  border-radius: 8px;
  text-align: center;
  color: #666;
}
</style>
