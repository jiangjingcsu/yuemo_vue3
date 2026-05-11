import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref(JSON.parse(localStorage.getItem('vue3-todos') || '[]'))

  const activeTodos = computed(() => todos.value.filter(t => !t.done))
  const completedTodos = computed(() => todos.value.filter(t => t.done))
  const totalCount = computed(() => todos.value.length)
  const completedCount = computed(() => completedTodos.value.length)
  const progressPercent = computed(() => {
    if (totalCount.value === 0) return 0
    return Math.round((completedCount.value / totalCount.value) * 100)
  })

  function addTodo(text) {
    if (!text.trim()) return
    todos.value.unshift({
      id: Date.now(),
      text: text.trim(),
      done: false,
      createdAt: new Date().toISOString()
    })
    saveToStorage()
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.done = !todo.done
      saveToStorage()
    }
  }

  function removeTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
    saveToStorage()
  }

  function clearCompleted() {
    todos.value = todos.value.filter(t => !t.done)
    saveToStorage()
  }

  function saveToStorage() {
    localStorage.setItem('vue3-todos', JSON.stringify(todos.value))
  }

  return {
    todos,
    activeTodos,
    completedTodos,
    totalCount,
    completedCount,
    progressPercent,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted
  }
})
