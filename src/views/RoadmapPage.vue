<template>
  <div class="roadmap-page">
    <div class="page-container">
      <h1 class="page-title">执行路径与对齐清单</h1>
      <p class="page-subtitle">可勾选、可编辑、可持续维护的项目执行清单</p>
      <p class="page-intro">
        本页已细化为约 100 条可执行步骤，覆盖需求澄清、开发联调、测试收敛、演示交付全流程。
        每个阶段支持直接修改负责人、截止日期、阶段备注和阻塞项，刷新后会保留你填写的内容。
      </p>

      <section class="overview-card">
        <div>
          <p class="overview-label">总体完成度</p>
          <h2>{{ completedCount }} / {{ totalCount }} 项</h2>
        </div>
        <div class="progress-wrap">
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: `${completionRate}%` }"></div>
          </div>
          <strong>{{ completionRate }}%</strong>
        </div>
      </section>

      <section class="project-notes">
        <label>项目总备注（可编辑）</label>
        <textarea
          :value="projectNote"
          @input="updateProjectNote($event.target.value)"
          placeholder="例如：本周重点推进联调稳定性，下周进入演示压测阶段..."
        ></textarea>
      </section>

      <div class="phase-list">
        <section
          v-for="(phase, idx) in phases"
          :key="phase.name"
          class="phase-card"
          :class="{ active: expandedPhase === idx }"
        >
          <div class="phase-head" @click="togglePhase(idx)">
            <div class="phase-left">
              <span class="phase-index">0{{ idx + 1 }}</span>
              <div>
                <h3 class="phase-title">{{ phase.name }}</h3>
                <p class="phase-meta">
                  {{ phase.duration }} | 负责人：{{ getPhaseField(phase.key, 'owner', phase.owner) }} | 截止：{{ getPhaseField(phase.key, 'deadline', phase.deadline) }}
                </p>
              </div>
            </div>
            <span class="phase-status" :class="getPhaseStatusInfo(phase, idx).status">
              {{ getPhaseStatusInfo(phase, idx).label }}
            </span>
          </div>

          <transition name="expand">
            <div v-if="expandedPhase === idx" class="phase-body">
              <div class="editable-grid">
                <label class="editable-item">
                  <span>负责人（可编辑）</span>
                  <input
                    type="text"
                    :value="getPhaseField(phase.key, 'owner', phase.owner)"
                    @input="updatePhaseField(phase.key, 'owner', $event.target.value)"
                    placeholder="填写负责人"
                  />
                </label>
                <label class="editable-item">
                  <span>截止日期（可编辑）</span>
                  <input
                    type="text"
                    :value="getPhaseField(phase.key, 'deadline', phase.deadline)"
                    @input="updatePhaseField(phase.key, 'deadline', $event.target.value)"
                    placeholder="例如：2026-04-12"
                  />
                </label>
              </div>

              <div class="phase-grid">
                <div class="detail-box">
                  <h4>阶段目标</h4>
                  <p>{{ phase.goal }}</p>
                </div>
                <div class="detail-box">
                  <h4>管理同步重点</h4>
                  <ul>
                    <li v-for="(focus, fIdx) in phase.syncFocus" :key="fIdx">{{ focus }}</li>
                  </ul>
                </div>
              </div>

              <label class="free-text">
                <span>阶段备注（可编辑）</span>
                <textarea
                  :value="getPhaseField(phase.key, 'note', '')"
                  @input="updatePhaseField(phase.key, 'note', $event.target.value)"
                  placeholder="记录本阶段关键决策、风险、依赖关系..."
                ></textarea>
              </label>

              <label class="free-text">
                <span>当前阻塞项（可编辑）</span>
                <textarea
                  :value="getPhaseField(phase.key, 'blockers', '')"
                  @input="updatePhaseField(phase.key, 'blockers', $event.target.value)"
                  placeholder="例如：接口字段未冻结、测试数据不足、第三方接口限流..."
                ></textarea>
              </label>

              <div class="checklist">
                <h4>执行 Checklist</h4>
                <label v-for="item in phase.tasks" :key="item.id" class="task-item">
                  <input type="checkbox" :checked="isChecked(item.id)" @change="toggleTask(item.id)" />
                  <span>
                    <strong>{{ item.name }}</strong>
                    <small>验收标准：{{ item.acceptance }}</small>
                  </span>
                </label>
              </div>
            </div>
          </transition>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const expandedPhase = ref(0)
const checklistState = ref({})
const phaseEditState = ref({})
const projectNote = ref('')
const STORAGE_KEY = 'uds-roadmap-checklist-state'
const PHASE_EDIT_STORAGE_KEY = 'uds-roadmap-phase-edit-state'
const PROJECT_NOTE_STORAGE_KEY = 'uds-roadmap-project-note'

if (typeof window !== 'undefined') {
  try {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
      checklistState.value = JSON.parse(cached)
    }
  } catch (error) {
    checklistState.value = {}
  }

  try {
    const phaseEditCached = localStorage.getItem(PHASE_EDIT_STORAGE_KEY)
    if (phaseEditCached) {
      phaseEditState.value = JSON.parse(phaseEditCached)
    }
  } catch (error) {
    phaseEditState.value = {}
  }

  try {
    const noteCached = localStorage.getItem(PROJECT_NOTE_STORAGE_KEY)
    if (noteCached) {
      projectNote.value = noteCached
    }
  } catch (error) {
    projectNote.value = ''
  }
}

const buildTasks = (phaseKey, taskDefs) => {
  return taskDefs.map((task, index) => ({
    id: `${phaseKey}-${index + 1}`,
    name: task.name,
    acceptance: task.acceptance
  }))
}

const phases = ref([
  {
    key: 'phase1',
    name: 'Phase 1: 需求澄清与方案落地（20项）',
    owner: '产品 / 前端 / 后端',
    deadline: '2026-04-03（可修改）',
    duration: '3-5 天',
    goal: '把“做什么、不做什么、怎么验收”讲清楚，避免开发过程中频繁返工。',
    syncFocus: ['统一需求边界', '统一字段口径', '统一演示数据范围'],
    tasks: buildTasks('phase1', [
      { name: '明确项目目标与非目标范围', acceptance: '目标与非目标清单已评审' },
      { name: '梳理所有页面及功能入口', acceptance: '页面清单完整且无遗漏' },
      { name: '定义用户角色与使用场景', acceptance: '角色场景文档可用于验收' },
      { name: '确认首页信息层级与关键指标', acceptance: '首页指标口径已冻结' },
      { name: '确认架构页展示内容与交互方式', acceptance: '架构页内容清单确定' },
      { name: '确认模块页卡片字段和展开详情', acceptance: '模块字段模板已确认' },
      { name: '确认技术栈页展示结构', acceptance: '技术栈页字段统一' },
      { name: '确认对齐清单页必备字段', acceptance: '清单字段满足周会同步需求' },
      { name: '梳理后端接口列表', acceptance: '接口路径与方法列表齐全' },
      { name: '定义接口字段字典', acceptance: '字段名/类型/示例值可查可用' },
      { name: '定义错误码规范', acceptance: '错误码覆盖常见失败场景' },
      { name: '定义图表数据结构', acceptance: '折线/柱状/扇形数据格式统一' },
      { name: '确定任务验收标准模板', acceptance: '每类任务均有验收句式' },
      { name: '整理演示数据清单', acceptance: '演示样本覆盖主要故障' },
      { name: '确认项目时间线与里程碑', acceptance: '里程碑可映射到任务清单' },
      { name: '确认前后端联调责任人', acceptance: '责任分工明确到人' },
      { name: '建立需求变更记录机制', acceptance: '变更有记录且可追踪' },
      { name: '确认版本发布节奏', acceptance: '发布频率与检查点明确' },
      { name: '输出需求评审纪要', acceptance: '纪要已同步并无争议项' },
      { name: '冻结 Phase 1 基线文档', acceptance: '文档版本已标记并归档' }
    ])
  },
  {
    key: 'phase2',
    name: 'Phase 2: 后端能力开发与数据准备（20项）',
    owner: '后端',
    deadline: '2026-04-10（可修改）',
    duration: '6-8 天',
    goal: '把数据处理主链路做通，让前端拿到稳定接口和可用样本数据。',
    syncFocus: ['接口是否稳定可调', '样本数据是否覆盖常见故障', '错误返回是否统一'],
    tasks: buildTasks('phase2', [
      { name: '初始化后端项目结构', acceptance: '目录结构与依赖可运行' },
      { name: '实现健康检查接口', acceptance: 'health 接口稳定返回' },
      { name: '实现文件上传接口', acceptance: '可上传诊断日志文件' },
      { name: '实现文件格式校验', acceptance: '非法格式可被识别并提示' },
      { name: '实现报文解析服务', acceptance: '解析输出字段完整' },
      { name: '实现解析异常处理', acceptance: '异常不会导致服务崩溃' },
      { name: '实现任务ID追踪机制', acceptance: '每次分析有唯一任务ID' },
      { name: '实现Qwen调用封装', acceptance: '模型调用可重试可超时' },
      { name: '实现Prompt模板管理', acceptance: '模板可维护且版本可控' },
      { name: '实现根因结果标准化', acceptance: '根因结果字段统一' },
      { name: '实现趋势统计接口', acceptance: '趋势数据格式符合前端协议' },
      { name: '实现分类统计接口', acceptance: '分类占比可直接画图' },
      { name: '实现错误码映射器', acceptance: '错误码与文档一一对应' },
      { name: '实现接口日志记录', acceptance: '请求链路可追踪' },
      { name: '实现参数校验中间件', acceptance: '缺失参数可准确报错' },
      { name: '实现接口限流策略', acceptance: '高并发下服务可用' },
      { name: '准备基础测试样本', acceptance: '样本覆盖主流场景' },
      { name: '准备异常测试样本', acceptance: '异常样本覆盖至少5类故障' },
      { name: '补齐接口文档示例', acceptance: '每个接口有请求/响应示例' },
      { name: '完成后端阶段回归检查', acceptance: '核心接口通过回归测试' }
    ])
  },
  {
    key: 'phase3',
    name: 'Phase 3: 前端页面实现与交互优化（20项）',
    owner: '前端',
    deadline: '2026-04-15（可修改）',
    duration: '5-7 天',
    goal: '完成所有前端页面并保证“看得懂、点得动、反馈快”。',
    syncFocus: ['页面完整度', '图表交互是否直观', '文案是否可直接用于汇报'],
    tasks: buildTasks('phase3', [
      { name: '实现首页 Hero 区核心文案', acceptance: '首屏价值点表达清晰' },
      { name: '实现首页指标卡点击反馈', acceptance: '点击后内容区立即变化' },
      { name: '实现首页趋势图点位交互', acceptance: '点位点击显示对应周期信息' },
      { name: '实现首页故障构成交互', acceptance: '柱状点击触发说明更新' },
      { name: '实现首页链路状态交互', acceptance: '节点点击可查看状态说明' },
      { name: '实现首页动效性能优化', acceptance: '动画不影响滚动流畅性' },
      { name: '实现架构页三层布局', acceptance: '三层信息结构清晰' },
      { name: '实现架构页模块就地详情', acceptance: '点击后无需下滑即可查看详情' },
      { name: '实现模块页展开逻辑', acceptance: '单模块展开/收起行为正确' },
      { name: '实现技术栈页信息结构', acceptance: '每项技术均有理由与角色' },
      { name: '实现对齐清单页进度统计', acceptance: '进度计算结果准确' },
      { name: '实现任务勾选持久化', acceptance: '刷新后勾选状态不丢失' },
      { name: '实现阶段字段可编辑', acceptance: '负责人与日期可编辑并保存' },
      { name: '实现备注与阻塞可编辑', acceptance: '文本输入可持久化' },
      { name: '统一页面标题与段落层级', acceptance: '层级样式一致' },
      { name: '统一按钮和交互反馈样式', acceptance: 'hover/active 反馈一致' },
      { name: '优化移动端导航显示', acceptance: '小屏下菜单可完整操作' },
      { name: '优化页面空白区域文案', acceptance: '关键区域都有解释性文字' },
      { name: '排查异常样式冲突', acceptance: '无明显遮挡/重叠问题' },
      { name: '完成前端阶段自测清单', acceptance: '核心交互全部通过自测' }
    ])
  },
  {
    key: 'phase4',
    name: 'Phase 4: 联调测试与问题收敛（20项）',
    owner: '前端 / 后端 / 测试',
    deadline: '2026-04-19（可修改）',
    duration: '4-6 天',
    goal: '确保从数据上传到结果展示全链路稳定，演示时不出阻塞问题。',
    syncFocus: ['联调通过率', '关键页面是否有阻塞', '高频 bug 是否已关闭'],
    tasks: buildTasks('phase4', [
      { name: '联调上传接口与前端表单', acceptance: '上传流程端到端可用' },
      { name: '联调解析结果渲染', acceptance: '解析数据字段显示正确' },
      { name: '联调诊断结果展示', acceptance: '诊断结果展示无错位' },
      { name: '联调趋势图数据绑定', acceptance: '趋势图与接口数据一致' },
      { name: '联调分类图数据绑定', acceptance: '分类图值和占比正确' },
      { name: '联调清单页进度回写', acceptance: '勾选状态更新及时' },
      { name: '测试空文件场景', acceptance: '有明确错误提示文案' },
      { name: '测试文件类型错误场景', acceptance: '错误提示可理解可恢复' },
      { name: '测试模型超时场景', acceptance: '超时提示与重试逻辑有效' },
      { name: '测试接口500异常场景', acceptance: '页面不崩溃并给出提示' },
      { name: '测试网络断开场景', acceptance: '网络异常可识别' },
      { name: '测试重复提交场景', acceptance: '重复提交有防抖或禁用机制' },
      { name: '修复 P1 阻塞问题', acceptance: 'P1 问题清零' },
      { name: '修复 P2 高优问题', acceptance: 'P2 关闭率 >= 90%' },
      { name: '执行修复回归测试', acceptance: '修复项无回归问题' },
      { name: '检查关键页面兼容性', acceptance: '主流浏览器显示正常' },
      { name: '检查移动端关键交互', acceptance: '移动端流程可完成操作' },
      { name: '执行性能快照对比', acceptance: '关键页面无明显性能退化' },
      { name: '整理联调问题清单', acceptance: '问题有状态与责任人' },
      { name: '冻结联调基线版本', acceptance: '联调通过版本可回溯' }
    ])
  },
  {
    key: 'phase5',
    name: 'Phase 5: 演示交付与复盘沉淀（20项）',
    owner: '项目负责人',
    deadline: '2026-04-22（可修改）',
    duration: '3-5 天',
    goal: '完成对外演示版本，并把这轮项目经验沉淀为可复用资产。',
    syncFocus: ['演示稳定性', '项目价值表达清晰度', '下一阶段计划可执行性'],
    tasks: buildTasks('phase5', [
      { name: '整理演示目标与受众', acceptance: '演示目标明确且可度量' },
      { name: '编排演示脚本结构', acceptance: '脚本包含开场/过程/结论' },
      { name: '准备演示账号与数据', acceptance: '演示数据可稳定复现' },
      { name: '演练首页讲解路径', acceptance: '首页讲解时长可控' },
      { name: '演练架构页讲解路径', acceptance: '架构说明逻辑清晰' },
      { name: '演练模块页讲解路径', acceptance: '模块价值表达明确' },
      { name: '演练清单页讲解路径', acceptance: '执行计划可读性良好' },
      { name: '准备关键指标截图', acceptance: '截图内容完整可引用' },
      { name: '准备异常场景兜底方案', acceptance: '现场异常有替代讲解方案' },
      { name: '准备演示Q&A清单', acceptance: '高频问题有标准回答' },
      { name: '输出周报模板初版', acceptance: '可直接填报本周数据' },
      { name: '输出周报模板终版', acceptance: '模板字段稳定可复用' },
      { name: '整理项目价值量化结果', acceptance: '价值数据可验证' },
      { name: '整理上线风险与缓解措施', acceptance: '风险项有负责人' },
      { name: '整理下一阶段排期建议', acceptance: '排期拆分到周级别' },
      { name: '输出项目复盘草稿', acceptance: '复盘覆盖问题与改进点' },
      { name: '评审并完善复盘文档', acceptance: '复盘意见已吸收' },
      { name: '归档本阶段关键文档', acceptance: '文档有统一存放位置' },
      { name: '归档演示视频与截图', acceptance: '素材可检索可复用' },
      { name: '完成 Phase 5 收尾确认', acceptance: '下一阶段输入资料齐全' }
    ])
  }
])

const togglePhase = (idx) => {
  expandedPhase.value = expandedPhase.value === idx ? null : idx
}

const taskIds = computed(() => {
  return phases.value.flatMap((phase) => phase.tasks.map((task) => task.id))
})

const totalCount = computed(() => taskIds.value.length)
const completedCount = computed(() => {
  return taskIds.value.filter((id) => checklistState.value[id]).length
})
const completionRate = computed(() => {
  if (!totalCount.value) return 0
  return Math.round((completedCount.value / totalCount.value) * 100)
})

const isChecked = (id) => Boolean(checklistState.value[id])

const toggleTask = (id) => {
  checklistState.value = { ...checklistState.value, [id]: !checklistState.value[id] }
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checklistState.value))
  }
}

const getPhaseCompletion = (phase) => {
  const ids = phase.tasks.map((task) => task.id)
  const done = ids.filter((id) => checklistState.value[id]).length
  const total = ids.length
  return { done, total, ratio: total ? done / total : 0 }
}

const getPhaseStatusInfo = (phase, idx) => {
  const current = getPhaseCompletion(phase)
  if (current.ratio === 1) {
    return { status: 'completed', label: '已完成' }
  }

  // 顺序推进逻辑：前序阶段全部完成后，当前阶段才标记为进行中
  const previousAllCompleted = phases.value
    .slice(0, idx)
    .every((item) => getPhaseCompletion(item).ratio === 1)

  if (previousAllCompleted) {
    return { status: 'current', label: current.done > 0 ? '进行中' : '待推进' }
  }

  return { status: 'pending', label: '待进行' }
}

const getPhaseField = (phaseKey, field, fallback = '') => {
  return phaseEditState.value?.[phaseKey]?.[field] ?? fallback
}

const updatePhaseField = (phaseKey, field, value) => {
  phaseEditState.value = {
    ...phaseEditState.value,
    [phaseKey]: {
      ...(phaseEditState.value[phaseKey] || {}),
      [field]: value
    }
  }
  if (typeof window !== 'undefined') {
    localStorage.setItem(PHASE_EDIT_STORAGE_KEY, JSON.stringify(phaseEditState.value))
  }
}

const updateProjectNote = (value) => {
  projectNote.value = value
  if (typeof window !== 'undefined') {
    localStorage.setItem(PROJECT_NOTE_STORAGE_KEY, value)
  }
}
</script>

<style scoped>
.roadmap-page {
  background:
    radial-gradient(circle at 20% -20%, rgba(242, 85, 99, 0.1), transparent 42%),
    radial-gradient(circle at 95% 0%, rgba(255, 173, 183, 0.14), transparent 28%),
    var(--bg-primary);
  padding: 80px 20px;
}

.page-container {
  max-width: 1080px;
  margin: 0 auto;
}

.page-title {
  font-size: 38px;
  font-weight: 700;
  color: var(--text-primary);
  text-align: center;
  margin-bottom: 12px;
  letter-spacing: -0.02em;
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
  line-height: 1.75;
}

.overview-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(255, 248, 249, 0.95));
  border: 1px solid rgba(242, 85, 99, 0.12);
  border-radius: var(--radius-lg);
  padding: 20px;
  margin-bottom: 18px;
  box-shadow: 0 12px 30px rgba(28, 18, 20, 0.08);
}

.project-notes {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(242, 85, 99, 0.12);
  border-radius: var(--radius-lg);
  padding: 16px;
  margin-bottom: 14px;
  box-shadow: var(--shadow-sm);
}

.project-notes label {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 6px;
}

.project-notes textarea {
  width: 100%;
  min-height: 74px;
  border: 1px solid #ecd8dc;
  border-radius: 10px;
  padding: 10px;
  font-size: 13px;
  font-family: inherit;
  resize: vertical;
  background: #fff;
}

.overview-label {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.overview-card h2 {
  font-size: 26px;
}

.progress-wrap {
  min-width: 240px;
}

.progress-track {
  height: 12px;
  background: #f4e9eb;
  border-radius: 100px;
  overflow: hidden;
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  transition: width var(--transition);
  box-shadow: 0 4px 12px rgba(242, 85, 99, 0.35);
}

.progress-wrap strong {
  color: var(--color-primary);
}

.phase-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.phase-card {
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
}

.phase-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.phase-card.active {
  border-color: rgba(242, 85, 99, 0.4);
  box-shadow: var(--shadow-lg);
}

.phase-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  cursor: pointer;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(255, 251, 252, 0.75));
}

.phase-left {
  display: flex;
  gap: 14px;
  align-items: center;
}

.phase-index {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
}

.phase-title {
  font-size: 18px;
  margin-bottom: 4px;
}

.phase-meta {
  color: var(--text-secondary);
  font-size: 12px;
}

.phase-status {
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
}

.phase-status.completed {
  background: rgba(48, 209, 88, 0.15);
  color: var(--color-accent-green);
}

.phase-status.current {
  background: rgba(242, 85, 99, 0.15);
  color: var(--color-primary);
}

.phase-status.pending {
  background: rgba(174, 174, 178, 0.15);
  color: var(--text-tertiary);
}

.phase-body {
  padding: 0 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.editable-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.editable-item span,
.free-text span {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 5px;
}

.editable-item input,
.free-text textarea {
  width: 100%;
  border: 1px solid #ecd8dc;
  border-radius: 10px;
  padding: 8px 10px;
  font-size: 13px;
  font-family: inherit;
  background: #fff;
}

.free-text textarea {
  min-height: 72px;
  resize: vertical;
}

.phase-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.detail-box {
  background: linear-gradient(180deg, #fff, #fff9fa);
  border-radius: var(--radius-md);
  padding: 12px;
  border: 1px solid #f0e4e7;
}

.detail-box h4,
.checklist h4 {
  font-size: 12px;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.detail-box p,
.detail-box li {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
}

.detail-box ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.checklist {
  background: linear-gradient(180deg, #fff, #fffbfc);
  border: 1px solid rgba(242, 85, 99, 0.14);
  border-radius: var(--radius-md);
  padding: 12px;
}

.task-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px dashed rgba(0, 0, 0, 0.08);
}

.task-item:last-child {
  border-bottom: none;
}

.task-item input {
  margin-top: 4px;
  accent-color: var(--color-primary);
  transform: scale(1.05);
}

.task-item strong {
  display: block;
  font-size: 14px;
  color: var(--text-primary);
}

.task-item small {
  display: block;
  color: var(--text-secondary);
  font-size: 12px;
  margin-top: 2px;
}

.project-notes textarea:focus,
.editable-item input:focus,
.free-text textarea:focus {
  outline: none;
  border-color: rgba(242, 85, 99, 0.55);
  box-shadow: 0 0 0 3px rgba(242, 85, 99, 0.12);
}

.expand-enter-active,
.expand-leave-active {
  transition: all var(--transition);
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  transform: translateY(-6px);
  max-height: 0;
}

.expand-enter-to,
.expand-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 900px;
}

@media (max-width: 768px) {
  .roadmap-page {
    padding: 40px 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .overview-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .progress-wrap {
    width: 100%;
    min-width: 0;
  }

  .phase-grid {
    grid-template-columns: 1fr;
  }

  .editable-grid {
    grid-template-columns: 1fr;
  }

  .phase-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
