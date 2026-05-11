<template>
  <div class="demo-container">
    <h2>📤 表单与验证 - 05 表单提交</h2>
    <div class="demo-section">
      <h3>1. 表单提交流程</h3>
      <div class="flow-diagram">
        <div class="flow-step">用户填写</div><div class="flow-arrow">→</div>
        <div class="flow-step guard">前端验证</div><div class="flow-arrow">→</div>
        <div class="flow-step guard">后端验证</div><div class="flow-arrow">→</div>
        <div class="flow-step">保存数据</div>
      </div>
    </div>
    <div class="demo-section">
      <h3>2. 完整提交示例</h3>
      <el-form ref="submitFormRef" :model="submitForm" :rules="submitRules" label-width="80px" style="max-width:500px">
        <el-form-item label="姓名" prop="name"><el-input v-model="submitForm.name" /></el-form-item>
        <el-form-item label="邮箱" prop="email"><el-input v-model="submitForm.email" /></el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">
            {{ submitting ? '提交中...' : '提交' }}
          </el-button>
        </el-form-item>
      </el-form>
      <div v-if="submitResult" class="result-card">
        ✅ 提交成功！返回数据：{{ submitResult }}
      </div>
    </div>
    <div class="demo-section">
      <h3>3. 提交最佳实践</h3>
      <div class="code-block">
        <pre><code>async function handleSubmit() {
  // 1. 前端验证
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  // 2. 防重复提交
  if (submitting.value) return
  submitting.value = true

  try {
    // 3. 调用 API
    const result = await createUser(submitForm)

    // 4. 成功处理
    ElMessage.success('提交成功')

    // 5. 重置表单
    formRef.value?.resetFields()

  } catch (error) {
    // 6. 错误处理
    ElMessage.error(error.message || '提交失败')
  } finally {
    // 7. 恢复状态
    submitting.value = false
  }
}</code></pre>
      </div>
    </div>
    <div class="navigation-bar">
      <router-link to="/04_async_validation">← 04 异步验证</router-link>
      <span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const submitFormRef = ref()
const submitting = ref(false)
const submitResult = ref('')

const submitForm = reactive({ name: '', email: '' })
const submitRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: 'blur' }
  ]
}

async function handleSubmit() {
  const valid = await submitFormRef.value?.validate().catch(() => false)
  if (!valid) return

  submitting.value = true
  submitResult.value = ''

  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    submitResult.value = JSON.stringify({ id: Date.now(), ...submitForm })
    ElMessage.success('提交成功！')
    submitFormRef.value?.resetFields()
  } catch (err) {
    ElMessage.error('提交失败')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.flow-diagram { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 20px; background: #f8f9fa; border-radius: 8px; flex-wrap: wrap; }
.flow-step { padding: 8px 15px; background: white; border-radius: 6px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); font-size: 13px; }
.flow-step.guard { background: #fff3e0; border: 2px solid #ff9800; font-weight: bold; }
.flow-arrow { color: #999; }
.code-block { background: #1e1e1e; border-radius: 8px; overflow: hidden; margin: 15px 0; }
.code-block pre { margin: 0; padding: 15px; overflow-x: auto; }
.code-block code { color: #0f0; font-family: 'Consolas', monospace; font-size: 13px; }
.result-card { background: #e8f5e9; padding: 15px; border-radius: 8px; margin-top: 15px; font-family: monospace; font-size: 13px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
