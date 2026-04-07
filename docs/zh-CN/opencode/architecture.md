# OpenCode-First 架构

## 总览

这个仓库现在记录的是一套 **native-first 的 OpenCode 工作流**。

核心规则没有变：

> 每个任务阶段只能有一个 primary owner，overlay 只在能提供明确增量价值时才介入。

真正变化的是实现方式。当前方案不再让多个重量级工作流系统同时常驻，而是把 OpenCode 原生的 agents、commands、plugins 作为底座，再按需调用强模型或外部证据源。

## 设计目标

- 把常驻上下文压小
- 把规划、测试、实现、review、verify 明确拆开
- 强模型按需调用，而不是每一轮都默认烧
- 始终保持一个清晰 owner
- 可选扩展继续保持可选

## 分层

| 层级 | 工具 | 职责 |
| --- | --- | --- |
| 0. 原生运行时 | OpenCode agents、subagents、model routing、variants | 默认 ownership、日常执行、模型选择 |
| 1. 持久规则层 | `AGENTS.md`、`CONTRIBUTING.md`、项目文档 | 稳定规则、安全边界、代码规范 |
| 2. 按需 skills | 可选的框架/领域 skills | 只在明确命中技术域时加载 |
| 3. 工作流命令 | `/plan`、`/spec`、`/implement`、`/review`、`/verify`、`/release` | 把常见流程打包成明确的模型路由和输出约束 |
| 4. 运行时插件 | `opencode-snip`、`smart-compaction`、`verify-gate` | 输出整理、上下文保留、验证提醒 |
| 5. 外部证据层 | Sentry MCP、可选 OpenSpec / issue 系统 | 运行时真相，以及超出单次会话的持久化工件 |

## 当前栈里的 active owner

owner 现在主要在 OpenCode 内部被选定。

- `build` 和 `build-deep` 负责实现阶段
- `plan` 和 `plan-deep` 负责需求澄清和设计阶段
- `reviewer`、`explore` 这类 subagent 负责窄职责辅助
- commands 会在特定阶段故意绑定更强或更窄的 owner
- Sentry 只提供证据，不接管 ownership

OpenSpec 不再是当前默认流程的必需依赖。如果你需要比 `PLAN.md` 更完整的生命周期管理，它仍然有价值；但这份仓库当前推荐的 baseline 已经不依赖它。

## 规划到执行的主链路

这份仓库现在默认推荐的流程是：

1. `/plan`：交互式规划，并把结果写入 `PLAN.md`
2. `/spec`：把 acceptance criteria 转成 Vitest 测试骨架
3. `/implement`：围绕计划和测试锚点实现
4. `/review`：做定向 review
5. `/verify`：跑测试、lint、type-check 并解释失败

这条链路取代了之前把规划纪律和生命周期分散到多个工具里的方式。

## 为什么要改栈

之前的五工具方案并不是没价值，但它确实有成本：

- 职责重叠
- 常驻提示词变大
- 模型思考变慢
- 配置漂移面更多

native-first 方案保留了原来的原则，但把纪律、TDD 和验证收回到 OpenCode 自身的原语上，从而减少了重复系统。

## 继续阅读

- [OpenCode-first 安装方式](./setup.md)
- [配置总览](./config-overview.md)
- [工作流：`/plan` -> `/spec` -> `/implement`](./workflows/plan-spec-implement.md)
- [工作流：模型路由](./workflows/model-routing.md)
- [演进时间线](../evolution/timeline.md)
- [决策 0001：一个任务只有一个 owner](./decisions/0001-one-primary-owner.md)
- [决策 0002：native-first 收敛](./decisions/0002-native-first-convergence.md)
