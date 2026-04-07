# 配置总览

这个仓库现在提供的是一整套更完整的模板，因为当前目标已经不是“描述思路”，而是“让别人能真正复现这套工作流”。

但这些文件仍然应该被改造后再使用，而不是原样硬拷。

## 模板树

```text
config/
├── opencode.template.json
├── AGENTS.template.md
├── ROUTING_POLICY.template.md          # 旧版 / 可选
├── ENV_SELF_CHECK_POLICY.template.md   # 旧版 / 可选
├── agents/
│   └── reviewer.template.md
├── commands/
│   ├── plan.template.md
│   ├── spec.template.md
│   ├── implement.template.md
│   ├── review.template.md
│   ├── verify.template.md
│   └── release.template.md
└── plugins/
    ├── smart-compaction.template.ts
    └── verify-gate.template.ts
```

## 各文件职责

### `config/opencode.template.json`

定义运行时基线：

- providers 和 model routing
- primary agents 和 subagents
- variants 和 compaction
- plugins
- MCP servers
- instruction 文件路径

这个模板有意使用了 JSONC 风格注释，因为 OpenCode 接受带注释的 `.json` 配置文件。如果你要用严格 JSON 工具处理它，需要先去掉注释。

### `config/AGENTS.template.md`

定义应该跟着仓库走的长期规则：

- 安全边界
- 代码质量约束
- 规划和 acceptance criteria 纪律
- verify / review 习惯

### `config/agents/reviewer.template.md`

定义一个只读 review subagent，以及更严格的 review 输出结构。

### `config/commands/*.template.md`

把日常工作流打包出来：

- `/plan`：交互式规划，并写 `PLAN.md`
- `/spec`：把 acceptance criteria 变成测试骨架
- `/implement`：围绕计划执行
- `/review`：产出结构化 review
- `/verify`：跑测试 / lint / type-check 并解释失败
- `/release`：发版前检查

### `config/plugins/*.template.ts`

让一些应该自动发生的行为不必每次都靠提示词提醒：

- 在 compaction 时保留关键上下文
- 在 `git commit` / `git push` 前提醒先验证

如果你同时使用 `opencode-snip` 和 allowlist 风格的 bash 权限，记得把 `snip ` 前缀形式也加入 allowlist，因为这个插件会在执行前改写命令。

### 旧版模板

`ROUTING_POLICY.template.md` 和 `ENV_SELF_CHECK_POLICY.template.md` 来自更早的五工具方案。它们现在被保留为历史参考，不是复现当前 native-first baseline 的必需部分。

## 你必须自己改的部分

- provider 授权和模型可用性
- 成本敏感的模型选择
- bash permission 规则
- 绝对路径或 instruction globs
- 项目自己的 instruction 文件
- 可选 skills 和 MCP 集成

最稳妥的适配方式，是先完整保留结构跑一次真实任务，再决定哪些部分应该缩减或扩展。
