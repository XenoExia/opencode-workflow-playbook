<div align="center">

# opencode-workflow-playbook

**一套结构清晰的 OpenCode 工作流，用来把想法稳定地推进成可跟踪执行，而不丢掉路由清晰度。**

[English](./README.md) · [架构说明](./docs/zh-CN/architecture.md) · [安装说明](./docs/zh-CN/setup.md) · [示例提示词](./examples/prompts.zh-CN.md)

![状态](https://img.shields.io/badge/status-private%20draft-111827?style=flat-square)
![文档](https://img.shields.io/badge/docs-bilingual-2563eb?style=flat-square)
![工作流](https://img.shields.io/badge/workflow-spec--driven-0f766e?style=flat-square)
![执行纪律](https://img.shields.io/badge/discipline-superpowers-f59e0b?style=flat-square)
![运行时验证](https://img.shields.io/badge/runtime-sentry%20mcp-16a34a?style=flat-square)

</div>

> 这套栈以 **Oh My OpenCode** 为底座，以 **OpenSpec** 管理生命周期，以 **Superpowers** 强化执行纪律，用 **Gentleman skills** 提供专家能力，并通过 **Sentry MCP** 把运行时证据接进流程里。

> **当前状态：** 这是一个 private-first 的工作草稿版仓库。结构已经稳定到可以内部分享，后续会继续整理成适合公开开源的版本。

> [!IMPORTANT]
> 每个任务只能有一个 primary owner。其他层可以辅助，但不能争抢 ownership。

---

## 从哪里开始看

如果你是第一次打开这个仓库，可以按目标选择入口：

- **想理解模型** → [工作流栈](#工作流栈) 和 [工作流运行模型](#工作流运行模型)
- **想复现环境** → [`docs/zh-CN/setup.md`](./docs/zh-CN/setup.md)
- **想先懂术语** → [`docs/zh-CN/glossary.md`](./docs/zh-CN/glossary.md)
- **想直接看提示词** → [`examples/prompts.zh-CN.md`](./examples/prompts.zh-CN.md)

## 为什么做这个仓库

很多 AI 编码工作流最后会走向两个极端：

- 要么工具很多、能力很强，但整体 **失控且混乱**
- 要么流程很完整，但不同系统之间 **职责重叠**，最终越用越僵硬

这个仓库记录的，就是一套为了避开这两个极端而收敛出来的 OpenCode 工作流栈。

它适合已经在用 AI 编码工具、但希望进一步得到这些能力的人：

- tracked work 有明确生命周期 owner
- 执行更有纪律，但不会平白多出第二套流程
- 本地信心不够时，可以接入运行时真实证据

它的关键点是：

- **OpenSpec** 通过 `opsx-*` 拥有 tracked lifecycle
- **OmO** 拥有编排、委派、工具与 MCP 调用
- **Superpowers** 只强化执行纪律，而不与 lifecycle 抢 owner
- **Gentleman skills** 只在明确命中技术域时提供专家增强
- **Sentry MCP** 在本地信心不足时，提供运行时真实反馈

## 目录导航

- [工作流栈](#工作流栈)
- [快速开始](#快速开始)
- [运行模型](#运行模型)
- [示例流程](#示例流程)
- [仓库结构](#仓库结构)
- [采用路径](#采用路径)
- [常见问题](#常见问题)

## 工作流栈

| 层级 | 工具 | 角色 | 价值 |
| --- | --- | --- | --- |
| 编排底座 | Oh My OpenCode | agent 路由、委派、MCP 接入、执行基线 | 提供运行时能力 |
| 生命周期 owner | OpenSpec `opsx-*` | explore / propose / apply / archive | 让 tracked work 不漂移 |
| 纪律 overlay | Superpowers | 规划、验证、review loop | 防止执行松散 |
| 专家 overlay | Gentleman skills | React、Next.js、TypeScript、Tailwind、Zod、GitHub 工作流 | 提供技术域最佳实践 |
| 运行时验证 | Sentry MCP | 线上问题与运行时证据 | 用真实反馈校验改动 |

## 快速开始

> [!TIP]
> 大多数团队不需要一开始就装满整套栈。通常从 OmO + OpenSpec 两层开始，就已经很有价值了。

### 1. 先理解模型

建议先读：

- [`docs/zh-CN/architecture.md`](./docs/zh-CN/architecture.md)
- [`docs/zh-CN/setup.md`](./docs/zh-CN/setup.md)
- [`examples/prompts.zh-CN.md`](./examples/prompts.zh-CN.md)

### 2. 从模板配置起步

仓库里的 [`config/`](./config/) 目录提供了可复用的基线模板：

- `opencode.template.json`
- `ROUTING_POLICY.template.md`
- `ENV_SELF_CHECK_POLICY.template.md`

### 3. 牢记一个原则

这套栈最重要的规则是：

> 每个任务只允许一个 primary owner，其他层只在确实能提供不同价值时作为 overlay 参与。

## 工作流运行模型

在运行时，这套工作流的思路很简单：先选 owner，再按需加 overlay。不要一开始就把所有层都压上去。

```text
                 用户请求
                    │
                    ▼
         ┌──────────────────────────┐
         │  先选一个 primary owner  │
         └────────────┬─────────────┘
                      │
        ┌─────────────┼──────────────┐
        │             │              │
        ▼             ▼              ▼
     opsx-*        OmO baseline   overlays
   lifecycle        execution      （可选）
        │             │              │
        │             ├──────────────┼──────────────┐
        │             │              │              │
        ▼             ▼              ▼              ▼
   tracked work   小型局部任务   Superpowers   Gentleman
                                                  │
                                                  ▼
                                             Sentry MCP
                                             运行时真实反馈
```

### Ownership 规则

- `opsx-*` 是唯一的 OpenSpec 生命周期 owner
- OmO 是编排和执行底座
- overlay 可以辅助，但不能替代 lifecycle owner
- 如果 overlay 建议与 lifecycle 冲突，`opsx-*` 优先

## 示例流程

### 场景 1：探索一个非平凡想法

1. 从 `opsx-explore` 开始
2. 用 OmO 的 `explore` / `librarian` / `oracle` 做研究增强
3. 在用户明确要求实现之前，始终停留在 exploration 阶段

### 场景 2：把想法转成可执行 change

1. 使用 `opsx-propose`
2. 生成 proposal / design / tasks
3. 只有在明确要求执行时，才切到 `opsx-apply`

### 场景 3：验证一个有风险的实现

1. 仍然保持 `opsx-apply` 为 owner
2. 用 Superpowers 强化验证纪律
3. 根据技术栈加载相应 Gentleman skill
4. 在运行时证据重要时接入 Sentry MCP

## 采用路径

你不需要一次性把整套全装上。

更实际的做法，是从最少的层数开始，只在痛点真正出现时再加东西。

### 最小化采用

- 只使用 OmO 底座 —— 适合个人实验和轻量本地任务

### 结构化采用

- OmO + OpenSpec `opsx-*` —— 适合可重复、可追踪的任务执行

### 强纪律采用

- OmO + OpenSpec + Superpowers —— 适合质量漂移已经开始变贵的场景

### 专家增强采用

- OmO + OpenSpec + Superpowers + 有选择地安装 Gentleman skills —— 适合框架密集型仓库

### 加入运行时验证

- 当本地验证不够时，再接入 Sentry MCP，让生产/运行时证据参与判断

## 常见问题

<details>
<summary><strong>是不是每一层都必须装？</strong></summary>

不是。这套栈是可组合的。你可以先从 OmO + OpenSpec 开始，再按需增加 overlay。

</details>

<details>
<summary><strong>为什么保留 OpenSpec commands，却停用了重复的 skill 入口？</strong></summary>

因为两者表达的是同一套 lifecycle 语义。保留双入口只会让路由变得模糊，所以最终收敛成一条活跃路径。

</details>

<details>
<summary><strong>self-check policy 是做什么的？</strong></summary>

它用来检测 commands、skills、disabled-assets、MCP 认证以及重复 lifecycle 入口是否发生漂移，但它本身不是第二套路由系统。

</details>

<details>
<summary><strong>这个仓库更适合什么样的人？</strong></summary>

它更适合已经在使用 AI 编码工具，但希望把 ownership、执行纪律和运行时验证整理得更清楚的人，而不是想找一套“装上就自动完美”的神奇框架的人。

</details>

## 文档入口

- **中文阅读路径**
  - [架构说明](./docs/zh-CN/architecture.md)
  - [安装说明](./docs/zh-CN/setup.md)
  - [术语表](./docs/zh-CN/glossary.md)
  - [配置总览](./docs/zh-CN/config-overview.md)
  - [上下文记录](./docs/zh-CN/context-2026-03-22.md)
- **English reading path**
  - [Architecture](./docs/en/architecture.md)
  - [Setup](./docs/en/setup.md)
  - [Glossary](./docs/en/glossary.md)
  - [Config overview](./docs/en/config-overview.md)
  - [Context log](./docs/en/context-2026-03-22.md)

<details>
<summary><strong>仓库结构</strong></summary>

```text
.
├── README.md
├── README.zh-CN.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── config/
│   ├── opencode.template.json
│   ├── ROUTING_POLICY.template.md
│   └── ENV_SELF_CHECK_POLICY.template.md
├── docs/
│   ├── en/
│   └── zh-CN/
└── examples/
    ├── prompts.en.md
    └── prompts.zh-CN.md
```

</details>

## 参与与协作

这个仓库目前仍然是 private-first，但已经按公开协作的方向组织。贡献说明见 [CONTRIBUTING.md](./CONTRIBUTING.md)，协作行为规范见 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

## License

在仓库仍处于 private-first 草稿阶段时，License 暂时保持未定。
