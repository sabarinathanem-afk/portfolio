import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer = () => {
  const scrolltoTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-300 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-outfit">
        {/* Logo and Credits */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2 font-black text-lg text-white mb-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-accent-cyan flex items-center justify-center text-dark-300 font-bold text-xs">
              D
            </span>
            SABARI NATHAN M.
          </div>
          <p className="text-xs text-gray-500">
            Crafting premium interactive digital experiences.
          </p>
        </div>

        {/* Social Dock */}
        <div className="flex gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-primary/30 border border-transparent transition-all"
            title="GitHub"
            data-cursor-text="GIT"
          >
            <Github size={16} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-primary/30 border border-transparent transition-all"
            title="LinkedIn"
            data-cursor-text="LINKEDIN"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-primary/30 border border-transparent transition-all"
            title="Instagram"
            data-cursor-text="INSTA"
          >
            <Instagram size={16} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-primary/30 border border-transparent transition-all"
            title="Email"
            data-cursor-text="EMAIL"
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Navigation & Copyright */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-2">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} SABARI NATHAN M. All rights reserved.
          </p>
          <button
            onClick={scrolltoTop}
            className="flex items-center gap-1.5 text-xs text-accent-cyan hover:text-white transition-colors uppercase tracking-widest font-bold"
            data-cursor-text="TOP"
          >
            Back to Top
            <ArrowUp size={12} className="animate-bounce" />
          </button>
        </div>
      </div>
    </footer>
  );
};
