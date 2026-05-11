<template>
  <div class="level2">
    <div class="level-info">📂 Level2 (第3层)</div>
    <slot></slot>
  </div>
  </template>

<style scoped>
.level2 {
  background: #c8e6c9;
  border: 2px solid #689f38;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
}

.level-info {
  font-weight: bold;
  color: #33691e;
  margin-bottom: 10px;
}
</style>
