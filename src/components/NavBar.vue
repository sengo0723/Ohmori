<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="nav-logo">
        <span class="logo-icon">UDS</span>
        <span class="logo-text">UDS 诊断系统</span>
      </router-link>

      <ul class="nav-menu">
        <li><router-link to="/" class="nav-link">首页</router-link></li>
        <li><router-link to="/architecture" class="nav-link">架构</router-link></li>
        <li><router-link to="/modules" class="nav-link">模块</router-link></li>
        <li><router-link to="/tech" class="nav-link">技术栈</router-link></li>
        <li><router-link to="/roadmap" class="nav-link">路线图</router-link></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  background: var(--bg-nav);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-color);
  z-index: 1000;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
  transition: color var(--transition);
}

.nav-logo:hover {
  color: var(--color-primary);
}

.logo-icon {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #fff;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  box-shadow: 0 6px 16px rgba(242, 85, 99, 0.3);
}

.nav-menu {
  list-style: none;
  display: flex;
  gap: 32px;
}

.nav-link {
  font-size: 13px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--transition);
  font-weight: 500;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .nav-container {
    gap: 10px;
  }

  .nav-menu {
    gap: 16px;
    overflow-x: auto;
    white-space: nowrap;
    padding-bottom: 2px;
    scrollbar-width: none;
  }

  .nav-link {
    font-size: 12px;
  }

  .nav-menu::-webkit-scrollbar {
    display: none;
  }
}
</style>
