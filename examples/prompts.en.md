# Example Prompts

These prompts are not meant to be copied blindly. Adapt them to your repository structure, naming, and routing conventions.

## Lifecycle exploration

- “I’m thinking about adding a long-running task loop. Explore the trade-offs before implementing.”
- “Compare two ways to structure agent ownership in this repo.”

Expected owner: `opsx-explore`

## Lifecycle proposal

- “Create a tracked change for documenting our OpenCode workflow stack.”
- “Turn this repo setup idea into a proposal, design, and task list.”

Expected owner: `opsx-propose`

## Apply an active change

- “Continue implementing the tracked docs change.”
- “Work through the remaining tasks for the workflow playbook.”

Expected owner: `opsx-apply`

## Small local work

- “Fix the typo in the setup guide.”
- “Update the example config path in one file.”

Expected owner: OmO baseline execution

## Specialist overlays

- “Refine the Next.js section of the guide.” → `nextjs-15`
- “Tighten the TypeScript examples.” → `typescript`
- “Improve the Tailwind guidance.” → `tailwind-4`

## Runtime validation

- “Check whether this workflow change correlates with a recent Sentry issue.”
- “Look at unresolved production errors before we finalize the docs claims.”

Expected overlay: Sentry MCP
