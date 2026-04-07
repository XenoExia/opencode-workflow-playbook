# 术语表

## Primary agent

可以直接通过 Tab 切换的顶层 OpenCode agent，例如 `build`、`plan`、`build-deep`、`plan-deep`。

## Primary owner

当前任务阶段唯一负责的工作流 authority。

在这套栈里，owner 通常由当前激活的 primary agent 或显式命令（如 `/plan`、`/implement`）来表达。

## Subagent

为特定窄职责服务的辅助 agent，例如探索代码结构或做 review。

Subagent 可以帮助 owner，但不会和 owner 共管任务。

## Deep mode

有意保留给更难任务使用的强模型路径，通常更慢、更贵，但推理质量更高。

例如 `build-deep` 和 `plan-deep`。

## `PLAN.md`

在 `/plan` 阶段生成的 repo-local 计划工件。

里面会记录 goals、constraints、acceptance criteria、test plan 和 implementation steps。

## Acceptance criteria

用自然语言写出的通过条件，用来把规划变成可测试的约束。

它是 `/plan` 和 `/spec` 之间的桥梁。

## `/spec`

把 `PLAN.md` 里的 acceptance criteria 转换成 Vitest 测试骨架的命令。

## Overlay

能提供辅助价值，但不接管 ownership 的层。

例如可选 skills 或 Sentry MCP。

## Optional skill

只在任务明确命中某个框架或领域时才加载的技能。

它不是这份仓库当前推荐方案的 baseline。

## Sentry MCP

用于查看线上问题、用运行时信号校验改动、减少虚假信心的运行时观察层。

## OpenSpec

一个可选的生命周期系统。如果你需要 proposal / spec / task 这类更持久的变更工件，它仍然有价值。

但当前这份仓库默认推荐的栈已经不再依赖它。

## 旧版五工具方案

本仓库更早阶段探索过的方案：Oh My OpenCode、OpenSpec、Superpowers、Gentleman skills 和 Sentry MCP。

它依然有历史价值，但已经不是当前默认推荐方案。
