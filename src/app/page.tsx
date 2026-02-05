'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ParentalGate from '@/components/ui/ParentalGate';

const VIDEOS = [
  { id: 'lFzVjSshS04', color: 'bg-pink-500' },
  { id: '5S-D39_V9S4', color: 'bg-yellow-500' },
  { id: '3OnnS-m-GIs', color: 'bg-blue-500' },
];

export default function HomePage() {
  const [playId, setPlayId] = useState<string | null>(null);

  return (
    <main className="p-6 max-w-4xl mx-auto min-h-screen">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black italic text-blue-400 tracking-tighter">TappieTube</h1>
        <ParentalGate />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {VIDEOS.map((v) => (
          <motion.button
            key={v.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => setPlayId(v.id)}
            className={"aspect-video rounded-[40px] " + v.color + " shadow-2xl relative overflow-hidden group"}
          >
            <img 
              src={"https://img.youtube.com/vi/" + v.id + "/maxresdefault.jpg"} 
              className="w-full h-full object-cover mix-blend-overlay opacity-80 group-hover:scale-105 transition-transform duration-500"
              alt=""
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center shadow-inner">
                  <span className="text-4xl ml-1 text-white">▶️</span>
               </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {playId && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex flex-col"
          >
            <iframe
              src={"https://www.youtube.com/embed/" + playId + "?autoplay=1&modestbranding=1&rel=0"}
              className="w-full h-full"
              allow="autoplay"
            />
            <button 
              onClick={() => setPlayId(null)}
              className="absolute top-8 right-8 w-20 h-20 bg-white/10 hover:bg-white/20 rounded-full text-4xl transition-colors"
            >❌</button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
