import React from 'react';
import { useAudio } from '../context/AudioContext';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export const BackgroundAudio = () => {
  const { isPlaying, togglePlay } = useAudio();

  return (
    <div className="fixed bottom-6 left-6 z-[40]">
      <motion.button
        onClick={togglePlay}
        className="flex items-center gap-3 px-4 py-3 rounded-full glass-panel text-gray-300 hover:text-white transition-all shadow-lg shadow-black/30 hover:border-primary/40 group overflow-hidden"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        data-cursor-text="MUSIC"
      >
        {/* Animated Sound Wave Bars */}
        <div className="flex items-center gap-[3px] h-4 w-5">
          {[1, 2, 3, 4].map((bar) => (
            <motion.span
              key={bar}
              className="w-[3px] bg-accent-cyan rounded-full origin-bottom"
              animate={isPlaying ? {
                scaleY: [0.3, 1, 0.5, 1.2, 0.3],
                transition: {
                  duration: 1 + bar * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              } : { scaleY: 0.2 }}
            />
          ))}
        </div>

        <span className="text-xs tracking-widest font-outfit uppercase select-none max-w-0 group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap overflow-hidden">
          Ambient Sound
        </span>

        {isPlaying ? (
          <Volume2 size={15} className="text-accent-cyan" />
        ) : (
          <VolumeX size={15} className="text-gray-400 group-hover:text-white" />
        )}
      </motion.button>
    </div>
  );
};
