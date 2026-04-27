export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  category?: string;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
}

export interface AppState {
  tasks: Task[];
  filter: 'all' | 'active' | 'completed';
  sortBy: 'date' | 'priority';
}
