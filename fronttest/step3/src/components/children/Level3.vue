<template>
  <div class="level3" :class="themeClass">
    <div class="level-info">📄 Level3 (第4层 - 注入主题)</div>
    <div class="theme-display">
      <p>当前主题: <strong>{{ theme.theme.value }}</strong></p>
      <button @click="theme.toggleTheme()" class="toggle-btn">
        切换主题
      </button>
    </div>
  </div>
</template>

<script setup>
import { inject, computed } from 'vue'

const THEME_KEY = Symbol('theme')

const theme = inject(THEME_KEY)

const themeClass = computed(() => ({
  'theme-light': theme.theme.value === 'light',
  'theme-dark': theme.theme.value === 'dark'
}))
</script>

<style scoped>
.level3 {
  border: 2px solid #4caf50;
  border-radius: 8px;
  padding: 15px;
  margin: 10px 0;
  transition: all 0.3s;
}

.level3.theme-light {
  background: #ffffff;
  color: #333;
}

.level3.theme-dark {
  background: #1e1e1e;
  color: #fff;
}

.level-info {
  font-weight: bold;
  color: inherit;
  margin-bottom: 10px;
}

.theme-display {
  text-align: center;
}

.toggle-btn {
  padding: 10px 20px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
}

.toggle-btn:hover {
  background: #3aa876;
}
</style>
