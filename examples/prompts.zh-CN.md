# 示例提示词

这些提示词不是让你原样硬拷贝的，更适合根据自己的仓库结构、命名方式和路由规则做调整。

## 生命周期探索

- “我在想要不要加一个长任务 loop，先帮我分析取舍，不要实现。”
- “比较一下这个仓库里 agent ownership 的两种组织方式。”

预期 owner：`opsx-explore`

## 生命周期提案

- “为这套 OpenCode 工作流文档创建一个 tracked change。”
- “把这个仓库搭建思路整理成 proposal、design 和 tasks。”

预期 owner：`opsx-propose`

## 执行 active change

- “继续实现这个文档 change 里的剩余任务。”
- “把 workflow playbook 这条 change 的任务继续做下去。”

预期 owner：`opsx-apply`

## 小型局部工作

- “修一下 setup guide 里的 typo。”
- “把一个文件里的示例路径更新掉。”

预期 owner：OmO baseline execution

## 专家 overlay

- “把 Next.js 那一节写得更准确。” → `nextjs-15`
- “把 TypeScript 示例收紧一点。” → `typescript`
- “优化 Tailwind 指南。” → `tailwind-4`

## 运行时验证

- “看一下这个工作流改动是不是和最近的 Sentry issue 有关系。”
- “在最终定稿前，先检查 unresolved production errors。”

预期 overlay：Sentry MCP
