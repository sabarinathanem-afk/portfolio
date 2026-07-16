import React, { useState, useEffect, useRef } from 'react';
import { useCommandPalette } from '../context/CommandPaletteContext';
import { useAudio } from '../context/AudioContext';
import { Search, FolderGit2, Navigation, FileDown, Volume2, VolumeX, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/portfolioData';

export const CommandPalette = () => {
  const { isOpen, closePalette } = useCommandPalette();
  const { isPlaying, togglePlay } = useAudio();
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Define commands
  const commands = [
    { id: 'nav-home', title: 'Go to Home', desc: 'Scroll to Hero intro section', category: 'Navigation', icon: Navigation, action: () => scrollToSection('home') },
    { id: 'nav-about', title: 'Go to About', desc: 'Read bio and education milestones', category: 'Navigation', icon: Navigation, action: () => scrollToSection('about') },
    { id: 'nav-skills', title: 'Go to Skills', desc: 'View frontend/backend proficiencies', category: 'Navigation', icon: Navigation, action: () => scrollToSection('skills') },
    { id: 'nav-projects', title: 'Go to Projects', desc: 'Browse latest developments and builds', category: 'Navigation', icon: Navigation, action: () => scrollToSection('projects') },
    { id: 'nav-experience', title: 'Go to Experience', desc: 'Timeline of developer work', category: 'Navigation', icon: Navigation, action: () => scrollToSection('experience') },
    { id: 'nav-services', title: 'Go to Services', desc: 'Capabilities and offerings list', category: 'Navigation', icon: Navigation, action: () => scrollToSection('services') },
    { id: 'nav-contact', title: 'Go to Contact', desc: 'Send direct emails', category: 'Navigation', icon: Navigation, action: () => scrollToSection('contact') },
    { id: 'act-resume', title: 'Download Resume', desc: 'Get SABARI NATHAN M DF brochure', category: 'Action', icon: FileDown, action: () => triggerResumeDownload() },
    { id: 'act-music', title: isPlaying ? 'Mute Ambient Sound' : 'Play Ambient Sound', desc: 'Toggle background synthesizer music', category: 'Action', icon: isPlaying ? VolumeX : Volume2, action: () => togglePlay() },
  ];

  // Add project entries to searchable actions
  const projectCommands = projectsData.map(proj => ({
    id: `project-${proj.id}`,
    title: `View ${proj.title}`,
    desc: `Details on ${proj.tech.slice(0, 3).join(', ')} build`,
    category: 'Project',
    icon: FolderGit2,
    action: () => {
      scrollToSection('projects');
      // Highlight/open project modal if needed
    }
  }));

  const allItems = [...commands, ...projectCommands];

  // Filter based on search query
  const filtered = allItems.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.desc.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    closePalette();
  };

  const triggerResumeDownload = () => {
    closePalette();
    // Simulate resume download
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', 'SABARI NATHAN M_P_Resume.pdf');
    // Display alert for demonstration
    alert("Resume download triggered! In production, this links to your PDF.");
  };

  // Focus input when palette opens
  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle arrow key presses
  useEffect(() => {
    const handleKeys = (e) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[activeIndex]) {
          filtered[activeIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [isOpen, activeIndex, filtered]);

  // Keep active item in view inside list scrollbox
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.children[activeIndex];
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [activeIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 md:px-0">
          {/* Backdrop Blur */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePalette}
          />

          {/* Modal Container */}
          <motion.div
            className="w-full max-w-2xl glass-panel rounded-2xl overflow-hidden shadow-2xl shadow-black/80 flex flex-col relative z-10"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {/* Search Input Box */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 relative">
              <Search className="text-gray-400 w-5 h-5 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command or search projects..."
                className="w-full bg-transparent border-none text-white text-sm focus:outline-none placeholder-gray-500 font-sans"
              />
              <button
                onClick={closePalette}
                className="text-gray-400 hover:text-white p-1 hover:bg-white/5 rounded-lg transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* List Results */}
            <div
              ref={listRef}
              className="max-h-[350px] overflow-y-auto p-2 flex flex-col gap-1 scrollbar-thin"
            >
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex items-center justify-between text-left px-4 py-3 rounded-xl transition-all duration-150 ${
                        isActive
                          ? 'bg-primary/25 border-l-4 border-accent-cyan pl-3 shadow-inner'
                          : 'bg-transparent border-l-4 border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${isActive ? 'bg-primary/30 text-accent-cyan' : 'bg-white/5 text-gray-400'}`}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <h4 className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-200'}`}>
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-400 mt-[2px]">{item.desc}</p>
                        </div>
                      </div>
                      <span className="text-[10px] tracking-widest font-outfit uppercase px-2 py-1 rounded bg-white/5 text-gray-500 font-medium">
                        {item.category}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-gray-500">
                  <Sparkles size={28} className="text-gray-600 mb-2 animate-bounce" />
                  <p className="text-sm font-outfit">No commands or files found</p>
                </div>
              )}
            </div>

            {/* Keyboard Shortcuts Hint */}
            <div className="flex justify-between items-center px-5 py-3 bg-dark-300/40 border-t border-white/5 text-[10px] text-gray-500 tracking-wider font-outfit uppercase select-none">
              <div className="flex gap-4">
                <span>↑↓ navigate</span>
                <span>enter select</span>
                <span>esc close</span>
              </div>
              <span className="text-accent-cyan">Ctrl + K Shortcut</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
