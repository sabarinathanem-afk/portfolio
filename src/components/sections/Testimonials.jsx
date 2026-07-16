import React, { useState, useEffect, useRef } from 'react';
import { testimonialsData } from '../../data/portfolioData';
import { Quote, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Testimonials = () => {
  const [active, setActive] = useState(0);
  const autoPlayRef = useRef(null);

  const startAutoPlay = () => {
    autoPlayRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonialsData.length);
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const handleDotClick = (index) => {
    stopAutoPlay();
    setActive(index);
    startAutoPlay();
  };

  return (
    <section id="testimonials" className="relative py-24 px-6 bg-dark-200 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent-purple/5 rounded-full glow-blob pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent-cyan/5 rounded-full glow-blob pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Kind Words</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Client & Mentor Feedback</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Window */}
        <div className="max-w-3xl mx-auto relative flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-8 md:p-12 rounded-3xl glow-border relative w-full shadow-2xl text-center flex flex-col items-center"
            >
              {/* Quote Icon overlay */}
              <Quote className="text-primary/20 absolute top-6 left-8 w-16 h-16 pointer-events-none" />

              {/* Review Stars */}
              <div className="flex gap-1 mb-6 text-accent-cyan">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" />
                ))}
              </div>

              {/* Review Quote Text */}
              <blockquote className="text-sm md:text-base text-gray-300 font-sans leading-relaxed italic mb-8 max-w-xl">
                "{testimonialsData[active].text}"
              </blockquote>

              {/* Avatar and Info */}
              <div className="flex flex-col items-center">
                <img
                  src={testimonialsData[active].avatar}
                  alt={testimonialsData[active].name}
                  className="w-14 h-14 rounded-full object-cover border border-primary/30 mb-3 shadow-md"
                />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  {testimonialsData[active].name}
                </h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-sans mt-0.5">
                  {testimonialsData[active].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex gap-2.5 mt-8 justify-center">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  idx === active ? 'w-8 bg-accent-cyan' : 'bg-white/10 hover:bg-white/20'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
