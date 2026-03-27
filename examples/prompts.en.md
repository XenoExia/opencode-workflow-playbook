# Example Workflows and Prompts

These are examples of how to route work, not scripts to paste blindly. Adapt them to your repository, naming, and toolchain.

## Explore before committing to a direction

- “I’m considering adding a long-running task loop. Explore the trade-offs before anyone implements it.”
- “Compare two ways to structure agent ownership in this repo and recommend one.”

Expected owner: `opsx-explore`

## Turn a vague idea into tracked work

- “Create a tracked change for documenting our AI-assisted delivery workflow.”
- “Turn this repo setup idea into a proposal, design, and task list.”

Expected owner: `opsx-propose`

## Continue an approved change

- “Continue implementing the tracked docs change.”
- “Work through the remaining tasks for the workflow playbook.”

Expected owner: `opsx-apply`

## Keep small work local

- “Fix the typo in the setup guide.”
- “Update the example config path in one file.”

Expected owner: OmO baseline execution

## Pull in specialist overlays only when they add value

- “Refine the Next.js section of the guide.” → `nextjs-15`
- “Tighten the TypeScript examples.” → `typescript`
- “Improve the Tailwind guidance.” → `tailwind-4`

## Bring runtime evidence into the loop

- “Check whether this workflow change correlates with a recent Sentry issue.”
- “Look at unresolved production errors before we finalize the docs claims.”

Expected overlay: Sentry MCP

## Good prompt habits

- say whether you want exploration, design, implementation, or review
- name the relevant files or modules when you know them
- include constraints and success criteria
- ask for trade-offs when the decision is still open
