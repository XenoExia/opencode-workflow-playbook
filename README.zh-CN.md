<div align="center">

# opencode-workflow-playbook

**一份 OpenCode-first、native-first 的 vibecoding playbook，用来把 AI 辅助开发整理成可复用、可验证、可解释的工作流。**

[English](./README.md) · [方法层](./docs/zh-CN/foundations/what-is-vibecoding.md) · [OpenCode 实现层](./docs/zh-CN/opencode/architecture.md) · [工作流主链](./docs/zh-CN/opencode/workflows/plan-spec-implement.md) · [演进记录](./docs/zh-CN/evolution/timeline.md)

![文档](https://img.shields.io/badge/docs-bilingual-2563eb?style=flat-square)
![工作流](https://img.shields.io/badge/workflow-opencode--first-0f766e?style=flat-square)
![方法](https://img.shields.io/badge/method-vibecoding-f59e0b?style=flat-square)
![许可](https://img.shields.io/badge/license-MIT-16a34a?style=flat-square)

</div>

> 这份仓库建立在一个很简单的想法上：AI 编码真正好用，不是因为工具堆得多，而是因为 ownership 清晰、规划被显式写出来、测试能锚定执行、验证依赖证据而不是信心。

---

## 为什么会有这个仓库

很多 AI 辅助开发工作流最后会走向两个极端：

- 要么很快，但整体混乱，agent 很多却没人真正负责
- 要么很完整，但流程重复，多个系统互相打架

这个仓库想记录的是一条更实用的中间路线。

当前公开推荐的 baseline，是 **2026 年 4 月收敛后的 native-first 栈**：OpenCode agents、commands、plugins、可选 skills 和 Sentry MCP，规划和 TDD 则通过 `PLAN.md` 与命令流来承载，而不是长期叠着一个五工具方案。

## 适合谁看

- 日常大量使用 AI 的个人开发者
- 想把 AI 协作流程做成可重复系统的工程师
- 需要把“人和 agent 怎么协作”讲清楚的技术负责人

## 你能从这里得到什么

- 可迁移的 vibecoding 方法论
- 常见反模式与踩坑点
- 面向文档、代码和运行时问题的验证思路
- 一套 native-first 的 OpenCode 落地实现
- 可分享的 agents / commands / plugins / instructions 模板
- 一条带 acceptance criteria 和测试锚点的 `/plan` -> `/spec` -> `/implement` 工作流
- 关于 fast / deep 模型切换的路由指南
- 解释这套栈如何演进到当前状态的时间线与研究记录

## 两条阅读路径

### 先学 playbook

如果你更想先理解方法层，请从这里开始：

- [什么是 Vibecoding？](./docs/zh-CN/foundations/what-is-vibecoding.md)
- [核心原则](./docs/zh-CN/foundations/core-principles.md)
- [常见反模式](./docs/zh-CN/foundations/anti-patterns.md)
- [验证纪律](./docs/zh-CN/foundations/verification-discipline.md)
- [案例：把私人工作流整理成公开 Playbook](./docs/zh-CN/foundations/case-studies/opencode-stack-walkthrough.md)

### 直接采用这套栈

如果你更想看具体的 OpenCode-first 落地，请从这里开始：

- [架构说明](./docs/zh-CN/opencode/architecture.md)
- [安装方式](./docs/zh-CN/opencode/setup.md)
- [配置总览](./docs/zh-CN/opencode/config-overview.md)
- [工作流：`/plan` -> `/spec` -> `/implement`](./docs/zh-CN/opencode/workflows/plan-spec-implement.md)
- [工作流：模型路由](./docs/zh-CN/opencode/workflows/model-routing.md)
- [术语表](./docs/zh-CN/opencode/glossary.md)
- [决策记录](./docs/zh-CN/opencode/decisions/0001-one-primary-owner.md)
- [演进时间线](./docs/zh-CN/evolution/timeline.md)

## 快速开始

1. 先读 foundations，理解工作流模型。
2. 决定你要走最小安装还是完整安装路径。
3. 从 [`config/`](./config/) 复制模板并替换成自己的环境。
4. 先用 `/plan` 写出 `PLAN.md`，再用 `/spec` 生成测试锚点，最后用 `/implement` 围绕计划执行。
5. 把 [`examples/`](./examples/) 里的内容当成工作流示例，而不是硬拷贝命令。

## 核心运行模型

这份实现遵循一个明确规则：

> 每个任务只有一个 primary owner，其他层只在能提供不同价值时才作为 overlay 参与。

这也是为什么它能保持可组合，而不是变成一堆互相覆盖的自动化拼盘。

## 仓库结构

```text
.
├── README.md
├── README.zh-CN.md
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── ROADMAP.md
├── config/
│   ├── AGENTS.template.md
│   ├── ROUTING_POLICY.template.md
│   ├── ENV_SELF_CHECK_POLICY.template.md
│   ├── agents/
│   ├── commands/
│   └── plugins/
├── docs/
│   ├── evolution/
│   ├── foundations/
│   ├── opencode/
│   │   ├── decisions/
│   │   └── workflows/
│   ├── superpowers/   # 2026-03 阶段的历史规划工件
│   └── zh-CN/
├── examples/
└── .github/
```

## 开源协作入口

- [Contributing](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)
- [Security Policy](./SECURITY.md)
- [Roadmap](./ROADMAP.md)
- [License](./LICENSE)
