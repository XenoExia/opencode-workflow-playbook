---
description: Pre-release checklist and changelog generation
agent: build
subtask: true
---

Prepare for release. Run the full verification suite and generate release notes.

## Version

$ARGUMENTS

## Pre-release Checks

Git status:
!`git status --short`

Uncommitted changes:
!`git diff --stat`

Recent commits since last tag:
!`git log $(git describe --tags --abbrev=0 2>/dev/null || echo "HEAD~20")..HEAD --oneline 2>/dev/null || git log --oneline -20`

## Process

1. Verify no uncommitted changes exist (warn if any)
2. Run full test suite and type checks
3. Generate changelog from commits since last tag
4. Suggest version bump (major/minor/patch) based on commit types

## Output Format

```markdown
## Release Checklist
- [ ] All tests pass
- [ ] No type errors
- [ ] No uncommitted changes
- [ ] Version bumped to X.Y.Z

## Changelog
### Added
- ...
### Changed
- ...
### Fixed
- ...

## Next Steps
Manual steps needed to complete the release.
```
