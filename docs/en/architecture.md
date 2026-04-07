# Architecture

> **Deprecated (2026-04):** This file describes the earlier five-tool stack. See the [current architecture](../opencode/architecture.md) for the native-first baseline.

## Overview

This repository documents an opinionated OpenCode workflow stack built around a single principle:

> one primary owner per task, with optional overlays for discipline, specialization, and runtime validation.

The stack is organized into five layers:

| Layer | Tooling | Responsibility |
| --- | --- | --- |
| Orchestration baseline | Oh My OpenCode | Agent routing, delegation, tool access, MCP usage |
| Lifecycle owner | OpenSpec via `opsx-*` commands | Explore, propose, apply, and archive tracked changes |
| Discipline overlay | Superpowers | Planning rigor, verification discipline, review loops |
| Specialist overlays | Gentleman skills | React, Next.js, TypeScript, Tailwind, Zod, GitHub workflows |
| Runtime validation | Sentry MCP | Production issues, runtime evidence, post-change validation |

## Core Model

The most important design choice in this setup is **ownership separation**.

- `opsx-*` is the only OpenSpec lifecycle owner.
- OmO is the execution and orchestration baseline.
- Superpowers improves execution quality but does not own lifecycle transitions.
- Gentleman skills are loaded only when the domain explicitly matches.
- Sentry is used when runtime truth matters.

This avoids the common failure mode where multiple workflow systems compete for the same task.

## Active Lifecycle Paths

The active OpenSpec lifecycle entry points are:

- `opsx-explore`
- `opsx-propose`
- `opsx-apply`
- `opsx-archive`

Duplicate OpenSpec skill entry points were intentionally disabled during convergence.

## Routing Philosophy

### Use OpenSpec when:

- the work should be tracked as a change
- you want proposal / design / tasks artifacts
- the user is explicitly operating inside a tracked lifecycle

### Use OmO when:

- the task is small and local
- the work does not clearly need persistent change artifacts
- specialist agents or MCP tooling are needed without lifecycle management

### Use overlays when:

- stronger planning or verification is useful → Superpowers
- framework-specific knowledge is needed → Gentleman skills
- production/runtime evidence is needed → Sentry MCP

## Why this Stack Works

This stack is useful because each layer solves a different problem:

- OmO gives you runtime power.
- OpenSpec gives you lifecycle structure.
- Superpowers adds discipline.
- Gentleman skills add specialization.
- Sentry gives you reality checks.

The result is a workflow that feels flexible in day-to-day use while remaining durable enough for complex, multi-step coding sessions.
