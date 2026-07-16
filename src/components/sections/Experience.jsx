import React from 'react';
import { experienceData } from '../../data/portfolioData';
import { Briefcase, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const Experience = () => {
  return (
    <section id="experience" className="relative py-24 px-6 bg-dark-200">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Timeline</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Work Experience</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Grid */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0">
          
          {/* Central Line */}
          <div className="absolute left-[19px] sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-accent-purple to-accent-cyan opacity-25" />

          {/* Cards */}
          <div className="flex flex-col gap-12">
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className="relative flex flex-col sm:flex-row items-start sm:items-center w-full">
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-[-16px] sm:left-1/2 sm:-ml-[17px] w-9 h-9 rounded-full bg-dark-300 border border-primary/40 flex items-center justify-center text-accent-cyan shadow-md shadow-primary/20 z-10">
                    <Briefcase size={14} className="animate-pulse" />
                  </div>

                  {/* Left Side Content (Desktop: Date or Card, Mobile: hidden or stacked) */}
                  <div className={`w-full sm:w-[45%] flex ${isEven ? 'sm:justify-end text-right' : 'sm:order-3 sm:justify-start text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="w-full glass-panel p-6 rounded-2xl glow-border"
                    >
                      {/* Company & Role */}
                      <span className="text-[10px] uppercase font-bold tracking-widest text-accent-cyan mb-1.5 inline-block">
                        {exp.company}
                      </span>
                      <h4 className="text-lg font-bold text-white mb-2">{exp.role}</h4>
                      
                      {/* Date */}
                      <div className={`flex items-center gap-1.5 text-xs text-gray-500 mb-4 font-sans ${isEven ? 'sm:justify-end' : ''}`}>
                        <Calendar size={12} />
                        <span>{exp.duration}</span>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4">
                        {exp.desc}
                      </p>

                      {/* Key highlights bullet badges */}
                      <div className={`flex flex-wrap gap-1.5 ${isEven ? 'sm:justify-end' : ''}`}>
                        {exp.highlights.map((hl, hlIdx) => (
                          <span
                            key={hlIdx}
                            className="text-[9px] bg-white/5 border border-white/5 text-gray-300 px-2 py-0.5 rounded"
                          >
                            {hl}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Spacer to align left/right items */}
                  <div className="hidden sm:block w-[10%]" />
                  <div className="hidden sm:block w-[45%]" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
