# 2026-04 Native-First 收敛总结

## 问题

之前的五工具方案并非无效，但它的重叠已经开始带来明显成本：

- 常驻提示词太大
- 多个工具都在以不同方式强化规划纪律
- 对外解释这套栈，比私下使用它还难
- 强模型被不必要的 baseline 复杂度拖慢

## 研究过程

这次收敛主要经历了三步：

1. 先对已有五工具方案做源码级审计，搞清楚它们各自真正负责什么。
2. 做两轮 deep research，分别核验许可证、OpenCode 能力、模型成本和过时配置。
3. 围绕 OpenCode 原生原语重建环境，并在本地真实配置里完成验证。

## 关键发现

- OpenCode 本身已经支持 custom agents、subagents、variants、commands、plugins 和 OAuth MCP。
- 正确的权限配置面是 `permission`，旧的 `tools` 说法已经过时。
- 很多之前推荐的附加层要么高度重叠，要么会增加不必要的常驻提示词体积。
- 在当前订阅条件下，ChatGPT Pro + OpenCode 的 `openai/*` 路由改变了实现阶段的成本结构。
- 规划和 TDD 纪律最合适的落点，是 native commands + repo-local instructions，而不是再叠一个大 overlay。

## 最终方案

最终形成的栈是：

1. OpenCode 原生运行时负责 ownership 和路由
2. repo-local instructions 负责持久规则
3. 按需加载的可选 skills
4. 负责规划、测试、实现、review、verify 的命令流
5. 负责输出整理和连续性的轻量 plugins
6. Sentry MCP 和可选外部生命周期系统负责运行时真相和持久化工件

## 实际结果

当前工作流已经有了一条更清晰的主脊梁：

- `/plan` 用来澄清需求并写出 `PLAN.md`
- `/spec` 把 acceptance criteria 变成测试锚点
- `/implement` 围绕计划执行
- `/review` 和 `/verify` 完成闭环

这样既保留了旧栈最有价值的纪律感，又去掉了大量重复的机制层。
