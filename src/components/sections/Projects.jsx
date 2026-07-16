import React, { useState } from 'react';
import { projectsData } from '../../data/portfolioData';
import { TiltCard } from '../TiltCard';
import { Search, Github, ExternalLink, X, Calendar, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Projects = () => {
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Full Stack", "Frontend"];

  // Filter projects
  const filteredProjects = projectsData.filter(proj => {
    const matchesCategory = filterCategory === "All" || proj.category === filterCategory;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="relative py-24 px-6 bg-dark-300">
      <div className="max-w-7xl mx-auto relative z-10 font-outfit">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest font-black text-accent-cyan mb-2">Projects</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white">Featured Creations</h3>
          <div className="w-16 h-1 bg-gradient-to-r from-accent-cyan to-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 glass-panel p-4 rounded-2xl max-w-4xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  filterCategory === cat
                    ? 'bg-gradient-to-r from-primary to-accent-purple text-white shadow-md'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects (React, API)..."
              className="w-full bg-white/5 border border-white/5 text-xs text-white pl-10 pr-4 py-2.5 rounded-xl placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((proj) => (
                <motion.div
                  layout
                  key={proj.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <TiltCard
                    onClick={() => setSelectedProject(proj)}
                    className="glass-panel rounded-2xl overflow-hidden glow-border hover:shadow-2xl hover:shadow-primary/10 transition-all flex flex-col h-full group"
                  >
                    {/* Project Image */}
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-dark-300/40 group-hover:bg-dark-300/10 transition-colors duration-500" />
                      
                      {/* Project Category Tag */}
                      <span className="absolute top-4 right-4 text-[9px] font-bold tracking-widest uppercase bg-dark-300/90 text-accent-cyan px-2.5 py-1 rounded-full border border-white/5">
                        {proj.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h4 className="text-lg font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                        {proj.title}
                      </h4>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed mb-6 flex-grow">
                        {proj.description}
                      </p>

                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {proj.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[9px] bg-white/5 border border-white/5 text-gray-300 px-2 py-0.5 rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex items-center gap-3 mt-auto">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(proj);
                          }}
                          className="flex items-center justify-center gap-1.5 text-xs text-accent-cyan hover:text-white uppercase tracking-widest font-bold font-outfit"
                        >
                          Details
                          <ExternalLink size={10} />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-16 text-gray-500">
                No projects found matching "{searchQuery}"
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Project Details Modal / Lightbox */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
              {/* Backdrop */}
              <motion.div
                className="fixed inset-0 bg-black/85 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
              />

              {/* Modal Container */}
              <motion.div
                className="w-full max-w-3xl bg-dark-200 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[85vh] md:max-h-[90vh]"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-lg bg-black/60 text-gray-400 hover:text-white transition-colors border border-white/5"
                  data-cursor-text="CLOSE"
                >
                  <X size={16} />
                </button>

                {/* Banner Image */}
                <div className="relative aspect-video md:aspect-[21/9] overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-200 to-transparent" />
                  <span className="absolute bottom-4 left-6 text-xs font-bold tracking-widest uppercase bg-primary text-white px-3 py-1 rounded-full shadow-lg">
                    {selectedProject.category}
                  </span>
                </div>

                {/* Details Content Box */}
                <div className="p-6 md:p-8 overflow-y-auto flex-grow scrollbar-thin">
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
                    {selectedProject.title}
                  </h3>

                  <p className="text-sm text-gray-300 font-sans leading-relaxed mb-6">
                    {selectedProject.longDescription}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/5 mb-6">
                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-accent-cyan mb-2">
                        Technologies Used
                      </h5>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] bg-white/5 border border-white/5 text-gray-300 px-2.5 py-1 rounded font-mono"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-accent-cyan mb-1">
                        Links & Repositories
                      </h5>
                      <div className="flex gap-4">
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-xs font-bold text-gray-300 hover:text-white uppercase tracking-wider bg-white/5 px-4 py-2 rounded-lg border border-white/5 hover:border-primary/20 transition-all"
                        >
                          <Github size={14} />
                          GitHub Source
                        </a>
                        <a
                          href={selectedProject.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 text-xs font-bold text-dark-300 hover:text-white uppercase tracking-wider bg-accent-cyan px-4 py-2 rounded-lg border border-transparent hover:bg-transparent hover:border-accent-cyan hover:text-accent-cyan transition-all"
                        >
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
