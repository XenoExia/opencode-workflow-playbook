import type { Plugin } from "@opencode-ai/plugin"

/**
 * Verify Gate Plugin
 *
 * Intercepts git commit and push commands to remind the agent
 * to run verification first. This is a soft gate - it warns
 * but does not block.
 */
export const VerifyGatePlugin: Plugin = async ({ client }) => {
  let verificationPassed = false
  let lastVerifyTime = 0

  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "bash") return

      const cmd = output.args.command as string
      if (!cmd) return

      const isGitCommit = /^(snip\s+)?git\s+commit\b/.test(cmd)
      const isGitPush = /^(snip\s+)?git\s+push\b/.test(cmd)

      if (!isGitCommit && !isGitPush) return

      const now = Date.now()
      const fiveMinutes = 5 * 60 * 1000
      const verifyRecent = verificationPassed && now - lastVerifyTime < fiveMinutes

      if (!verifyRecent) {
        await client.app.log({
          body: {
            service: "verify-gate",
            level: "warn",
            message: `verify-gate: ${isGitCommit ? "Committing" : "Pushing"} without recent verification. Consider running /verify first.`,
          },
        })
      }
    },

    "tool.execute.after": async (input) => {
      if (input.tool !== "bash") return

      const cmd = input.args?.command as string
      if (!cmd) return

      const isTestCmd =
        /\b(npm\s+test|cargo\s+test|go\s+test|pytest|jest|vitest|tsc\s+--noEmit|eslint|cargo\s+clippy|golangci-lint)\b/.test(
          cmd,
        )

      if (isTestCmd) {
        verificationPassed = true
        lastVerifyTime = Date.now()

        await client.app.log({
          body: {
            service: "verify-gate",
            level: "info",
            message: "verify-gate: Verification passed. Commit/push gate cleared.",
          },
        })
      }
    },
  }
}
