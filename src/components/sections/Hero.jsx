import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../data/portfolioData';
import { OrbitSphere } from '../OrbitSphere';
import { Github, Linkedin, Instagram, Mail, FileDown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [subText, setSubText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  const titles = personalInfo.titles;

  // Typewriter effect
  useEffect(() => {
    let timer;
    const currentFullText = titles[titleIndex];

    const type = () => {
      if (isDeleting) {
        setSubText(prev => prev.slice(0, -1));
        setSpeed(50);
      } else {
        setSubText(currentFullText.slice(0, subText.length + 1));
        setSpeed(100);
      }

      if (!isDeleting && subText === currentFullText) {
        // Wait before starting delete
        setSpeed(2000);
        setIsDeleting(true);
      } else if (isDeleting && subText === "") {
        setIsDeleting(false);
        setTitleIndex(prev => (prev + 1) % titles.length);
        setSpeed(500);
      }
    };

    timer = setTimeout(type, speed);
    return () => clearTimeout(timer);
  }, [subText, isDeleting, speed, titleIndex, titles]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', 'SABARI NATHAN M_P_Resume.pdf');
    alert("Resume download triggered! In production, this links to your PDF.");
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-dark-300">
      {/* Background Glowing Blobs */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-primary/20 rounded-full glow-blob" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-accent-purple/15 rounded-full glow-blob" />
      <div className="absolute top-[40%] right-[30%] w-[250px] h-[250px] bg-accent-cyan/10 rounded-full glow-blob" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left font-outfit">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full glass-panel-light border border-white/5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-accent-cyan">
              Available for Internships & Projects
            </span>
          </motion.div>

          {/* Large Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight text-white mb-2 leading-none"
          >
            {personalInfo.name}
          </motion.h1>

          {/* Subtitle - Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-primary to-accent-purple mb-6 h-10 flex items-center"
          >
            <span>{subText}</span>
            <span className="inline-block w-[3px] h-8 bg-accent-cyan ml-1 animate-pulse" />
          </motion.div>

          {/* Bio Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 font-sans text-base md:text-lg max-w-xl leading-relaxed mb-8"
          >
            {personalInfo.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10 w-full"
          >
            <button
              onClick={triggerDownload}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-accent-purple text-white text-sm font-bold shadow-lg shadow-primary/25 hover:shadow-primary/50 hover:scale-105 active:scale-95 transition-all"
              data-cursor-text="GET CV"
            >
              <FileDown size={16} />
              Download Resume
            </button>
            
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full glass-panel text-white hover:bg-white/5 border border-white/10 hover:border-accent-cyan/35 text-sm font-bold active:scale-95 transition-all group"
              data-cursor-text="VIEW"
            >
              View Projects
              <ArrowRight size={16} className="text-accent-cyan group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Floating Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex items-center gap-4 py-2 border-t border-white/5 w-full max-w-sm"
          >
            <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mr-2">Follow:</span>
            {[
              { icon: Github, link: personalInfo.github, label: 'GitHub', cursorText: 'GIT' },
              { icon: Linkedin, link: personalInfo.linkedin, label: 'LinkedIn', cursorText: 'LINKEDIN' },
              { icon: Instagram, link: personalInfo.instagram, label: 'Instagram', cursorText: 'INSTA' },
              { icon: Mail, link: `mailto:${personalInfo.email}`, label: 'Email', cursorText: 'EMAIL' }
            ].map((soc, idx) => {
              const IconComp = soc.icon;
              return (
                <a
                  key={idx}
                  href={soc.link}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-primary/45 border border-transparent transition-all"
                  title={soc.label}
                  data-cursor-text={soc.cursorText}
                >
                  <IconComp size={15} />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Right Side 3D Tag Sphere / Orbit */}
        <div className="lg:col-span-5 w-full flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[450px] aspect-square relative"
          >
            {/* Background glowing rings */}
            <div className="absolute inset-4 rounded-full border border-dashed border-primary/20 animate-spin-slow pointer-events-none" />
            <div className="absolute inset-12 rounded-full border border-dashed border-accent-cyan/15 animate-pulse-slow pointer-events-none" />
            
            {/* Inner dynamic 3D tags globe */}
            <OrbitSphere />
          </motion.div>
        </div>

      </div>

      {/* Background visual bottom divider line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
};
