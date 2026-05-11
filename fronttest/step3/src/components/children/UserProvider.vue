<template>
  <div class="user-provider">
    <div class="provider-info">👤 UserProvider</div>
    <slot></slot>
  </div>
</template>

<script setup>
import { provide, readonly, ref } from 'vue'

const USER_KEY = Symbol('user')

const user = ref({
  name: '张三',
  email: 'zhangsan@example.com',
  role: '管理员'
})

const updateUser = (newUser) => {
  Object.assign(user.value, newUser)
}

provide(USER_KEY, {
  user: readonly(user),
  updateUser
})
</script>

<style scoped>
.user-provider {
  background: #e3f2fd;
  border: 2px solid #2196f3;
  border-radius: 8px;
  padding: 15px;
}

.provider-info {
  font-weight: bold;
  color: #1565c0;
  margin-bottom: 10px;
}
</style>
