<template>
  <div class="demo-container">
    <h2>📊 Element Plus - 04 表格组件</h2>
    <div class="demo-section">
      <h3>1. 基本表格</h3>
      <el-table :data="tableData" stripe border style="width:100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="email" label="邮箱" />
        <el-table-column prop="role" label="角色" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.role === '管理员' ? 'danger' : 'info'">{{ scope.row.role }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button size="small" type="primary" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="demo-section">
      <h3>2. 分页</h3>
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[5, 10, 20]"
        :total="100"
        layout="total, sizes, prev, pager, next"
        background
      />
      <p style="margin-top:10px;color:#666">当前页：{{ currentPage }}，每页：{{ pageSize }} 条</p>
    </div>
    <div class="navigation-bar">
      <router-link to="/03_ep_form">← 03 表单</router-link>
      <router-link to="/05_ep_feedback">05 反馈 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const tableData = ref([
  { id: 1, name: '张三', email: 'zhangsan@test.com', role: '管理员' },
  { id: 2, name: '李四', email: 'lisi@test.com', role: '编辑' },
  { id: 3, name: '王五', email: 'wangwu@test.com', role: '用户' },
  { id: 4, name: '赵六', email: 'zhaoliu@test.com', role: '用户' },
  { id: 5, name: '孙七', email: 'sunqi@test.com', role: '编辑' }
])

const currentPage = ref(1)
const pageSize = ref(5)

function handleEdit(row) {
  ElMessage.info(`编辑: ${row.name}`)
}

function handleDelete(row) {
  ElMessageBox.confirm(`确定删除 ${row.name}？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('删除成功')
  }).catch(() => {})
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
