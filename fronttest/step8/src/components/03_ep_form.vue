<template>
  <div class="demo-container">
    <h2>📝 Element Plus - 03 表单组件</h2>
    <div class="demo-section">
      <h3>1. 输入框</h3>
      <div class="form-demo">
        <el-input v-model="input1" placeholder="基本输入框" style="width:300px" />
        <el-input v-model="input2" placeholder="可清空" clearable style="width:300px" />
        <el-input v-model="input3" placeholder="密码框" show-password type="password" style="width:300px" />
        <el-input v-model="input4" placeholder="禁用状态" disabled style="width:300px" />
      </div>
    </div>
    <div class="demo-section">
      <h3>2. 选择器</h3>
      <div class="form-demo">
        <el-select v-model="select1" placeholder="请选择" style="width:300px">
          <el-option label="Vue.js" value="vue" />
          <el-option label="React" value="react" />
          <el-option label="Angular" value="angular" />
        </el-select>
        <el-select v-model="select2" multiple placeholder="多选" style="width:300px">
          <el-option label="Java" value="java" />
          <el-option label="Python" value="python" />
          <el-option label="Go" value="go" />
        </el-select>
      </div>
    </div>
    <div class="demo-section">
      <h3>3. 日期选择</h3>
      <div class="form-demo">
        <el-date-picker v-model="date1" type="date" placeholder="选择日期" style="width:300px" />
        <el-date-picker v-model="date2" type="daterange" start-placeholder="开始日期" end-placeholder="结束日期" style="width:400px" />
      </div>
    </div>
    <div class="demo-section">
      <h3>4. 开关与复选</h3>
      <div class="form-demo">
        <el-switch v-model="switch1" active-text="开" inactive-text="关" />
        <el-checkbox v-model="check1" label="同意协议" />
        <el-radio-group v-model="radio1">
          <el-radio value="1">选项A</el-radio>
          <el-radio value="2">选项B</el-radio>
        </el-radio-group>
      </div>
    </div>
    <div class="demo-section">
      <h3>5. 完整表单示例</h3>
      <el-form :model="form" label-width="80px" style="max-width:500px">
        <el-form-item label="姓名">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="城市">
          <el-select v-model="form.city" placeholder="请选择">
            <el-option label="北京" value="beijing" />
            <el-option label="上海" value="shanghai" />
            <el-option label="深圳" value="shenzhen" />
          </el-select>
        </el-form-item>
        <el-form-item label="生日">
          <el-date-picker v-model="form.birthday" type="date" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">提交</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="navigation-bar">
      <router-link to="/02_ep_layout">← 02 布局</router-link>
      <router-link to="/04_ep_table">04 表格 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const input1 = ref('')
const input2 = ref('')
const input3 = ref('')
const input4 = ref('hello')
const select1 = ref('')
const select2 = ref([])
const date1 = ref('')
const date2 = ref([])
const switch1 = ref(true)
const check1 = ref(false)
const radio1 = ref('1')

const form = reactive({ name: '', email: '', city: '', birthday: '' })

function submitForm() {
  ElMessage.success(`提交成功！姓名: ${form.name}`)
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.city = ''
  form.birthday = ''
}
</script>

<style scoped>
.demo-container { padding: 20px; max-width: 900px; margin: 0 auto; }
.demo-container h2 { color: #409eff; border-bottom: 2px solid #409eff; padding-bottom: 10px; margin-bottom: 20px; }
.demo-section { background: #fff; border-radius: 12px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.demo-section h3 { color: #2c3e50; margin-top: 0; }
.form-demo { display: flex; flex-direction: column; gap: 12px; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
