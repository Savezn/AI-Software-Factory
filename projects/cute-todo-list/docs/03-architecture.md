# System Architecture: Cute To-Do List App

## C4 Model: Context Level
```mermaid
graph TD
    User([Aesthetic Organizer]) --> |Manages Tasks| App[Cute To-Do App]
    App --> |Stores Data| LocalStorage[(Browser LocalStorage)]
```

## C4 Model: Container Level
```mermaid
graph TD
    User --> |Interacts| WebApp[Next.js Client Application]
    WebApp --> |Renders UI| Components[React Components]
    WebApp --> |Manages State| Zustand[Zustand Store]
    Zustand --> |Persists| LocalStorage[(Browser LocalStorage)]
```

## Selected Tech Stack
- **Framework**: Next.js 15+ (App Router) used as a client-side SPA for Version 1.
- **Styling**: Tailwind CSS + Framer Motion (for mascot animations and task completion confetti).
- **State Management**: Zustand (with Persist middleware for local storage).
- **Icons**: Lucide React.
- **Database**: None (Local Storage for v1).
