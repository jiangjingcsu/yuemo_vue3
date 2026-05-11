<template>
  <div class="level1">
    <div class="level-info">📁 Level1 (第2层)</div>
    <slot></slot>
  </div>
</template>

<style scoped>
.level1 {
  background: #e8f5e9;
  border: 2px solid #8bc34a;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
}

.level-info {
  font-weight: bold;
  color: #558b2f;
  margin-bottom: 10px;
}
</style>
