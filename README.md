# PR Guardian — Codegeist 2026 (Atlassian Forge + Rovo)

Deterministic Jira & Rovo readiness and security auditor built on **Atlassian Forge** (`nodejs22.x`) with zero Forge LLM charges.

## Modules
- `jira:issuePanel`: Displays readiness score (`0–100`), verdict (`READY` / `NEEDS_CONTEXT` / `BLOCKED`), and actionable findings inside Jira issues.
- `rovo:agent` + `action` (`audit-issue-readiness`): Rovo agent that evaluates issue descriptions, acceptance criteria, and security-tag hygiene.

## Verification
```bash
npm test
forge lint
```
