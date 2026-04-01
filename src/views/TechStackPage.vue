<template>
  <div class="tech-page">
    <div class="page-container">
      <h1 class="page-title">技术栈详解</h1>
      <p class="page-subtitle">每个技术的选型理由和在系统中的角色</p>
      <p class="page-intro">
        技术选型遵循“交付速度、维护成本、性能上限、团队可迁移性”四项标准。
        该页面不仅说明为什么选择这些技术，也明确它们在诊断链路中的职责分工，便于后续持续演进。
      </p>

      <div class="tech-grid">
        <div v-for="(tech, idx) in techStack" :key="idx" class="tech-item" :style="{ animationDelay: `${idx * 0.1}s` }">
          <div class="tech-header">
            <div class="tech-icon" :class="tech.iconClass">{{ tech.icon }}</div>
            <div class="tech-title-section">
              <h3>{{ tech.name }}</h3>
              <p class="tech-version">{{ tech.version }}</p>
            </div>
          </div>

          <p class="tech-intro">{{ tech.intro }}</p>

          <div class="tech-details">
            <div class="detail-box">
              <h4>选型理由</h4>
              <p>{{ tech.reason }}</p>
            </div>

            <div class="detail-box">
              <h4>在系统中的角色</h4>
              <p>{{ tech.role }}</p>
            </div>

            <div class="detail-box">
              <h4>关键特性</h4>
              <ul class="feature-list">
                <li v-for="(feature, f) in tech.features" :key="f">{{ feature }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const techStack = ref([
  {
    icon: 'FE',
    iconClass: 'icon-fe',
    name: 'Vue 3',
    version: 'v3.4+',
    intro: '现代化的渐进式JavaScript框架',
    reason: '轻量级、组件化、学习曲线平缓。官方支持TypeScript，生态成熟，性能优秀。',
    role: '前端框架，提供UI组件化开发、状态管理、路由等完整解决方案。',
    features: [
      'Composition API 灵活组件编写',
      'Reactive 系统高效数据绑定',
      '虚拟DOM性能优化',
      '完整的开发者工具链'
    ]
  },
  {
    icon: 'BD',
    iconClass: 'icon-vite',
    name: 'Vite',
    version: 'v5.0+',
    intro: '新一代前端构建工具',
    reason: '构建速度极快（ES模块原生支持），开发服务器秒级启动，热更新毫秒响应。',
    role: '前端构建和开发工具，提供快速开发体验和优化的生产构建。',
    features: [
      '基于ESM的快速模块解析',
      '原生支持TypeScript',
      '零配置开箱即用',
      '智能代码分割和优化'
    ]
  },
  {
    icon: 'CH',
    iconClass: 'icon-chart',
    name: 'ECharts',
    version: 'v5.4+',
    intro: '企业级数据可视化库',
    reason: '图表库功能最完整（30+图表类型），交互丰富，性能好。文档详细，社区活跃。',
    role: '前端可视化，展示准确率对比、错误分布、趋势分析等多维数据。',
    features: [
      '丰富的图表类型和样式',
      '高性能渲染（Canvas/SVG混合）',
      '交互式数据探索',
      '响应式自适应布局'
    ]
  },
  {
    icon: 'BE',
    iconClass: 'icon-python',
    name: 'Python Flask',
    version: '2.3+',
    intro: '轻量级Python Web框架',
    reason: '简洁易学，适合快速开发。依赖少，配置简单，非常适合PoC演示。',
    role: '后端Web框架，处理API请求、业务逻辑、数据处理。',
    features: [
      '最小化设计，零配置部署',
      '丰富的扩展生态',
      '优秀的错误调试工具',
      '支持蓝图模式组织代码'
    ]
  },
  {
    icon: 'LLM',
    iconClass: 'icon-llm',
    name: 'Qwen LLM',
    version: 'Latest',
    intro: '阿里云百炼大语言模型',
    reason: '中文理解能力强，针对汽车诊断领域的知识丰富。API延迟低，成本合理。',
    role: '智能诊断引擎，分析UDS报文并输出根因诊断和处理建议。',
    features: [
      '多轮对话上下文理解',
      '专业领域知识库',
      '智能Prompt响应',
      '官方SDK完整支持'
    ]
  },
  {
    icon: 'DB',
    iconClass: 'icon-db',
    name: 'SQLite',
    version: '3.40+',
    intro: '轻量级本地数据库',
    reason: '零配置，单文件存储，无需数据库服务。完全兼容SQL，查询性能高。',
    role: '数据持久化，存储原始报文、诊断结果、统计指标。',
    features: [
      '单文件数据库，易于备份和转移',
      'ACID事务支持',
      '多种数据类型支持',
      '内存和磁盘双模式'
    ]
  }
])
</script>

<style scoped>
.tech-page {
  background: var(--bg-primary);
  padding: 80px 20px;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
  text-align: center;
  margin-bottom: 12px;
}

.page-subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 12px;
}

.page-intro {
  max-width: 980px;
  margin: 0 auto 56px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.75;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 28px;
}

.tech-item {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 28px;
  transition: all var(--transition);
  animation: slideUp 0.6s ease-out both;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tech-item:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-lg);
  transform: translateY(-8px);
}

.tech-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
}

.tech-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  font-size: 12px;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}

.icon-fe { background: linear-gradient(135deg, var(--color-primary), var(--color-secondary)); }
.icon-vite { background: linear-gradient(135deg, #d694ff, var(--color-primary)); }
.icon-chart { background: linear-gradient(135deg, #ff9ca7, var(--color-primary)); }
.icon-python { background: linear-gradient(135deg, #8d6470, var(--color-primary)); }
.icon-llm { background: linear-gradient(135deg, #d694ff, var(--color-primary)); }
.icon-db { background: linear-gradient(135deg, #718096, #4a5568); }

.tech-title-section h3 {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.tech-version {
  font-size: 12px;
  color: var(--color-primary);
  font-weight: 500;
  letter-spacing: 0.05em;
}

.tech-intro {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.tech-details {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-box h4 {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 8px;
}

.detail-box p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.feature-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.feature-list li {
  font-size: 13px;
  color: var(--text-secondary);
  padding-left: 20px;
  position: relative;
}

.feature-list li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--color-accent-green);
  font-weight: bold;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .tech-page {
    padding: 40px 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .tech-grid {
    grid-template-columns: 1fr;
  }
}
</style>
