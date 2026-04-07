# 栈演进时间线

这个仓库记录的是一条真实演进过的工作流，而不是一份凭空长出来的最终答案。保留这条时间线，是为了保留推理过程，而不是假装当前方案一开始就已经成熟。

## 时间线

| 时间 | 阶段 | 栈形态 | 变化原因 |
| --- | --- | --- | --- |
| 2026-03-22 | 初次收敛 | 五工具方案：OmO + OpenSpec + Superpowers + Gentleman skills + Sentry MCP | 需要更清晰的 owner / overlay 模型，以及一份可分享的基线 |
| 2026-03-28 | 面向公众发布 | 围绕五工具方案整理出的双路径公开文档 | 让原本只适合私人使用的工作流，变成外部读者也能理解的 playbook |
| 2026-04-06 | Native-first 收敛 | OpenCode agents + commands + plugins + 可选 skills / OpenSpec + Sentry MCP | 减少重叠、减轻提示词负担、避免模型变慢，同时保留规划与验证纪律 |

## 没变的部分

- 任意时刻只保留一个 primary owner
- overlay 只能提供增量价值，不能重复 ownership
- 验证应该依赖证据，而不是主观信心
- 运行时信号依然重要

## 真正变掉的部分

- baseline 从外部 overlay 转回 OpenCode 原生能力
- 规划变成了能写出 `PLAN.md` 的交互式 `/plan`
- TDD 锚点转移到了 `/spec`
- 重模型变成显式 deep mode，而不是无意中常驻
- OpenSpec 从必需层退回为可选扩展

## 继续阅读

- [2026-04 收敛总结](./2026-04-native-first-convergence.md)
- [决策 0002：native-first 收敛](../opencode/decisions/0002-native-first-convergence.md)
