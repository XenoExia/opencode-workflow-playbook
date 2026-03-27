# OpenCode-First Architecture

## Overview

This repository's concrete implementation is an OpenCode-first workflow stack built around one operating rule:

> one primary owner per task, with optional overlays that add discipline, specialization, or runtime evidence.

## Layers

| Layer | Tooling | Responsibility |
| --- | --- | --- |
| Orchestration baseline | Oh My OpenCode | Agent routing, delegation, tool access, MCP usage |
| Lifecycle owner | OpenSpec via `opsx-*` | Explore, propose, apply, archive for tracked work |
| Discipline overlay | Superpowers | Planning rigor, verification loops, execution discipline |
| Specialist overlays | Gentleman skills | Framework-specific guidance when the domain clearly matches |
| Runtime validation | Sentry MCP | Production issues, runtime evidence, post-change validation |

## Why the separation matters

The design goal is not more tooling. The design goal is less ambiguity.

- `opsx-*` owns the lifecycle for tracked work.
- OmO owns orchestration and local execution.
- Superpowers strengthens discipline without redefining ownership.
- Gentleman skills are loaded only when their expertise adds a distinct benefit.
- Sentry enters when local confidence is weaker than runtime reality.

## Failure mode this avoids

The most expensive workflow bug is duplicated authority.

If multiple systems try to manage the same lifecycle, the result is usually drift, conflict, and process noise. This architecture avoids that by making the owner/overlay split explicit.

## Related reading

- [OpenCode-first setup](./setup.md)
- [Config overview](./config-overview.md)
- [Glossary](./glossary.md)
- [Decision record: one primary owner](./decisions/0001-one-primary-owner.md)
