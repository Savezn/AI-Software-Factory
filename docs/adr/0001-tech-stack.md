# 1. Core Tech Stack Selection

Date: 2026-04-27

## Status
Accepted

## Context
We need to establish a robust, scalable, and developer-friendly technology stack for building web full-stack applications within the SDLC Multi-Agent Framework. The stack must support rapid prototyping by AI agents, ensure high performance, provide strong type safety, and offer excellent testing capabilities.

## Decision
We have decided to adopt the following core technologies:

- **Framework**: Next.js (App Router)
- **Language**: TypeScript (Strict Mode)
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Testing (Unit/Integration)**: Vitest
- **Testing (E2E)**: Playwright

## Consequences

### Positive
- **TypeScript & Next.js**: Provides end-to-end type safety and optimal performance (SSR/SSG).
- **Drizzle ORM**: Offers a lightweight, edge-compatible alternative to Prisma with excellent SQL-like syntax and type inference.
- **Vitest**: Extremely fast unit testing that shares configuration natively with Vite/Next tooling.
- **Playwright**: Highly reliable cross-browser automation which integrates seamlessly with our Antigravity Browser Subagent.

### Negative
- **Learning Curve**: The combination of App Router, Drizzle, and strict TypeScript requires developers (and AI agents) to adhere strictly to newer patterns (e.g., Server Actions, React Server Components).
- **Setup Complexity**: Initial configuration of Drizzle with PostgreSQL requires careful schema management compared to implicit setups.
