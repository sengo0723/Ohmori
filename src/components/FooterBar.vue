<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <p>&copy; 2026 UDS智能诊断系统 · 汽车电子测试平台</p>
        <p class="footer-desc">
          聚焦报文诊断全流程：数据接入、异常归因、指标复盘与持续优化，
          为车载诊断研发与测试提供更稳定、更可解释的工程化支持。
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>

<style scoped>
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  padding: 40px 20px;
  margin-top: 80px;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-content {
  text-align: center;
}

.footer-content p {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 4px 0;
}

.footer-desc {
  font-size: 12px;
  color: var(--text-tertiary);
}
</style>
