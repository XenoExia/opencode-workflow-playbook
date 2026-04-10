# OpenCode-First 安装方式

## 这个仓库现在记录了什么

这个 playbook 现在记录的是一套已经收敛好的 OpenCode 环境，包括：

- 区分轻量日常工作和深度工作的 primary agents
- 用 commands 驱动的规划、TDD 锚定、实现、review 和 verify
- 用 `PLAN.md` 持久化非 trivial 任务的契约
- 两个本地 plugins
- Sentry MCP 作为运行时证据层
- skills 和 OpenSpec 都保留为可选扩展，而不是 baseline 必需品

## 两种采用路径

### 最小路径

适合你只想先拿到这套规划和执行模型：

1. 安装并配置 OpenCode。
2. 复制 `config/opencode.template.json`、`config/AGENTS.template.md` 和 `config/agents/reviewer.template.md`。
3. 先接入 `/plan`、`/spec`、`/implement`、`/review`、`/verify` 这几条命令模板。
4. 需要运行时证据时，再补 Sentry MCP。

### 完整路径

适合你想尽量复现本仓库的整套实现：

1. 安装并配置 OpenCode。
2. 同时配置 `openai` 和 `github-copilot` providers。
3. 把 `config/` 里的完整模板集复制进去。
4. 用本地命令模式配置并授权 Sentry MCP。
   可以运行 `sentry-mcp auth login`，或者在启动 OpenCode 的环境里提供 `SENTRY_ACCESS_TOKEN`。
5. 只有在明确命中技术域时，才额外安装 skills。
6. 只有在你需要比 `PLAN.md` 更完整的 change 生命周期时，才接入 OpenSpec。

在最终定稿前，请先确认配置里使用的模型 ID 确实存在于你的 provider 环境中。这份仓库记录的是一个在 2026-04 验证过的 baseline，不是所有 provider 都通用的 slug 列表。

## 推荐目录结构

```text
~/.config/opencode/
├── opencode.json
├── package.json
└── node_modules/

~/.opencode/
├── agents/
│   └── reviewer.md
├── commands/
│   ├── plan.md
│   ├── spec.md
│   ├── implement.md
│   ├── review.md
│   ├── verify.md
│   └── release.md
└── plugins/
    ├── smart-compaction.ts
    └── verify-gate.ts

~/projects/my-repo/
├── AGENTS.md
└── PLAN.md
```

`PLAN.md` 是 repo-local 的任务工件，不应该作为全局默认文件常驻在用户目录里。

## 推荐安装顺序

1. 安装 OpenCode，并完成 providers 授权。
2. 复制 `opencode.template.json` 以及 agents / commands / plugins 模板。
3. 在 `opencode.json` 里把 `mcp.sentry` 配成调用本地 `sentry-mcp` 命令，再通过 `sentry-mcp auth login` 或 `SENTRY_ACCESS_TOKEN` 完成授权。
4. 做一次小型 smoke test：切换 agent，执行 `/plan`，确认 `PLAN.md` 能正常写出。
5. 先实际用一段时间，再补可选 skills。

## 收敛规则

- 规划和执行的 baseline 只能有一套。
- 可选 skills 不能偷偷改写你的 routing 规则。
- 如果你要接入 OpenSpec，请把它当成显式扩展，而不是 `/plan` 和 `/spec` 的隐形重复入口。

## 本仓库里的模板文件

`config/` 目录里当前可直接复用的基线包括：

- `opencode.template.json`
- `AGENTS.template.md`
- `agents/reviewer.template.md`
- `commands/*.template.md`
- `plugins/*.template.ts`

旧版的 routing / environment-check 模板仍然保留在 `config/ROUTING_POLICY.template.md` 和 `config/ENV_SELF_CHECK_POLICY.template.md` 中，作为历史参考存在，但已经不是这套 baseline 的必需部分。
