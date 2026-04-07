# 工作流：模型路由

## 原则

尽量使用“够用但更便宜”的模型，只有在当前阶段确实需要更强推理时，才切到重模型。

这套栈会刻意把日常执行和深度推理分开。

## Primary agents

| Agent | Model | 典型用途 |
| --- | --- | --- |
| `build` | `openai/gpt-5.3-codex` | 默认实现、日常编码、快速迭代 |
| `plan` | `github-copilot/claude-sonnet-4.6` | 常规规划、分析、架构讨论 |
| `build-deep` | `openai/gpt-5.4` | 更难的实现、更重的推理、高风险改动 |
| `plan-deep` | `github-copilot/claude-opus-4.6` | 需求澄清、复杂规划、面向用户的高质量文本输出 |

## Subagents

| Subagent | Model | 角色 |
| --- | --- | --- |
| `explore` | `github-copilot/gemini-3-flash-preview` | 快速只读探索 |
| `general` | `github-copilot/gpt-5-mini` | 便宜的通用辅助任务 |
| `reviewer` | `github-copilot/claude-sonnet-4.6` | 代码审查和风险判断 |

## 命令路由

| Command | 模型策略 | 原因 |
| --- | --- | --- |
| `/plan` | `claude-opus-4.6` | 交互式规划和更好的文本输出 |
| `/spec` | `gpt-5.4` | 更稳地把 acceptance criteria 转成测试骨架 |
| `/implement` | `gpt-5.3-codex` | 默认实现主力 |
| `/review` | reviewer subagent | 更稳定的审查输出 |
| `/verify` | `gpt-5.4` | 更强的失败诊断能力 |

## 一个简单的使用准则

- 大多数编码工作都停留在 `build`
- 只有实现真的变难时，再切到 `build-deep`
- 一般设计讨论用 `plan`
- 当问题还很模糊、风险很高、或者文本质量很重要时，用 `plan-deep` 或直接 `/plan`

这样可以让默认体验保持快速，同时在关键时刻仍然能调用更强推理。

在直接复制模板前，记得先核对你的 provider 里这些模型 ID 是否真实可用。
