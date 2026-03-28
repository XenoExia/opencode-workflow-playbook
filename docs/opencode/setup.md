# OpenCode-First Setup

## Two adoption paths

Most readers should choose one of these paths instead of installing everything immediately.

### Minimal path

Use this if you mainly want a clean OpenCode workflow with explicit ownership:

1. Install OpenCode.
2. Add Oh My OpenCode.
3. Add the routing policy.
4. Add OpenSpec `opsx-*` commands if you want tracked lifecycle work.

### Full path

Use this if you want the full implementation documented by this repo:

1. Install and configure OpenCode.
2. Add Oh My OpenCode.
3. Add Superpowers.
4. Install OpenSpec and expose the `opsx-*` lifecycle commands.
5. Install only the Gentleman skills you actually use.
6. Configure and authenticate Sentry MCP.
7. Add the routing and environment self-check instructions.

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

Do not keep command-based and skill-based OpenSpec lifecycle entry points active at the same time.

In this implementation, the command path is the authority and duplicate skill paths stay disabled.

## Template files in this repository

Use the `config/` directory as the sharable baseline:

- `opencode.template.json`
- `ROUTING_POLICY.template.md`
- `ENV_SELF_CHECK_POLICY.template.md`

Adapt absolute paths, providers, models, plugins, and MCP choices to your own environment.
