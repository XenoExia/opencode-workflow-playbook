# Public Vibecoding Release Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn `opencode-workflow-playbook` into a public-facing, OpenCode-first vibecoding playbook with stronger onboarding, reusable templates, and open-source readiness assets.

**Architecture:** Keep the existing OpenCode workflow materials, but reframe them as the implementation layer under a broader playbook. Add a new foundations layer for transferable vibecoding principles, anti-patterns, verification discipline, and case studies, then update the repository entry points and governance files so the project reads like a public open-source resource instead of a private draft.

**Tech Stack:** Markdown documentation, GitHub community files, repository templates, bilingual English/Simplified Chinese docs.

---

### Task 1: Establish public-facing repository structure

**Files:**
- Create: `docs/foundations/what-is-vibecoding.md`
- Create: `docs/foundations/core-principles.md`
- Create: `docs/foundations/anti-patterns.md`
- Create: `docs/foundations/verification-discipline.md`
- Create: `docs/foundations/case-studies/opencode-stack-walkthrough.md`
- Create: `docs/opencode/architecture.md`
- Create: `docs/opencode/setup.md`
- Create: `docs/opencode/config-overview.md`
- Create: `docs/opencode/glossary.md`
- Create: `docs/opencode/decisions/0001-one-primary-owner.md`
- Create: `docs/zh-CN/foundations/*.md`
- Create: `docs/zh-CN/opencode/*.md`
- Modify: `README.md`
- Modify: `README.zh-CN.md`

- [ ] **Step 1: Create the new documentation directories and write the initial foundations documents**
- [ ] **Step 2: Move or rewrite existing `docs/en/*` content into `docs/opencode/*` with public-facing language**
- [ ] **Step 3: Rewrite the context log into a decision record under `docs/opencode/decisions/`**
- [ ] **Step 4: Mirror the new structure in `docs/zh-CN/` with aligned Simplified Chinese docs**

### Task 2: Rewrite repository entry points for public readers

**Files:**
- Modify: `README.md`
- Modify: `README.zh-CN.md`
- Modify: `examples/prompts.en.md`
- Modify: `examples/prompts.zh-CN.md`

- [ ] **Step 1: Rewrite `README.md` around the approved dual-path structure (`Learn the playbook` / `Adopt the stack`)**
- [ ] **Step 2: Rewrite `README.zh-CN.md` to match the English information architecture and tone**
- [ ] **Step 3: Expand prompt examples so they read like reusable workflow examples rather than internal-only routing snippets**
- [ ] **Step 4: Verify all README links point at the new document locations**

### Task 3: Add missing open-source readiness assets

**Files:**
- Create: `LICENSE`
- Create: `SECURITY.md`
- Create: `ROADMAP.md`
- Create: `.github/pull_request_template.md`
- Create: `.github/ISSUE_TEMPLATE/bug_report.md`
- Create: `.github/ISSUE_TEMPLATE/documentation-improvement.md`
- Create: `.github/ISSUE_TEMPLATE/experience-report.md`
- Modify: `CONTRIBUTING.md`
- Modify: `CHANGELOG.md`

- [ ] **Step 1: Add a repository license appropriate for public sharing**
- [ ] **Step 2: Add security and roadmap docs with concise public-facing expectations**
- [ ] **Step 3: Add GitHub issue and PR templates aligned with documentation and workflow contributions**
- [ ] **Step 4: Rewrite `CONTRIBUTING.md` to remove private-first language and support public contributions**
- [ ] **Step 5: Record the public-release restructuring in `CHANGELOG.md`**

### Task 4: Verify documentation integrity and release readiness

**Files:**
- Test: repository-wide markdown link and structure sanity

- [ ] **Step 1: Read the changed top-level and core docs to ensure the new structure is coherent**
- [ ] **Step 2: Run repository status checks and link/path sanity checks**
- [ ] **Step 3: Summarize remaining gaps, if any, as explicit future roadmap items rather than draft caveats**
