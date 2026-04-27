# 🌍 Global Shared Context

> **Instructions for All Agents:** You MUST read this file before beginning any task. This serves as the ultimate source of truth for the project's current state and technical foundation.

## 1. Project Tech Stack Summary
- **Frontend:** Next.js 15+ (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Zustand, React Hook Form.
- **Backend:** Node.js 20+ LTS, Hono, PostgreSQL, Drizzle ORM, Zod.
- **Testing:** Vitest (Unit/Integration), Playwright (E2E).
- **DevOps:** Docker, GitHub Actions, Vercel (Frontend deployment).

## 2. Naming Conventions
- **Files/Folders:** `kebab-case` (e.g., `user-profile.tsx`, `auth-service.ts`).
- **Components:** `PascalCase` (e.g., `UserProfile`, `Button`).
- **Functions/Variables:** `camelCase` (e.g., `fetchUserData`, `isLoggedIn`).
- **Types/Interfaces:** `PascalCase` (e.g., `User`, `AuthResponse`).
- **Constants:** `UPPER_SNAKE_CASE` (e.g., `MAX_RETRY_COUNT`).

## 3. Git Branching Strategy
- `main`: Production-ready code. Protected branch.
- `develop`: Integration branch for features. Protected branch.
- `feature/*`: For new features (e.g., `feature/user-auth`).
- `bugfix/*`: For non-critical bug fixes.
- `hotfix/*`: For critical production fixes directly branching from `main`.

## 4. Commit Message Format (Conventional Commits)
- `feat:` A new feature.
- `fix:` A bug fix.
- `docs:` Documentation only changes.
- `style:` Changes that do not affect the meaning of the code (white-space, formatting).
- `refactor:` A code change that neither fixes a bug nor adds a feature.
- `test:` Adding missing tests or correcting existing tests.
- `chore:` Changes to the build process or auxiliary tools.

## 5. Environment Variables
*(Names only, do not store actual values here)*
- `DATABASE_URL`
- `NEXT_PUBLIC_API_URL`
- `AUTH_SECRET`
- `STRIPE_API_KEY`
- `SENTRY_DSN`

## 6. Port Assignments
- **Frontend:** `3000` (e.g., `http://localhost:3000`)
- **Backend API:** `8000` (e.g., `http://localhost:8000`)
- **PostgreSQL Database:** `5432`
