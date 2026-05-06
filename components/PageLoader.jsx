'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + Math.random() * 18 + 6);
      setPct(Math.floor(p));
      if (p >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 350);
      }
    }, 120);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] bg-[#0a0a0a] flex flex-col items-center justify-center"
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center"
          >
            <div className="text-5xl md:text-7xl font-black tracking-tighter gradient-text mb-6">
              JANIDU
            </div>
            <div className="text-xs uppercase tracking-[0.4em] text-cyan-400/80 mb-10">
              Initializing Experience
            </div>
            <div className="w-72 md:w-96 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${pct}%` }}
                transition={{ ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_15px_#00f5ff]"
              />
            </div>
            <div className="mt-3 text-cyan-400/70 font-mono text-xs">{pct}%</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
