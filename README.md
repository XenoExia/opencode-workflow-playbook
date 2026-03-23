<div align="center">

# opencode-workflow-playbook

**A structured OpenCode workflow for turning ideas into tracked execution without losing routing clarity.**

[简体中文](./README.zh-CN.md) · [Architecture](./docs/en/architecture.md) · [Setup](./docs/en/setup.md) · [Example Prompts](./examples/prompts.en.md)

![Status](https://img.shields.io/badge/status-private%20draft-111827?style=flat-square)
![Docs](https://img.shields.io/badge/docs-bilingual-2563eb?style=flat-square)
![Workflow](https://img.shields.io/badge/workflow-spec--driven-0f766e?style=flat-square)
![Execution](https://img.shields.io/badge/discipline-superpowers-f59e0b?style=flat-square)
![Validation](https://img.shields.io/badge/runtime-sentry%20mcp-16a34a?style=flat-square)

</div>

> Built around **Oh My OpenCode**, structured by **OpenSpec**, hardened by **Superpowers**, extended by **Gentleman skills**, and validated with **Sentry MCP**.

> **Status:** private-first working draft. The structure is stable enough to share internally now and is being shaped for a later public open-source release.

> [!IMPORTANT]
> One primary owner per task. Other layers may assist, but they do not compete for ownership.

---

## Start here

Choose the path that matches what you need:

- **Understand the model** → [Workflow stack](#workflow-stack) and [Operating model](#operating-model)
- **Reproduce the setup** → [`docs/en/setup.md`](./docs/en/setup.md)
- **Learn the terminology** → [`docs/en/glossary.md`](./docs/en/glossary.md)
- **Adapt the prompts** → [`examples/prompts.en.md`](./examples/prompts.en.md)

## Why this repo

Most AI coding setups fail in one of two ways:

- they become **powerful but chaotic**, with too many agents and no ownership model
- or they become **structured but rigid**, with process duplicated across multiple tools

This repository documents a workflow stack designed to avoid both failure modes.

It is for people who already use AI coding tools and want:

- a clear lifecycle owner for tracked work
- stronger execution discipline without duplicate process
- runtime validation when local confidence is not enough

It captures a converged OpenCode setup where:

- **OpenSpec** owns tracked lifecycle work through `opsx-*`
- **Oh My OpenCode** owns orchestration, delegation, and tool/MCP execution
- **Superpowers** strengthens execution discipline instead of competing for ownership
- **Gentleman skills** provide framework-level expertise only when needed
- **Sentry MCP** brings runtime truth into the loop when local confidence is not enough

## Table of contents

- [Workflow stack](#workflow-stack)
- [Quick start](#quick-start)
- [Operating model](#operating-model)
- [Example flow](#example-flow)
- [Repository map](#repository-map)
- [Adoption paths](#adoption-paths)
- [FAQ](#faq)

## Workflow stack

| Layer | Tooling | Role | Why it matters |
| --- | --- | --- | --- |
| Orchestration baseline | Oh My OpenCode | Agent routing, delegation, MCP access, execution baseline | Gives the stack runtime power |
| Lifecycle owner | OpenSpec via `opsx-*` | Explore, propose, apply, archive | Keeps tracked work coherent |
| Discipline overlay | Superpowers | Planning rigor, verification, review loops | Prevents sloppy execution |
| Specialist overlays | Gentleman skills | React, Next.js, TypeScript, Tailwind, Zod, GitHub workflow | Adds domain-specific best practices |
| Runtime validation | Sentry MCP | Production issues and runtime evidence | Validates work against reality |

## Quick start

> [!TIP]
> Most teams should start with two layers, not five: OmO for orchestration, plus OpenSpec for tracked lifecycle work.

### 1. Understand the model

Read these first:

- [`docs/en/architecture.md`](./docs/en/architecture.md)
- [`docs/en/setup.md`](./docs/en/setup.md)
- [`examples/prompts.en.md`](./examples/prompts.en.md)

### 2. Copy the baseline configuration

Use the shareable templates in [`config/`](./config/):

- `opencode.template.json`
- `ROUTING_POLICY.template.md`
- `ENV_SELF_CHECK_POLICY.template.md`

### 3. Keep one owner

The core rule of this stack is simple:

> one primary owner per task, optional overlays only when they add a different kind of value.

## Operating model

At runtime, the workflow stays simple: pick one owner first, then add overlays only when they contribute a different kind of value.

```text
               user request
                    │
                    ▼
        ┌──────────────────────────┐
        │ choose one primary owner │
        └────────────┬─────────────┘
                     │
       ┌─────────────┼──────────────┐
       │             │              │
       ▼             ▼              ▼
   opsx-*         OmO baseline   overlays
  lifecycle       execution      (optional)
       │             │              │
       │             ├──────────────┼──────────────┐
       │             │              │              │
       ▼             ▼              ▼              ▼
 tracked work   small local     Superpowers    Gentleman
                tasks           discipline     specialization
                                                  │
                                                  ▼
                                             Sentry MCP
                                           runtime truth
```

### Ownership rules

- `opsx-*` is the **only** OpenSpec lifecycle owner
- OmO is the orchestration and execution baseline
- overlays may assist, but they do not replace lifecycle ownership
- if lifecycle ownership conflicts with overlay guidance, `opsx-*` wins

## Example flow

### Case 1 — exploring a non-trivial idea

1. Start with `opsx-explore`
2. Use OmO `explore` / `librarian` / `oracle` as research overlays
3. Stay in exploration until the user explicitly asks to implement

### Case 2 — turning an idea into tracked execution

1. Use `opsx-propose`
2. Generate proposal / design / tasks
3. Move to `opsx-apply` only when execution is requested

### Case 3 — validating a risky implementation

1. Keep `opsx-apply` as the owner
2. Use Superpowers for verification discipline
3. Pull in the relevant Gentleman skill for framework-specific quality
4. Use Sentry MCP when runtime evidence matters

## Adoption paths

You do not need to adopt everything at once.

Most teams should begin with a small, legible stack and only add layers when the pain is real.

### Minimal

- OmO baseline only — good for solo experimentation and lightweight local work

### Structured

- OmO + OpenSpec lifecycle via `opsx-*` — good for repeatable, tracked execution

### Disciplined

- OmO + OpenSpec + Superpowers — good when quality drift starts becoming expensive

### Specialist-ready

- OmO + OpenSpec + Superpowers + selected Gentleman skills — good for framework-heavy repositories

### Runtime-aware

- add Sentry MCP when local confidence is not enough and production evidence should shape decisions

## FAQ

<details>
<summary><strong>Do I need every layer?</strong></summary>

No. The stack is intentionally composable. You can start with OmO + OpenSpec and add overlays later.

</details>

<details>
<summary><strong>Why keep OpenSpec command paths but disable the duplicate skill paths?</strong></summary>

Because they represented the same lifecycle semantics through two active entry points. Converging to one active path reduces ambiguity and keeps routing durable.

</details>

<details>
<summary><strong>What is the self-check policy for?</strong></summary>

It detects drift in commands, skills, disabled assets, MCP auth, and duplicate lifecycle entry points without becoming a second routing system.

</details>

<details>
<summary><strong>Who is this repo for?</strong></summary>

It is for people who already use AI coding tools and want a cleaner ownership model, better execution discipline, and a workflow stack that stays composable instead of collapsing into duplicate process.

</details>

## Documentation

- **Read in English**
  - [Architecture](./docs/en/architecture.md)
  - [Setup](./docs/en/setup.md)
  - [Glossary](./docs/en/glossary.md)
  - [Config overview](./docs/en/config-overview.md)
  - [Context log](./docs/en/context-2026-03-22.md)
- **Read in Chinese**
  - [架构说明](./docs/zh-CN/architecture.md)
  - [安装说明](./docs/zh-CN/setup.md)
  - [术语表](./docs/zh-CN/glossary.md)
  - [配置总览](./docs/zh-CN/config-overview.md)
  - [上下文记录](./docs/zh-CN/context-2026-03-22.md)

<details>
<summary><strong>Repository map</strong></summary>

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

## Contributing

Private-first today, public-friendly by design. See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution expectations and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) for collaboration norms.

## License

License is intentionally undecided while the repository remains in private-first draft mode.
