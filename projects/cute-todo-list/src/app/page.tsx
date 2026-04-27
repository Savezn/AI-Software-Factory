'use client';

import { useEffect, useState } from 'react';
import { useTaskStore } from '@/store/useTaskStore';
import TaskForm from '@/components/task/TaskForm';
import TaskCard from '@/components/task/TaskCard';
import Mascot from '@/components/mascot/Mascot';
import { AnimatePresence } from 'framer-motion';

export default function Home() {
  const { tasks, filter, setFilter } = useTaskStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen flex items-center justify-center text-[#FFB6C1] font-bold text-xl">Loading...</div>;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <main className="min-h-screen p-8 md:p-24 max-w-4xl mx-auto">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-extrabold text-[#FFB6C1] drop-shadow-sm mb-4">
          My Cute Tasks ✨
        </h1>
        <p className="text-[#A9A9A9] font-bold text-lg">
          Let's get things done, one step at a time!
        </p>
      </header>

      <TaskForm />

      <div className="flex justify-center gap-4 mb-8">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              filter === f
                ? 'bg-white text-[#FFB6C1] shadow-md scale-105'
                : 'bg-transparent text-[#A9A9A9] hover:bg-white/50'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-[#A9A9A9] font-bold text-xl bg-white/50 rounded-3xl border-2 border-dashed border-white">
              {filter === 'completed' 
                ? "No completed tasks yet! You can do it! 💪" 
                : "Your list is empty! Time to relax! 🌸"}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </AnimatePresence>
      </div>

      <Mascot />
    </main>
  );
}
