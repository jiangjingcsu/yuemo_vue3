<template>
  <div class="selector-component">
    <div class="option-list">
      <div
        v-for="option in options"
        :key="option.value"
        @click="selectOption(option)"
        :class="['option-item', { selected: selectedValue === option.value }]"
      >
        <span class="option-label">{{ option.label }}</span>
        <span v-if="selectedValue === option.value" class="check-mark">✓</span>
      </div>
    </div>
    <p class="hint">点击选项触发 emit</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['select'])

const selectedValue = ref(null)

const options = [
  { value: 'vue', label: 'Vue.js' },
  { value: 'react', label: 'React' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' }
]

function selectOption(option) {
  selectedValue.value = option.value
  emit('select', option)
}
</script>

<style scoped>
.selector-component {
  padding: 10px 0;
}

.option-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.option-item {
  padding: 10px 20px;
  border: 2px solid #e0e0e0;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.option-item:hover {
  border-color: #42b983;
  background: #f0f9f4;
}

.option-item.selected {
  border-color: #42b983;
  background: #42b983;
  color: white;
}

.check-mark {
  font-weight: bold;
}

.hint {
  color: #666;
  font-size: 12px;
  margin-top: 10px;
}
</style>
