<div align="center">

# opencode-workflow-playbook

**An opinionated OpenCode workflow stack for spec-driven delivery, disciplined execution, specialist augmentation, and runtime validation.**

[简体中文](./README.zh-CN.md) · [Architecture](./docs/en/architecture.md) · [Setup](./docs/en/setup.md) · [Example Prompts](./examples/prompts.en.md)

![Status](https://img.shields.io/badge/status-private%20draft-111827?style=flat-square)
![Docs](https://img.shields.io/badge/docs-bilingual-2563eb?style=flat-square)
![Workflow](https://img.shields.io/badge/workflow-spec--driven-0f766e?style=flat-square)
![Execution](https://img.shields.io/badge/discipline-superpowers-f59e0b?style=flat-square)
![Validation](https://img.shields.io/badge/runtime-sentry%20mcp-16a34a?style=flat-square)

</div>

> Built around **Oh My OpenCode**, structured by **OpenSpec**, hardened by **Superpowers**, extended by **Gentleman skills**, and validated with **Sentry MCP**.

> **Status:** private-first working draft. The structure is stable enough to share internally now and is being shaped for a later public open-source release.

---

## Start here

If you are reading this repo for the first time, use this order:

1. Read [Workflow stack](#workflow-stack) for the mental model
2. Read [Operating model](#operating-model) to understand ownership and overlays
3. Read [`docs/en/setup.md`](./docs/en/setup.md) if you want to reproduce the setup
4. Read [`examples/prompts.en.md`](./examples/prompts.en.md) for practical usage patterns

## Why this repo

Most AI coding setups fail in one of two ways:

- they become **powerful but chaotic**, with too many agents and no ownership model
- or they become **structured but rigid**, with process duplicated across multiple tools

This repository documents a workflow stack designed to avoid both failure modes.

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

## Repository map

```text
.
├── README.md
├── README.zh-CN.md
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

## Adoption paths

You do not need to adopt everything at once.

### Minimal

- OmO baseline only

### Structured

- OmO + OpenSpec lifecycle via `opsx-*`

### Disciplined

- OmO + OpenSpec + Superpowers

### Specialist-ready

- OmO + OpenSpec + Superpowers + selected Gentleman skills

### Runtime-aware

- add Sentry MCP when local confidence is not enough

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

## Documentation

- English architecture: [`docs/en/architecture.md`](./docs/en/architecture.md)
- English setup: [`docs/en/setup.md`](./docs/en/setup.md)
- English context log: [`docs/en/context-2026-03-22.md`](./docs/en/context-2026-03-22.md)
- Chinese architecture: [`docs/zh-CN/architecture.md`](./docs/zh-CN/architecture.md)
- Chinese setup: [`docs/zh-CN/setup.md`](./docs/zh-CN/setup.md)
- Chinese context log: [`docs/zh-CN/context-2026-03-22.md`](./docs/zh-CN/context-2026-03-22.md)

## License

License selection is intentionally left open until the repository is ready to be published publicly.
