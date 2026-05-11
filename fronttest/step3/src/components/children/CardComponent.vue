<template>
  <div class="card">
    <div class="card-content">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 2px solid #42b983;
  border-radius: 8px;
  overflow: hidden;
}

.card-content {
  padding: 20px;
  background: #f0f9f4;
}
</style>
