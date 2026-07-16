import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, Search } from 'lucide-react';
import { useCommandPalette } from '../context/CommandPaletteContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openPalette } = useCommandPalette();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Services", href: "#services" },
    { name: "Certificates", href: "#certificates" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerDownload = () => {
    const link = document.createElement('a');
    link.href = '#';
    link.setAttribute('download', 'SABARI NATHAN M_P_Resume.pdf');
    alert("Resume download triggered! In production, this links to your PDF.");
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-dark-300/85 backdrop-blur-md border-b border-white/5'
          : 'py-5 bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between font-outfit">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2 font-black text-xl tracking-tight text-white hover:text-accent-cyan transition-colors"
          data-cursor-text="HOME"
        >
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent-cyan flex items-center justify-center text-dark-300 font-bold text-sm shadow-md shadow-primary/20">
            D
          </span>
          SABARI NATHAN M.
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-400">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="hover:text-white transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent-cyan transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Quick Search Ctrl+K Button */}
          <button
            onClick={openPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white text-xs border border-white/5 hover:bg-white/10 transition-all"
            title="Press Ctrl+K to Search"
            data-cursor-text="SEARCH"
          >
            <Search size={14} />
            <span>Search</span>
            <kbd className="bg-dark-300 px-1 py-0.5 rounded text-[9px] border border-white/10 font-sans">Ctrl+K</kbd>
          </button>

          {/* Resume Button */}
          <button
            onClick={triggerDownload}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-accent-purple text-white text-xs font-bold shadow-lg shadow-primary/20 hover:shadow-primary/45 hover:scale-105 transition-all"
            data-cursor-text="GET CV"
          >
            <FileDown size={14} />
            Resume
          </button>
        </div>

        {/* Mobile Hamburger Controls */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            onClick={openPalette}
            className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white"
          >
            <Search size={18} />
          </button>

          <button
            onClick={() => setIsOpen(prev => !prev)}
            className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors focus:outline-none"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 top-[60px] bg-dark-300/95 backdrop-blur-lg z-30 lg:hidden flex flex-col justify-between py-12 px-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col gap-6 text-xl font-outfit font-bold text-gray-300">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-accent-cyan transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <button
                onClick={triggerDownload}
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent-cyan text-white font-bold shadow-lg shadow-primary/20"
              >
                <FileDown size={18} />
                Download Resume
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
