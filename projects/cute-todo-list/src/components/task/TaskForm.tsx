'use client';

import { useState } from 'react';
import { useTaskStore } from '@/store/useTaskStore';
import { Priority } from '@/types';
import { Plus } from 'lucide-react';

export default function TaskForm() {
  const addTask = useTaskStore((state) => state.addTask);
  
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      priority,
      category: category.trim() || undefined,
      dueDate: dueDate || undefined,
    });

    // Reset
    setTitle('');
    setCategory('');
    setDueDate('');
    setPriority('medium');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] mb-8">
      <div className="flex flex-col gap-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done today? ✨"
          className="w-full text-xl font-bold text-[#4A4A4A] placeholder:text-gray-300 border-none outline-none bg-transparent"
        />
        
        <div className="h-px w-full bg-gray-100" />
        
        <div className="flex flex-wrap items-center gap-4">
          <select 
            value={priority} 
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="px-4 py-2 rounded-full text-sm font-bold bg-gray-50 border-2 border-transparent outline-none focus:border-pink-200 cursor-pointer text-[#4A4A4A]"
          >
            <option value="low">Low Priority 💚</option>
            <option value="medium">Medium Priority 💛</option>
            <option value="high">High Priority ❤️</option>
          </select>

          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="#Category"
            className="w-32 px-4 py-2 rounded-full text-sm bg-gray-50 border-2 border-transparent outline-none focus:border-pink-200 text-[#4A4A4A]"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="px-4 py-2 rounded-full text-sm bg-gray-50 border-2 border-transparent outline-none focus:border-pink-200 text-gray-500"
          />

          <button
            type="submit"
            disabled={!title.trim()}
            className="ml-auto flex items-center gap-2 bg-[#FFB6C1] hover:bg-[#ff9eb0] text-white font-bold px-6 py-2 rounded-full transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
          >
            <Plus size={18} strokeWidth={3} />
            Add Task
          </button>
        </div>
      </div>
    </form>
  );
}
