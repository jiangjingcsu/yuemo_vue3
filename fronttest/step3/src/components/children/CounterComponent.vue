<template>
  <div class="counter-component">
    <button @click="decrement" class="counter-btn">−</button>
    <span class="counter-value">{{ count }}</span>
    <button @click="increment" class="counter-btn">+</button>
    <span class="double-value">(×2 = {{ doubled }})</span>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const count = ref(0)

const doubled = computed(() => count.value * 2)

function increment() {
  count.value++
}

function decrement() {
  count.value--
}
</script>

<style scoped>
.counter-component {
  display: flex;
  align-items: center;
  gap: 15px;
  justify-content: center;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.counter-btn {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: #42b983;
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s;
}

.counter-btn:hover {
  background: #3aa876;
  transform: scale(1.1);
}

.counter-value {
  font-size: 36px;
  font-weight: bold;
  color: #2c3e50;
  min-width: 60px;
  text-align: center;
}

.double-value {
  color: #666;
  font-size: 14px;
}
</style>
