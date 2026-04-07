# 决策 0001：每个任务只能有一个 Primary Owner

## 状态

Accepted

## 背景

这个环境里有多个系统都能提供价值，但如果它们同时争抢同一个任务的生命周期 authority，最后得到的通常不是质量，而是歧义。

## 决策

每个任务在任意时刻都只能有一个 primary owner。

其他系统可以作为 overlay 参与，但不能竞争 ownership。

在本仓库记录的 OpenCode-first 实现里：

- 当前激活的 primary agent 默认负责当前阶段
- `/plan`、`/spec`、`/implement`、`/review`、`/verify` 这类显式命令可以把某个阶段有意绑定到更强或更窄的 owner
- subagent 负责窄职责辅助，但不会和 owner 共管任务
- Sentry MCP 和可选 skills 作为 overlay 参与
- OpenSpec 这类外部生命周期系统如果要接入，也必须是显式、非重复的角色

## 结果

### 正面影响

- 路由更清晰
- 流程重复更少
- 更容易向新读者解释
- 规划、测试、实现、验证之间的交接更清楚

### 代价

这需要自律。很多时候让多个系统一起 co-own 会显得更强大，但实际通常只会更难维护。
