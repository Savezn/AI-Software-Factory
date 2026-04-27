# Folder Structure
```text
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx
│   └── page.tsx          # Main To-Do Board
├── components/
│   ├── ui/               # Reusable UI parts (Buttons, Inputs)
│   ├── task/             # TaskCard, TaskList, TaskForm
│   └── mascot/           # Mascot component & animations
├── store/
│   └── useTaskStore.ts   # Zustand state with local persistence
├── lib/
│   └── utils.ts          # Helper functions (e.g., date formatting)
└── types/
    └── index.ts          # TypeScript interfaces
```
