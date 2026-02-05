'use client';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function ParentalGate() {
  const [isPressing, setIsPressing] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleStart = () => {
    setIsPressing(true);
    timerRef.current = setTimeout(() => { alert("保護者設定を開きます"); }, 3000);
  };
  const handleEnd = () => {
    setIsPressing(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <div className="flex flex-col items-center">
      <motion.button
        onMouseDown={handleStart} onMouseUp={handleEnd}
        onTouchStart={handleStart} onTouchEnd={handleEnd}
        className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-2xl relative overflow-hidden"
        whileTap={{ scale: 0.9 }}
      >
        ⚙️
        {isPressing && (
          <motion.div 
            className="absolute inset-0 bg-blue-500/40" 
            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} 
            transition={{ duration: 3, ease: "linear" }} 
            style={{ originY: 1 }} 
          />
        )}
      </motion.button>
      <span className="text-[10px] text-slate-400 mt-1 uppercase">Parent Gate</span>
    </div>
  );
}
