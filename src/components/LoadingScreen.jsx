import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const loadingTexts = [
  "Initializing premium interface...",
  "Loading responsive components...",
  "Synthesizing ambient synthesizer...",
  "Configuring glassmorphic cards...",
  "Polishing WebGL canvas assets...",
  "Ready to launch."
];

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Disable scrolling during load
    document.body.style.overflow = 'hidden';

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(() => {
              document.body.style.overflow = 'unset';
              onComplete();
            }, 800);
          }, 500);
          return 100;
        }
        // Random incremental steps
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 120);

    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 1000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 bg-dark-300 z-[9999] flex flex-col items-center justify-center font-outfit"
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Logo Animation */}
          <div className="relative mb-8 w-24 h-24 flex items-center justify-center">
            {/* Spinning Neon Rings */}
            <motion.div
              className="absolute inset-0 border-2 border-dashed border-accent-cyan rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-2 border border-accent-purple rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Central Glow Core */}
            <motion.div
              className="w-10 h-10 bg-gradient-to-tr from-primary to-accent-cyan rounded-xl shadow-lg shadow-primary/50 flex items-center justify-center font-black text-white text-lg"
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 90, 180, 270, 360]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              D
            </motion.div>
          </div>

          {/* Progress Counter */}
          <div className="relative flex flex-col items-center text-center max-w-sm px-4">
            <motion.h1
              className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-accent-cyan select-none tracking-tighter"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {progress}%
            </motion.h1>

            {/* Load bar */}
            <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden my-4 relative border border-white/5">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-cyan via-primary to-accent-purple"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Loading text messages */}
            <div className="h-6">
              <AnimatePresence mode="wait">
                <motion.p
                  key={textIndex}
                  className="text-xs tracking-widest text-gray-400 uppercase"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  {loadingTexts[textIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Decorative Corner Lines */}
          <div className="absolute top-8 left-8 w-12 h-[1px] bg-white/10" />
          <div className="absolute top-8 left-8 w-[1px] h-12 bg-white/10" />
          <div className="absolute bottom-8 right-8 w-12 h-[1px] bg-white/10" />
          <div className="absolute bottom-8 right-8 w-[1px] h-12 bg-white/10" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
