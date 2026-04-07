# 示例工作流与提示词

这些内容更适合作为路由示例，而不是原样硬拷贝的脚本。请根据自己的仓库、命名方式和工具链做调整。

## 需求还模糊时，先澄清再写代码

- “`/plan` 为这个仓库设计一份公开 setup guide。先追问，再写 `PLAN.md`。”
- “`/plan` 比较这个仓库里验证流程的两种组织方式，然后产出 acceptance criteria 和 implementation steps。”

预期 owner：`plan-deep` 上的 `/plan`

## 先把计划变成测试锚点

- “`/spec` 根据 `PLAN.md` 里的 acceptance criteria 生成 Vitest skeleton。”
- “`/spec` 为 `PLAN.md` 里下一个未完成步骤生成测试用例骨架。”

预期 owner：`/spec`

## 围绕计划执行

- “`/implement` 继续完成 `PLAN.md` 里下一个未完成的步骤。”
- “`/implement` 继续做 workflow docs 迁移，但不要偏离 acceptance criteria。”

预期 owner：`build` 或 `build-deep`

## 只有在确实值得时才切到 deep implementation

- “切到 `build-deep`，实现风险最高的迁移步骤。”
- “这个重构用 `build-deep` 做，但 scope 仍然只围绕当前 acceptance criteria。”

## 明确地做 review 和 verify

- “`/review` 审查这批 workflow 文档改动，看有没有误导性说明或回归。”
- “`/verify` 跑仓库检查，并解释失败原因。”

## 把运行时证据接进流程

- “看一下这个工作流结论有没有被最近的 Sentry issue 反驳。”
- “在最终定稿前，先检查 unresolved production errors。”

预期 overlay：Sentry MCP

## 只在明确有收益时才接入扩展

- “只有当 `PLAN.md` 不够承载长期变更工件时，才考虑接入 OpenSpec。”
- “只有当任务明确命中某个框架时，才加载对应 skill。”

## 提示词习惯

- 先说明你现在需要的是规划、测试设计、实现、review 还是 verify
- 如果知道相关文件或模块，尽量点明
- 明确约束和成功标准
- 当决策还没定时，主动要求比较 trade-off
