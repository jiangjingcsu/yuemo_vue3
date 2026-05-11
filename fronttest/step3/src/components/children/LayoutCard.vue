<template>
  <div class="layout-card">
    <div class="layout-header">
      <slot name="header">
        <span class="default-header">默认标题</span>
      </slot>
    </div>
    <div class="layout-body">
      <slot name="body">
        <span class="default-body">默认内容</span>
      </slot>
    </div>
    <div class="layout-footer">
      <slot name="footer">
        <span class="default-footer">默认底部</span>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.layout-card {
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
}

.layout-header {
  background: #f5f5f5;
  padding: 15px 20px;
  border-bottom: 1px solid #e0e0e0;
}

.layout-body {
  padding: 20px;
  min-height: 100px;
}

.layout-footer {
  background: #f5f5f5;
  padding: 15px 20px;
  border-top: 1px solid #e0e0e0;
}

.default-header,
.default-body,
.default-footer {
  color: #999;
}
</style>
