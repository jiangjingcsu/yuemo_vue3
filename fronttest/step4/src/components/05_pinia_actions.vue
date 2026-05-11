<template>
  <div class="demo-container">
    <h2>⚡ 路由与状态管理 - 05 Pinia 进阶</h2>

    <div class="demo-section">
      <h3>1. 异步 Actions</h3>
      <p>
        Pinia 的 Actions 支持 <code>async/await</code>，可以处理异步操作。
        类似于 Java Spring 的 <code>@Async</code> 或 <code>CompletableFuture</code>。
      </p>

      <div class="code-block">
        <pre><code>export const useProductStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  // 异步 Action
  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      const response = await fetch('/api/products')
      products.value = await response.json()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return { products, loading, error, fetchProducts }
})</code></pre>
      </div>

      <div class="demo-box">
        <div class="demo-title">模拟异步请求</div>
        <button @click="fetchProducts" :disabled="loading" class="action-btn">
          {{ loading ? '加载中...' : '获取商品列表' }}
        </button>
        <div v-if="loading" class="loading-bar">
          <div class="loading-progress"></div>
        </div>
        <div v-if="error" class="error-msg">{{ error }}</div>
        <div v-if="products.length" class="product-list">
          <div v-for="product in products" :key="product.id" class="product-item">
            <span class="product-name">{{ product.name }}</span>
            <span class="product-price">¥{{ product.price }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>2. Store 间互相调用</h3>
      <p>一个 Store 可以调用另一个 Store 的方法：</p>

      <div class="code-block">
        <pre><code>export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  // 调用另一个 Store
  function addToCart(product) {
    items.value.push(product)
    // 调用通知 Store
    const notify = useNotifyStore()
    notify.show(`${product.name} 已加入购物车`)
  }

  return { items, addToCart }
})</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>3. 购物车完整演示</h3>

      <div class="demo-box">
        <div class="demo-title">商品列表</div>
        <div class="shop-grid">
          <div v-for="product in shopProducts" :key="product.id" class="shop-item">
            <div class="shop-item-name">{{ product.name }}</div>
            <div class="shop-item-price">¥{{ product.price }}</div>
            <button @click="addToCart(product)" class="add-btn">加入购物车</button>
          </div>
        </div>
      </div>

      <div class="demo-box">
        <div class="demo-title">购物车 ({{ cartItems.length }} 件)</div>
        <div v-if="cartItems.length === 0" class="empty-cart">购物车为空</div>
        <div v-else>
          <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
            <span>{{ item.name }}</span>
            <span>¥{{ item.price }}</span>
            <button @click="removeFromCart(index)" class="remove-btn">删除</button>
          </div>
          <div class="cart-total">
            总计：<strong>¥{{ cartTotal }}</strong>
          </div>
          <button @click="clearCart" class="clear-btn">清空购物车</button>
        </div>
      </div>

      <div v-if="notifications.length" class="notification-area">
        <div v-for="(note, index) in notifications" :key="index" class="notification">
          {{ note }}
        </div>
      </div>
    </div>

    <div class="demo-section">
      <h3>4. Store 持久化</h3>
      <p>使用 <code>pinia-plugin-persistedstate</code> 插件将状态保存到 localStorage：</p>

      <div class="code-block">
        <pre><code>import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const token = ref('')

  function setToken(newToken) {
    token.value = newToken
  }

  return { token, setToken }
}, {
  persist: true  // 开启持久化，自动保存到 localStorage
})</code></pre>
      </div>

      <div class="java-compare">
        <span class="java-label">Java 对比</span>
        <pre><code>// 类似于 Spring Session 或 Redis 持久化
@SessionAttributes("token")
public class UserController {

    @PostMapping("/login")
    public String login(HttpSession session, String token) {
        session.setAttribute("token", token);  // 持久化到 Session
        return "success";
    }
}</code></pre>
      </div>
    </div>

    <div class="demo-section">
      <h3>5. 最佳实践</h3>

      <div class="tips-box">
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>一个 Store 一个文件</strong> - stores/counter.js, stores/user.js</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>Store 命名</strong> - useXxxStore（如 useCounterStore）</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>用 Setup Store</strong> - 更灵活，与 Composition API 一致</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>异步放 Actions</strong> - 不要在组件里直接写异步逻辑</span>
        </div>
        <div class="tip-item">
          <span class="tip-icon">✓</span>
          <span><strong>敏感数据用 persist</strong> - token 等需要持久化</span>
        </div>
      </div>
    </div>

    <div class="navigation-bar">
      <router-link to="/04_pinia_basics">← 04 Pinia基础</router-link>
      <span></span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const products = ref([])
const loading = ref(false)
const error = ref(null)

async function fetchProducts() {
  loading.value = true
  error.value = null
  products.value = []
  await new Promise(resolve => setTimeout(resolve, 1500))
  products.value = [
    { id: 1, name: 'MacBook Pro', price: 12999 },
    { id: 2, name: 'iPhone 15', price: 6999 },
    { id: 3, name: 'AirPods Pro', price: 1899 },
    { id: 4, name: 'iPad Air', price: 4399 }
  ]
  loading.value = false
}

const shopProducts = [
  { id: 1, name: 'MacBook Pro', price: 12999 },
  { id: 2, name: 'iPhone 15', price: 6999 },
  { id: 3, name: 'AirPods Pro', price: 1899 },
  { id: 4, name: 'iPad Air', price: 4399 },
  { id: 5, name: 'Apple Watch', price: 2999 },
  { id: 6, name: 'HomePod', price: 2299 }
]

const cartItems = ref([])
const notifications = ref([])

const cartTotal = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + item.price, 0)
})

function addToCart(product) {
  cartItems.value.push({ ...product })
  notifications.value.unshift(`${product.name} 已加入购物车`)
  if (notifications.value.length > 3) notifications.value.pop()
  setTimeout(() => {
    if (notifications.value.length) notifications.value.pop()
  }, 2000)
}

function removeFromCart(index) {
  cartItems.value.splice(index, 1)
}

function clearCart() {
  cartItems.value = []
  notifications.value = []
}
</script>

<style scoped>
.demo-container {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.demo-container h2 {
  color: #42b983;
  border-bottom: 2px solid #42b983;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.demo-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.demo-section h3 {
  color: #2c3e50;
  margin-top: 0;
}

.code-block {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  margin: 15px 0;
}

.code-block pre {
  margin: 0;
  padding: 15px;
  overflow-x: auto;
}

.code-block code {
  color: #0f0;
  font-family: 'Consolas', monospace;
  font-size: 13px;
  line-height: 1.5;
}

.java-compare {
  background: #fff3e0;
  border-radius: 8px;
  overflow: hidden;
  margin: 15px 0;
}

.java-label {
  display: block;
  background: #ff9800;
  color: white;
  padding: 5px 15px;
  font-size: 12px;
  font-weight: bold;
}

.java-compare pre {
  margin: 0;
  padding: 15px;
  overflow-x: auto;
}

.java-compare code {
  color: #333;
  font-family: 'Consolas', monospace;
  font-size: 13px;
}

.demo-box {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  margin-top: 15px;
}

.demo-title {
  font-weight: bold;
  color: #42b983;
  margin-bottom: 15px;
}

.action-btn {
  padding: 10px 24px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.action-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.loading-bar {
  height: 4px;
  background: #e0e0e0;
  border-radius: 2px;
  margin-top: 15px;
  overflow: hidden;
}

.loading-progress {
  height: 100%;
  background: #42b983;
  border-radius: 2px;
  animation: loading 1.5s ease-in-out;
}

@keyframes loading {
  0% { width: 0; }
  100% { width: 100%; }
}

.error-msg {
  color: #c62828;
  margin-top: 10px;
}

.product-list {
  margin-top: 15px;
}

.product-item {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 5px;
}

.product-name {
  font-weight: bold;
}

.product-price {
  color: #42b983;
  font-weight: bold;
}

.shop-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 15px;
}

.shop-item {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
}

.shop-item-name {
  font-weight: bold;
  margin-bottom: 5px;
}

.shop-item-price {
  color: #42b983;
  margin-bottom: 10px;
}

.add-btn {
  padding: 6px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.empty-cart {
  color: #999;
  text-align: center;
  padding: 20px;
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.remove-btn {
  padding: 4px 12px;
  background: #ff5252;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.cart-total {
  padding: 15px;
  text-align: right;
  font-size: 18px;
  color: #42b983;
}

.clear-btn {
  padding: 8px 16px;
  background: #666;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.notification-area {
  margin-top: 15px;
}

.notification {
  padding: 10px 15px;
  background: #e8f5e9;
  color: #2e7d32;
  border-radius: 6px;
  margin-bottom: 5px;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.tips-box {
  background: #fff3e0;
  border-radius: 8px;
  padding: 15px;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 0;
}

.tip-icon {
  color: #ff9800;
  font-weight: bold;
}

.navigation-bar {
  display: flex;
  justify-content: space-between;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  margin-top: 20px;
}

.navigation-bar a {
  color: #42b983;
  text-decoration: none;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 4px;
  transition: all 0.2s;
}

.navigation-bar a:hover {
  background: #42b983;
  color: white;
}
</style>
