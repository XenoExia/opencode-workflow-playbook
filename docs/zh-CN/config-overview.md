# 配置总览

> **已废弃（2026-04）：** 这个文件描述的是更早阶段的五工具方案。当前推荐的 native-first 配置说明请看 [`docs/zh-CN/opencode/config-overview.md`](./opencode/config-overview.md)。

这个仓库提供了一组模板文件，方便你复现这里记录的工作流。

## 文件说明

### `config/opencode.template.json`

这是 OpenCode 的基础配置模板。

它主要用来定义：

- 你的模型与 provider 选择
- 已安装插件
- MCP 服务
- 全局加载的 instruction 文件

### `config/ROUTING_POLICY.template.md`

这是路由权威规则模板。

它适合用来定义：

- 谁拥有 lifecycle work
- 哪些层只能作为 overlay
- 多条可能路径之间如何 tie-break

### `config/ENV_SELF_CHECK_POLICY.template.md`

这是环境漂移检测模板。

它适合用来定义：

- 什么时候应该做环境检查
- 哪些目录和配置面是关键
- 什么情况算 critical drift

## 定制建议

当你把这些文件迁移到自己的环境时，建议至少做这几件事：

- 替换绝对路径
- 替换模型 / provider 配置
- 明确 ownership 语义
- 避免重复 lifecycle 入口
- 保持 self-check 规则轻量且事件驱动
