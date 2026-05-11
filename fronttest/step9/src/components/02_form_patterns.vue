<template>
  <div class="demo-container">
    <h2>📋 表单与验证 - 02 表单设计模式</h2>
    <div class="demo-section">
      <h3>1. 表单数据管理模式</h3>
      <div class="code-block">
        <pre><code>// 推荐模式：reactive + 表单对象
const form = reactive({
  name: '',
  email: '',
  age: null,
  city: '',
  hobbies: []
})

// 重置表单
Object.assign(form, { name: '', email: '', age: null, city: '', hobbies: [] })

// Java 对比
// @Data public class UserForm {
//     private String name;
//     private String email;
//     ...
// }</code></pre>
      </div>
    </div>
    <div class="demo-section">
      <h3>2. 表单联动</h3>
      <p>选择省份后，城市列表自动更新：</p>
      <div class="form-demo">
        <el-select v-model="selectedProvince" placeholder="选择省份" @change="onProvinceChange">
          <el-option v-for="(cities, province) in regionData" :key="province" :label="province" :value="province" />
        </el-select>
        <el-select v-model="selectedCity" placeholder="选择城市" :disabled="!selectedProvince">
          <el-option v-for="city in currentCities" :key="city" :label="city" :value="city" />
        </el-select>
        <p class="result">选择结果：{{ selectedProvince }} - {{ selectedCity }}</p>
      </div>
    </div>
    <div class="demo-section">
      <h3>3. 动态表单</h3>
      <p>动态添加/删除表单项：</p>
      <div class="dynamic-form">
        <div v-for="(item, index) in dynamicItems" :key="index" class="dynamic-row">
          <el-input v-model="item.label" placeholder="标签" style="width:150px" />
          <el-input v-model="item.value" placeholder="值" style="width:200px" />
          <el-button type="danger" @click="removeItem(index)" :icon="Minus" circle size="small" />
        </div>
        <el-button type="primary" @click="addItem" :icon="Plus" size="small">添加项</el-button>
      </div>
    </div>
    <div class="navigation-bar">
      <router-link to="/01_vmodel_advanced">← 01 v-model进阶</router-link>
      <router-link to="/03_form_validation">03 验证策略 →</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Minus, Plus } from '@element-plus/icons-vue'

const selectedProvince = ref('')
const selectedCity = ref('')

const regionData = reactive({
  '广东省': ['广州', '深圳', '东莞'],
  '浙江省': ['杭州', '宁波', '温州'],
  '江苏省': ['南京', '苏州', '无锡']
})

const currentCities = computed(() => {
  return selectedProvince.value ? regionData[selectedProvince.value] : []
})

function onProvinceChange() {
  selectedCity.value = ''
}

const dynamicItems = reactive([
  { label: '姓名', value: '' },
  { label: '邮箱', value: '' }
])

function addItem() {
  dynamicItems.push({ label: '', value: '' })
}

function removeItem(index) {
  if (dynamicItems.length > 1) dynamicItems.splice(index, 1)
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
.form-demo { display: flex; gap: 15px; align-items: center; flex-wrap: wrap; }
.result { background: #f0f9f4; padding: 4px 10px; border-radius: 4px; font-family: monospace; font-size: 13px; }
.dynamic-form { display: flex; flex-direction: column; gap: 10px; }
.dynamic-row { display: flex; gap: 10px; align-items: center; }
.navigation-bar { display: flex; justify-content: space-between; padding: 20px; background: #f8f9fa; border-radius: 8px; margin-top: 20px; }
.navigation-bar a { color: #409eff; text-decoration: none; font-weight: bold; padding: 10px 20px; border-radius: 4px; }
.navigation-bar a:hover { background: #409eff; color: white; }
</style>
