<template>
  <div class="demo-container">
    <h2>💬 Element Plus - 05 反馈组件</h2>
    <div class="demo-section">
      <h3>1. Message 消息提示</h3>
      <div class="btn-group">
        <el-button @click="showMsg('success')">成功消息</el-button>
        <el-button @click="showMsg('warning')">警告消息</el-button>
        <el-button @click="showMsg('error')">错误消息</el-button>
        <el-button @click="showMsg('info')">信息消息</el-button>
      </div>
    </div>
    <div class="demo-section">
      <h3>2. MessageBox 弹框</h3>
      <div class="btn-group">
        <el-button @click="showAlert">Alert 提示</el-button>
        <el-button @click="showConfirm">Confirm 确认</el-button>
      </div>
    </div>
    <div class="demo-section">
      <h3>3. Notification 通知</h3>
      <div class="btn-group">
        <el-button @click="showNotify('success')">成功通知</el-button>
        <el-button @click="showNotify('warning')">警告通知</el-button>
        <el-button @click="showNotify('error')">错误通知</el-button>
      </div>
    </div>
    <div class="demo-section">
      <h3>4. Dialog 对话框</h3>
      <el-button @click="dialogVisible = true">打开对话框</el-button>
      <el-dialog v-model="dialogVisible" title="用户信息" width="400px">
        <el-form label-width="60px">
          <el-form-item label="姓名"><el-input v-model="dialogForm.name" /></el-form-item>
          <el-form-item label="邮箱"><el-input v-model="dialogForm.email" /></el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="dialogVisible = false">确定</el-button>
        </template>
      </el-dialog>
    </div>
    <div class="demo-section">
      <h3>5. Loading 加载</h3>
      <el-button @click="showLoading">显示 Loading (2秒)</el-button>
    </div>
    <div class="navigation-bar">
      <router-link to="/04_ep_table">← 04 表格</router-link>
      <span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox, ElNotification, ElLoading } from 'element-plus'

function showMsg(type) {
  const msgs = { success: '操作成功！', warning: '请注意！', error: '操作失败！', info: '提示信息' }
  ElMessage[type](msgs[type])
}

function showAlert() {
  ElMessageBox.alert('这是一条提示信息', '提示', { confirmButtonText: '知道了' })
}

function showConfirm() {
  ElMessageBox.confirm('确定要执行此操作吗？', '确认', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => ElMessage.success('已确认')).catch(() => ElMessage.info('已取消'))
}

function showNotify(type) {
  const titles = { success: '成功', warning: '警告', error: '错误' }
  const msgs = { success: '操作已完成', warning: '请注意风险', error: '操作异常' }
  ElNotification[type]({ title: titles[type], message: msgs[type] })
}

const dialogVisible = ref(false)
const dialogForm = reactive({ name: '', email: '' })

function showLoading() {
  const loading = ElLoading.service({ lock: true, text: '加载中...' })
  setTimeout(() => loading.close(), 2000)
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.btn-group { display: flex; gap: 10px; flex-wrap: wrap; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
