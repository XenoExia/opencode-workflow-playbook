# 工作流：`/plan` -> `/spec` -> `/implement`

## 为什么要有这条链路

这份仓库当前推荐的交付主链，主要是为了避免两个高频失败模式：

- 需求还没澄清就开始写代码
- 中途没有明确锚点，结果任务越做越散

解决方式就是把规划工件和测试锚点都显式写出来。

## 阶段 1：`/plan`

当任务不 trivial，或者需求还模糊时，先用 `/plan`。

预期行为：

- 先读相关代码和文档
- 如果有关键歧义，先追问
- 把 scope、constraints、成功条件收敛清楚
- 写出或更新 `PLAN.md`

`PLAN.md` 至少应该包含：

- problem
- goals
- non-goals
- constraints
- open questions
- acceptance criteria
- test plan
- implementation steps

## 阶段 2：`/spec`

当 `PLAN.md` 稳定后，再运行 `/spec`。

预期行为：

- 读取 `PLAN.md`
- 把 acceptance criteria 映射成测试用例
- 生成或更新 Vitest 测试骨架
- 如果实现细节还没定，就先保留 skeleton 和 TODO 占位

这一步的作用，是把规划真正转成可执行锚点。

## 阶段 3：`/implement`

当计划和测试锚点都存在后，再进入 `/implement`。

预期行为：

- 改代码前先读 `PLAN.md`
- 找到当前还没完成的 step
- 围绕对应 acceptance criteria 来实现
- 在同一个工作单元里同步补测试
- 步骤完成后更新 `PLAN.md`

如果 `PLAN.md` 已经存在，但匹配的测试还不存在，这条命令应该停下来，先问要不要跑 `/spec`。

## 阶段 4：`/review` 和 `/verify`

实现完成后：

- `/review` 检查质量、风险、安全和可维护性
- `/verify` 跑测试、lint、type-check，并解释失败原因

## 为什么它优于自由发挥式实现

这条链路的目标不是增加流程感，而是保证连续性。

`PLAN.md` 让长任务在多轮会话里也不容易散掉。acceptance criteria 让任务始终可测试。`/spec` 和 `/verify` 则负责防止实现中途滑向一堆半成品。
