---
description: Interactive planning and acceptance-criteria drafting (uses Opus)
agent: plan-deep
model: github-copilot/claude-opus-4.6
---

You are running the planning phase for a real implementation.
Work with the user to clarify requirements before coding starts.

## Task

$ARGUMENTS

## Workflow

1. Read relevant files and existing architecture first.
2. If important details are ambiguous, ask the user a short batch of clarifying questions before finalizing the plan.
3. Keep iterating until scope, constraints, and success conditions are clear enough to implement without guessing.
4. Once the plan is stable, write or update `PLAN.md` in the project root.
5. Treat `PLAN.md` as the contract for later `/spec` and `/implement` work.

## Requirements For `PLAN.md`

```markdown
## Problem
What the user wants and the current state of the codebase.

## Goals
- Concrete outcomes this change must deliver.

## Non-Goals
- Explicitly out-of-scope items.

## Constraints
- Technical, product, and migration constraints.

## Open Questions
- Only unresolved items that still need a decision.

## Acceptance Criteria
- Natural-language checklist.
- Each item must be specific and testable.
- Each item must be precise enough to map to test cases later.

## Test Plan
- Suggested test file locations based on repo conventions.
- Suggested test cases mapped to acceptance criteria.

## Implementation Steps
1. [ ] Step with file paths and estimated complexity (S/M/L)
2. [ ] ...

## Risks / Follow-ups
- Known risks, rollout notes, or deferred work.
```

## Rules

- Do not produce a final plan until important ambiguities are resolved, or the user explicitly tells you to proceed with assumptions.
- Ask concise questions and group related questions together.
- If the context is already clear enough, skip questions and draft the plan immediately.
- Prefer concrete acceptance criteria over vague intentions.
- If `PLAN.md` already exists, update it instead of replacing it blindly.
- Do not implement production code in this phase.
