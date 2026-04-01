<template>
  <div class="modules-page">
    <div class="page-container">
      <h1 class="page-title">核心模块详解</h1>
      <p class="page-subtitle">深入了解系统的各个关键组件</p>
      <p class="page-intro">
        模块页聚焦“职责边界 + 技术实现 + 关键指标”三类信息，便于快速判断当前能力覆盖与潜在瓶颈。
        建议结合架构页与路线页一起查看，可更直观地理解模块优先级和后续迭代顺序。
      </p>

      <div class="modules-grid">
        <div v-for="(module, idx) in modules" :key="idx" class="module-card" :class="{ expanded: expandedIdx === idx }" @click="toggleExpand(idx)">
          <div class="card-header">
            <div class="icon" :class="module.iconClass">{{ module.icon }}</div>
            <div class="card-title-section">
              <h3>{{ module.name }}</h3>
              <p class="card-subtitle">{{ module.role }}</p>
            </div>
            <span class="expand-icon">{{ expandedIdx === idx ? '−' : '+' }}</span>
          </div>

          <transition name="expand">
            <div v-if="expandedIdx === idx" class="card-content">
              <div class="content-section">
                <h4>功能</h4>
                <p>{{ module.features }}</p>
              </div>

              <div class="content-section">
                <h4>技术栈</h4>
                <div class="tags">
                  <span v-for="(tag, t) in module.techStack" :key="t" class="tag">{{ tag }}</span>
                </div>
              </div>

              <div class="content-section">
                <h4>关键指标</h4>
                <ul class="metrics">
                  <li v-for="(metric, m) in module.metrics" :key="m">
                    <strong>{{ metric.name }}:</strong> {{ metric.value }}
                  </li>
                </ul>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const expandedIdx = ref(null)

const modules = ref([
  {
    icon: 'PR',
    iconClass: 'icon-blue',
    name: '报文解析器',
    role: 'UDS Parser',
    features: '将原始HEX报文转换为结构化数据，支持多种UDS服务类型和响应码的识别。',
    techStack: ['Python', 'Regex', 'Bitwise Ops', 'JSON'],
    metrics: [
      { name: '解析速度', value: '1000+ 条/秒' },
      { name: '准确率', value: '99.9%' },
      { name: '支持的SID', value: '0x10-0x3E 全覆盖' }
    ]
  },
  {
    icon: 'AI',
    iconClass: 'icon-purple',
    name: 'Qwen诊断引擎',
    role: 'LLM Analysis',
    features: '基于阿里云百炼Qwen模型，进行深度语义分析和智能诊断，自动输出根因和解决方案。',
    techStack: ['Qwen API', 'Prompt Engineering', 'Token Optimization'],
    metrics: [
      { name: '诊断准确率', value: '92.5%' },
      { name: '平均响应时间', value: '< 1.5 秒' },
      { name: '支持语言', value: '中文 / 英文' }
    ]
  },
  {
    icon: 'DB',
    iconClass: 'icon-gray',
    name: '数据存储',
    role: 'SQLite Database',
    features: '本地轻量级数据库，完整保存原始报文、诊断结果和统计数据，支持快速查询和数据恢复。',
    techStack: ['SQLite3', 'ORM Mapping', 'Transactions', 'Indexing'],
    metrics: [
      { name: '存储容量', value: '单文件无限制' },
      { name: '查询速度', value: '< 100ms (100k条)' },
      { name: '并发支持', value: '单进程' }
    ]
  },
  {
    icon: 'AN',
    iconClass: 'icon-green',
    name: '指标计算',
    role: 'Analytics Engine',
    features: '实时计算准确率、处理速度、错误分布等多维指标，生成可视化数据。',
    techStack: ['NumPy', 'Pandas', 'Statistical Analysis'],
    metrics: [
      { name: '计算延迟', value: '< 500ms' },
      { name: '支持的指标', value: '15+ 维度' },
      { name: '更新频率', value: '实时' }
    ]
  },
  {
    icon: 'API',
    iconClass: 'icon-teal',
    name: 'REST API',
    role: 'Endpoints',
    features: '标准RESTful接口，支持文件上传、分析触发、数据查询等完整功能。',
    techStack: ['Flask', 'HTTP/REST', 'JSON', 'CORS'],
    metrics: [
      { name: '端点数量', value: '5+ 个' },
      { name: '响应时间', value: '< 200ms' },
      { name: '错误处理', value: 'HTTP 标准码' }
    ]
  }
])

const toggleExpand = (idx) => {
  expandedIdx.value = expandedIdx.value === idx ? null : idx
}
</script>

<style scoped>
.modules-page {
  background: radial-gradient(circle at 85% 15%, rgba(242, 85, 99, 0.08), transparent 35%), var(--bg-primary);
  padding: 80px 20px;
}

.page-container {
  max-width: 1200px;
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
  max-width: 920px;
  margin: 0 auto 52px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.75;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.module-card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 24px;
  cursor: pointer;
  transition: all var(--transition);
  animation: slideUp 0.6s ease-out both;
}

.module-card:hover:not(.expanded) {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.module-card.expanded {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-lg);
  background: linear-gradient(135deg, rgba(242, 85, 99, 0.04), rgba(242, 85, 99, 0.02));
}

.card-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.icon {
  font-size: 13px;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.icon-blue {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
}

.icon-purple {
  background: linear-gradient(135deg, #d694ff, var(--color-primary));
}

.icon-gray {
  background: linear-gradient(135deg, #5c6b80, #9aa5b5);
}

.icon-green {
  background: linear-gradient(135deg, #30d158, #1fa95b);
}

.icon-teal {
  background: linear-gradient(135deg, #ff9ca7, var(--color-primary));
}

.card-title-section {
  flex: 1;
  min-width: 0;
}

.card-title-section h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.card-subtitle {
  font-size: 12px;
  color: var(--text-secondary);
}

.expand-icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
  border-radius: 50%;
  font-size: 18px;
  color: var(--color-primary);
  font-weight: bold;
  transition: transform var(--transition);
}

.module-card:hover .expand-icon {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: white;
  transform: scale(1.1);
}

.card-content {
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.content-section h4 {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
}

.content-section p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  display: inline-block;
  padding: 4px 12px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 500;
}

.metrics {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.metrics li {
  font-size: 13px;
  color: var(--text-secondary);
}

.metrics strong {
  color: var(--text-primary);
  font-weight: 600;
}

.expand-enter-active,
.expand-leave-active {
  transition: all var(--transition);
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  transform: translateY(-10px);
  max-height: 0;
}

.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 500px;
}

@media (max-width: 768px) {
  .modules-page {
    padding: 40px 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .modules-grid {
    grid-template-columns: 1fr;
  }
}
</style>
