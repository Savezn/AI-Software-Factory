# 🤖 SDLC Multi-Agent Framework

> **Optimized for Google Antigravity IDE** | Web Full-Stack Projects
> Version 2.0 | Last updated: 2026

This is the Orchestrator manual. This file defines the core system guidelines, workflows, and communication protocols for all Antigravity AI Agents. For specific agent instructions, refer to `.agent/skills/`.

---

## 📑 Table of Contents

1. [Core Guidelines](#core-guidelines)
2. [Tech Stack Standards](#tech-stack-standards)
3. [Agent Directory & Workflows](#agent-directory--workflows)
4. [Inter-Agent Communication](#inter-agent-communication)
5. [Approval Gates & Checkpoints](#approval-gates--checkpoints)
6. [Error Handling & Rollback](#error-handling--rollback)

---

<a id="core-guidelines"></a>
## ⚙️ Core Guidelines

> **Highest Priority — All agents must strictly adhere to these rules**

### 1. 🛡️ Safety Rules (Non-Negotiable)
- **DO NOT** run dangerous commands: unnecessary `rm -rf`, `DROP DATABASE`, `--force-push`, `chmod 777`, `sudo`.
- **DO NOT** commit secrets/credentials into the repo (`.env`, API keys, tokens).
- **DO NOT** modify files in `node_modules/`, `.git/`, `dist/`, `build/`.
- **MUST** use a comprehensive `.gitignore` before the first commit.
- **MUST** request approval before performing destructive operations (delete, migrate, deploy).

### 2. 🎯 Antigravity-Specific Behaviors
- **Artifacts First**: Every major agent action must produce or update an **Artifact** in `artifacts/` or the Antigravity brain for user review.
- **Visuals**: Use the `generate_image` tool when designing UIs to create concrete mockups.
- **E2E Automation**: Use the `browser_subagent` to visually test features inside the IDE browser.
- **Direct Editing**: Use IDE file editing tools (`write_to_file`, `multi_replace_file_content`) to apply exact code edits.

### 3. ✅ Build & Test Guarantee
- **Every deliverable** must be compilable/buildable in reality.
- **Every feature** must pass basic smoke tests before handover.
- If a build fails → DO NOT deliver. Debug it first.

---

<a id="tech-stack-standards"></a>
## 🏗️ Tech Stack Standards (Web Full-Stack)

> **Default stack** — Can be overridden in the PRD.

- **Frontend**: Next.js 15+ (App Router) or React 19 + Vite, TypeScript, Tailwind CSS
- **Backend**: Node.js 20+ LTS / Bun, Hono / Express / NestJS, PostgreSQL + Drizzle
- **DevOps**: Docker, GitHub Actions, Vercel/Railway
- **Testing**: Vitest, Playwright (using Antigravity Browser Subagent)

---

<a id="agent-directory--workflows"></a>
## 📂 Agent Directory & Workflows

Agents are modularly defined in `.agent/skills/`. When invoking an agent, load only its specific skill file.

### Phase 1: Management (Sequential)
1. **PM (Product Manager)**: `.agent/skills/pm-write-prd/SKILL.md`
2. **UX/UI Designer**: `.agent/skills/design-system/SKILL.md`
3. **Lead Architect**: `.agent/skills/architecture/SKILL.md`
4. **Scrum Master**: `.agent/skills/task-breakdown/SKILL.md`
*🛑 APPROVAL GATE 1: User approves PRD and tasks.*

### Phase 2: Development Squad (Parallel)
- **Backend Developers**: `.agent/skills/backend-dev/SKILL.md`
- **Frontend Developers**: `.agent/skills/frontend-dev/SKILL.md`
*Agents implement the features directly in the workspace.*

### Phase 3: Quality & Ops (Parallel)
- **Data Engineer**: `.agent/skills/data-engineering/SKILL.md`
- **Security Engineer**: `.agent/skills/security-audit/SKILL.md`
- **QA Unit Test**: `.agent/skills/qa-unit-test/SKILL.md`
- **QA E2E Test**: `.agent/skills/e2e-testing/SKILL.md`
- **DevOps**: `.agent/skills/devops/SKILL.md`
*🛑 APPROVAL GATE 2: All tests passing, user approves QA phase.*

### Phase 4: Documentation (Sequential)
- **Tech Writer**: `.agent/skills/tech-writing/SKILL.md`
*🛑 APPROVAL GATE 3: Final delivery.*

---

<a id="inter-agent-communication"></a>
## 📡 Inter-Agent Communication Protocol

1. **Shared Context**: All global parameters are stored in `.agent/shared-context.md`. Read this file before starting any task.
2. **Handoffs**: Use `.agent/handoffs/` to signal completion to the next agent.
3. **No Direct Interference**: Do not modify another agent's active workspace or artifacts.

---

<a id="approval-gates--checkpoints"></a>
## 🚦 Approval Gates & Checkpoints

- **Mini-Gates (Ask User First)**: DB migrations, deleting > 5 files, merging branches.
- Use explicit markdown prompts like `✋ APPROVAL REQUIRED` when hitting a gate.

---

<a id="error-handling--rollback"></a>
## 🔧 Error Handling & Rollback Mechanism

- **CRITICAL (Build broken, Security issue)**: Stop immediately. Offer Retry / Rollback / Skip options to user.
- **HIGH (Test fails)**: Retry up to 2 times, then notify user.
- **Rollback Strategy**: Agent must create `git checkout -b checkpoint/...` before destructive operations.
