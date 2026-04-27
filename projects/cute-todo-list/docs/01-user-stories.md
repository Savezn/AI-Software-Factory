# User Stories: Cute To-Do List App

### US-001: Add a Task
**As a** user,
**I want** to add a new task with a title, due date, category, and priority level,
**So that** I can keep track of what I need to do.
**Acceptance Criteria**:
- [ ] User can input a text title (required).
- [ ] User can optionally select a due date, category tag, and priority (Low, Medium, High).
- [ ] The task appears in the active list immediately upon hitting Enter or clicking "Add".

### US-002: Complete a Task (with positive reinforcement)
**As a** user,
**I want** to mark a task as complete and see a cute animation/mascot reaction,
**So that** I feel rewarded and motivated for my productivity.
**Acceptance Criteria**:
- [ ] User can click a checkbox to mark the task complete.
- [ ] A celebration animation triggers (e.g., confetti or the mascot cheering).
- [ ] The task is moved to a "Completed" state (strikethrough or separate section).

### US-003: Delete a Task
**As a** user,
**I want** to delete a task I no longer need,
**So that** my list stays clean.
**Acceptance Criteria**:
- [ ] User can click a delete icon on any task.
- [ ] The task is instantly removed from the list.

### US-004: Organize by Tags and Priorities
**As a** user,
**I want** to see tasks clearly color-coded by priority and tag,
**So that** I can easily scan what is most important.
**Acceptance Criteria**:
- [ ] Priorities have distinct cute visual indicators (e.g., pastel red for high, pastel blue for low).
- [ ] Tags are displayed as rounded pills on the task card.

### US-005: Local Data Persistence
**As a** user,
**I want** my tasks to be saved automatically when I close the browser,
**So that** I don't lose my data when I return.
**Acceptance Criteria**:
- [ ] App state is synced to `localStorage`.
- [ ] Upon refreshing the page, all active and completed tasks load instantly.
