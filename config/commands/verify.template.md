---
description: Run tests, lint, and type-check with analysis (uses GPT-5.4 for reasoning)
model: openai/gpt-5.4
subtask: true
---

Run the project's verification suite and analyze any failures.

## Scope

$ARGUMENTS

## Steps

1. Detect project type and run appropriate checks:

Type check results:
!`if [ -f tsconfig.json ]; then npx tsc --noEmit 2>&1 | tail -30; elif [ -f Cargo.toml ]; then cargo check 2>&1 | tail -30; elif [ -f go.mod ]; then go vet ./... 2>&1 | tail -30; else echo "No type checker detected"; fi`

Lint results:
!`if [ -f package.json ]; then npx eslint . --max-warnings 0 2>&1 | tail -30; elif [ -f Cargo.toml ]; then cargo clippy 2>&1 | tail -30; elif [ -f .golangci.yml ]; then golangci-lint run 2>&1 | tail -30; else echo "No linter detected"; fi`

Test results:
!`if [ -f package.json ]; then npm test 2>&1 | tail -40; elif [ -f Cargo.toml ]; then cargo test 2>&1 | tail -40; elif [ -f go.mod ]; then go test ./... 2>&1 | tail -40; else echo "No test runner detected"; fi`

2. Analyze failures and provide:
   - Root cause for each failure
   - Suggested fix with file path and line number
   - Whether the failure is a real bug or a test issue

## Output Format

```
## Summary: PASS / FAIL (X issues)

### [Type] Error description
**File**: path:line
**Cause**: Why it fails
**Fix**: What to change
```
