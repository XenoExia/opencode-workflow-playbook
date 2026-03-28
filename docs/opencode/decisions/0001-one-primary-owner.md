# Decision 0001: One Primary Owner Per Task

## Status

Accepted

## Context

The environment originally risked duplicated workflow authority. Multiple systems could contribute useful capabilities, but if they all attempted to manage the same task lifecycle, the result would be ambiguity rather than quality.

## Decision

Each task must have one primary owner at a time.

Other systems may assist as overlays, but they do not compete for ownership.

In the OpenCode-first implementation documented here:

- `opsx-*` owns tracked lifecycle work
- OmO owns orchestration and small local execution
- Superpowers, Gentleman skills, and Sentry MCP act as overlays

## Consequences

### Positive

- easier routing decisions
- less duplicated process
- better explainability for new contributors
- more stable public documentation

### Trade-off

This requires discipline. It is tempting to let multiple systems co-own a task because it feels more powerful. In practice, that usually makes the workflow harder to reason about.
