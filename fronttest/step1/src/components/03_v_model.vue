<template>
  <div class="demo-container">
    <h2>🔄 模板语法 - 03 双向绑定 (v-model)</h2>

    <!--
      ==========================================
      什么是 v-model？
      ==========================================
      v-model 是 Vue 最重要的指令之一，实现了"双向数据绑定"

      工作原理：
      - v-bind 绑定数据（数据 → 视图）
      - v-on 监听事件（视图 → 数据）
      - 两者结合 = 双向绑定

      Java 类比：
      类似于 Swing 的 MVC 模式，表单控件自动同步数据模型
      类似于 JSF 的 backing bean 自动绑定

      类比图示：
      ┌─────────────────────────────────┐
      │          v-model                │
      │   ┌─────────┐    ┌─────────┐   │
      │   │   数据   │ ◄─► │   视图   │   │
      │   │ (Model) │    │ (View)  │   │
      │   └─────────┘    └─────────┘   │
      └─────────────────────────────────┘
    -->
    <div class="demo-section">
      <h3>1. v-model 基本原理</h3>
      <p><code>v-model</code> = <code>v-bind:value</code> + <code>v-on:input</code></p>

      <div class="原理图">
        <div class="box data-box">
          <div class="box-title">数据 (Model)</div>
          <div class="box-content">{{ inputText }}</div>
        </div>
        <div class="arrow">⟺</div>
        <div class="box view-box">
          <div class="box-title">表单 (View)</div>
          <input type="text" v-model="inputText" class="demo-input" />
        </div>
      </div>

      <div class="demo-item">
        <span class="label">输入的内容：</span>
        <span class="result">{{ inputText }}</span>
      </div>
    </div>

    <!--
      ==========================================
      2. 文本框 (Text Input)
      ==========================================
      v-model 在文本框上监听 input 事件
      类似于 Thymeleaf 的 th:value="${data}"
    -->
    <div class="demo-section">
      <h3>2. 文本框 (text)</h3>

      <div class="demo-item vertical">
        <label>普通文本框：</label>
        <input type="text" v-model="plainText" placeholder="请输入文字" class="demo-input" />
        <span class="hint">输入的值：{{ plainText }}</span>
      </div>

      <div class="demo-item vertical">
        <label>密码框：</label>
        <input type="password" v-model="password" placeholder="请输入密码" class="demo-input" />
        <span class="hint">密码长度：{{ password }} 字符</span>
      </div>

      <div class="demo-item vertical">
        <label>多行文本：</label>
        <textarea v-model="multilineText" placeholder="请输入多行文本" class="demo-textarea"></textarea>
        <span class="hint">行数：{{ multilineText.split('\n').length }} 行</span>
      </div>
    </div>

    <!--
      ==========================================
      3. 复选框 (Checkbox)
      ==========================================
      单个复选框：绑定到布尔值
      多个复选框：绑定到数组

      Java 类比：
      单个 checkbox = boolean 类型
      多个 checkbox = boolean[] 或 List<Boolean>
    -->
    <div class="demo-section">
      <h3>3. 复选框 (checkbox)</h3>

      <!-- 3.1 单个复选框 -->
      <div class="demo-item">
        <span class="label">单个复选框：</span>
        <label class="checkbox-label">
          <input type="checkbox" v-model="isAgreed" />
          <span>我同意用户协议</span>
        </label>
        <span class="result">{{ isAgreed ? '✅ 已同意' : '❌ 未同意' }}</span>
      </div>

      <!-- 3.2 多个复选框（绑定到数组） -->
      <div class="demo-item vertical">
        <span class="label">多个复选框：</span>
        <div class="checkbox-group">
          <label v-for="hobby in hobbyOptions" :key="hobby.value" class="checkbox-label">
            <input type="checkbox" :value="hobby.value" v-model="selectedHobbies" />
            <span>{{ hobby.label }}</span>
          </label>
        </div>
        <span class="hint">选中的爱好：{{ selectedHobbies.join(', ') || '无' }}</span>
      </div>
    </div>

    <!--
      ==========================================
      4. 单选框 (Radio)
      ==========================================
      v-model 在单选框上绑定同一个数据源
      选中后数据被赋值为 radio 的 value 值

      Java 类比：
      单选按钮 = enum 或 String 类型（只能是单一值）
    -->
    <div class="demo-section">
      <h3>4. 单选框 (radio)</h3>

      <!-- 4.1 性别选择 -->
      <div class="demo-item vertical">
        <span class="label">性别：</span>
        <div class="radio-group">
          <label v-for="gender in genderOptions" :key="gender.value" class="radio-label">
            <input type="radio" :value="gender.value" v-model="selectedGender" />
            <span>{{ gender.label }}</span>
          </label>
        </div>
        <span class="hint">选择的性别：{{ selectedGender }}</span>
      </div>

      <!-- 4.2 评分系统 -->
      <div class="demo-item vertical">
        <span class="label">评分：</span>
        <div class="rating-group">
          <label v-for="star in [1, 2, 3, 4, 5]" :key="star" class="radio-label">
            <input type="radio" :value="star" v-model="rating" />
            <span>{{ '⭐'.repeat(star) }}</span>
          </label>
        </div>
        <span class="hint">您的评分：{{ rating }} 星</span>
      </div>
    </div>

    <!--
      ==========================================
      5. 下拉框 (Select)
      ==========================================
      单选：绑定到单一值
      多选：绑定到数组（需加 multiple 属性）

      Java 类比：
      单选 select = String 或 int 类型
      多选 select = String[] 或 List<String>
    -->
    <div class="demo-section">
      <h3>5. 下拉框 (select)</h3>

      <!-- 5.1 单选下拉框 -->
      <div class="demo-item vertical">
        <span class="label">所在城市：</span>
        <select v-model="selectedCity" class="demo-select">
          <option value="">请选择城市</option>
          <option v-for="city in cityOptions" :key="city.value" :value="city.value">
            {{ city.label }}
          </option>
        </select>
        <span class="hint">选择的城市：{{ selectedCity }}</span>
      </div>

      <!-- 5.2 多选下拉框 -->
      <div class="demo-item vertical">
        <span class="label">擅长技术（多选）：</span>
        <select v-model="selectedSkills" multiple class="demo-select multiple">
          <option v-for="skill in skillOptions" :key="skill.value" :value="skill.value">
            {{ skill.label }}
          </option>
        </select>
        <span class="hint">选择的技术：{{ selectedSkills.join(', ') || '无' }}</span>
      </div>
    </div>

    <!--
      ==========================================
      6. v-model 修饰符
      ==========================================
      - .lazy：监听 change 事件而非 input 事件
      - .trim：自动去除首尾空白字符
      - .number：自动将输入转换为数字类型
    -->
    <div class="demo-section">
      <h3>6. v-model 修饰符</h3>

      <!-- 6.1 .lazy - 失焦或回车时才更新 -->
      <div class="demo-item vertical">
        <span class="label">.lazy（失焦才更新）：</span>
        <input type="text" v-model.lazy="lazyText" placeholder="输入后失焦才显示" class="demo-input" />
        <span class="hint">当前值：{{ lazyText }}</span>
      </div>

      <!-- 6.2 .trim - 自动去除首尾空格 -->
      <div class="demo-item vertical">
        <span class="label">.trim（去首尾空格）：</span>
        <input type="text" v-model.trim="trimmedText" placeholder="输入会自动去除空格" class="demo-input" />
        <span class="hint">值的长度：{{ trimmedText.length }} 字符</span>
      </div>

      <!-- 6.3 .number - 自动转数字 -->
      <div class="demo-item vertical">
        <span class="label">.number（自动转数字）：</span>
        <input type="text" v-model.number="numValue" placeholder="输入数字" class="demo-input" />
        <span class="hint">值的类型：{{ typeof numValue }}，值：{{ numValue }}</span>
      </div>
    </div>

    <!--
      ==========================================
      7. 表单验证示例
      ==========================================
      结合 v-model 和响应式数据实现简单的表单验证
    -->
    <div class="demo-section">
      <h3>7. 简单表单验证示例</h3>

      <div class="form-demo">
        <div class="form-group" :class="{ error: !isEmailValid && email.length > 0 }">
          <label>邮箱：</label>
          <input type="text" v-model="email" placeholder="请输入邮箱" class="demo-input" />
          <span class="error-msg" v-if="!isEmailValid && email.length > 0">邮箱格式不正确</span>
        </div>

        <div class="form-group" :class="{ error: !isPasswordValid }">
          <label>密码：</label>
          <input type="password" v-model="formPassword" placeholder="请输入密码（6位以上）" class="demo-input" />
          <span class="error-msg" v-if="!isPasswordValid">密码至少6位</span>
        </div>

        <button
          :disabled="!isFormValid"
          @click="handleFormSubmit"
          class="demo-btn"
        >
          提交
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// ==========================================
// 基本文本输入的响应式数据
// ==========================================
const inputText = ref('Hello Vue 3!')
const plainText = ref('')
const password = ref('')
const multilineText = ref('')

// ==========================================
// 复选框的响应式数据
// ==========================================

// 单个复选框（布尔值）
const isAgreed = ref(false)

// 多个复选框（数组）
const selectedHobbies = ref([])
const hobbyOptions = [
  { label: '编程', value: 'coding' },
  { label: '阅读', value: 'reading' },
  { label: '运动', value: 'sports' },
  { label: '音乐', value: 'music' }
]

// ==========================================
// 单选框的响应式数据
// ==========================================

// 性别选择
const selectedGender = ref('male')
const genderOptions = [
  { label: '男', value: 'male' },
  { label: '女', value: 'female' },
  { label: '保密', value: 'secret' }
]

// 评分
const rating = ref(0)

// ==========================================
// 下拉框的响应式数据
// ==========================================

// 单选下拉
const selectedCity = ref('')
const cityOptions = [
  { label: '北京', value: 'beijing' },
  { label: '上海', value: 'shanghai' },
  { label: '深圳', value: 'shenzhen' },
  { label: '杭州', value: 'hangzhou' }
]

// 多选下拉
const selectedSkills = ref([])
const skillOptions = [
  { label: 'JavaScript', value: 'js' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'Vue', value: 'vue' },
  { label: 'React', value: 'react' }
]

// ==========================================
// 修饰符相关的响应式数据
// ==========================================
const lazyText = ref('')
const trimmedText = ref('')
const numValue = ref(0)

// ==========================================
// 表单验证相关的响应式数据
// ==========================================
const email = ref('')
const formPassword = ref('')

// ==========================================
// 计算属性 - 表单验证
// ==========================================

// 邮箱格式验证（简单版本）
const isEmailValid = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.value)
})

// 密码长度验证
const isPasswordValid = computed(() => {
  return formPassword.value.length >= 6
})

// 表单整体验证
const isFormValid = computed(() => {
  return isEmailValid.value && isPasswordValid.value
})

// ==========================================
// 方法定义
// ==========================================

// 表单提交处理
const handleFormSubmit = () => {
  if (isFormValid.value) {
    alert(`表单提交成功！\n邮箱: ${email.value}\n密码: ${'*'.repeat(formPassword.value.length)}`)
  }
}
</script>

<style scoped>
.demo-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 1rem;
}

h2 {
  color: #42b883;
  border-bottom: 2px solid #42b883;
  padding-bottom: 0.5rem;
  margin-bottom: 1.5rem;
}

h3 {
  color: #35495e;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.demo-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.demo-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
}

.demo-item.vertical {
  flex-direction: column;
  align-items: flex-start;
}

.label {
  color: #666;
  font-size: 0.9rem;
  min-width: 100px;
}

.result {
  color: #42b883;
  font-weight: bold;
}

.hint {
  color: #888;
  font-size: 0.85rem;
  margin-top: 0.25rem;
}

code {
  background: #e9ecef;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Consolas', monospace;
  font-size: 0.9em;
  color: #e83e8c;
}

/* v-model 原理图 */
.原理图 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.box {
  padding: 1rem 1.5rem;
  border-radius: 8px;
  text-align: center;
  min-width: 150px;
}

.data-box {
  background: #e3f2fd;
  border: 2px solid #2196f3;
}

.view-box {
  background: #e8f5e9;
  border: 2px solid #4caf50;
}

.box-title {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.box-content {
  font-weight: bold;
  color: #333;
  word-break: break-all;
}

.arrow {
  font-size: 1.5rem;
  color: #666;
}

/* 表单控件样式 */
.demo-input,
.demo-textarea,
.demo-select {
  padding: 0.6rem 1rem;
  font-size: 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  transition: border-color 0.2s;
}

.demo-input:focus,
.demo-textarea:focus,
.demo-select:focus {
  border-color: #42b883;
}

.demo-textarea {
  width: 100%;
  min-height: 100px;
  resize: vertical;
}

.demo-select {
  min-width: 200px;
}

.demo-select.multiple {
  min-height: 120px;
}

/* 复选框样式 */
.checkbox-group,
.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.checkbox-label,
.radio-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.checkbox-label input,
.radio-label input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

/* 评分样式 */
.rating-group {
  display: flex;
  gap: 0.5rem;
}

/* 表单验证样式 */
.form-demo {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.error .demo-input {
  border-color: #dc3545;
}

.error-msg {
  color: #dc3545;
  font-size: 0.85rem;
}

.demo-btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.demo-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.demo-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>