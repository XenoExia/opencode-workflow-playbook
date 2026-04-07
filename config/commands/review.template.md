---
description: Review staged or recent changes (uses Claude Sonnet for precision)
agent: reviewer
subtask: true
---

Review the following code changes for quality, security, and correctness.

## Scope

$ARGUMENTS

## Context

Recent git changes:
!`git diff --stat HEAD~1 2>/dev/null || git diff --cached --stat 2>/dev/null || echo "No changes detected"`

Diff to review:
!`git diff HEAD~1 2>/dev/null || git diff --cached 2>/dev/null || echo "No diff available"`

Provide structured review output following your review process.
