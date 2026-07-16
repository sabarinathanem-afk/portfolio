import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

export const CustomCursor = () => {
  const { x, y, hovered, cursorText } = useMousePosition();
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    cursorX.set(x);
    cursorY.set(y);
    if (x > 0 || y > 0) {
      setIsVisible(true);
    }
  }, [x, y, cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-50 mix-blend-screen hidden lg:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hovered ? 1.8 : 1,
          backgroundColor: hovered ? "rgba(99, 102, 241, 0.15)" : "rgba(99, 102, 241, 0)",
          borderColor: hovered ? "#06B6D4" : "#6366F1",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
      />

      {/* Inner Dot & Text */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-accent-cyan rounded-full pointer-events-none z-50 mix-blend-screen hidden lg:flex items-center justify-center text-[8px] font-bold text-dark-300 select-none overflow-hidden"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: cursorText ? 8 : hovered ? 1.5 : 1,
          backgroundColor: cursorText ? "#06B6D4" : "#8B5CF6",
        }}
        transition={{ type: "tween", ease: "power2", duration: 0.15 }}
      >
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[6px] tracking-widest font-black uppercase text-dark-300"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
};
