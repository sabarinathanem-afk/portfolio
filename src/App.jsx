import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AudioProvider } from './context/AudioContext';
import { CommandPaletteProvider } from './context/CommandPaletteContext';
import Home from './pages/Home';
import { ShieldCheck, ArrowLeft, ArrowRight, Rss, BookOpen, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock Blog Page Component
const BlogMock = () => (
  <div className="min-h-screen bg-dark-300 text-white flex flex-col items-center justify-center p-6 font-outfit relative">
    <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-primary/10 rounded-full glow-blob" />
    <div className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] bg-accent-purple/10 rounded-full glow-blob" />
    
    <div className="glass-panel p-8 md:p-12 rounded-3xl glow-border max-w-xl text-center relative z-10">
      <BookOpen className="text-accent-cyan mx-auto mb-6" size={48} />
      <h2 className="text-3xl font-black text-white mb-4">SABARI NATHAN M's Dev Blog</h2>
      <p className="text-sm text-gray-400 font-sans leading-relaxed mb-8">
        Welcome to my tech insights portal! I write articles detailing FastAPI scalability, React 19 performance tips, and state animations. The editorial boards are currently being compiled.
      </p>

      {/* Mock Posts grid */}
      <div className="flex flex-col gap-4 mb-8 text-left">
        {[
          { title: "Building APIs 10x Faster with FastAPI", date: "July 2026", duration: "5 min read" },
          { title: "React 19 Server Components Explained", date: "June 2026", duration: "8 min read" }
        ].map((post, i) => (
          <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all flex justify-between items-center group cursor-pointer">
            <div>
              <h4 className="text-xs font-bold text-gray-200 group-hover:text-accent-cyan transition-colors">{post.title}</h4>
              <span className="text-[9px] text-gray-500 font-sans mt-1 block">{post.date}</span>
            </div>
            <ArrowRight size={14} className="text-gray-500 group-hover:translate-x-1 group-hover:text-white transition-all" />
          </div>
        ))}
      </div>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent-purple text-xs font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
      >
        <ArrowLeft size={14} />
        Back to Portfolio
      </Link>
    </div>
  </div>
);

// Mock Admin Page Component
const AdminMock = () => (
  <div className="min-h-screen bg-dark-300 text-white flex flex-col items-center justify-center p-6 font-outfit relative">
    <div className="absolute top-[30%] left-[20%] w-[250px] h-[250px] bg-accent-cyan/10 rounded-full glow-blob" />
    <div className="absolute bottom-[30%] right-[20%] w-[250px] h-[250px] bg-accent-purple/10 rounded-full glow-blob" />

    <div className="glass-panel p-8 rounded-3xl glow-border max-w-sm w-full text-center relative z-10">
      <ShieldCheck className="text-accent-purple mx-auto mb-4" size={44} />
      <h2 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Administrator Gate</h2>
      <p className="text-xs text-gray-500 font-sans leading-relaxed mb-6">
        Sign in to manage portfolio stats, contact submissions, and active project categories.
      </p>

      <form className="flex flex-col gap-4 text-left mb-6" onSubmit={(e) => { e.preventDefault(); alert("Admin authorization is locked in preview mode."); }}>
        <div className="flex flex-col gap-1">
          <label className="text-[9px] text-gray-400 font-bold uppercase font-sans">Pass Key</label>
          <input
            type="password"
            placeholder="••••••••••••"
            className="form-input px-4 py-2.5 text-xs"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-accent-purple to-primary text-xs font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Authenticate
        </button>
      </form>

      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs text-accent-cyan hover:text-white transition-colors uppercase tracking-wider font-bold"
      >
        <ArrowLeft size={12} />
        Back to Home
      </Link>
    </div>
  </div>
);

export const App = () => {
  return (
    <Router>
      <AudioProvider>
        <CommandPaletteProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogMock />} />
            <Route path="/admin" element={<AdminMock />} />
            {/* Fallback to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </CommandPaletteProvider>
      </AudioProvider>
    </Router>
  );
};

export default App;
