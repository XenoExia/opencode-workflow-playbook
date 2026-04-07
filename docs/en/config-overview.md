# Config Overview

> **Deprecated (2026-04):** This file describes the earlier five-tool stack. See the [current config overview](../opencode/config-overview.md) for the native-first baseline.

This repository includes templates that make the documented workflow easier to reproduce.

## Files

### `config/opencode.template.json`

The baseline OpenCode config template.

Use it to define:

- your model and provider choices
- installed plugins
- MCP servers
- globally loaded instruction files

### `config/ROUTING_POLICY.template.md`

The routing authority template.

Customize this when you want to define:

- which system owns lifecycle work
- which layers may act only as overlays
- how ties are broken between plausible routes

### `config/ENV_SELF_CHECK_POLICY.template.md`

The environment drift template.

Customize this when you want to define:

- when environment checks should run
- which directories or config surfaces matter
- what counts as critical drift

## Customization guidance

When adapting these files for your own environment:

- replace absolute paths
- replace model/provider settings
- keep ownership semantics explicit
- avoid duplicate lifecycle entry points
- keep self-check rules lightweight and event-driven
