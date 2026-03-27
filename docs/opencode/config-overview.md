# Config Overview

This repository includes a small set of templates meant to be copied and adapted rather than copied blindly.

## Files

### `config/opencode.template.json`

Use it to define:

- primary and small models
- installed plugins
- MCP servers
- globally loaded instruction files

### `config/ROUTING_POLICY.template.md`

Use it to define:

- ownership hierarchy
- which systems may act as overlays
- how tie-break decisions are made

### `config/ENV_SELF_CHECK_POLICY.template.md`

Use it to define:

- when environment audits should run
- which config surfaces matter
- what counts as critical drift

## What you must customize

- absolute file paths
- provider and model settings
- plugin selection
- MCP setup
- team- or environment-specific routing choices

The templates are intentionally small so the parts you need to personalize remain obvious.
