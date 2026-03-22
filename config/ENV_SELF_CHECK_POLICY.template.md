# Environment Self-Check Policy Template

Run a lightweight audit only when it matters.

## Trigger Conditions

- once after startup
- after config changes
- after command/skill directory changes
- when routing behavior looks wrong
- when explicitly requested

## Check Surface

- active commands
- active skills
- specialist skill set
- disabled backup paths
- MCP config and auth
- duplicate lifecycle entry points

## Stop Conditions

- no drift → continue
- non-critical drift → report briefly
- critical drift → stop and surface the conflict

## Principle

This policy validates environment drift only. It does not become a second routing system.
