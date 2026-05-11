<template>
  <div class="data-list">
    <slot
      v-for="(item, index) in items"
      :item="item"
      :index="index"
    ></slot>
  </div>
</template>

<script setup>
const items = [
  { name: 'Vue.js', score: 95 },
  { name: 'React', score: 92 },
  { name: 'Angular', score: 88 },
  { name: 'Svelte', score: 85 }
]
</script>

<style scoped>
.data-list {
  padding: 10px 0;
}
</style>
