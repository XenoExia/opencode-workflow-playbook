# Core Principles

These principles are the stable core of this playbook. They matter more than any specific tool.

## 1. One primary owner per task

Every task should have one workflow authority at a time.

Helpers, overlays, and review systems can add value, but they should not compete for ownership.

## 2. Plan before execution

The faster the tools get, the more expensive unexamined assumptions become.

Even a short design or task breakdown is usually cheaper than fixing AI-generated confusion later.

## 3. Keep overlays additive

Additional systems should contribute a distinct kind of value:

- discipline
- domain expertise
- runtime evidence

If a layer duplicates an existing role, it usually adds confusion rather than quality.

## 4. Verify with evidence, not confidence

"This should work" is not verification.

Use diagnostics, tests, builds, and runtime signals whenever they materially reduce risk.

## 5. Optimize for explainability

A good workflow is one you can explain to another engineer in plain language.

If the system only works when all the hidden assumptions stay in your head, it is not ready to share.

## 6. Prefer composable systems over magical stacks

The goal is not to install everything.

The goal is to combine only the layers that solve a real problem in your environment.

## 7. Treat history as design input

Good playbooks encode lessons from real use:

- where things broke
- which patterns repeated
- what constraints turned out to matter

That is why case studies and anti-patterns matter as much as setup instructions.
