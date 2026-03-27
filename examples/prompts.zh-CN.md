# 示例工作流与提示词

这些内容更适合被当成路由示例，而不是原样硬拷贝的脚本。请根据自己的仓库、命名方式和工具链做调整。

## 先探索，再决定方向

- “我在考虑要不要加一个长任务 loop，先分析取舍，不要实现。”
- “比较这个仓库里 agent ownership 的两种组织方式，并给出推荐。”

预期 owner：`opsx-explore`

## 把模糊想法转成 tracked work

- “为我们的 AI 协作交付流程创建一个 tracked change。”
- “把这个仓库搭建思路整理成 proposal、design 和 task list。”

预期 owner：`opsx-propose`

## 继续一个已经批准的 change

- “继续实现这个文档 change 的剩余任务。”
- “把 workflow playbook 这条 change 继续做下去。”

预期 owner：`opsx-apply`

## 把小事留在局部执行

- “修一下 setup guide 里的 typo。”
- “把一个文件里的示例路径更新掉。”

预期 owner：OmO baseline execution

## 只在有明确收益时加载专家 overlay

- “把 Next.js 那一节写得更准确。” → `nextjs-15`
- “把 TypeScript 示例收紧一点。” → `typescript`
- “优化 Tailwind 指南。” → `tailwind-4`

## 把运行时证据接进流程

- “看一下这个工作流改动是不是和最近的 Sentry issue 有关系。”
- “在最终定稿前，先检查 unresolved production errors。”

预期 overlay：Sentry MCP

## 提示词习惯

- 说明你现在需要的是探索、设计、实现还是 review
- 如果知道相关文件或模块，尽量点明
- 明确约束和成功标准
- 当决策还没定时，主动要求比较 trade-off
