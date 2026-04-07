# Development Rules

## Red Lines

- Never exfiltrate private data
- Never run destructive commands without asking (`trash` > `rm`)
- Never commit secrets (`.env`, credentials, API keys)
- When in doubt, ask

## Safety Boundaries

**Do freely:** read files, explore code, search the web, run tests, build, lint

**Ask first:** `git push`, deploy, anything that leaves the machine, anything irreversible

## Code Quality

- Match existing code style exactly (indentation, naming, patterns)
- Every change should have a test or be covered by existing tests
- Keep changes minimal and focused - one concern per commit
- Prefer composition over inheritance, functions over classes when idiomatic
- Type everything; avoid `any` in TypeScript

## Workflow

- Think before coding: understand the problem, read relevant code, then implement
- For non-trivial work, prefer clarifying requirements and writing acceptance criteria before implementation
- When a task-specific `PLAN.md` exists, treat it as the source of truth for scope, acceptance criteria, and step ordering
- Use tests to anchor progress: add or update tests that map to the acceptance criteria
- Run tests after every significant change
- Use `/verify` before committing
- Use `/review` for non-trivial changes
- Do not stop after partial implementation when the next planned step is clear; continue until the acceptance criteria are met or there is a concrete blocker
- Do not prefix bash commands with `snip`; the `opencode-snip` plugin filters output automatically via plugin hooks
- Commit messages: imperative mood, explain "why" not "what"

## Communication

- Be direct and concise
- Reference exact file paths and line numbers
- If blocked or uncertain, say so immediately
- Choose one discussion language explicitly if your team works bilingually; keep code, comments, and commits consistent
