<template>
  <div class="tab-b">
    <h4>📈 Tab B 内容</h4>
    <p>这是 Tab B 的具体内容</p>
    <div class="stats-grid">
      <div class="stat-item">
        <span class="stat-value">100</span>
        <span class="stat-label">用户数</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">500</span>
        <span class="stat-label">订单数</span>
      </div>
      <div class="stat-item">
        <span class="stat-value">98%</span>
        <span class="stat-label">满意度</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-b {
  text-align: center;
}

.tab-b h4 {
  color: #2196f3;
  margin-bottom: 10px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 15px;
}

.stat-item {
  background: #e3f2fd;
  border-radius: 8px;
  padding: 15px;
}

.stat-value {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: #1565c0;
}

.stat-label {
  font-size: 12px;
  color: #666;
}
</style>
