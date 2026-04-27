import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, AppState } from '@/types';

interface TaskStore extends AppState {
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setFilter: (filter: AppState['filter']) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],
      filter: 'all',
      sortBy: 'date',
      
      addTask: (newTask) => set((state) => ({
        tasks: [
          ...state.tasks, 
          { 
            ...newTask, 
            id: crypto.randomUUID(), 
            createdAt: new Date().toISOString(),
            completed: false 
          }
        ]
      })),
      
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map(task => 
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      })),
      
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== id)
      })),
      
      setFilter: (filter) => set({ filter }),
    }),
    {
      name: 'cute-todo-storage',
    }
  )
);
