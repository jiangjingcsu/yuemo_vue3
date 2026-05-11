<template>
  <div class="validated-child">
    <div class="display-count">{{ displayCount }}</div>
    <div class="status" :class="statusClass">
      {{ statusText }}
    </div>
  </div>
</template>

<script setup>
/*
  ===========================================
  ValidatedChild - Props 验证示例
  ===========================================

  Props 可以添加验证：
  - type: 数据类型
  - required: 是否必填
  - default: 默认值
  - validator: 自定义验证函数
*/

import { computed } from 'vue'

const props = defineProps({
  count: {
    type: Number,
    // 自定义验证器
    validator: (value) => {
      return value >= 0 && value <= 100
    },
    default: 0
  }
})

// 计算属性：根据 count 值显示不同状态
const displayCount = computed(() => props.count)

const statusClass = computed(() => {
  if (props.count < 30) return 'low'
  if (props.count < 70) return 'medium'
  return 'high'
})

const statusText = computed(() => {
  if (props.count < 30) return '偏低'
  if (props.count < 70) return '正常'
  return '偏高'
})
</script>

<style scoped>
.validated-child {
  background: white;
  border: 2px solid #ddd;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  width: 100%;
}

.display-count {
  font-size: 4rem;
  font-weight: bold;
  color: #42b883;
  margin-bottom: 1rem;
}

.status {
  display: inline-block;
  padding: 0.5rem 1.5rem;
  border-radius: 20px;
  font-weight: bold;
}

.status.low {
  background: #f8d7da;
  color: #721c24;
}

.status.medium {
  background: #fff3cd;
  color: #856404;
}

.status.high {
  background: #d4edda;
  color: #155724;
}
</style>