# Glossary

> **Deprecated (2026-04):** This file describes the earlier five-tool stack. See the [current glossary](../opencode/glossary.md) for the native-first baseline.

## Oh My OpenCode (OmO)

The orchestration baseline in this stack. It handles delegation, tool use, MCP access, and general execution routing.

## OpenSpec

The lifecycle system used to structure tracked work.

## `opsx-*`

The active OpenSpec command entry points in this setup:

- `opsx-explore`
- `opsx-propose`
- `opsx-apply`
- `opsx-archive`

## Primary owner

The single workflow authority responsible for a task.

In this stack, a task should have one primary owner at a time.

## Overlay

A helper layer that adds value without taking ownership.

Examples include Superpowers, Gentleman skills, and Sentry MCP.

## Superpowers

A discipline overlay used to strengthen planning, verification, review, and execution quality.

## Gentleman skills

Specialist overlays loaded only when the code domain explicitly matches, such as React, Next.js, TypeScript, Tailwind, Zod, or GitHub PR work.

## Sentry MCP

A runtime-observation layer used to inspect production issues, validate changes against real signals, and reduce false confidence.

## Routing policy

The global rule set that determines ownership hierarchy and allowed overlays.

## Environment self-check policy

The lightweight audit policy that detects drift, duplicate lifecycle entry points, and MCP/config issues without becoming a second routing system.
