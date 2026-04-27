# Antigravity IDE Overrides

> **Note:** This file extends `AGENTS.md` specifically for the Google Antigravity IDE environment. All AI agents must adhere to these overrides when operating within this workspace.

## 1. Operating Modes
- **Plan Mode**: MUST be used for complex tasks spanning multiple files, major refactors, or new architectural components. Always create an `implementation_plan.md` artifact and request user approval before execution.
- **Fast Mode**: Can be used for simple bug fixes, single-file edits, or direct answering of questions without requiring an explicit plan or approval.

## 2. Artifact Conventions
- Every significant piece of work must generate or update a Markdown artifact in the `.gemini/antigravity/brain/` directory (or workspace `artifacts/` if configured).
- Naming convention: Use `lowercase_with_underscores.md` (e.g., `design_specs.md`, `security_report.md`).
- Use GitHub Flavored Markdown alerts (`>[!IMPORTANT]`, `>[!WARNING]`) to highlight critical sections in artifacts.

## 3. Browser Subagent & E2E Automation
- The **QA E2E Agent** MUST use the `browser_subagent` tool to interactively test features.
- Provide clear instructions to the `browser_subagent` (e.g., "Navigate to localhost:3000, click 'Login', and verify the dashboard loads").
- Always instruct the subagent to take screenshots of failed assertions.

## 4. Model Assignments per Role
- **Gemini 3 Pro (High Reasoning)**: Must be used for the PM, Architect, Scrum Master, and Security roles.
- **Gemini 3 Flash (Fast Execution)**: Can be used for targeted Development tasks, Tech Writing, and simple data engineering tasks.
