<template>
  <div class="typed-child">
    <div class="info-row">
      <span class="label">姓名：</span>
      <span class="value">{{ name }}</span>
    </div>
    <div class="info-row">
      <span class="label">年龄：</span>
      <span class="value">{{ age }} 岁</span>
    </div>
    <div class="info-row">
      <span class="label">状态：</span>
      <span :class="['status', isActive ? 'active' : 'inactive']">
        {{ isActive ? '已激活' : '未激活' }}
      </span>
    </div>
    <div class="info-row">
      <span class="label">标签：</span>
      <div class="tags">
        <span v-for="(tag, index) in tags" :key="index" class="tag">
          {{ tag }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  TypedChild - 带类型的 Props 示例
  ===========================================

  使用 TypeScript 风格的 props 定义
*/

// ===========================================
// 定义 Props（带类型）
// ===========================================
defineProps({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: false
  },
  tags: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.typed-child {
  background: white;
  border: 2px solid #ddd;
  border-radius: 12px;
  padding: 1.5rem;
  width: 100%;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}

.info-row:last-child {
  border-bottom: none;
}

.label {
  color: #666;
  min-width: 60px;
}

.value {
  color: #333;
  font-weight: bold;
}

.status {
  padding: 0.2rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
}

.status.active {
  background: #d4edda;
  color: #155724;
}

.status.inactive {
  background: #f8d7da;
  color: #721c24;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  font-size: 0.85rem;
}
</style>