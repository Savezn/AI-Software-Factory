'use client';

import { Task, Priority } from '@/types';
import { useTaskStore } from '@/store/useTaskStore';
import { motion } from 'framer-motion';
import { Check, Trash2, Calendar, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
}

const priorityColors: Record<Priority, string> = {
  high: 'bg-[#FFD1DC] text-[#4A4A4A]',
  medium: 'bg-[#FDFD96] text-[#4A4A4A]',
  low: 'bg-[#CFCFC4] text-[#4A4A4A]',
};

export default function TaskCard({ task }: TaskCardProps) {
  const { toggleTask, deleteTask } = useTaskStore();

  const handleToggle = () => {
    toggleTask(task.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}
      className={cn(
        "group relative flex flex-col gap-3 p-5 rounded-2xl bg-white shadow-[0_4px_14px_rgba(0,0,0,0.05)] border-2 transition-colors",
        task.completed ? "border-green-200 bg-green-50/30" : "border-transparent"
      )}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className={cn(
            "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all hover:scale-110",
            task.completed 
              ? "border-green-400 bg-green-400 text-white" 
              : "border-gray-300 hover:border-pink-300"
          )}
        >
          {task.completed && <Check size={14} strokeWidth={3} />}
        </button>

        {/* Content */}
        <div className="flex-1">
          <h3 className={cn(
            "text-lg font-bold transition-all",
            task.completed ? "text-gray-400 line-through" : "text-[#4A4A4A]"
          )}>
            {task.title}
          </h3>
          
          <div className="mt-2 flex flex-wrap gap-2">
            {/* Priority Badge */}
            <span className={cn("px-3 py-1 text-xs font-bold rounded-full", priorityColors[task.priority])}>
              {task.priority.toUpperCase()}
            </span>
            
            {/* Category Tag */}
            {task.category && (
              <span className="flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">
                <Tag size={12} />
                {task.category}
              </span>
            )}
            
            {/* Due Date */}
            {task.dueDate && (
              <span className="flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700">
                <Calendar size={12} />
                {task.dueDate}
              </span>
            )}
          </div>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => deleteTask(task.id)}
          className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
          aria-label="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </motion.div>
  );
}
