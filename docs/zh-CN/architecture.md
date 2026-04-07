# 架构说明

> **已废弃（2026-04）：** 这个文件描述的是更早阶段的五工具方案。当前推荐的 native-first 架构请看 [`docs/zh-CN/opencode/architecture.md`](./opencode/architecture.md)。

## 总览

这个仓库记录的是一套偏工程化的 OpenCode 工作流栈，核心原则只有一句：

> 每个任务只有一个主 owner，其他系统只能作为 overlay 提供辅助能力。

整套栈分成五层：

| 层级 | 工具 | 职责 |
| --- | --- | --- |
| 编排底座 | Oh My OpenCode | agent 路由、委派、工具调用、MCP 使用 |
| 生命周期 owner | OpenSpec `opsx-*` 命令 | 跟踪式 change 的 explore / propose / apply / archive |
| 纪律 overlay | Superpowers | 规划、验证、复盘、执行纪律 |
| 专家 overlay | Gentleman skills | React、Next.js、TypeScript、Tailwind、Zod、GitHub 工作流 |
| 运行时验证 | Sentry MCP | 线上问题、运行时证据、改动后验证 |

## 核心模型

这套配置里最重要的设计，是把 **owner** 和 **overlay** 明确分开。

- `opsx-*` 是唯一的 OpenSpec 生命周期 owner。
- OmO 是执行和编排底座。
- Superpowers 提升执行质量，但不拥有生命周期切换权。
- Gentleman skills 只在明确命中技术域时加载。
- Sentry 只在运行时证据有价值时介入。

这样可以避免多套流程系统同时争抢同一个任务的控制权。

## 当前激活的生命周期入口

当前活跃的 OpenSpec 生命周期入口只有：

- `opsx-explore`
- `opsx-propose`
- `opsx-apply`
- `opsx-archive`

此前重复的 OpenSpec skill 入口已经在环境收敛时被刻意停用。

## 路由哲学

### 什么时候用 OpenSpec

- 任务需要作为 change 被持续跟踪
- 需要 proposal / design / tasks 这些持久工件
- 用户明确处在 tracked lifecycle 中

### 什么时候用 OmO

- 任务很小、很局部
- 工作并不明显需要持久化的 change 工件
- 需要的是 agent / MCP / 工具能力，而不是生命周期管理

### 什么时候上 overlay

- 需要更强的规划与验证纪律 → Superpowers
- 需要框架级最佳实践 → Gentleman skills
- 需要运行时和线上证据 → Sentry MCP

## 为什么这套栈有效

因为每一层都在解决不同问题：

- OmO 提供执行能力
- OpenSpec 提供生命周期结构
- Superpowers 提供纪律
- Gentleman skills 提供专业知识
- Sentry 提供真实世界反馈

最终形成的是一套日常可用、复杂任务也不容易失控的 AI 编码工作流。
