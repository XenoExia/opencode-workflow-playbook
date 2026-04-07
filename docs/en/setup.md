# Setup Guide

> **Deprecated (2026-04):** This file describes the earlier five-tool stack. Do not use it for a fresh setup. See the [current setup guide](../opencode/setup.md) for the native-first baseline.

## What this repository captures

This playbook captures a converged OpenCode setup with:

- Oh My OpenCode as the orchestration baseline
- OpenSpec lifecycle commands via `opsx-*`
- Superpowers as a discipline overlay
- Gentleman specialist skills
- Sentry MCP for runtime validation
- a routing policy plus a lightweight environment self-check policy

## Recommended installation order

1. Install and configure OpenCode.
2. Add Oh My OpenCode.
3. Add Superpowers.
4. Install OpenSpec and expose the `opsx-*` lifecycle commands.
5. Install only the Gentleman skills you actually use.
6. Configure Sentry MCP and authenticate it.
7. Add global instruction files for routing and self-checks.

## Suggested directory layout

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

## Important convergence rule

Do not keep both command-based and skill-based OpenSpec lifecycle entry points active at the same time.

In this setup, the command path is the authority and duplicate OpenSpec skill paths stay disabled.

## Template files in this repository

Use the `config/` directory as the shareable baseline:

- `opencode.template.json`
- `ROUTING_POLICY.template.md`
- `ENV_SELF_CHECK_POLICY.template.md`

Adapt absolute paths, model/provider settings, and installed plugins to your own environment.
