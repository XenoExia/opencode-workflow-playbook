---
description: Implement a feature or fix based on a plan (uses Codex for coding)
agent: build
model: openai/gpt-5.3-codex
---

Implement the following task. Follow existing code patterns and conventions.

## Task

$ARGUMENTS

## Process

1. Read relevant files to understand context and conventions.
2. If `PLAN.md` exists, read it first and treat it as the source of truth for scope, ordering, and acceptance criteria.
3. If `PLAN.md` exists, identify the current unchecked step(s) and the acceptance criteria they must satisfy.
4. Check whether matching test files already exist. If `PLAN.md` exists but there are no relevant tests or test skeletons for the current acceptance criteria, stop and ask whether to run `/spec` first.
5. Implement the change incrementally against the acceptance criteria.
6. Add or update tests as part of the same task.
7. Run existing tests after changes: !`if [ -f package.json ]; then npm test 2>&1 | tail -20; elif [ -f Cargo.toml ]; then cargo test 2>&1 | tail -20; elif [ -f go.mod ]; then go test ./... 2>&1 | tail -20; else echo "No test runner detected"; fi`
8. Fix any test failures before reporting done.
9. If you completed planned steps, update the corresponding checklist items in `PLAN.md`.

## Rules

- Match existing code style exactly (indentation, naming, patterns)
- Add/update tests for new functionality
- Keep changes minimal and focused
- Treat `PLAN.md` and its acceptance criteria as the contract. Do not drift without telling the user.
- Continue until the requested scope is complete or there is a concrete blocker.
- If unsure about a design decision not covered by the plan, ask one precise question.
