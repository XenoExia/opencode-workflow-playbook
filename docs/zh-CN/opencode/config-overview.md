# 配置总览

这个仓库提供了一组体量很小的模板，目标不是让你直接硬拷贝，而是让你更容易看出哪些部分必须自己改。

## 文件

### `config/opencode.template.json`

用来定义：

- 主模型与小模型
- 插件
- MCP 服务
- 全局 instruction 文件

### `config/ROUTING_POLICY.template.md`

用来定义：

- ownership 层级
- 哪些系统只能做 overlay
- tie-break 的优先顺序

### `config/ENV_SELF_CHECK_POLICY.template.md`

用来定义：

- 什么时候做环境自检
- 哪些配置面需要检查
- 什么算 critical drift

## 你必须自己改的部分

- 绝对路径
- provider / model 设置
- plugin 选择
- MCP 配置
- 团队自己的路由约束
