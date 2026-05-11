<template>
  <div class="stats-page">
    <h2>📊 统计数据</h2>

    <div class="stats-grid">
      <div class="stat-card total">
        <div class="stat-value">{{ store.totalCount }}</div>
        <div class="stat-label">总任务</div>
      </div>
      <div class="stat-card active">
        <div class="stat-value">{{ store.activeTodos.length }}</div>
        <div class="stat-label">待办</div>
      </div>
      <div class="stat-card completed">
        <div class="stat-value">{{ store.completedCount }}</div>
        <div class="stat-label">已完成</div>
      </div>
    </div>

    <div class="progress-section">
      <h3>完成进度</h3>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: store.progressPercent + '%' }"></div>
      </div>
      <div class="progress-text">{{ store.progressPercent }}%</div>
    </div>

    <div v-if="store.todos.length > 0" class="recent-section">
      <h3>最近完成</h3>
      <div v-for="todo in recentCompleted" :key="todo.id" class="recent-item">
        <span class="check">✅</span>
        <span class="text">{{ todo.text }}</span>
      </div>
      <div v-if="recentCompleted.length === 0" class="no-data">暂无已完成任务</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()

const recentCompleted = computed(() => {
  return store.completedTodos.slice(0, 5)
})
</script>

<style scoped>
.stats-page {
  padding: 0;
}

.stats-page h2 {
  color: #333;
  margin-bottom: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
  margin-bottom: 2rem;
}

.stat-card {
  padding: 20px;
  border-radius: 12px;
  text-align: center;
}

.stat-card.total {
  background: #e8eaf6;
}

.stat-card.active {
  background: #fff3e0;
}

.stat-card.completed {
  background: #e8f5e9;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
}

.stat-card.total .stat-value {
  color: #667eea;
}

.stat-card.active .stat-value {
  color: #ff9800;
}

.stat-card.completed .stat-value {
  color: #4caf50;
}

.stat-label {
  color: #666;
  font-size: 14px;
  margin-top: 5px;
}

.progress-section {
  margin-bottom: 2rem;
}

.progress-section h3 {
  color: #333;
  margin-bottom: 10px;
}

.progress-bar {
  height: 24px;
  background: #e0e0e0;
  border-radius: 12px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  transition: width 0.5s ease;
  min-width: 0;
}

.progress-text {
  text-align: center;
  margin-top: 8px;
  font-weight: bold;
  color: #667eea;
}

.recent-section h3 {
  color: #333;
  margin-bottom: 10px;
}

.recent-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.recent-item .text {
  color: #666;
  text-decoration: line-through;
}

.no-data {
  color: #999;
  text-align: center;
  padding: 20px;
}
</style>
