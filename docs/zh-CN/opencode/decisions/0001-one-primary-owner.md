# 决策 0001：每个任务只能有一个 Primary Owner

## 状态

Accepted

## 背景

这个环境里有多个系统都能提供价值，但如果它们同时争抢同一个任务的生命周期 authority，最后得到的通常不是质量，而是歧义。

## 决策

每个任务在任意时刻都只能有一个 primary owner。

其他系统可以作为 overlay 参与，但不能竞争 ownership。

在本仓库记录的 OpenCode-first 实现里：

- `opsx-*` 负责 tracked lifecycle
- OmO 负责编排和局部执行
- Superpowers、Gentleman skills、Sentry MCP 作为 overlay 出现

## 结果

### 正面影响

- 路由更清晰
- 流程重复更少
- 更容易向新读者解释

### 代价

这需要自律。很多时候让多个系统一起 co-own 会显得更强大，但实际通常只会更难维护。
