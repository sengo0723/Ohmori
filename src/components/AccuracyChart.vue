<template>
  <div
    class="chart-container"
    :style="chartStyle"
    @mousemove="handleChartMove"
    @mouseleave="resetChartMove"
  >
    <div class="chart-header">
      <div>
        <h3>多维诊断分析看板</h3>
        <p class="chart-subtitle">折线趋势 + 柱状分布 + 扇形占比，统一展示诊断质量与风险结构</p>
      </div>
      <div class="kpi-row">
        <button class="kpi-card" :class="{ active: selectedPanel === 'accuracy' }" @click="setSelectedPanel('accuracy')">
          <span class="kpi-label">AI 总体准确率</span>
          <strong>92.5%</strong>
        </button>
        <button class="kpi-card" :class="{ active: selectedPanel === 'latency' }" @click="setSelectedPanel('latency')">
          <span class="kpi-label">单次平均分析</span>
          <strong>1.3s</strong>
        </button>
      </div>
    </div>

    <div class="charts-grid">
      <section class="panel">
        <h4>准确率趋势（折线图）</h4>
        <svg viewBox="0 0 360 190" class="line-svg" role="img" aria-label="准确率趋势折线图">
          <polyline class="grid-line" points="30,30 330,30" />
          <polyline class="grid-line" points="30,70 330,70" />
          <polyline class="grid-line" points="30,110 330,110" />
          <polyline class="grid-line" points="30,150 330,150" />

          <polyline class="line manual-line" :points="manualLinePoints" />
          <polyline class="line ai-line" :points="aiLinePoints" />

          <g
            v-for="(point, idx) in linePoints"
            :key="idx"
            @mouseenter="activePoint = idx"
            @mouseleave="activePoint = null"
            @click="selectLinePoint(idx)"
          >
            <circle :cx="point.x" :cy="point.aiY" :r="activePoint === idx ? 5.5 : 3.5" class="dot ai-dot" />
            <circle :cx="point.x" :cy="point.manualY" :r="activePoint === idx ? 5 : 3" class="dot manual-dot" />
          </g>
        </svg>
        <div class="line-legend">
          <span><i class="legend-dot ai"></i> AI 诊断</span>
          <span><i class="legend-dot manual"></i> 人工分析</span>
        </div>
        <div class="panel-tip">点击任意点查看该周期详情</div>
      </section>

      <section class="panel">
        <h4>故障类型分布（柱状图）</h4>
        <div class="bars">
          <div
            v-for="(item, idx) in categoryData"
            :key="item.name"
            class="bar-col"
            :class="{ active: activeBar === idx }"
            @mouseenter="activeBar = idx"
            @mouseleave="activeBar = null"
            @click="selectBar(idx)"
          >
            <div class="bar-track">
              <div class="bar-fill" :style="{ height: `${item.value}%` }"></div>
            </div>
            <span class="bar-name">{{ item.name }}</span>
            <strong class="bar-value">{{ item.value }}%</strong>
          </div>
        </div>
      </section>

      <section class="panel pie-panel">
        <h4>根因分类占比（扇形图）</h4>
        <div class="pie-wrap">
          <div class="pie-chart" :class="{ rotating: activeSlice !== null }">
            <div class="pie-center">
              <small>{{ currentSlice.name }}</small>
              <strong>{{ currentSlice.value }}%</strong>
            </div>
          </div>
          <ul class="pie-legend">
            <li
              v-for="(item, idx) in rootCauseData"
              :key="item.name"
              :class="{ active: activeSlice === idx }"
              @mouseenter="activeSlice = idx"
              @mouseleave="activeSlice = null"
              @click="selectSlice(idx)"
            >
              <i :style="{ background: item.color }"></i>
              <span>{{ item.name }}</span>
              <strong>{{ item.value }}%</strong>
            </li>
          </ul>
        </div>
      </section>
    </div>

    <section class="insight-panel">
      <h4>{{ selectedInsight.title }}</h4>
      <p>{{ selectedInsight.desc }}</p>
      <div class="insight-meta">
        <span v-for="tag in selectedInsight.tags" :key="tag">{{ tag }}</span>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const trendData = [
  { month: 'M1', ai: 86, manual: 81 },
  { month: 'M2', ai: 88, manual: 82 },
  { month: 'M3', ai: 90, manual: 84 },
  { month: 'M4', ai: 91, manual: 85 },
  { month: 'M5', ai: 92, manual: 87 },
  { month: 'M6', ai: 92.5, manual: 88 }
]

const categoryData = [
  { name: '时序超时', value: 58 },
  { name: '会话异常', value: 44 },
  { name: '服务拒绝', value: 36 },
  { name: '网络干扰', value: 29 }
]

const rootCauseData = [
  { name: '协议兼容问题', value: 39, color: '#f25563' },
  { name: '设备配置异常', value: 28, color: '#ff8b95' },
  { name: '软件版本偏差', value: 21, color: '#d694ff' },
  { name: '硬件连接问题', value: 12, color: '#ffb16b' }
]

const activePoint = ref(null)
const activeBar = ref(null)
const activeSlice = ref(null)
const selectedPanel = ref('accuracy')
const chartPointer = ref({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 })

const selectedInsight = ref({
  title: '总体准确率',
  desc: '最近一个阶段 AI 准确率稳定在 92% 以上，误判主要集中在协议兼容场景。',
  tags: ['稳定', '可用于汇报', '建议继续扩充样本']
})

const chartStyle = computed(() => ({
  transform: `perspective(1200px) rotateX(${chartPointer.value.rotateX}deg) rotateY(${chartPointer.value.rotateY}deg)`,
  '--chart-glow-x': `${chartPointer.value.glowX}%`,
  '--chart-glow-y': `${chartPointer.value.glowY}%`
}))

const currentSlice = computed(() => {
  return activeSlice.value === null ? rootCauseData[0] : rootCauseData[activeSlice.value]
})

const trendMonthLabel = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6']

const linePoints = computed(() => {
  const startX = 40
  const stepX = 56
  const maxY = 150
  const minY = 35
  const valueMin = 78
  const valueMax = 94

  return trendData.map((item, idx) => {
    const x = startX + idx * stepX
    const aiY = maxY - ((item.ai - valueMin) / (valueMax - valueMin)) * (maxY - minY)
    const manualY = maxY - ((item.manual - valueMin) / (valueMax - valueMin)) * (maxY - minY)
    return { x, aiY, manualY }
  })
})

const aiLinePoints = computed(() => linePoints.value.map((p) => `${p.x},${p.aiY}`).join(' '))
const manualLinePoints = computed(() => linePoints.value.map((p) => `${p.x},${p.manualY}`).join(' '))

const handleChartMove = (event) => {
  const rect = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  chartPointer.value = {
    rotateX: (0.5 - y) * 4,
    rotateY: (x - 0.5) * 5,
    glowX: Math.round(x * 100),
    glowY: Math.round(y * 100)
  }
}

const resetChartMove = () => {
  chartPointer.value = { rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 }
}

const setSelectedPanel = (panel) => {
  selectedPanel.value = panel
}

const selectLinePoint = (idx) => {
  const item = trendData[idx]
  selectedInsight.value = {
    title: `${trendMonthLabel[idx]} 趋势详情`,
    desc: `AI 准确率 ${item.ai}% ，人工准确率 ${item.manual}% ，差值 ${(item.ai - item.manual).toFixed(1)}%。`,
    tags: ['折线趋势', '阶段对比', '点击点位触发']
  }
}

const selectBar = (idx) => {
  const item = categoryData[idx]
  selectedInsight.value = {
    title: `${item.name} 分析`,
    desc: `${item.name} 占比 ${item.value}% ，属于当前高频问题，建议加入专项排查流程。`,
    tags: ['柱状分布', '风险聚焦', '点击柱子触发']
  }
}

const selectSlice = (idx) => {
  const item = rootCauseData[idx]
  selectedInsight.value = {
    title: `${item.name} 根因说明`,
    desc: `${item.name} 占比 ${item.value}% ，该类型问题对整体准确率影响明显，建议优先治理。`,
    tags: ['扇形占比', '根因视角', '点击分类触发']
  }
}

watch(selectedPanel, (panel) => {
  if (panel === 'accuracy') {
    selectedInsight.value = {
      title: '总体准确率',
      desc: '最近一个阶段 AI 准确率稳定在 92% 以上，误判主要集中在协议兼容场景。',
      tags: ['KPI', '质量指标', '可汇报']
    }
  } else {
    selectedInsight.value = {
      title: '平均分析耗时',
      desc: '当前单次分析平均 1.3 秒，在高峰流量下建议引入队列和缓存策略保持稳定。',
      tags: ['KPI', '性能指标', '容量预警']
    }
  }
})
</script>

<style scoped>
.chart-container {
  background:
    radial-gradient(circle at var(--chart-glow-x, 50%) var(--chart-glow-y, 50%), rgba(255, 173, 183, 0.25), transparent 45%),
    linear-gradient(145deg, #ffffff 0%, #fff8f9 45%, #fff5f6 100%);
  border-radius: var(--radius-xl);
  padding: 28px;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
  transition: transform 0.2s ease-out;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
  margin-bottom: 20px;
}

.chart-header h3 {
  font-size: 20px;
  margin-bottom: 4px;
}

.chart-subtitle {
  color: var(--text-secondary);
  font-size: 13px;
}

.kpi-row {
  display: flex;
  gap: 12px;
}

.kpi-card {
  min-width: 130px;
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(242, 85, 99, 0.2);
  box-shadow: var(--shadow-sm);
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.kpi-card:hover {
  border-color: rgba(242, 85, 99, 0.5);
  transform: translateY(-1px);
}

.kpi-card.active {
  border-color: rgba(242, 85, 99, 0.55);
  box-shadow: 0 8px 20px rgba(242, 85, 99, 0.14);
}

.kpi-label {
  display: block;
  font-size: 11px;
  color: var(--text-secondary);
}

.kpi-card strong {
  font-size: 20px;
  color: var(--color-primary);
}

.charts-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 16px;
}

.panel {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(0, 0, 0, 0.05);
  border-radius: var(--radius-lg);
  padding: 16px;
}

.panel h4 {
  font-size: 13px;
  color: var(--text-secondary);
  text-transform: uppercase;
  margin-bottom: 12px;
}

.line-svg {
  width: 100%;
  height: 190px;
}

.grid-line {
  fill: none;
  stroke: rgba(0, 0, 0, 0.08);
  stroke-width: 1;
}

.line {
  fill: none;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ai-line {
  stroke: var(--color-primary);
}

.manual-line {
  stroke: var(--text-tertiary);
  stroke-dasharray: 7 5;
}

.dot {
  stroke: #fff;
  stroke-width: 2;
  transition: all 0.2s ease;
  cursor: pointer;
}

.ai-dot {
  fill: var(--color-primary);
}

.manual-dot {
  fill: var(--text-tertiary);
}

.line-legend {
  display: flex;
  gap: 14px;
  font-size: 12px;
  color: var(--text-secondary);
}

.panel-tip {
  margin-top: 6px;
  font-size: 11px;
  color: var(--text-secondary);
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  margin-right: 4px;
}

.legend-dot.ai {
  background: var(--color-primary);
}

.legend-dot.manual {
  background: var(--text-tertiary);
}

.bars {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  align-items: end;
  height: 190px;
}

.bar-col {
  text-align: center;
  transition: transform 0.2s ease;
  cursor: pointer;
}

.bar-track {
  height: 130px;
  border-radius: 8px;
  background: #f2f5fb;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  margin-bottom: 6px;
}

.bar-fill {
  width: 100%;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(180deg, #ff9fa9 0%, #f25563 100%);
  transition: filter 0.2s ease, transform 0.2s ease;
}

.bar-col.active {
  transform: translateY(-4px);
}

.bar-col.active .bar-fill {
  filter: brightness(1.05);
  transform: scaleY(1.02);
}

.bar-name {
  font-size: 11px;
  color: var(--text-secondary);
}

.bar-value {
  display: block;
  font-size: 12px;
  color: var(--text-primary);
}

.pie-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
}

.pie-chart {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: conic-gradient(
    #f25563 0deg 140deg,
    #ff8b95 140deg 241deg,
    #d694ff 241deg 317deg,
    #ffb16b 317deg 360deg
  );
  position: relative;
  transition: transform 0.35s ease;
}

.pie-chart.rotating {
  transform: rotate(8deg) scale(1.03);
}

.pie-chart::after {
  content: '';
  position: absolute;
  inset: 22px;
  border-radius: 50%;
  background: #fff;
}

.pie-center {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.pie-center small {
  font-size: 11px;
  color: var(--text-secondary);
}

.pie-center strong {
  font-size: 22px;
  color: var(--color-primary);
}

.pie-legend {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0;
  margin: 0;
  font-size: 12px;
}

.pie-legend li {
  display: grid;
  grid-template-columns: 10px 1fr auto;
  gap: 6px;
  align-items: center;
  color: var(--text-secondary);
  padding: 3px 6px;
  border-radius: 8px;
  transition: background 0.2s ease, color 0.2s ease;
  cursor: pointer;
}

.pie-legend i {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}

.pie-legend strong {
  color: var(--text-primary);
}

.pie-legend li.active {
  background: rgba(242, 85, 99, 0.1);
  color: var(--text-primary);
}

.insight-panel {
  margin-top: 14px;
  border: 1px solid rgba(242, 85, 99, 0.16);
  background: rgba(255, 255, 255, 0.86);
  border-radius: 14px;
  padding: 12px 14px;
}

.insight-panel h4 {
  font-size: 14px;
  margin-bottom: 4px;
  color: var(--text-primary);
}

.insight-panel p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.insight-meta {
  margin-top: 8px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.insight-meta span {
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(242, 85, 99, 0.1);
  color: #933948;
}

@media (max-width: 1024px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .chart-header {
    flex-direction: column;
  }

  .kpi-row {
    width: 100%;
  }

  .kpi-card {
    flex: 1;
  }
}
</style>
