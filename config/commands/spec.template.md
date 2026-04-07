---
description: Generate Vitest test skeletons from PLAN.md acceptance criteria
agent: build-deep
model: openai/gpt-5.4
subtask: true
---

Use `PLAN.md` as the source of truth to create or update Vitest test skeletons.

## Task

$ARGUMENTS

## Workflow

1. Read `PLAN.md`. If it does not exist, stop and tell the user to run `/plan` first.
2. Detect the repo's current test conventions:
   - Prefer existing `*.test.ts(x)` or `*.spec.ts(x)` placement.
   - Otherwise infer a reasonable location close to the implementation.
3. Convert the acceptance criteria into test suites and test cases.
4. Create or update test files with `describe` and `it` skeletons only.
5. Leave clear TODO-style placeholders inside test bodies when implementation details are not ready.

## Rules

- Do not change production code.
- Do not fully implement the tests unless the user explicitly asks; create the skeletons and clear assertion structure only.
- Name each test after the acceptance criterion it covers.
- If an acceptance criterion is too vague to translate into a test, point it out clearly.
- Summarize which acceptance criteria are now covered by test files.
