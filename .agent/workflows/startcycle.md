# /startcycle Workflow

This command orchestrates the full SDLC pipeline for a new project or major feature. It ensures a strict, sequential handover between specialized agents.

## Execution Flow

### 🛑 INITIALIZATION
1. **Trigger**: User types `/startcycle [Project Idea]`.
2. **Orchestrator Action**: Acknowledge the request, create `artifacts/plans/cycle-plan.md` to track overall progress, and invoke Phase 1.

---

### ⏱️ PHASE 1: Management (Sequential)
1. **PM Agent** (`pm-write-prd`): Interviews user, generates PRD and User Stories.
2. **Design Agent** (`design-system`): Generates UI mockups and Design System specs.
3. **Architect Agent** (`architecture`): Designs C4 models, ERDs, and API contracts.
4. **Scrum Master Agent** (`task-breakdown`): Breaks down requirements into `task.md`.

*🛑 APPROVAL GATE 1: User must approve Phase 1 outputs before Phase 2 begins.*

---

### 🚀 PHASE 2: Development (Parallel)
*(Triggered automatically upon Approval Gate 1 pass)*

- **Frontend Agents** (`frontend-dev`): Execute tasks assigned in `task.md`, building UI components and integrating APIs.
- **Backend Agents** (`backend-dev`): Execute tasks assigned in `task.md`, building services, database logic, and API endpoints.

*Handoff: Development agents mark their tasks complete. Once all critical paths are done, transition to Phase 3.*

---

### 🛡️ PHASE 3: Quality & Ops (Parallel)
*(Triggered automatically when Development Phase is feature-complete)*

- **Data Engineer** (`data-engineering`): Audits schemas and query performance.
- **Security Engineer** (`security-audit`): Runs vulnerability scans and audits secrets.
- **QA Unit Test** (`qa-unit-test`): Ensures 80%+ coverage on new logic.
- **QA E2E Test** (`e2e-testing`): Uses Browser Subagent to run critical user journeys.
- **DevOps** (`devops`): Updates CI/CD pipelines and Docker configs.

*🛑 APPROVAL GATE 2: User must review all Phase 3 reports and approve test runs.*

---

### 📝 PHASE 4: Documentation (Sequential)
*(Triggered automatically upon Approval Gate 2 pass)*

1. **Tech Writer Agent** (`tech-writing`): Aggregates all work into `README.md`, `USER_GUIDE.md`, and updates the `CHANGELOG.md`.

### 🏁 COMPLETION
Orchestrator marks `/startcycle` complete and presents the final walkthrough artifact to the user.
