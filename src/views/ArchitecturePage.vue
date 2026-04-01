<template>
  <div class="architecture-page">
    <div class="page-container">
      <h1 class="page-title">系统架构设计</h1>
      <p class="page-subtitle">前端交互层、后端诊断层、智能服务层的协同架构</p>
      <p class="page-intro">
        页面聚焦“链路关系、模块职责、关键能力”三条主线。整体架构采用分层解耦策略：前端负责可视化与交互编排，
        后端负责协议解析、诊断推理与指标聚合，外部服务提供模型推理和报表能力支撑。通过统一的数据契约，三层之间可以独立演进，
        同时保证诊断结果可追踪、可解释、可复盘。
      </p>

      <section class="architecture-kpis">
        <div class="kpi-card">
          <span>处理链路</span>
          <strong>3 层</strong>
        </div>
        <div class="kpi-card">
          <span>核心模块</span>
          <strong>{{ backendModules.length }} 个</strong>
        </div>
        <div class="kpi-card">
          <span>平均诊断耗时</span>
          <strong>&lt; 1.5s</strong>
        </div>
        <div class="kpi-card">
          <span>目标准确率</span>
          <strong>92%+</strong>
        </div>
      </section>

      <section class="flow-board">
        <div class="flow-column frontend-col">
          <div class="flow-title">
            <i class="dot"></i>
            前端交互层
          </div>
          <p class="flow-desc">
            负责数据展示、任务操作与状态反馈。核心目标是把复杂诊断信息转化为可快速理解的可视化视图，
            支持从总览到细节的逐层下钻，减少排障过程中的上下文切换成本。
          </p>
          <div class="frontend-plain">
            <div class="layer-icon ui">FE</div>
            <h3>分析工作台</h3>
            <p>Dashboard / 模块详情 / 进度清单</p>
          </div>
        </div>

        <div class="flow-column backend-col">
          <div class="flow-title">
            <i class="dot"></i>
            后端诊断层
          </div>
          <p class="flow-desc">
            负责诊断主链路执行：报文接入、结构化解析、语义推理、指标计算与接口输出。
            中间模块按“单一职责”组织，便于定位性能瓶颈并在后续迭代中替换单点能力。
          </p>
          <div class="backend-workspace">
            <div class="backend-grid">
              <button
                class="backend-box"
                v-for="(module, idx) in backendModules"
                :key="idx"
                @click="selectModule(idx)"
                :class="{ active: selectedModule === idx }"
              >
                <div class="module-icon">{{ module.icon }}</div>
                <h4>{{ module.title }}</h4>
                <p>{{ module.subtitle }}</p>
              </button>
            </div>

            <section class="inline-detail" v-if="selectedModule !== null">
              <div class="inline-header">
                <h4>{{ backendModules[selectedModule].title }}</h4>
                <button class="inline-close" @click="selectedModule = null" aria-label="关闭详情">关闭</button>
              </div>
              <p class="inline-summary">{{ backendModules[selectedModule].description }}</p>
              <div class="inline-chips">
                <span v-for="(tech, idx) in backendModules[selectedModule].techs" :key="idx">{{ tech }}</span>
              </div>
            </section>
          </div>
        </div>

        <div class="flow-column service-col">
          <div class="flow-title">
            <i class="dot"></i>
            外部服务层
          </div>
          <p class="flow-desc">
            提供模型推理与可视化聚合能力，对主系统以标准接口形式暴露，降低平台耦合。
            当模型或可视化服务升级时，不影响前后端核心流程。
          </p>
          <div class="service-grid">
            <div class="service-box">
              <div class="service-icon cloud">LLM</div>
              <h4>Qwen 模型服务</h4>
              <p>语义诊断 + 归因建议</p>
            </div>
            <div class="service-box">
              <div class="service-icon chart">BI</div>
              <h4>指标可视化服务</h4>
              <p>报表聚合 + 趋势分析</p>
            </div>
          </div>
        </div>
      </section>

      <section class="narrative-grid">
        <article class="narrative-card">
          <h3>数据流路径</h3>
          <p>
            原始报文首先由接入层写入诊断任务队列，经解析模块生成结构化上下文，随后进入诊断引擎做根因推理。
            推理结果与统计指标合并后由 API 层输出到前端，最终以趋势图、分布图和详情卡的形式呈现。
          </p>
        </article>
        <article class="narrative-card">
          <h3>稳定性设计</h3>
          <p>
            架构中各模块之间通过明确的输入输出模型连接，异常由统一错误码与日志链路追踪。
            这种设计让系统在高并发和复杂样本下仍可保持可定位、可恢复的运行特性。
          </p>
        </article>
        <article class="narrative-card">
          <h3>扩展策略</h3>
          <p>
            后续可按模块级扩展：新增协议解析能力、替换模型版本、增加统计口径或接入更多上游设备。
            不需要整体重构即可支撑业务范围增长，确保 PoC 到产品化阶段的平滑演进。
          </p>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const selectedModule = ref(null)

const backendModules = ref([
  {
    icon: 'PR',
    title: '报文解析器',
    subtitle: 'UDS Parser',
    description: '将原始HEX报文转换为结构化数据，提取SID、NRC、参数等关键信息，支持多种数据格式。',
    techs: [
      'HEX编码解析',
      'UDS协议规范',
      '时间戳处理',
      '批量数据处理'
    ],
    benefits: [
      '支持完整的UDS报文解析',
      '处理速度快，精度高',
      '自动识别报文类型和错误码',
      '支持自定义协议扩展'
    ]
  },
  {
    icon: 'AI',
    title: 'Qwen诊断引擎',
    subtitle: 'LLM Analysis',
    description: '接入阿里云百炼Qwen大语言模型，进行深度语义分析，自动诊断错误根因，输出处理建议。',
    techs: [
      '阿里云百炼API集成',
      '智能Prompt工程',
      '多轮对话支持',
      '结果缓存优化'
    ],
    benefits: [
      '支持复杂的上下文理解',
      '诊断准确率92%以上',
      '响应延迟低(<2s)',
      '自动学习和改进'
    ]
  },
  {
    icon: 'DB',
    title: '数据存储',
    subtitle: 'SQLite Database',
    description: '本地轻量级数据库，完整存储原始报文、诊断结果、统计指标，支持快速查询和数据恢复。',
    techs: [
      'SQLite3',
      '事务管理',
      '索引优化',
      '数据备份'
    ],
    benefits: [
      '零配置部署',
      '支持海量数据存储',
      '查询性能高',
      '数据安全可靠'
    ]
  },
  {
    icon: 'AN',
    title: '指标计算',
    subtitle: 'Analytics Engine',
    description: '自动计算诊断准确率、处理速度、错误分布等关键指标，生成可视化数据供前端展示。',
    techs: [
      '统计分析算法',
      '数据聚合处理',
      '实时计算',
      '异常检测'
    ],
    benefits: [
      '实时生成分析报告',
      '支持多维度统计',
      '性能指标完整',
      '对标准答案的对比分析'
    ]
  },
  {
    icon: 'API',
    title: 'API路由',
    subtitle: 'REST Endpoints',
    description: '标准REST API接口，支持文件上传、分析触发、数据查询、报告下载等完整功能流程。',
    techs: [
      'Flask框架',
      'RESTful设计',
      '异步处理',
      'CORS跨域'
    ],
    benefits: [
      '接口设计规范',
      '错误处理完善',
      '性能优化充分',
      '易于集成和扩展'
    ]
  }
])

const selectModule = (idx) => {
  selectedModule.value = selectedModule.value === idx ? null : idx
}
</script>

<style scoped>
.architecture-page {
  background: var(--bg-primary);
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
  margin: 0 auto 28px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.architecture-kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 18px;
}

.kpi-card {
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  border-radius: 14px;
  padding: 12px 14px;
  box-shadow: var(--shadow-sm);
}

.kpi-card span {
  font-size: 11px;
  color: var(--text-secondary);
}

.kpi-card strong {
  display: block;
  font-size: 22px;
  color: var(--text-primary);
}

.flow-board {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  background: linear-gradient(140deg, rgba(255, 255, 255, 0.96), rgba(255, 246, 247, 0.9));
  padding: 18px;
  box-shadow: var(--shadow-md);
  display: flex;
  gap: 14px;
  margin-bottom: 12px;
}

.flow-column {
  flex: 1;
  min-width: 0;
}

.frontend-col {
  flex: 1.15;
}

.backend-col {
  flex: 1.7;
}

.service-col {
  flex: 1.15;
}

.flow-title {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.flow-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0 0 10px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
}

.layer-box {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid var(--border-color);
}

.frontend-col .layer-box {
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 10px;
  min-height: 126px;
  padding: 12px 14px;
  border: none;
}

.frontend-col .layer-content h3 {
  margin-bottom: 4px;
}

.frontend-col .layer-content p {
  line-height: 1.55;
}

.frontend {
  background: var(--bg-card);
  border-color: var(--border-color);
  box-shadow: none;
}

.frontend-plain {
  padding: 2px 0 4px;
}

.frontend-plain h3 {
  font-size: 28px;
  color: var(--text-primary);
  margin: 12px 0 4px;
}

.frontend-plain p {
  font-size: 14px;
  color: var(--text-secondary);
}

.layer-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
}

.layer-icon.ui {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
}

.layer-content h3 {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.layer-content p {
  font-size: 12px;
  color: var(--text-secondary);
}

.backend-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.backend-box {
  padding: 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: all var(--transition);
  display: block;
  width: 100%;
}

.backend-box:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-sm);
  transform: translateY(-4px);
}

.backend-box.active {
  border-color: var(--color-primary);
  background: linear-gradient(135deg, rgba(242, 85, 99, 0.08), rgba(242, 85, 99, 0.04));
}

.module-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  margin: 0 auto 8px;
  font-size: 10px;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #d694ff, var(--color-primary));
  font-weight: 700;
  letter-spacing: 0.06em;
  margin-bottom: 12px;
}

.backend-box h4 {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.backend-box p {
  font-size: 11px;
  color: var(--text-secondary);
}

.service-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.service-box {
  padding: 14px;
  background: linear-gradient(135deg, var(--bg-secondary), var(--bg-card));
  border: 1px solid var(--border-color);
  border-radius: 12px;
  text-align: center;
}

.service-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  margin: 0 auto 12px;
  font-size: 12px;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  letter-spacing: 0.06em;
  margin-bottom: 12px;
}

.service-icon.cloud {
  background: linear-gradient(135deg, #8d6470, var(--color-primary));
}

.service-icon.chart {
  background: linear-gradient(135deg, #ff9ca7, var(--color-primary));
}

.service-box h4 {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.service-box p {
  font-size: 11px;
  color: var(--text-secondary);
}

.narrative-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}

.narrative-card {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 12px;
}

.narrative-card h3 {
  font-size: 13px;
  margin-bottom: 6px;
  color: var(--text-primary);
}

.narrative-card p {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.65;
}

.backend-workspace {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.inline-detail {
  border: 1px solid rgba(242, 85, 99, 0.18);
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 10px;
}

.inline-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.inline-header h4 {
  font-size: 13px;
  color: var(--text-primary);
}

.inline-close {
  font-size: 11px;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  border-radius: 999px;
  padding: 3px 8px;
  background: var(--bg-secondary);
  cursor: pointer;
}

.inline-summary {
  font-size: 12px;
  line-height: 1.55;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.inline-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.inline-chips span {
  font-size: 11px;
  color: #8e3745;
  background: rgba(242, 85, 99, 0.1);
  border-radius: 999px;
  padding: 4px 8px;
}

@media (max-width: 768px) {
  .architecture-page {
    padding: 40px 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .architecture-kpis {
    grid-template-columns: 1fr 1fr;
  }

  .flow-board {
    flex-direction: column;
  }

  .frontend-col,
  .backend-col,
  .service-col {
    flex: 1;
  }

  .backend-grid {
    grid-template-columns: 1fr 1fr;
  }

  .narrative-grid {
    grid-template-columns: 1fr;
  }

  .inline-detail {
    padding: 10px;
  }
}
</style>
