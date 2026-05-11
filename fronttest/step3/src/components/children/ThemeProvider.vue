<template>
  <div class="theme-provider">
    <div class="provider-info">🌍 ThemeProvider (第1层)</div>
    <slot></slot>
  </div>
</template>

<script setup>
import { provide, ref, readonly } from 'vue'

const THEME_KEY = Symbol('theme')

const currentTheme = ref('light')

const toggleTheme = () => {
  currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light'
}

provide(THEME_KEY, {
  theme: readonly(currentTheme),
  toggleTheme
})
</script>

<style scoped>
.theme-provider {
  background: #f8f9fa;
  border: 2px dashed #4caf50;
  border-radius: 8px;
  padding: 15px;
}

.provider-info {
  font-weight: bold;
  color: #4caf50;
  margin-bottom: 10px;
}
</style>
