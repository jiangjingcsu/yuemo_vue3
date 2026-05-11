<template>
  <div class="app">
    <header class="app-header">
      <h1>📝 待办事项</h1>
      <nav class="app-nav">
        <router-link to="/" class="nav-link">待办列表</router-link>
        <router-link to="/stats" class="nav-link">统计</router-link>
        <router-link to="/about" class="nav-link">关于</router-link>
      </nav>
    </header>
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.app {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.app-header {
  text-align: center;
  margin-bottom: 2rem;
}

.app-header h1 {
  color: #fff;
  font-size: 2rem;
  margin-bottom: 1rem;
}

.app-nav {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.nav-link {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  padding: 0.5rem 1.5rem;
  border-radius: 20px;
  transition: all 0.3s;
  font-weight: 500;
}

.nav-link:hover {
  color: white;
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.router-link-exact-active {
  color: white;
  background: rgba(255, 255, 255, 0.2);
}

.app-main {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  min-height: 400px;
}
</style>
