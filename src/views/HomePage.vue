<template>
  <div class="home-page">
    <!-- Hero部分 -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          智能化汽车<br />诊断分析系统
        </h1>
        <p class="hero-subtitle">
          使用Qwen LLM快速定位UDS报文诊断失败的根本原因
        </p>
        <p class="hero-description">
          面向车载诊断研发与测试团队，本系统将原始报文解析、智能诊断、异常归因和指标展示串联为统一流程，
          让问题定位从“经验驱动”升级为“数据驱动”。页面重点强调可解释性、处理效率与结果可追溯性，
          便于在日常排障和阶段复盘中形成稳定的方法论。
        </p>
        <div class="hero-cta">
          <router-link to="/architecture" class="btn btn-primary">
            了解系统架构
            <span class="arrow">→</span>
          </router-link>
          <router-link to="/modules" class="btn btn-secondary">
            查看核心模块
          </router-link>
        </div>

        <div class="hero-quick-stats">
          <div class="quick-stat">
            <span>诊断准确率</span>
            <strong>92.5%</strong>
          </div>
          <div class="quick-stat">
            <span>平均耗时</span>
            <strong>1.3s</strong>
          </div>
          <div class="quick-stat">
            <span>日处理量</span>
            <strong>2.4k</strong>
          </div>
          <div class="quick-stat">
            <span>异常覆盖</span>
            <strong>18 类</strong>
          </div>
        </div>

        <div class="hero-scenarios">
          <span>适用场景：</span>
          <p>产线诊断复盘、测试日志归因、版本回归排障、跨团队问题同步</p>
        </div>

        <p class="hero-extra-text">
          在实际项目推进中，这套系统不仅用于“发现问题”，更用于“缩短解决问题的路径”。
          通过把日志解析、根因推理、指标分析和行动建议放在同一视图中，团队可以更快达成共识，
          并把排障决策从个人经验迁移到可追踪、可复盘的标准流程。
        </p>
        <p class="hero-extra-text">
          当前版本重点覆盖三类能力：第一，诊断结果可解释，避免黑盒判断；第二，关键数据可量化，
          支持阶段性效果对比；第三，执行清单可持续维护，便于日常周会和里程碑检查。
          后续可继续扩展车型协议、样本规模和自动化回归策略。
        </p>
      </div>

      <div class="hero-visual" @mousemove="handleHeroMove" @mouseleave="resetHeroMove">
        <div class="hero-panel" :style="heroPanelStyle">
          <div class="panel-header">
            <span>实时诊断视图</span>
            <strong>UDS Insight</strong>
          </div>
          <div class="panel-grid">
            <button
              v-for="item in heroMetrics"
              :key="item.id"
              class="metric-card metric-button"
              :class="{ active: activeHeroMetric === item.id }"
              @click="selectHeroMetric(item)"
            >
              <p>{{ item.label }}</p>
              <h4>{{ item.value }}</h4>
              <small>{{ item.extra }}</small>
            </button>

            <div class="metric-trend widget-box">
              <div class="widget-title">准确率趋势</div>
              <svg viewBox="0 0 260 92" class="mini-line">
                <polyline class="mini-grid" points="12,74 248,74" />
                <polyline class="mini-grid" points="12,50 248,50" />
                <polyline class="mini-grid" points="12,26 248,26" />
                <polyline class="mini-main" points="20,64 58,58 96,50 134,46 172,40 210,35 242,30" />
                <circle
                  v-for="(point, idx) in heroTrendPoints"
                  :key="point.id"
                  class="mini-dot"
                  :class="{ active: activeTrendPoint === idx }"
                  :cx="point.x"
                  :cy="point.y"
                  r="4"
                  @click="selectTrendPoint(idx)"
                />
              </svg>
            </div>

            <div class="metric-bars widget-box">
              <div class="widget-title">故障构成</div>
              <div class="bars-row">
                <button
                  v-for="(item, idx) in heroFaultMix"
                  :key="item.name"
                  class="mini-bar"
                  :class="{ active: activeFaultIdx === idx }"
                  @click="selectFaultMix(idx)"
                >
                  <span class="bar" :style="{ height: `${item.value}%` }"></span>
                  <small>{{ item.name }}</small>
                </button>
              </div>
            </div>

            <div class="metric-pipeline widget-box">
              <div class="widget-title">诊断链路状态</div>
              <div class="pipeline-row">
                <span
                  v-for="step in heroPipeline"
                  :key="step.id"
                  class="pipe-node"
                  :class="[step.status, { active: activePipeline === step.id }]"
                  @click="selectPipeline(step)"
                >
                  {{ step.label }}
                </span>
              </div>
            </div>

            <div class="metric-insight">
              <h5>{{ heroInsight.title }}</h5>
              <p>{{ heroInsight.desc }}</p>
              <div class="insight-tags">
                <span v-for="tag in heroInsight.tags" :key="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="visual-glow glow-1"></div>
        <div class="visual-glow glow-2"></div>
      </div>
    </section>

    <!-- 亮点卡片 -->
    <section class="highlights">
      <div class="highlights-container">
        <h2 class="section-title">核心优势</h2>
        <p class="section-description">
          围绕“诊断效率、结果可信度、工程落地成本”三个核心目标，平台将复杂诊断流程标准化为可复用能力，
          帮助团队在问题复现、定位、归因和整改闭环中保持一致的执行质量。
        </p>

        <div class="highlights-grid">
          <div class="highlight-card" v-for="(item, idx) in highlights" :key="idx" :style="{ animationDelay: `${idx * 0.1}s` }">
            <div class="card-icon" :class="item.iconClass">{{ item.icon }}</div>
            <h3 class="card-title">{{ item.title }}</h3>
            <p class="card-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 准确率预览 -->
    <section class="accuracy-section">
      <div class="accuracy-container">
        <h2 class="section-title">诊断效果预览</h2>
        <p class="section-subtitle">AI智能诊断相比人工分析的显著提升</p>
        <p class="section-description">
          通过趋势、分布和占比三个视角，展示诊断质量和风险结构。你可以点击不同图表要素查看阶段说明，
          快速完成“现状判断-问题定位-治理建议”的闭环分析。
        </p>
        <AccuracyChart />
      </div>
    </section>

    <!-- CTA区域 -->
    <section class="cta-section">
      <div class="cta-container">
        <h2>准备好开始了吗？</h2>
        <p>深入了解这个智能诊断系统的完整架构和技术方案</p>
        <router-link to="/architecture" class="btn btn-primary btn-large">
          深入了解
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import AccuracyChart from '../components/AccuracyChart.vue'

const highlights = ref([
  {
    icon: 'AI',
    iconClass: 'icon-ai',
    title: '智能诊断',
    desc: '接入Qwen LLM，自动分析UDS报文错误根因'
  },
  {
    icon: 'RT',
    iconClass: 'icon-rt',
    title: '高效处理',
    desc: '秒级处理成千上万条诊断报文'
  },
  {
    icon: 'BI',
    iconClass: 'icon-bi',
    title: '精美可视化',
    desc: '多维度仪表板展示分析结果和统计数据'
  }
])

const heroMetrics = [
  { id: 'acc', label: '准确率', value: '92.5%', extra: '较上周 +1.1%' },
  { id: 'latency', label: '平均耗时', value: '1.3s', extra: '峰值 1.9s' },
  { id: 'throughput', label: '处理吞吐', value: '2.4k/h', extra: '高峰稳定' },
  { id: 'risk', label: '高风险告警', value: '18', extra: '待处理 4' }
]

const heroTrendPoints = [
  { id: 'm1', x: 20, y: 64, label: 'M1 86.0%' },
  { id: 'm2', x: 58, y: 58, label: 'M2 87.6%' },
  { id: 'm3', x: 96, y: 50, label: 'M3 89.2%' },
  { id: 'm4', x: 134, y: 46, label: 'M4 90.3%' },
  { id: 'm5', x: 172, y: 40, label: 'M5 91.4%' },
  { id: 'm6', x: 210, y: 35, label: 'M6 92.0%' },
  { id: 'm7', x: 242, y: 30, label: 'M7 92.5%' }
]

const heroFaultMix = [
  { name: '时序', value: 68 },
  { name: '会话', value: 52 },
  { name: '拒绝', value: 40 },
  { name: '链路', value: 28 }
]

const heroPipeline = [
  { id: 'ingest', label: '接入', status: 'ok' },
  { id: 'parse', label: '解析', status: 'ok' },
  { id: 'llm', label: '诊断', status: 'warn' },
  { id: 'score', label: '评分', status: 'ok' },
  { id: 'report', label: '报告', status: 'ok' }
]

const activeHeroMetric = ref('acc')
const activeTrendPoint = ref(6)
const activeFaultIdx = ref(0)
const activePipeline = ref('llm')
const heroInsight = ref({
  title: '当前重点：诊断阶段波动',
  desc: 'LLM 阶段在高并发下存在轻微抖动，建议优先加缓存和限流策略。',
  tags: ['可交互', '多维看板', '用于汇报']
})

const heroPointer = ref({
  rotateX: 0,
  rotateY: 0,
  glowX: 50,
  glowY: 50
})

const heroPanelStyle = computed(() => ({
  transform: `perspective(1100px) rotateX(${heroPointer.value.rotateX}deg) rotateY(${heroPointer.value.rotateY}deg)`,
  '--glow-x': `${heroPointer.value.glowX}%`,
  '--glow-y': `${heroPointer.value.glowY}%`
}))

const handleHeroMove = (event) => {
  const rect = event.currentTarget.getBoundingClientRect()
  const offsetX = (event.clientX - rect.left) / rect.width
  const offsetY = (event.clientY - rect.top) / rect.height

  heroPointer.value = {
    rotateX: (0.5 - offsetY) * 9,
    rotateY: (offsetX - 0.5) * 10,
    glowX: Math.round(offsetX * 100),
    glowY: Math.round(offsetY * 100)
  }
}

const resetHeroMove = () => {
  heroPointer.value = { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 }
}

const selectHeroMetric = (item) => {
  activeHeroMetric.value = item.id
  heroInsight.value = {
    title: `${item.label} 指标解读`,
    desc: `${item.label} 当前值为 ${item.value}，${item.extra}，建议持续跟踪该指标的阶段性变化。`,
    tags: ['指标卡', '点击反馈', '趋势观察']
  }
}

const selectTrendPoint = (idx) => {
  activeTrendPoint.value = idx
  heroInsight.value = {
    title: `趋势点位 ${heroTrendPoints[idx].id.toUpperCase()}`,
    desc: `该周期准确率 ${heroTrendPoints[idx].label}，可用于对比模型迭代前后差异。`,
    tags: ['折线点位', '周期分析', '可追踪']
  }
}

const selectFaultMix = (idx) => {
  activeFaultIdx.value = idx
  const item = heroFaultMix[idx]
  heroInsight.value = {
    title: `${item.name}故障占比`,
    desc: `${item.name}相关问题占比 ${item.value}% ，建议在专项排查中优先处理此类型。`,
    tags: ['柱状分布', '问题聚焦', '点击反馈']
  }
}

const selectPipeline = (step) => {
  activePipeline.value = step.id
  heroInsight.value = {
    title: `${step.label}链路状态`,
    desc: `${step.label}节点当前状态：${step.status === 'warn' ? '告警' : '正常'}，支持逐节点查看链路健康度。`,
    tags: ['流程节点', '状态追踪', '交互查看']
  }
}
</script>

<style scoped>
.home-page {
  width: 100%;
  background: var(--bg-primary);
}

/* Hero Section */
.hero {
  max-width: 1400px;
  margin: 0 auto;
  padding: 120px 20px 80px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: start;
  min-height: auto;
  position: relative;
}

.hero-content {
  animation: fadeInUp 0.8s ease-out;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--text-primary);
  margin-bottom: 24px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent-purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 18px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 14px;
}

.hero-description {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.75;
  margin-bottom: 28px;
  max-width: 640px;
}

.hero-cta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.btn {
  padding: 12px 24px;
  border-radius: var(--radius-lg);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all var(--transition);
  border: 1px solid transparent;
  cursor: pointer;
}

.btn-primary {
  background: var(--color-primary);
  color: white;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(242, 85, 99, 0.25);
}

.btn-secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover {
  background: var(--bg-card);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.btn-large {
  padding: 16px 40px;
  font-size: 16px;
}

.arrow {
  transition: transform var(--transition);
}

.btn-primary:hover .arrow {
  transform: translateX(4px);
}

.hero-quick-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 12px;
}

.quick-stat {
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(242, 85, 99, 0.18);
  border-radius: 12px;
  padding: 10px 12px;
}

.quick-stat span {
  display: block;
  font-size: 11px;
  color: var(--text-secondary);
  margin-bottom: 2px;
}

.quick-stat strong {
  font-size: 18px;
  color: var(--text-primary);
}

.hero-scenarios {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  font-size: 13px;
  color: var(--text-secondary);
}

.hero-scenarios span {
  white-space: nowrap;
  color: var(--color-primary);
  font-weight: 600;
}

.hero-extra-text {
  margin-top: 10px;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.75;
}

/* Hero Visual */
.hero-visual {
  position: relative;
  min-height: 760px;
  height: auto;
  perspective: 1100px;
}

.hero-panel {
  position: relative;
  inset: auto;
  border-radius: 24px;
  background:
    radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(255, 175, 186, 0.28), transparent 45%),
    linear-gradient(155deg, rgba(255, 255, 255, 0.96), rgba(255, 247, 249, 0.9));
  border: 1px solid rgba(242, 85, 99, 0.24);
  box-shadow: 0 24px 50px rgba(114, 32, 43, 0.17);
  padding: 20px;
  backdrop-filter: blur(8px);
  transition: transform 0.2s ease-out;
  z-index: 2;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 16px;
}

.panel-header strong {
  color: var(--color-primary);
  letter-spacing: 0.08em;
}

.panel-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.metric-card {
  padding: 12px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid var(--border-color);
  min-height: 122px;
}

.metric-card p {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 2px;
}

.metric-card h4 {
  font-size: 24px;
  color: var(--text-primary);
}

.metric-button {
  text-align: left;
  cursor: pointer;
  transition: all var(--transition);
}

.metric-button small {
  font-size: 11px;
  color: var(--text-secondary);
}

.metric-button:hover,
.metric-button.active {
  border-color: rgba(242, 85, 99, 0.45);
  box-shadow: 0 8px 18px rgba(242, 85, 99, 0.12);
  transform: translateY(-1px);
}

.widget-box {
  border-radius: 12px;
  border: 1px solid rgba(242, 85, 99, 0.14);
  background: rgba(255, 255, 255, 0.88);
  padding: 10px;
  min-height: 140px;
}

.metric-trend,
.metric-bars {
  grid-column: span 1;
}

.metric-pipeline,
.metric-insight {
  grid-column: 1 / -1;
}

.widget-title {
  font-size: 11px;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.mini-line {
  width: 100%;
  height: 90px;
}

.mini-grid {
  fill: none;
  stroke: rgba(0, 0, 0, 0.08);
  stroke-width: 1;
}

.mini-main {
  fill: none;
  stroke: var(--color-primary);
  stroke-width: 2.5;
  stroke-linecap: round;
}

.mini-dot {
  fill: #fff;
  stroke: var(--color-primary);
  stroke-width: 2;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.mini-dot.active {
  transform: scale(1.35);
}

.bars-row {
  height: 90px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  align-items: end;
}

.mini-bar {
  border: none;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
}

.mini-bar .bar {
  width: 100%;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg, #ffb8c0, #f25563);
  transition: transform 0.2s ease;
}

.mini-bar small {
  font-size: 10px;
  color: var(--text-secondary);
}

.mini-bar.active .bar {
  transform: scaleY(1.08);
}

.pipeline-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}

.pipe-node {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 6px 8px;
  font-size: 11px;
  cursor: pointer;
  border: 1px solid transparent;
}

.pipe-node.ok {
  background: rgba(48, 209, 88, 0.15);
  color: #1f8c43;
}

.pipe-node.warn {
  background: rgba(255, 177, 107, 0.2);
  color: #a35f16;
}

.pipe-node.active {
  border-color: rgba(242, 85, 99, 0.45);
  box-shadow: 0 6px 14px rgba(242, 85, 99, 0.12);
}

.metric-insight {
  border-radius: 12px;
  border: 1px solid rgba(242, 85, 99, 0.18);
  background: rgba(255, 255, 255, 0.92);
  padding: 10px 12px;
  min-height: 92px;
}

.metric-insight h5 {
  font-size: 13px;
  margin-bottom: 3px;
  color: var(--text-primary);
}

.metric-insight p {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.insight-tags {
  margin-top: 6px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.insight-tags span {
  font-size: 10px;
  color: #8e3543;
  background: rgba(242, 85, 99, 0.1);
  border-radius: 999px;
  padding: 3px 7px;
}

.visual-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
  animation: float 7s ease-in-out infinite;
  pointer-events: none;
  z-index: 1;
  opacity: 0.6;
}

.glow-1 {
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(242, 85, 99, 0.28), transparent 70%);
  top: -30px;
  right: -20px;
}

.glow-2 {
  width: 160px;
  height: 160px;
  background: radial-gradient(circle, rgba(255, 170, 181, 0.28), transparent 70%);
  bottom: -20px;
  left: -10px;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* Highlights Section */
.highlights {
  padding: 100px 20px;
  background: var(--bg-secondary);
}

.highlights-container {
  max-width: 1400px;
  margin: 0 auto;
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  text-align: center;
  margin-bottom: 12px;
}

.section-subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 10px;
}

.section-description {
  max-width: 920px;
  margin: 0 auto 44px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.75;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.highlight-card {
  background: var(--bg-card);
  padding: 32px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  text-align: center;
  transition: all var(--transition);
  animation: slideUp 0.6s cubic-bezier(0.25, 0.1, 0.25, 1) both;
}

.highlight-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.card-icon {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #fff;
  margin-bottom: 16px;
}

.icon-ai {
  background: linear-gradient(135deg, #f25563, #ff8b95);
}

.icon-rt {
  background: linear-gradient(135deg, #d694ff, #f25563);
}

.icon-bi {
  background: linear-gradient(135deg, #ff9ca7, #f25563);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.card-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Accuracy Section */
.accuracy-section {
  padding: 100px 20px;
  background: var(--bg-primary);
}

.accuracy-container {
  max-width: 1000px;
  margin: 0 auto;
}

/* CTA Section */
.cta-section {
  padding: 80px 20px;
  background: linear-gradient(135deg, var(--bg-secondary), var(--bg-card));
  border-top: 1px solid var(--border-color);
}

.cta-container {
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
}

.cta-container h2 {
  font-size: 36px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.cta-container p {
  font-size: 16px;
  color: var(--text-secondary);
  margin-bottom: 32px;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

@media (max-width: 1024px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
    padding: 80px 20px;
  }

  .hero-visual {
    display: none;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-quick-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 28px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .section-title {
    font-size: 24px;
  }

  .hero-quick-stats {
    grid-template-columns: 1fr;
  }

  .hero-scenarios {
    flex-direction: column;
    gap: 4px;
  }

  .panel-grid {
    grid-template-columns: 1fr;
  }

  .metric-trend,
  .metric-bars,
  .metric-pipeline,
  .metric-insight {
    grid-column: 1 / -1;
  }
}
</style>
