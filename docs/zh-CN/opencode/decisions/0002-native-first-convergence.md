# 决策 0002：Native-First 收敛

## 状态

Accepted

## 背景

这个仓库更早公开的版本，记录的是一个五工具组合：

- Oh My OpenCode
- OpenSpec
- Superpowers
- Gentleman skills
- Sentry MCP

这套组合不是没有价值，但它也带来了明显重叠：

- 多个系统都在试图强化规划纪律
- 生命周期和路由概念有重复
- 常驻上下文成本更高
- 很多流程逻辑活在提示词里，而不是活在 OpenCode 原生运行时里

在 2026-04 的收敛工作中，这套环境被重新做了源码审计、文档核验和本地验证，然后围绕 OpenCode 已经原生支持的能力重新搭建。

## 决策

本仓库现在记录的 baseline 改为 native-first。

这意味着：

- OpenCode 的 agents、subagents、commands、variants、plugins 成为默认底座
- 强模型只在真正需要时才路由进去，而不是每轮对话都默认使用
- 规划阶段写出包含 acceptance criteria 的 `PLAN.md`
- `/spec` 把这些 criteria 变成测试锚点
- 实现阶段围绕计划和测试推进，而不是自由漂移
- Sentry MCP 保留为运行时证据层
- OpenSpec 和专家 skills 退回为可选扩展，而不是 baseline 必需品

## 结果

### 正面影响

- 常驻上下文更小
- ownership 系统更少重叠
- 规划和测试之间连接更直接
- 对外更容易解释
- 模型成本更容易控制

### 代价

native-first 方案没有那么“开箱即全家桶”。它要求你更认真地设计 commands 和 repo-local 规则，因为纪律被放回到了运行时附近，而不是继续外包给一个大型 overlay。
