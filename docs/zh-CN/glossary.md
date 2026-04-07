# 术语表

> **已废弃（2026-04）：** 这个文件描述的是更早阶段的五工具方案。当前推荐的 native-first 术语表请看 [`docs/zh-CN/opencode/glossary.md`](./opencode/glossary.md)。

## Oh My OpenCode（OmO）

这套栈里的编排底座，负责委派、工具调用、MCP 接入以及通用执行路由。

## OpenSpec

这套环境里负责 tracked work 生命周期的系统。

## `opsx-*`

当前激活的 OpenSpec 命令入口：

- `opsx-explore`
- `opsx-propose`
- `opsx-apply`
- `opsx-archive`

## Primary owner

某个任务在某一时刻唯一的主工作流所有者。

在这套栈里，一个任务同一时间只能有一个 primary owner。

## Overlay

可以提供辅助价值，但不会接管 ownership 的层。

典型例子包括 Superpowers、Gentleman skills 和 Sentry MCP。

## Superpowers

用于强化规划、验证、review 和执行质量的纪律 overlay。

## Gentleman skills

只在明确命中技术域时才加载的专家 overlay，例如 React、Next.js、TypeScript、Tailwind、Zod、GitHub PR 等。

## Sentry MCP

用于查看生产问题、根据运行时信号校验改动、降低虚假信心的运行时观察层。

## Routing policy

用于规定 ownership 层级和 overlay 使用边界的全局规则集。

## Environment self-check policy

用于检测环境漂移、重复 lifecycle 入口和 MCP / 配置问题的轻量审计策略，但它本身不是第二套路由系统。
