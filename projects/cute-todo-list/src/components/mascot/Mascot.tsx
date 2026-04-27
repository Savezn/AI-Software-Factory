'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskStore } from '@/store/useTaskStore';

export default function Mascot() {
  const tasks = useTaskStore(state => state.tasks);
  const completedTasks = tasks.filter(t => t.completed).length;
  
  const [showCheer, setShowCheer] = useState(false);
  const [prevCompleted, setPrevCompleted] = useState(completedTasks);

  useEffect(() => {
    // If completed tasks increased, show cheer animation
    if (completedTasks > prevCompleted) {
      setShowCheer(true);
      const timer = setTimeout(() => setShowCheer(false), 3000);
      setPrevCompleted(completedTasks);
      return () => clearTimeout(timer);
    }
    setPrevCompleted(completedTasks);
  }, [completedTasks, prevCompleted]);

  // Determine mascot state
  const isAllDone = tasks.length > 0 && completedTasks === tasks.length;
  const isEmpty = tasks.length === 0;

  return (
    <div className="fixed bottom-8 right-8 z-50 pointer-events-none">
      <AnimatePresence>
        {showCheer && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute -top-16 right-4 bg-white px-4 py-2 rounded-2xl shadow-lg font-bold text-[#FFB6C1] whitespace-nowrap"
          >
            Great job! 🎉
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={
          showCheer 
            ? { y: [0, -20, 0], rotate: [0, -10, 10, 0] } 
            : isAllDone
            ? { y: [0, -10, 0] }
            : { y: 0 }
        }
        transition={{ 
          duration: showCheer ? 0.5 : 2, 
          repeat: showCheer ? 2 : (isAllDone ? Infinity : 0) 
        }}
        className="w-32 h-32 flex items-center justify-center text-7xl drop-shadow-xl"
      >
        {showCheer ? '🐶' : isAllDone ? '🌟' : isEmpty ? '😴' : '👀'}
      </motion.div>
    </div>
  );
}
