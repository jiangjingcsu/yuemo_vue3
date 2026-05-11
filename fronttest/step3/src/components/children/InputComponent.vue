<template>
  <div class="input-component">
    <div class="input-row">
      <input
        v-model="inputText"
        @keyup.enter="handleSubmit"
        placeholder="输入内容后按 Enter 提交"
        class="text-input"
      />
      <button @click="handleSubmit" class="submit-btn">提交</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['submit'])

const inputText = ref('')

function handleSubmit() {
  if (inputText.value.trim()) {
    emit('submit', inputText.value)
    inputText.value = ''
  }
}
</script>

<style scoped>
.input-component {
  padding: 10px 0;
}

.input-row {
  display: flex;
  gap: 10px;
}

.text-input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.text-input:focus {
  outline: none;
  border-color: #42b983;
}

.submit-btn {
  padding: 12px 24px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.2s;
}

.submit-btn:hover {
  background: #3aa876;
}
</style>
