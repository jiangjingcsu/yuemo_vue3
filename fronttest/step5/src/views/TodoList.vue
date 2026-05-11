<template>
  <div class="todo-app">
    <div class="input-section">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        placeholder="添加新的待办事项..."
        class="todo-input"
      />
      <button @click="addTodo" class="add-btn">添加</button>
    </div>

    <div class="filter-section">
      <button
        v-for="f in filters"
        :key="f.key"
        @click="currentFilter = f.key"
        :class="['filter-btn', { active: currentFilter === f.key }]"
      >
        {{ f.label }} ({{ f.count }})
      </button>
    </div>

    <div class="todo-list">
      <div v-if="filteredTodos.length === 0" class="empty-state">
        <span class="empty-icon">🎉</span>
        <p>{{ emptyMessage }}</p>
      </div>
      <TodoItem
        v-for="todo in filteredTodos"
        :key="todo.id"
        :todo="todo"
        @toggle="store.toggleTodo"
        @remove="store.removeTodo"
      />
    </div>

    <div v-if="store.completedCount > 0" class="action-bar">
      <span class="completed-info">已完成 {{ store.completedCount }} 项</span>
      <button @click="store.clearCompleted" class="clear-btn">清除已完成</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTodoStore } from '../stores/todo'
import TodoItem from '../components/TodoItem.vue'

const store = useTodoStore()
const newTodo = ref('')
const currentFilter = ref('all')

const filters = computed(() => [
  { key: 'all', label: '全部', count: store.totalCount },
  { key: 'active', label: '待办', count: store.activeTodos.length },
  { key: 'completed', label: '已完成', count: store.completedCount }
])

const filteredTodos = computed(() => {
  if (currentFilter.value === 'active') return store.activeTodos
  if (currentFilter.value === 'completed') return store.completedTodos
  return store.todos
})

const emptyMessage = computed(() => {
  if (currentFilter.value === 'active') return '没有待办事项，太棒了！'
  if (currentFilter.value === 'completed') return '还没有完成的事项'
  return '添加你的第一个待办事项吧！'
})

function addTodo() {
  store.addTodo(newTodo.value)
  newTodo.value = ''
}
</script>

<style scoped>
.todo-app {
  padding: 0;
}

.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 1rem;
}

.todo-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
}

.todo-input:focus {
  border-color: #667eea;
}

.add-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  transition: transform 0.2s;
}

.add-btn:hover {
  transform: scale(1.05);
}

.filter-section {
  display: flex;
  gap: 8px;
  margin-bottom: 1rem;
}

.filter-btn {
  flex: 1;
  padding: 8px;
  background: #f5f5f5;
  border: 2px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
}

.filter-btn.active {
  background: #e8eaf6;
  border-color: #667eea;
  color: #667eea;
  font-weight: bold;
}

.todo-list {
  min-height: 100px;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #999;
}

.empty-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
}

.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  margin-top: 1rem;
  border-top: 1px solid #eee;
}

.completed-info {
  color: #666;
  font-size: 14px;
}

.clear-btn {
  padding: 6px 16px;
  background: none;
  color: #ff5252;
  border: 1px solid #ff5252;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}

.clear-btn:hover {
  background: #ff5252;
  color: white;
}
</style>
