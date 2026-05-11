<template>
  <div class="demo-container">
    <h2>⏳ 表单与验证 - 04 异步验证</h2>
    <div class="demo-section">
      <h3>1. 异步验证器</h3>
      <p>类似 Java 后端的唯一性校验（检查用户名是否已存在）：</p>
      <el-form ref="asyncFormRef" :model="asyncForm" :rules="asyncRules" label-width="100px" style="max-width:500px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="asyncForm.username" placeholder="试试 admin 或 test" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="checkForm">检查</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="demo-section">
      <h3>2. 异步验证代码</h3>
      <div class="code-block">
        <pre><code>// 模拟后端检查用户名
const checkUsername = (rule, value, callback) => {
  if (!value) return callback()

  // 模拟 API 请求
  setTimeout(() => {
    const existingUsers = ['admin', 'test', 'root']
    if (existingUsers.includes(value)) {
      callback(new Error('用户名已存在'))
    } else {
      callback()  // 验证通过
    }
  }, 1000)
}

const asyncRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { validator: checkUsername, trigger: 'blur' }
  ]
}

// Java 对比
// @Column(unique = true)
// private String username;
//
// public void checkUnique(String username) {
//     if (userRepo.existsByUsername(username)) {
//         throw new DuplicateException("用户名已存在");
//     }
// }</code></pre>
      </div>
    </div>
    <div class="navigation-bar">
      <router-link to="/03_form_validation">← 03 验证策略</router-link>
      <router-link to="/05_form_submit">05 表单提交 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const asyncFormRef = ref()
const asyncForm = reactive({ username: '' })

const checkUsername = (rule, value, callback) => {
  if (!value) return callback()
  setTimeout(() => {
    const existing = ['admin', 'test', 'root']
    if (existing.includes(value)) {
      callback(new Error(`"${value}" 已被占用，请换一个`))
    } else {
      callback()
    }
  }, 800)
}

const asyncRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { validator: checkUsername, trigger: 'blur' }
  ]
}

function checkForm() {
  asyncFormRef.value?.validate((valid) => {
    if (valid) ElMessage.success('验证通过！')
  })
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
