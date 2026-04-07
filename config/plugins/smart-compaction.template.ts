import type { Plugin } from "@opencode-ai/plugin"

/**
 * Smart Compaction Plugin
 *
 * Enhances the default compaction by injecting critical context
 * that should survive context window resets.
 */
export const SmartCompactionPlugin: Plugin = async ({ $, directory }) => {
  return {
    "experimental.session.compacting": async (_input, output) => {
      let gitContext = ""
      try {
        const branch =
          await $`git -C ${directory} rev-parse --abbrev-ref HEAD 2>/dev/null`.text()
        const recentCommits = await $`git -C ${directory} log --oneline -5 2>/dev/null`.text()
        const status = await $`git -C ${directory} status --short 2>/dev/null`.text()

        gitContext = `### Git State
- Branch: ${branch.trim()}
- Recent commits:
${recentCommits.trim()}
- Working tree:
${status.trim() || "(clean)"}`
      } catch {
        gitContext = "### Git State\nUnable to read git state."
      }

      let projectContext = ""
      try {
        const files = await $`ls ${directory}`.text()
        const markers: string[] = []
        if (files.includes("package.json")) markers.push("Node.js/TypeScript")
        if (files.includes("Cargo.toml")) markers.push("Rust")
        if (files.includes("go.mod")) markers.push("Go")
        if (files.includes("pyproject.toml") || files.includes("requirements.txt"))
          markers.push("Python")
        if (markers.length > 0) {
          projectContext = `### Project Type\n${markers.join(", ")}`
        }
      } catch {
        // ignore
      }

      output.context.push(`## Session State (auto-preserved by smart-compaction)

${projectContext}

${gitContext}

### Compaction Guidance
When resuming, the agent should:
1. Re-read any files it was actively editing
2. Check todo list status for pending items
3. Verify git state has not changed unexpectedly
4. Continue from the last incomplete task`)
    },
  }
}
