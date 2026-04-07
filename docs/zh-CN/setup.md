# 安装说明

> **已废弃（2026-04）：** 这个文件描述的是更早阶段的五工具方案，请不要把它当成新的安装入口。当前推荐的 native-first 安装方式请看 [`docs/zh-CN/opencode/setup.md`](./opencode/setup.md)。

## 这个仓库记录了什么

这个 playbook 记录的是一套已经收敛好的 OpenCode 环境，包括：

- OmO 作为编排底座
- OpenSpec 的 `opsx-*` 生命周期命令
- Superpowers 作为纪律 overlay
- Gentleman 的专家 skills
- Sentry MCP 作为运行时验证层
- 一份路由 policy 和一份轻量环境自检 policy

## 推荐安装顺序

1. 安装并配置 OpenCode。
2. 接入 Oh My OpenCode。
3. 接入 Superpowers。
4. 安装 OpenSpec，并暴露 `opsx-*` 生命周期命令。
5. 只安装你实际会用到的 Gentleman skills。
6. 配置并授权 Sentry MCP。
7. 加入全局 routing / self-check 指令文件。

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

不要同时激活 OpenSpec 的 command 入口和 skill 入口。

在这套环境里，command 路径才是权威生命周期入口，重复的 OpenSpec skill 路径保持停用状态。

## 本仓库中的模板文件

`config/` 目录里放的是可分享的基线配置：

- `opencode.template.json`
- `ROUTING_POLICY.template.md`
- `ENV_SELF_CHECK_POLICY.template.md`

你只需要把绝对路径、模型 / provider 设置和插件清单替换成自己的环境即可。
