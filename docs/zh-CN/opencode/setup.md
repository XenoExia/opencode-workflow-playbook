# OpenCode-First 安装方式

## 两种采用路径

大多数读者不应该一开始就把整套栈全装上。更合理的做法，是先选一条路径。

### 最小路径

适合只想先得到一个更清晰的 OpenCode 工作流：

1. 安装 OpenCode
2. 加入 Oh My OpenCode
3. 配置 routing policy
4. 如果需要 tracked lifecycle，再加入 OpenSpec 的 `opsx-*`

### 完整路径

适合想复现本仓库这套实现：

1. 安装并配置 OpenCode
2. 接入 Oh My OpenCode
3. 接入 Superpowers
4. 安装 OpenSpec 并暴露 `opsx-*`
5. 只安装真正需要的 Gentleman skills
6. 配置并授权 Sentry MCP
7. 加入 routing 和 environment self-check 指令

## 推荐目录结构

```text
~/.config/opencode/
├── opencode.json
├── ROUTING_POLICY.md
├── ENV_SELF_CHECK_POLICY.md
├── commands/
│   ├── opsx-apply.md
│   ├── opsx-archive.md
│   ├── opsx-explore.md
│   └── opsx-propose.md
└── disabled-assets/

~/.claude/skills/
├── github-pr/
├── nextjs-15/
├── react-19/
├── tailwind-4/
├── typescript/
└── zod-4/
```

## 一个关键收敛规则

不要同时激活 command 版和 skill 版的 OpenSpec 生命周期入口。

在这套实现里，command 路径是权威，重复的 skill 路径保持停用。
