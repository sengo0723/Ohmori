# UDS诊断智能分析系统 - 前端项目

> 🚀 汽车可靠性测试中的UDS诊断智能分析系统 - 使用Qwen LLM快速定位测试失败根因

## 📋 项目简介

这是一个为汽车可靠性测试实验室设计的**智能诊断分析系统**。

### 核心功能
- 📥 导入大量UDS诊断报文（CSV/JSON格式）
- 🤖 使用Qwen LLM智能分析诊断失败的根本原因
- 📊 多维度可视化展示分析结果
- ⚡ 展示AI诊断效率 vs 人工分析的对比

### 技术栈
| 类别 | 技术 |
|------|------|
| **前端框架** | Vue 3 |
| **构建工具** | Vite |
| **数据可视化** | ECharts |
| **后端** | Python Flask |
| **数据库** | SQLite |
| **LLM** | 阿里云百炼Qwen |

---

## 🎯 项目结构

```
uds-analyzer-frontend/
├── src/
│   ├── components/              # Vue组件
│   │   ├── ArchitectureVisualization.vue  # 架构展示
│   │   ├── UploadForm.vue       # 上传表单
│   │   ├── Dashboard.vue        # 仪表板
│   │   └── charts/              # 图表组件（待实现）
│   ├── views/                   # 页面视图
│   │   ├── DesignShowcase.vue   # 设计展示页
│   │   └── MainApp.vue          # 主应用页（待实现）
│   ├── assets/
│   │   └── styles/              # 全局样式
│   ├── App.vue                  # 根组件
│   └── main.js                  # 入口文件
├── docs/
│   └── DESIGN.md                # 完整设计文档（重要！）
├── public/                       # 静态资源
├── index.html                   # 主HTML文件
├── package.json                 # 项目依赖
├── vite.config.js              # Vite配置
└── README.md                    # 本文件
```

---

## 🚀 快速开始

### 1. 安装依赖

```bash
cd /Users/ohmorimotoki/uds-analyzer-frontend
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问: `http://localhost:5173`

你将看到：
- ✨ 精美的系统架构设计展示页面
- 🎨 炫彩的动效和交互
- 📖 完整的技术栈和功能说明

### 3. 构建生产版本

```bash
npm run build
npm run preview
```

---

## 📚 设计文档

**必读**: `/docs/DESIGN.md`

这个文档包含了完整的系统设计，包括：
- ✅ 系统整体架构
- ✅ 核心模块划分
- ✅ RESTful API设计
- ✅ 数据库模型
- ✅ 前端可视化设计
- ✅ 开发计划（分阶段）

---

## 🎯 当前阶段：架构设计展示

### ✅ 已完成
- [x] 前端项目初始化（Vue 3 + Vite）
- [x] 精美的架构可视化组件（含丰富动效）
- [x] 技术栈说明和核心特性介绍
- [x] 完整的设计文档编写

### ⏳ 下一步
1. **后端开发** (Phase 2)
   - Flask项目初始化
   - 数据模型和数据库设计
   - UDS报文解析器实现
   - Qwen API集成

2. **前端功能开发** (Phase 3)
   - 文件上传组件
   - ECharts图表集成
   - 仪表板功能
   - 实时进度显示

3. **集成和测试** (Phase 4)
   - 模拟测试数据
   - 端到端功能验证
   - 性能优化

---

## 🛠️ 技术说明

### 为什么选择这些技术？

**Vue 3 + Vite**
- 轻量级、开发体验好
- Vite构建快、热更新秒级响应
- 适合PoC快速迭代

**ECharts**
- 功能强大的可视化库
- 老板喜欢的漂亮图表效果
- 与Vue集成友好

**Flask**
- 简洁轻量，零配置
- 开发效率高
- 足够支持单机PoC演示

**SQLite**
- 本地文件存储，无需部署
- 支持完整的SQL查询
- 适合PoC和小规模数据

**Qwen LLM**
- 阿里云官方支持
- 中文理解能力强（UDS诊断上下文）
- API延迟低

---

## 📖 使用指南

### 首次进入项目

1. **查看架构展示页面**
   ```
   访问: http://localhost:5173
   ```
   - 浏览系统架构图
   - 了解技术栈
   - 查看核心特性

2. **阅读设计文档**
   ```
   docs/DESIGN.md
   ```
   - 详细了解系统设计
   - 理解API接口
   - 掌握开发计划

3. **开始后端开发**
   - 基于DESIGN.md创建Flask项目
   - 参考文档实现各模块

---

## 🎨 前端架构

### 组件层次

```
App.vue
├── DesignShowcase.vue          # 设计展示页面
│   └── ArchitectureVisualization.vue  # 架构可视化
│
└── MainApp.vue                 # 主应用页面（待实现）
    ├── UploadForm.vue
    ├── ProgressBar.vue
    ├── Dashboard.vue
    │   ├── StatCards.vue
    │   ├── ErrorDistribution.vue
    │   ├── TrendChart.vue
    │   ├── AccuracyComparison.vue
    │   └── DataTable.vue
    └── ... (其他组件)
```

### 关键组件说明

| 组件 | 职责 | 状态 |
|------|------|------|
| **ArchitectureVisualization** | 系统架构展示 | ✅ 完成 |
| **UploadForm** | 文件上传 | 待实现 |
| **ProgressBar** | 实时进度 | 待实现 |
| **Dashboard** | 仪表板容器 | 待实现 |
| **ErrorDistribution** | 错误分布图 | 待实现 |
| **TrendChart** | 趋势分析图 | 待实现 |
| **AccuracyComparison** | 准确率对比 | 待实现 |
| **DataTable** | 详细结果表 | 待实现 |

---

## 🔧 开发建议

### 组件开发顺序（推荐）

1. **UploadForm.vue** - 数据输入
2. **ProgressBar.vue** - 反馈用户操作
3. **StatCard.vue** - 基础统计卡片
4. **ErrorDistribution.vue** - 饼图展示
5. **TrendChart.vue** - 折线图展示
6. **AccuracyComparison.vue** - 柱状图对比
7. **DataTable.vue** - 详细数据展示
8. **Dashboard.vue** - 容器整合

### 样式最佳实践

- 使用全局CSS变量（已在 `global.css` 中定义）
- 遵循现有的配色方案（蓝色、紫色、绿色主题）
- 保持动画一致性

---

## 📝 项目配置

### 环境变量（待添加）

```bash
# .env 文件
VITE_API_BASE_URL=http://localhost:5000
VITE_QWEN_API_KEY=your_key_here
```

### Vite配置说明

- **端口**: 5173（在 `vite.config.js` 配置）
- **代理**: 可配置到Flask后端的代理

---

## 🤝 贡献指南

### 代码风格

- 使用ES6+ 语法
- 组件使用 `<script setup>` 风格
- 保持代码简洁可读
- 添加必要的注释

### 提交规范

```bash
# 功能开发
git commit -m "feat: 实现xxx功能"

# 修复bug
git commit -m "fix: 修复xxx问题"

# 文档更新
git commit -m "docs: 更新xxx文档"

# 样式调整
git commit -m "style: 调整xxx样式"
```

---

## 📞 问题反馈

如遇到问题：

1. 检查 `docs/DESIGN.md` 中的相关设计
2. 查看浏览器控制台的错误信息
3. 确认依赖版本是否正确

---

## 📄 许可证

Internal Project - Not for public use

---

## 📅 项目日期

- **项目启动**: 2026-04-01
- **当前阶段**: Phase 1 - 架构设计展示
- **下一阶段预计**: Phase 2 - 后端核心开发

---

**祝编码愉快！** 🚀

如有任何问题或建议，欢迎讨论。
