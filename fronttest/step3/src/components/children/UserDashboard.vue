<template>
  <div class="user-dashboard">
    <div class="dashboard-title">📊 用户信息面板 (注入的用户信息)</div>
    <div class="user-info-card">
      <div class="info-row">
        <span class="label">姓名:</span>
        <span class="value">{{ user.name }}</span>
      </div>
      <div class="info-row">
        <span class="label">邮箱:</span>
        <span class="value">{{ user.email }}</span>
      </div>
      <div class="info-row">
        <span class="label">角色:</span>
        <span class="value role-tag">{{ user.role }}</span>
      </div>
    </div>
    <div class="update-section">
      <button @click="updateUser({ name: '李四', email: 'lisi@example.com', role: '普通用户' })">
        更新用户信息
      </button>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const USER_KEY = Symbol('user')

const user = inject(USER_KEY)
const { updateUser } = inject(USER_KEY)
</script>

<style scoped>
.user-dashboard {
  padding: 15px;
}

.dashboard-title {
  font-weight: bold;
  color: #1565c0;
  margin-bottom: 15px;
}

.user-info-card {
  background: white;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
}

.info-row {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid #e0e0e0;
}

.info-row:last-child {
  border-bottom: none;
}

.label {
  width: 80px;
  color: #666;
}

.value {
  flex: 1;
  font-weight: bold;
}

.role-tag {
  background: #e3f2fd;
  color: #1565c0;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.update-section button {
  padding: 10px 20px;
  background: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.update-section button:hover {
  background: #1565c0;
}
</style>
