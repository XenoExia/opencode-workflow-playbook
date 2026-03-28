# OpenCode-First 架构

## 总览

这个仓库记录的具体实现，是一套 OpenCode-first 工作流栈。它的核心规则只有一句：

> 每个任务只有一个 primary owner，其他层只能作为 overlay 提供纪律、专业知识或运行时证据。

## 分层

| 层级 | 工具 | 职责 |
| --- | --- | --- |
| 编排底座 | Oh My OpenCode | agent 路由、委派、工具调用、MCP 使用 |
| 生命周期 owner | OpenSpec `opsx-*` | tracked work 的 explore / propose / apply / archive |
| 纪律 overlay | Superpowers | 规划、验证、执行纪律 |
| 专家 overlay | Gentleman skills | 只在明确命中技术域时提供框架级指导 |
| 运行时验证 | Sentry MCP | 线上问题、运行时证据、改动后验证 |

## 为什么要这样拆

目标不是堆更多工具，而是减少歧义。

- `opsx-*` 管 tracked lifecycle
- OmO 管编排和局部执行
- Superpowers 强化纪律，但不改 ownership
- Gentleman skills 只在需要时加载
- Sentry 在本地信心不够时提供运行时证据

## 它避免了什么失败模式

最贵的工作流 bug 往往不是少一个工具，而是 authority 重复。

如果多个系统都试图管理同一个生命周期，最终通常只会带来漂移和冲突。这套架构的目标就是把这种重复 authority 消掉。
